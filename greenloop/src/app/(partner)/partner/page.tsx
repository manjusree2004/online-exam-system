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
      <h1 className="font-serif text-4xl text-forest-deep">Partner workspace</h1>
      {membership ? (
        <p className="text-sm text-muted">{membership.organisation.name} is a labelled sample. Area: {membership.organisation.locations[0]?.label ?? "label only"}. Categories: {slugs.join(", ") || "none"}. Unverified.</p>
      ) : (
        <p className="text-sm text-muted">This account is not linked to a sample organisation. Log in as the sample partner to see the matched queue. The items below are still labelled samples.</p>
      )}
      <ul className="grid gap-3">
        {samples.map((record) => {
          const matched = record.statedCategory ? slugs.includes(record.statedCategory) : false;
          return (
            <li key={record.id} className="overflow-hidden rounded-3xl border border-line bg-white/85">
              <a href={`/partner/evidence/${record.id}`} className="grid sm:grid-cols-[10rem_1fr]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/evidence/${record.id}/image`} alt="" className="h-32 w-full object-cover" />
                <div className="p-4">
                  <p className="text-xs text-forest-mid">{matched ? "Matches your categories" : "Outside your categories"}</p>
                  <p className="font-medium text-forest-deep">{record.title}</p>
                  <p className="mt-1 text-sm text-muted">Stated category: {record.statedCategory}. {record.assessment?.outcome.replaceAll("_", " ")}{record.assessment?.flaggedForReview ? " · flagged" : ""}.</p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
