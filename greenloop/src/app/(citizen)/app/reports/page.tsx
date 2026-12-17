import { Scene } from "@/components/pictures";

export default function ReportsPage() {
  return (
    <section className="overflow-hidden rounded-[1.8rem] border border-line bg-white/85">
      <Scene name="report" className="h-48 w-full" />
      <div className="p-5"><h1 className="font-serif text-3xl text-forest-deep">No reports yet</h1></div>
    </section>
  );
}
