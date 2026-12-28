import { prisma } from "@/server/db";
import { listSampleEvidence } from "@/server/services/evidence/queries";

export default async function RecoveryPage() {
  const samples = (await listSampleEvidence()).filter((record) => record.pathway === "recovery");
  const partners = await prisma.organisation.findMany({
    where: { isSample: true },
    include: { categories: { include: { materialCategory: true } }, locations: true, verifications: true },
  });
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-4xl text-forest-deep">Recovery samples</h1>
      <p className="text-sm text-muted">Each item names a stated sample category. The partner match uses that category only. No distance is shown, because the sample partners have no coordinates. Classification stays awaiting a model.</p>
      <ul className="grid gap-3">
        {samples.map((record) => {
          const matches = partners.filter((partner) => partner.categories.some((row) => row.materialCategory.slug === record.statedCategory));
          return (
            <li key={record.id} className="rounded-3xl border border-line bg-white/85 p-4">
              <a href={`/app/evidence/${record.id}`} className="font-medium text-forest-deep">{record.title}</a>
              <p className="mt-1 text-sm text-muted">Stated category: {record.statedCategory}. Outcome: {record.assessment?.outcome.replaceAll("_", " ")}.</p>
              <p className="mt-2 text-sm">{matches.length ? matches.map((partner) => `${partner.name} (${partner.locations[0]?.label ?? "area label only"}, unverified)`).join("; ") : "No sample partner lists this category."}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
