import { IssueMark, Scene } from "@/components/pictures";
import { listSampleEvidence } from "@/server/services/evidence/queries";

export default async function ReportsPage() {
  const samples = (await listSampleEvidence()).filter((record) => record.pathway === "report");
  return (
    <div className="space-y-5">
      <header className="overflow-hidden rounded-[1.8rem] border border-line bg-white">
        <div className="grid items-center gap-4 p-5 sm:grid-cols-[8rem_1fr]">
          <Scene name="report" className="h-24 w-full" />
          <div>
            <h1 className="font-serif text-4xl text-forest-deep">Reports</h1>
            <p className="mt-1 text-sm text-muted">Sample reports only. No helpline is listed.</p>
          </div>
        </div>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {samples.map((record) => (
          <li key={record.id} className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/evidence/${record.id}/image`} alt="" className="h-40 w-full object-cover" />
            <div className="space-y-3 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-clay-soft text-clay">
                  <IssueMark slug={record.statedCategory ?? "illegal-dumping"} />
                </span>
                <div>
                  <p className="font-medium text-forest-deep">{record.title}</p>
                  <p className="text-xs text-muted">{record.statedCategory} · sample draft</p>
                </div>
              </div>
              <a href={`/app/evidence/${record.id}`} className="inline-flex rounded-full bg-forest px-4 py-2 text-sm text-ivory">Open</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
