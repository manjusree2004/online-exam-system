import bcrypt from "bcryptjs";
import type { PrismaClient } from "@prisma/client";
import { decideAssessment } from "../src/server/services/evidence/assess";
import { blockhash, dHash, sha256 } from "../src/server/services/evidence/hashes";
import { renderSampleImage } from "../src/server/services/evidence/sample-images";

export const SAMPLE_CITIZEN_EMAIL = "sample.citizen@greenloop.local";
export const SAMPLE_PARTNER_EMAIL = "sample.partner@greenloop.local";
export const SAMPLE_PASSWORD = "sample-pass";

const items = [
  {
    id: "sample-glass-gallery",
    image: "glass-jar",
    title: "Glass jar from the gallery",
    source: "gallery" as const,
    pathway: "recovery",
    statedCategory: "glass",
    sampleNote: "Sample category stated for this teaching item. Not a model classification. Matching sample partner: Sample North Collective, glass and metal.",
    duplicateOf: null as string | null,
  },
  {
    id: "sample-glass-again",
    image: "glass-jar",
    title: "Same glass jar uploaded again",
    source: "gallery" as const,
    pathway: "recovery",
    statedCategory: "glass",
    sampleNote: "Same bytes as the first glass jar. The duplicate check flags it. The outcome stays inconclusive because one signal is not enough.",
    duplicateOf: "sample-glass-gallery",
  },
  {
    id: "sample-plastic-camera",
    image: "plastic-bottle",
    title: "Plastic bottle, live still",
    source: "camera" as const,
    pathway: "recovery",
    statedCategory: "plastic",
    sampleNote: "Sample category stated for this teaching item. Not a model classification. Matching sample partner: Sample River Desk, plastic and paper. Camera label is not proof of a physical scene.",
    duplicateOf: null,
  },
  {
    id: "sample-textile-gallery",
    image: "textile-scrap",
    title: "Textile scrap from the gallery",
    source: "gallery" as const,
    pathway: "recovery",
    statedCategory: "textile",
    sampleNote: "Sample category stated for this teaching item. Not a model classification. Matching sample partner: Sample Textile Bench.",
    duplicateOf: null,
  },
  {
    id: "sample-drain-report",
    image: "blocked-drain",
    title: "Blocked drain report",
    source: "gallery" as const,
    pathway: "report",
    statedCategory: "blocked-drain",
    sampleNote: "Sample environmental report. No authority, helpline, or street is attached.",
    duplicateOf: null,
  },
];

export async function seedSamples(prisma: PrismaClient) {
  const passwordHash = await bcrypt.hash(SAMPLE_PASSWORD, 12);
  const citizen = await prisma.user.upsert({
    where: { email: SAMPLE_CITIZEN_EMAIL },
    update: { name: "Sample citizen", role: "citizen", passwordHash },
    create: { email: SAMPLE_CITIZEN_EMAIL, name: "Sample citizen", role: "citizen", passwordHash, profile: { create: { displayName: "Sample citizen" } } },
  });
  const partner = await prisma.user.upsert({
    where: { email: SAMPLE_PARTNER_EMAIL },
    update: { name: "Sample partner", role: "partner", passwordHash },
    create: { email: SAMPLE_PARTNER_EMAIL, name: "Sample partner", role: "partner", passwordHash, profile: { create: { displayName: "Sample partner" } } },
  });
  const north = await prisma.organisation.findUnique({ where: { name: "Sample North Collective" } });
  if (north) {
    await prisma.organisationMember.deleteMany({ where: { userId: partner.id } });
    await prisma.organisationMember.create({ data: { organisationId: north.id, userId: partner.id } });
  }

  await prisma.evidenceRecord.deleteMany({ where: { isSample: true } });
  const started = new Date("2026-12-20T09:00:00.000Z");
  for (const [index, item] of items.entries()) {
    const bytes = await renderSampleImage(item.image);
    const digest = sha256(bytes);
    const perceptual = await blockhash(bytes);
    const difference = await dHash(bytes);
    const duplicate = item.duplicateOf
      ? { matched: true, detail: "Matched 1 stored file. The upload is kept and flagged for review." }
      : { matched: false, detail: "No stored image matched this file." };
    const assessment = decideAssessment({
      provenance: {
        availability: "not_present",
        validation: null,
        aiTraining: false,
        summary: "No C2PA manifest was parsed in this build. A missing manifest is not evidence of generation.",
      },
      watermark: {
        availability: "unavailable",
        score: null,
        concern: false,
        summary: "Watermark provider is not configured. No watermark score was produced.",
      },
      forensic: {
        availability: "unavailable",
        score: null,
        concern: false,
        summary: "Forensic detector credentials are not set. No forensic score was produced.",
      },
      metadata: {
        availability: "missing",
        concern: "neutral",
        summary: "No EXIF metadata was found. A missing EXIF block is a missing signal, not proof of AI generation.",
      },
      duplicate,
      capture: { source: item.source },
    });
    await prisma.evidenceRecord.create({
      data: {
        id: item.id,
        userId: citizen.id,
        source: item.source,
        serverTimestamp: new Date(started.getTime() + index * 60_000),
        isSample: true,
        title: item.title,
        pathway: item.pathway,
        statedCategory: item.statedCategory,
        sampleNote: item.sampleNote,
        image: {
          create: {
            storageKey: `sample:${item.image}`,
            mimeType: "image/jpeg",
            filename: `${item.image}.jpg`,
            sha256: digest,
            metadata: { create: {} },
          },
        },
        provenance: { create: { availability: "not_present", validation: null, summary: "No C2PA manifest was parsed in this build. A missing manifest is not evidence of generation." } },
        watermark: { create: { availability: "unavailable", score: null, summary: "Watermark provider is not configured. No watermark score was produced." } },
        forensic: { create: { availability: "unavailable", score: null, summary: "Forensic detector credentials are not set. No forensic score was produced." } },
        hashes: {
          create: [
            { algorithm: "sha256", value: digest },
            { algorithm: "blockhash", value: perceptual },
            { algorithm: "dhash", value: difference },
          ],
        },
        duplicates: item.duplicateOf ? { create: [{ matchedId: item.duplicateOf, kind: "exact", distance: 0 }] } : undefined,
        assessment: {
          create: {
            outcome: assessment.outcome,
            explanation: assessment.explanation,
            signals: assessment.signals,
            observedCount: assessment.observedCount,
            signalCount: assessment.signalCount,
            flaggedForReview: assessment.flaggedForReview,
          },
        },
      },
    });
  }
}
