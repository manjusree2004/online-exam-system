import { Scene } from "@/components/pictures";

export default function RecoveryPage() {
  return (
    <section className="overflow-hidden rounded-[1.8rem] border border-line bg-white/85">
      <Scene name="recover" className="h-48 w-full" />
      <div className="p-5"><h1 className="font-serif text-3xl text-forest-deep">Recovery is waiting</h1></div>
    </section>
  );
}
