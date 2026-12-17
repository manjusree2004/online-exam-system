import { Scene } from "@/components/pictures";

export default function CitizenHomePage() {
  return (
    <section className="overflow-hidden rounded-[1.8rem] border border-line bg-white/85">
      <Scene name="empty" className="h-48 w-full" />
      <div className="p-5">
        <h1 className="font-serif text-3xl text-forest-deep">Your evidence</h1>
        <p className="mt-2 text-sm text-muted">Add a gallery picture or take a live still.</p>
        <a href="/app/evidence/new" className="mt-4 inline-block rounded-full bg-forest px-4 py-2 text-sm text-ivory">Add a picture</a>
      </div>
    </section>
  );
}
