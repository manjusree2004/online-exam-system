import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { seedSamples } from "./seed-samples";

const prisma = new PrismaClient();

const materials = [
  ["glass", "Glass", 20, 12, 14],
  ["metal", "Metal", 22, 10, 14],
  ["paper", "Paper", 12, 6, 12],
  ["plastic", "Plastic", 14, 8, 13],
  ["textile", "Textile", 16, 14, 8],
  ["wood", "Wood", 18, 16, 8],
  ["e-waste", "E-waste", 15, 10, 12],
  ["organic", "Organic", 8, 2, 6],
  ["mixed", "Mixed", 8, 4, 6],
] as const;

const issues = [
  ["illegal-dumping", "Illegal dumping", "Waste left in a public place."],
  ["water-pollution", "Water pollution", "A visible discharge or floating waste."],
  ["blocked-drain", "Blocked drain", "A drain that is not taking water."],
  ["open-burning", "Open burning", "Waste being burned in the open."],
  ["tree-cutting", "Tree cutting", "A tree being cut without an obvious permit."],
  ["construction-debris", "Construction debris", "Building waste left outside a site."],
  ["hazardous-waste", "Hazardous waste", "A container or spill that looks hazardous."],
] as const;

const partners = [
  ["Sample North Collective", "A labelled sample. Not a real service.", ["glass", "metal"], "North district label only"],
  ["Sample River Desk", "A labelled sample. Not a real service.", ["plastic", "paper"], "River ward label only"],
  ["Sample Textile Bench", "A labelled sample. Not a real service.", ["textile", "mixed"], "Market area label only"],
] as const;

async function main() {
  for (const [slug, name, recoverabilityDefault, repairReuseDefault, recyclingSuitabilityDefault] of materials) {
    await prisma.materialCategory.upsert({
      where: { slug },
      update: { name, recoverabilityDefault, repairReuseDefault, recyclingSuitabilityDefault },
      create: { slug, name, recoverabilityDefault, repairReuseDefault, recyclingSuitabilityDefault },
    });
  }
  for (const [slug, name, description] of issues) {
    await prisma.issueCategory.upsert({
      where: { slug },
      update: { name, description },
      create: { slug, name, description },
    });
  }
  await prisma.systemSetting.upsert({
    where: { key: "recovery_weights" },
    update: {},
    create: {
      key: "recovery_weights",
      value: {
        materialRecoverability: 25,
        visibleCondition: 25,
        repairReusePotential: 20,
        recyclingSuitability: 15,
        partnerAvailability: 15,
      },
    },
  });
  await prisma.systemSetting.upsert({
    where: { key: "condition_bands" },
    update: {},
    create: {
      key: "condition_bands",
      value: { excellent: 25, good: 20, repairable: 15, damaged: 10, severely_damaged: 5, unusable_or_contaminated: 0 },
    },
  });
  const assumptions: [string, number, string][] = [
    ["Glass, kilograms per item", 0.3, "Planning figure for one glass item. Not a measured diversion."],
    ["Plastic, kilograms per item", 0.05, "Planning figure for one plastic item. Not a measured diversion."],
    ["Paper, kilograms per item", 0.08, "Planning figure for one paper item. Not a measured diversion."],
  ];
  for (const [label, value, description] of assumptions) {
    await prisma.impactAssumption.upsert({
      where: { label },
      update: { value: Number(value), unit: "kg", description },
      create: { label, value: Number(value), unit: "kg", description },
    });
  }
  for (const [name, description, slugs, label] of partners) {
    const organisation = await prisma.organisation.upsert({
      where: { name },
      update: { description, isSample: true },
      create: { name, description, isSample: true },
    });
    await prisma.partnerVerification.deleteMany({ where: { organisationId: organisation.id } });
    await prisma.partnerVerification.create({ data: { organisationId: organisation.id, status: "unverified" } });
    await prisma.partnerLocation.deleteMany({ where: { organisationId: organisation.id } });
    await prisma.partnerLocation.create({ data: { organisationId: organisation.id, label } });
    await prisma.partnerAvailability.upsert({
      where: { organisationId: organisation.id },
      update: { capacityNote: "Sample note. No capacity is claimed." },
      create: { organisationId: organisation.id, capacityNote: "Sample note. No capacity is claimed." },
    });
    await prisma.partnerMaterialCategory.deleteMany({ where: { organisationId: organisation.id } });
    for (const slug of slugs) {
      const category = await prisma.materialCategory.findUnique({ where: { slug } });
      if (!category) continue;
      await prisma.partnerMaterialCategory.create({ data: { organisationId: organisation.id, materialCategoryId: category.id } });
    }
  }
  await seedSamples(prisma);
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { role: "admin", passwordHash, name: "GreenLoop admin" },
      create: { email: adminEmail, role: "admin", passwordHash, name: "GreenLoop admin", profile: { create: { displayName: "GreenLoop admin" } } },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
