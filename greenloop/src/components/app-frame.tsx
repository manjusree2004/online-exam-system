/* eslint-disable @next/next/no-html-link-for-pages */
import { signOutAction } from "@/server/actions";
import { Glyph, type GlyphName } from "@/components/pictures";

const icons: Record<string, GlyphName> = {
  "/app": "gallery",
  "/app/evidence/new": "camera",
  "/app/recovery": "recover",
  "/app/reports": "report",
  "/partner": "partners",
  "/admin": "shield",
  "/admin/evidence": "gallery",
};

export function AppFrame({ title, nav, children }: { title: string; nav: { href: string; label: string }[]; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-line bg-ivory">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-2 font-serif text-2xl text-forest-deep">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-ivory"><Glyph name="leaf" /></span>
            GreenLoop
          </a>
          <p className="hidden text-sm text-muted sm:block">{title}</p>
          <form action={signOutAction}><button type="submit" className="rounded-full border border-line px-3 py-1.5 text-sm">Sign out</button></form>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-[11rem_1fr]">
        <nav aria-label="Workspace" className="flex gap-2 overflow-x-auto md:flex-col">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="flex min-w-24 flex-col items-center gap-1 rounded-2xl bg-white/80 px-3 py-3 text-xs font-medium text-forest md:flex-row md:text-sm">
              <Glyph name={icons[item.href] ?? "leaf"} className="h-5 w-5" />
              {item.label}
            </a>
          ))}
        </nav>
        <main id="content">{children}</main>
      </div>
    </div>
  );
}
