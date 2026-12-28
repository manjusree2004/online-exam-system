import { MaterialMark, Scene } from "@/components/pictures";
import { auth } from "@/server/auth";
import { prisma } from "@/server/db";
import { listSampleEvidence } from "@/server/services/evidence/queries";

export default async function PartnerHomePage() {
  const session = await auth();
  const membership = session?.user?.id
    ? await prisma.organisationMember.findFirst({
        where: { userId: session.user.id },
        include: { organisation: { include: { categories: { include: { materialCategory: true } }, locations: true } } },
      })
    : null;
  const samples = (await listSampleEvidence()).filter((record) => record.pathway === "recovery");
  const slugs = membership?.organisation.categories.map((row) => row.materialCategory.slug) ?? [];
  return (
    <div className="space-y-5">
      <header className="overflow-hidden rounded-[1.8rem] bg-forest text-ivory">
        <div className="grid items-center gap-4 p-5 sm:grid-cols-[8rem_1fr]">
          <Scene name="partners" className="h-24 w-full rounded-2xl" />
          <div>
            <h1 className="font-serif text-4xl">{membership?.organisation.name ?? "Partner"}</h1>
            <p className="mt-1 text-sm text-sage-soft">{membership ? `${membership.organisation.locations[0]?.label ?? "Area label"} · sample · unverified` : "No sample organisation is linked."}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {slugs.map((slug) => (
                <span key={slug} className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1 text-xs text-forest">
                  <MaterialMark slug={slug} className="h-4 w-4" />
                  {slug}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {samples.map((record) => {
          const matched = record.statedCategory ? slugs.includes(record.statedCategory) : false;
          return (
            <li key={record.id} className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/evidence/${record.id}/image`} alt="" className="h-40 w-full object-cover" />
              <div className="space-y-3 p-4">
                <p className={`inline-flex rounded-full px-3 py-1 text-xs ${matched ? "bg-sage-soft text-forest" : "bg-ivory text-muted"}`}>{matched ? "Match" : "Other category"}</p>
                <div className="flex items-center gap-3">
                  <MaterialMark slug={record.statedCategory ?? "mixed"} className="h-8 w-8 text-forest" />
                  <div>
                    <p className="font-medium text-forest-deep">{record.title}</p>
                    <p className="text-xs text-muted">{record.statedCategory}{record.assessment?.flaggedForReview ? " · flagged" : ""}</p>
                  </div>
                </div>
                <a href={`/partner/evidence/${record.id}`} className="inline-flex rounded-full bg-forest px-4 py-2 text-sm text-ivory">Open</a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
