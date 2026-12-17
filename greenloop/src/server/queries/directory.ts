import { prisma } from "@/server/db";

export async function loadScoringDefaults() {
  try {
    const [weights, bands, materials, issues] = await Promise.all([
      prisma.systemSetting.findUnique({ where: { key: "recovery_weights" } }),
      prisma.systemSetting.findUnique({ where: { key: "condition_bands" } }),
      prisma.materialCategory.findMany({ orderBy: { name: "asc" } }),
      prisma.issueCategory.findMany({ orderBy: { name: "asc" } }),
    ]);
    return { ok: true as const, weights, bands, materials, issues };
  } catch {
    return { ok: false as const, weights: null, bands: null, materials: [], issues: [] };
  }
}

export async function loadPartners() {
  try {
    const organisations = await prisma.organisation.findMany({
      orderBy: { name: "asc" },
      include: {
        verifications: true,
        locations: true,
        categories: { include: { materialCategory: true } },
        availability: true,
      },
    });
    return { ok: true as const, organisations };
  } catch {
    return { ok: false as const, organisations: [] };
  }
}

export async function loadImpact() {
  try {
    const [submissions, reports, outcomes, assumptions] = await Promise.all([
      prisma.materialSubmission.count(),
      prisma.environmentalReport.count(),
      prisma.recoveryOutcome.count(),
      prisma.impactAssumption.findMany({ orderBy: { label: "asc" } }),
    ]);
    return { ok: true as const, submissions, reports, outcomes, assumptions };
  } catch {
    return { ok: false as const, submissions: 0, reports: 0, outcomes: 0, assumptions: [] };
  }
}
