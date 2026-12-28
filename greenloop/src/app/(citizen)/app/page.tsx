import { Scene } from "@/components/pictures";
import { listEvidenceForUser, listSampleEvidence } from "@/server/services/evidence/queries";
import { auth } from "@/server/auth";

export default async function CitizenHomePage() {
  const session = await auth();
  const own = session?.user?.id ? (await listEvidenceForUser(session.user.id)).filter((record) => !record.isSample) : [];
  const samples = await listSampleEvidence();
  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-[1.8rem] bg-forest text-ivory">
        <div className="grid items-center gap-4 p-5 sm:grid-cols-[8rem_1fr_auto]">
          <Scene name="empty" className="h-24 w-full rounded-2xl" />
          <div>
            <h1 className="font-serif text-4xl">Evidence</h1>
            <p className="mt-1 text-sm text-sage-soft">Open a picture. Each signal stays on its own.</p>
          </div>
          <a href="/app/evidence/new" className="rounded-full bg-ivory px-4 py-2 text-center text-sm text-forest">Add a picture</a>
        </div>
      </header>
      <EvidenceGrid title="Your uploads" records={own} empty="No uploads yet." hrefPrefix="/app/evidence" />
      <EvidenceGrid title="Samples" records={samples} empty="No samples." hrefPrefix="/app/evidence" />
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
  records: { id: string; title: string | null; source: string; assessment: { outcome: string; flaggedForReview: boolean } | null }[];
  empty: string;
  hrefPrefix: string;
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-forest-deep">{title}</h2>
      {records.length === 0 ? <p className="mt-2 text-sm text-muted">{empty}</p> : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {records.map((record) => (
            <li key={record.id} className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/evidence/${record.id}/image`} alt="" className="h-36 w-full object-cover" />
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium text-forest-deep">{record.title ?? "Evidence"}</p>
                  <p className="text-xs text-muted">{record.source}{record.assessment?.flaggedForReview ? " · flagged" : ""}</p>
                </div>
                <a href={`${hrefPrefix}/${record.id}`} className="rounded-full bg-forest px-4 py-2 text-sm text-ivory">Open</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
