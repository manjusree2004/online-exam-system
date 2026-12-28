import type { Metadata } from "next";
import { Scene } from "@/components/pictures";
import { Panel } from "@/components/ui";
import { loadImpact } from "@/server/queries/directory";

export const metadata: Metadata = { title: "Impact" };

export default async function ImpactPage() {
  const data = await loadImpact();
  const max = data.ok ? Math.max(...data.assumptions.map((item) => item.value), 1) : 1;
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-5xl text-forest-deep">Counts, then estimates.</h1>
          <p className="mt-3 text-muted">The bars are planning figures, not measured diversion.</p>
        </div>
        <Scene name="impact" className="h-auto w-full" />
      </div>
      {!data.ok ? <Panel><p className="text-muted">Figures could not be read.</p></Panel> : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Panel><p className="font-serif text-5xl text-forest-deep">{data.submissions}</p><p className="text-sm text-muted">Submissions</p></Panel>
            <Panel><p className="font-serif text-5xl text-forest-deep">{data.reports}</p><p className="text-sm text-muted">Reports</p></Panel>
            <Panel><p className="font-serif text-5xl text-forest-deep">{data.outcomes}</p><p className="text-sm text-muted">Outcomes</p></Panel>
          </div>
          <ul className="space-y-3">
            {data.assumptions.map((item) => (
              <li key={item.id} className="grid items-center gap-3 rounded-3xl border border-line bg-white/80 p-4 sm:grid-cols-[14rem_1fr_5rem]">
                <p className="text-sm">{item.label.replace(", kilograms per item", "")}</p>
                <div className="h-3 rounded-full bg-sage-soft"><div className="h-full rounded-full bg-forest" style={{ width: `${(item.value / max) * 100}%` }} /></div>
                <p className="text-right text-sm">{item.value} {item.unit}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
