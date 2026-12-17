import type { Metadata } from "next";
import { MaterialMark, Scene } from "@/components/pictures";
import { Panel } from "@/components/ui";
import { loadScoringDefaults } from "@/server/queries/directory";

export const metadata: Metadata = { title: "Waste recovery" };

export default async function WasteRecoveryPage() {
  const data = await loadScoringDefaults();
  const weights = data.ok && data.weights?.value && typeof data.weights.value === "object" ? (data.weights.value as Record<string, number>) : null;
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-forest-mid">Pathway A</p>
          <h1 className="mt-2 font-serif text-5xl text-forest-deep">A passport you can see.</h1>
          <p className="mt-3 text-muted">Five weights. No score is calculated for a photo in this slice.</p>
        </div>
        <Scene name="recover" className="h-auto w-full rounded-[2rem]" />
      </div>
      {weights ? (
        <ul className="space-y-3 rounded-[2rem] border border-line bg-white/80 p-6">
          {Object.entries(weights).map(([key, value]) => (
            <li key={key}>
              <div className="mb-1 flex justify-between text-sm"><span>{key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)}</span><span>{value}</span></div>
              <div className="h-2 rounded-full bg-sage-soft"><div className="h-full rounded-full bg-forest" style={{ width: `${(Number(value) / 25) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      ) : <Panel><p className="text-muted">Weights stay in the database and could not be read.</p></Panel>}
      {data.ok ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.materials.map((material) => (
            <li key={material.id} className="rounded-3xl border border-line bg-white/80 p-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-forest"><MaterialMark slug={material.slug} /></span>
              <h2 className="mt-3 font-medium">{material.name}</h2>
              <p className="text-sm text-muted">Recover {material.recoverabilityDefault}/25 · Repair {material.repairReuseDefault}/20 · Recycle {material.recyclingSuitabilityDefault}/15</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
