import { MaterialMark, Scene } from "@/components/pictures";
import { prisma } from "@/server/db";
import { listSampleEvidence } from "@/server/services/evidence/queries";

export default async function RecoveryPage() {
  const samples = (await listSampleEvidence()).filter((record) => record.pathway === "recovery");
  const partners = await prisma.organisation.findMany({
    where: { isSample: true },
    include: { categories: { include: { materialCategory: true } }, locations: true },
  });
  return (
    <div className="space-y-5">
      <header className="overflow-hidden rounded-[1.8rem] bg-forest text-ivory">
        <div className="grid items-center gap-4 p-5 sm:grid-cols-[8rem_1fr_auto]">
          <Scene name="recover" className="h-24 w-full" />
          <div>
            <h1 className="font-serif text-4xl">Recovery</h1>
            <p className="mt-1 text-sm text-sage-soft">Sample match by category. No map distance.</p>
          </div>
          <a href="/app/evidence/new" className="rounded-full bg-ivory px-4 py-2 text-center text-sm text-forest">Add a picture</a>
        </div>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {samples.map((record) => {
          const matches = partners.filter((partner) => partner.categories.some((row) => row.materialCategory.slug === record.statedCategory));
          return (
            <li key={record.id} className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/evidence/${record.id}/image`} alt="" className="h-40 w-full object-cover" />
              <div className="space-y-3 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-soft text-forest">
                    <MaterialMark slug={record.statedCategory ?? "mixed"} />
                  </span>
                  <div>
                    <p className="font-medium text-forest-deep">{record.title}</p>
                    <p className="text-xs text-muted">{record.statedCategory} · {record.assessment?.outcome.replaceAll("_", " ")}{record.assessment?.flaggedForReview ? " · flagged" : ""}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {matches.map((partner) => (
                    <span key={partner.id} className="rounded-full bg-ivory px-3 py-1 text-xs text-forest">{partner.name}</span>
                  ))}
                </div>
                <a href={`/app/evidence/${record.id}`} className="inline-flex rounded-full bg-forest px-4 py-2 text-sm text-ivory">Open</a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
