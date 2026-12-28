import type { Prisma } from "@prisma/client";
import sharp from "sharp";
import { prisma } from "@/server/db";
import { decideAssessment } from "@/server/services/evidence/assess";
import { readExif } from "@/server/services/evidence/exif";
import { detectImageMime } from "@/server/services/evidence/files";
import { blockhash, dHash, hammingHex, sha256 } from "@/server/services/evidence/hashes";
import { readForensic, readProvenance, readWatermark } from "@/server/services/evidence/detectors";
import { putObject } from "@/server/services/storage";

const uploads = new Map<string, number[]>();

export class UploadError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function ingestEvidence(input: {
  userId: string;
  source: "gallery" | "camera";
  filename: string;
  bytes: Buffer;
  serverTimestamp: Date;
}) {
  const limit = Number(process.env.UPLOAD_MAX_PER_HOUR ?? 20);
  const now = Date.now();
  const recent = (uploads.get(input.userId) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  if (recent.length >= limit) throw new UploadError("Upload limit reached for this hour. Try again later.", 429);
  if (input.bytes.length === 0) throw new UploadError("The file is empty.", 400);
  const maxBytes = Number(process.env.UPLOAD_MAX_BYTES ?? 8_388_608);
  if (input.bytes.length > maxBytes) throw new UploadError("The file is larger than the upload limit.", 413);
  const mimeType = detectImageMime(input.bytes);
  if (!mimeType) throw new UploadError("Upload a JPEG, PNG, or WebP image. The file signature is checked.", 400);

  const digest = sha256(input.bytes);
  const perceptual = await blockhash(input.bytes);
  const difference = await dHash(input.bytes);
  const decoded = await sharp(input.bytes).metadata();
  const [exif, provenance, watermark, forensic] = await Promise.all([
    readExif(input.bytes, input.serverTimestamp, decoded.width ?? null, decoded.height ?? null),
    readProvenance(),
    readWatermark(),
    readForensic(),
  ]);

  const threshold = Number(process.env.NEAR_DUPLICATE_HAMMING_THRESHOLD ?? 10);
  const prior = await prisma.imageHash.findMany({
    where: { algorithm: { in: ["sha256", "blockhash"] } },
    include: { record: { select: { id: true, userId: true } } },
    take: 200,
  });
  let duplicate = { matched: false, detail: "No stored image matched this file." };
  const matches: { matchedId: string; kind: string; distance: number | null }[] = [];
  for (const hash of prior) {
    if (hash.record.userId !== input.userId) continue;
    if (hash.algorithm === "sha256" && hash.value === digest) {
      matches.push({ matchedId: hash.recordId, kind: "exact", distance: 0 });
    }
    if (hash.algorithm === "blockhash") {
      const distance = hammingHex(hash.value, perceptual);
      if (distance <= threshold) matches.push({ matchedId: hash.recordId, kind: "near", distance });
    }
  }
  if (matches.length) {
    duplicate = {
      matched: true,
      detail: `Matched ${matches.length} stored file${matches.length === 1 ? "" : "s"}. The upload is kept and flagged for review.`,
    };
  }

  const assessment = decideAssessment({
    provenance,
    watermark,
    forensic,
    metadata: { availability: exif.availability, concern: exif.concern, summary: exif.summary },
    duplicate,
    capture: { source: input.source },
  });

  const storageKey = `${input.userId}/${digest}.${mimeType.split("/")[1]}`;
  await putObject(storageKey, input.bytes);
  recent.push(now);
  uploads.set(input.userId, recent);

  const created = await prisma.evidenceRecord.create({
    data: {
      userId: input.userId,
      source: input.source,
      serverTimestamp: input.serverTimestamp,
      image: {
        create: {
          storageKey,
          mimeType,
          filename: input.filename.slice(0, 180),
          sha256: digest,
          metadata: {
            create: {
              capturedAt: exif.capturedAt,
              cameraMake: exif.cameraMake,
              cameraModel: exif.cameraModel,
              width: exif.width,
              height: exif.height,
              raw: (exif.raw ?? undefined) as Prisma.InputJsonValue | undefined,
            },
          },
        },
      },
      provenance: { create: { availability: provenance.availability, validation: provenance.validation, summary: provenance.summary } },
      watermark: { create: { availability: watermark.availability, provider: watermark.provider, score: watermark.score, summary: watermark.summary } },
      forensic: { create: { availability: forensic.availability, score: forensic.score, summary: forensic.summary } },
      hashes: {
        create: [
          { algorithm: "sha256", value: digest },
          { algorithm: "blockhash", value: perceptual },
          { algorithm: "dhash", value: difference },
        ],
      },
      duplicates: { create: matches.map((match) => ({ matchedId: match.matchedId, kind: match.kind, distance: match.distance })) },
      assessment: {
        create: {
          outcome: assessment.outcome,
          explanation: assessment.explanation,
          signals: assessment.signals as unknown as Prisma.InputJsonValue,
          observedCount: assessment.observedCount,
          signalCount: assessment.signalCount,
          flaggedForReview: assessment.flaggedForReview,
        },
      },
    },
    include: { assessment: true },
  });

  return { id: created.id, outcome: created.assessment?.outcome ?? "inconclusive", flaggedForReview: created.assessment?.flaggedForReview ?? false };
}
