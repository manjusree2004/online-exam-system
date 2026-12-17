import type { Metadata } from "next";
import { IssueMark, Scene } from "@/components/pictures";
import { Panel } from "@/components/ui";
import { loadScoringDefaults } from "@/server/queries/directory";

export const metadata: Metadata = { title: "Environmental reporting" };

export default async function ReportingPage() {
  const data = await loadScoringDefaults();
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-forest-mid">Pathway B</p>
          <h1 className="mt-2 font-serif text-5xl text-forest-deep">Report what was seen.</h1>
          <p className="mt-3 text-muted">The authority shelf starts empty. No helpline is drawn in.</p>
        </div>
        <Scene name="report" className="h-auto w-full" />
      </div>
      {data.ok ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.issues.map((issue) => (
            <li key={issue.id} className="rounded-3xl border border-line bg-white/80 p-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-ivory"><IssueMark slug={issue.slug} /></span>
              <h2 className="mt-3 font-medium">{issue.name}</h2>
              <p className="text-sm text-muted">{issue.description}</p>
            </li>
          ))}
        </ul>
      ) : <Panel><p className="text-muted">Categories could not be read.</p></Panel>}
    </div>
  );
}
