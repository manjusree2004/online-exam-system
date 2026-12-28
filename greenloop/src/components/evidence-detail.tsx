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
    explanation: string;
    observedCount: number;
    signalCount: number;
    flaggedForReview: boolean;
    signals: unknown;
  } | null;
  hashes: { algorithm: string; value: string }[];
};

export function EvidenceDetail({ record }: { record: Detail }) {
  const signals = Array.isArray(record.assessment?.signals) ? (record.assessment?.signals as EvidenceSignal[]) : [];
  return (
    <article className="space-y-5">
      <div className="overflow-hidden rounded-[1.6rem] border border-line bg-white/85">
        {/* Private evidence is served only through the signed-in image route. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/api/evidence/${record.id}/image`} alt={record.title ?? "Evidence picture"} className="h-64 w-full object-cover" />
        <div className="space-y-2 p-5">
          {record.isSample ? <p className="text-xs uppercase tracking-wide text-forest-mid">Sample testing item</p> : null}
          <h1 className="font-serif text-3xl text-forest-deep">{record.title ?? "Evidence"}</h1>
          <p className="text-sm text-muted">Source: {record.source}. {record.pathway ? `Pathway: ${record.pathway}.` : ""} {record.statedCategory ? `Stated category: ${record.statedCategory}.` : ""}</p>
          {record.sampleNote ? <p className="text-sm">{record.sampleNote}</p> : null}
          {record.assessment ? (
            <p className="text-sm">Outcome: {record.assessment.outcome.replaceAll("_", " ")}. {record.assessment.observedCount} of {record.assessment.signalCount} signals observed. {record.assessment.flaggedForReview ? "Flagged for review." : "Not flagged."}</p>
          ) : null}
        </div>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {signals.map((signal) => (
          <li key={signal.key} className="rounded-3xl border border-line bg-white/80 p-4">
            <p className="text-xs uppercase tracking-wide text-forest-mid">{signal.availability}</p>
            <h2 className="mt-1 font-medium text-forest-deep">{signal.title}</h2>
            <p className="mt-1 text-sm text-muted">{signal.summary}</p>
          </li>
        ))}
      </ul>
      <ul className="rounded-3xl border border-line bg-white/80 p-4 text-sm">
        {record.hashes.map((hash) => (
          <li key={hash.algorithm}>{hash.algorithm}: {hash.value}</li>
        ))}
      </ul>
    </article>
  );
}
