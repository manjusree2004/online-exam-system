import { prisma } from "@/server/db";

const evidenceInclude = {
  image: { include: { metadata: true } },
  assessment: true,
  hashes: true,
  user: { select: { id: true } },
} as const;

export async function listEvidenceForUser(userId: string) {
  return prisma.evidenceRecord.findMany({
    where: { userId },
    orderBy: { serverTimestamp: "desc" },
    include: { assessment: true },
  });
}

export async function listSampleEvidence() {
  return prisma.evidenceRecord.findMany({
    where: { isSample: true },
    orderBy: { serverTimestamp: "asc" },
    include: { assessment: true },
  });
}

export async function getEvidenceForViewer(id: string, userId: string, role: string) {
  const record = await prisma.evidenceRecord.findUnique({
    where: { id },
    include: evidenceInclude,
  });
  if (!record) return null;
  if (role === "admin" || record.userId === userId) return record;
  if (role === "partner" && record.isSample) return record;
  if (role === "citizen" && record.isSample) return record;
  return null;
}
