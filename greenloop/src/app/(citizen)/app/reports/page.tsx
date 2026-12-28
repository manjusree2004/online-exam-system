import { listSampleEvidence } from "@/server/services/evidence/queries";

export default async function ReportsPage() {
  const samples = (await listSampleEvidence()).filter((record) => record.pathway === "report");
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-4xl text-forest-deep">Report samples</h1>
      <p className="text-sm text-muted">These are labelled sample reports. No authority received them, and no helpline is listed.</p>
      <ul className="grid gap-3">
        {samples.map((record) => (
          <li key={record.id} className="rounded-3xl border border-line bg-white/85 p-4">
            <a href={`/app/evidence/${record.id}`} className="font-medium text-forest-deep">{record.title}</a>
            <p className="mt-1 text-sm text-muted">Stated issue: {record.statedCategory}. Status: sample draft. {record.assessment?.outcome.replaceAll("_", " ")}.</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
