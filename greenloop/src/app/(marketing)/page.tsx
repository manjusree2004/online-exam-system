import type { Metadata } from "next";
import { Glyph, Scene } from "@/components/pictures";

export const metadata: Metadata = { title: "Waste recovery and environmental evidence" };

const now = [
  { href: "/register", glyph: "leaf" as const, title: "Join", text: "Citizen or partner" },
  { href: "/how-it-works", glyph: "camera" as const, title: "Capture", text: "Gallery or camera" },
  { href: "/how-it-works", glyph: "shield" as const, title: "Check", text: "Six signals, shown apart" },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-forest-mid">Two pathways</p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.05] text-forest-deep sm:text-6xl">Recover it. Or report it.</h1>
          <p className="mt-4 max-w-md text-lg text-muted">Check the picture first. Each signal stays on its own.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/register" className="rounded-full bg-forest px-5 py-3 text-sm text-ivory">Start</a>
            <a href="/how-it-works" className="rounded-full border border-line bg-white/70 px-5 py-3 text-sm text-forest">See the steps</a>
          </div>
        </div>
        <Scene name="hero" className="h-auto w-full" />
      </section>
      <section className="grid gap-4 md:grid-cols-2" aria-label="Pathways">
        <a href="/waste-recovery" className="overflow-hidden rounded-[2rem] bg-forest text-ivory">
          <Scene name="recover" className="h-44 w-full" />
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.14em] text-sage-soft">Pathway A</p>
            <h2 className="mt-2 font-serif text-3xl">Waste recovery</h2>
            <p className="mt-2 text-sage-soft">Passport, score factors, partners.</p>
          </div>
        </a>
        <a href="/environmental-reporting" className="overflow-hidden rounded-[2rem] border border-line bg-white/80">
          <Scene name="report" className="h-44 w-full" />
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.14em] text-forest-mid">Pathway B</p>
            <h2 className="mt-2 font-serif text-3xl text-forest-deep">Environmental reporting</h2>
            <p className="mt-2 text-muted">Issue, reasons, a complaint you can copy.</p>
          </div>
        </a>
      </section>
      <section className="grid gap-3 sm:grid-cols-3">
        {now.map((item) => (
          <a key={item.title} href={item.href} className="flex items-center gap-3 rounded-3xl border border-line bg-white/75 p-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-forest"><Glyph name={item.glyph} /></span>
            <span><span className="block font-medium text-forest-deep">{item.title}</span><span className="text-sm text-muted">{item.text}</span></span>
          </a>
        ))}
      </section>
    </div>
  );
}
