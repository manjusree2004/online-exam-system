import { BackButton } from "@/components/back-button";
import { Glyph, IssueMark, MaterialMark } from "@/components/pictures";
import type { EvidenceSignal } from "@/server/services/evidence/assess";

type Detail = {
  id: string;
  title: string | null;
  source: string;
  isSample: boolean;
  pathway: string | null;
  statedCategory: string | null;
  sampleNote: string | null;
  assessment: {
    outcome: string;
    observedCount: number;
    signalCount: number;
    flaggedForReview: boolean;
    signals: unknown;
  } | null;
  hashes: { algorithm: string; value: string }[];
};

const signalGlyph = {
  provenance: "shield",
  watermark: "leaf",
  forensic: "research",
  metadata: "gallery",
  duplicate: "steps",
  capture: "camera",
} as const;

export function EvidenceDetail({ record, backHref }: { record: Detail; backHref: string }) {
  const signals = Array.isArray(record.assessment?.signals) ? (record.assessment?.signals as EvidenceSignal[]) : [];
  const category = record.statedCategory ?? "";
  return (
    <article className="space-y-5">
      <BackButton fallback={backHref} />
      <div className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/api/evidence/${record.id}/image`} alt={record.title ?? "Evidence picture"} className="h-64 w-full object-cover" />
        <div className="flex flex-wrap items-center gap-3 p-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-forest">
            {record.pathway === "report" ? <IssueMark slug={category || "illegal-dumping"} /> : <MaterialMark slug={category || "mixed"} />}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-3xl text-forest-deep">{record.title ?? "Evidence"}</h1>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {record.isSample ? <span className="rounded-full bg-ivory px-3 py-1">Sample</span> : null}
              <span className="rounded-full bg-ivory px-3 py-1">{record.source}</span>
              {category ? <span className="rounded-full bg-ivory px-3 py-1">{category}</span> : null}
              {record.assessment ? <span className="rounded-full bg-sage-soft px-3 py-1">{record.assessment.outcome.replaceAll("_", " ")}</span> : null}
              {record.assessment?.flaggedForReview ? <span className="rounded-full bg-clay-soft px-3 py-1 text-clay">Flagged</span> : null}
            </div>
          </div>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {signals.map((signal) => (
          <li key={signal.key} className="rounded-3xl border border-line bg-white p-4">
            <div className="flex items-center gap-2 text-forest">
              <Glyph name={signalGlyph[signal.key as keyof typeof signalGlyph] ?? "shield"} className="h-5 w-5" />
              <h2 className="font-medium">{signal.title}</h2>
            </div>
            <p className="mt-2 text-xs uppercase tracking-wide text-forest-mid">{signal.availability.replaceAll("_", " ")}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {record.hashes.map((hash) => (
          <span key={hash.algorithm} className="rounded-full bg-white px-3 py-1 text-xs text-muted">{hash.algorithm}</span>
        ))}
      </div>
    </article>
  );
}
