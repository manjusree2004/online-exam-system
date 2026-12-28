import { listEvidenceForUser, listSampleEvidence } from "@/server/services/evidence/queries";
import { auth } from "@/server/auth";

export default async function CitizenHomePage() {
  const session = await auth();
  const own = session?.user?.id ? (await listEvidenceForUser(session.user.id)).filter((record) => !record.isSample) : [];
  const samples = await listSampleEvidence();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl text-forest-deep">Your evidence</h1>
        <p className="mt-2 text-sm text-muted">Open a sample item to see each signal on its own. Add a gallery picture or a live still when you want your own record.</p>
        <a href="/app/evidence/new" className="mt-4 inline-block rounded-full bg-forest px-4 py-2 text-sm text-ivory">Add a picture</a>
      </header>
      <EvidenceGrid title="Your uploads" records={own} empty="No uploads from this account yet." hrefPrefix="/app/evidence" />
      <EvidenceGrid title="Sample testing items" records={samples} empty="Sample items are not seeded." hrefPrefix="/app/evidence" />
    </div>
  );
}

function EvidenceGrid({
  title,
  records,
  empty,
  hrefPrefix,
}: {
  title: string;
  records: { id: string; title: string | null; source: string; isSample: boolean; assessment: { outcome: string; flaggedForReview: boolean } | null }[];
  empty: string;
  hrefPrefix: string;
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-forest-deep">{title}</h2>
      {records.length === 0 ? <p className="mt-2 text-sm text-muted">{empty}</p> : (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {records.map((record) => (
            <li key={record.id} className="overflow-hidden rounded-3xl border border-line bg-white/85">
              <a href={`${hrefPrefix}/${record.id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/evidence/${record.id}/image`} alt="" className="h-36 w-full object-cover" />
                <div className="p-4">
                  {record.isSample ? <p className="text-xs text-forest-mid">Sample</p> : null}
                  <p className="font-medium text-forest-deep">{record.title ?? "Evidence"}</p>
                  <p className="mt-1 text-sm text-muted">{record.source} · {record.assessment?.outcome.replaceAll("_", " ") ?? "no assessment"}{record.assessment?.flaggedForReview ? " · flagged" : ""}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
