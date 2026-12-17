import { prisma } from "@/server/db";

export async function listEvidenceForUser(userId: string) {
  return prisma.evidenceRecord.findMany({
    where: { userId },
    orderBy: { serverTimestamp: "desc" },
    include: { assessment: true },
  });
}

export async function getEvidenceForViewer(id: string, userId: string, role: string) {
  const record = await prisma.evidenceRecord.findUnique({
    where: { id },
    include: {
      image: { include: { metadata: true } },
      assessment: true,
      hashes: true,
      user: { select: { id: true } },
    },
  });
  if (!record) return null;
  if (role !== "admin" && record.userId !== userId) return null;
  return record;
}
