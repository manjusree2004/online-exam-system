import type { Metadata } from "next";
import { Scene } from "@/components/pictures";
import { Panel } from "@/components/ui";
import { loadPartners } from "@/server/queries/directory";

export const metadata: Metadata = { title: "Partners" };

export default async function PartnersPage() {
  const data = await loadPartners();
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-5xl text-forest-deep">Partners, pictured as samples.</h1>
          <p className="mt-3 text-muted">No phone. No street. Unverified stays labelled unverified.</p>
        </div>
        <Scene name="partners" className="h-auto w-full" />
      </div>
      {!data.ok ? <Panel><p className="text-muted">The directory could not be read.</p></Panel> : (
        <ul className="grid gap-4 lg:grid-cols-3">
          {data.organisations.map((organisation) => (
            <li key={organisation.id} className="overflow-hidden rounded-[1.7rem] border border-line bg-white/85">
              <div className="bg-forest p-4 text-ivory">
                <p className="text-xs uppercase tracking-[0.14em] text-sage-soft">{organisation.isSample ? "Sample" : "Organisation"} · {organisation.verifications[0]?.status ?? "unverified"}</p>
                <h2 className="font-serif text-2xl">{organisation.name.replace("Sample ", "")}</h2>
              </div>
              <div className="space-y-3 p-4">
                <p className="text-sm text-muted">{organisation.isSample ? "Not a real service." : organisation.locations[0]?.label}</p>
                <ul className="flex flex-wrap gap-2">
                  {organisation.categories.map((item) => <li key={item.id} className="rounded-full bg-sage-soft px-3 py-1 text-xs">{item.materialCategory.name}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
