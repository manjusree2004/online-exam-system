/* Plain links keep the public pages free of the client runtime. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { Glyph, type GlyphName } from "@/components/pictures";

const links: { href: string; label: string; glyph: GlyphName }[] = [
  { href: "/waste-recovery", label: "Recover", glyph: "recover" },
  { href: "/environmental-reporting", label: "Report", glyph: "report" },
  { href: "/how-it-works", label: "Steps", glyph: "steps" },
  { href: "/partners", label: "Partners", glyph: "partners" },
  { href: "/impact", label: "Impact", glyph: "impact" },
  { href: "/about", label: "About", glyph: "leaf" },
  { href: "/research", label: "Research", glyph: "research" },
];

export function SiteHeader({ signedInHref }: { signedInHref?: string | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-serif text-2xl text-forest-deep">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-ivory"><Glyph name="leaf" /></span>
          GreenLoop
        </a>
        <nav aria-label="Primary" className="order-3 flex w-full gap-1 overflow-x-auto md:order-none md:w-auto">
          {links.map((link) => (
            <a key={link.href} href={link.href} data-nav className="nav-link flex min-w-[4.5rem] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs font-medium text-forest">
              <Glyph name={link.glyph} className="h-6 w-6" />
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {signedInHref ? (
            <a href={signedInHref} className="rounded-full bg-forest px-4 py-2 text-sm text-ivory">Workspace</a>
          ) : (
            <>
              <a href="/login" className="rounded-full px-3 py-2 text-sm text-forest">Log in</a>
              <a href="/register" className="rounded-full bg-forest px-4 py-2 text-sm text-ivory">Start</a>
            </>
          )}
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: "document.querySelectorAll('[data-nav]').forEach(function(a){if(a.getAttribute('href')===location.pathname){a.classList.add('is-current');a.setAttribute('aria-current','page');}});" }} />
    </header>
  );
}

export function SiteFooter() {
  const notes = [["leaf", "Originals stay private"], ["shield", "Each signal is shown alone"], ["partners", "Samples are labelled"], ["report", "No invented helpline"]] as const;
  return (
    <footer className="mt-auto border-t border-line">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-8 sm:px-6 md:grid-cols-4">
        {notes.map(([glyph, label]) => (
          <li key={label} className="flex items-center gap-2 text-sm text-forest"><Glyph name={glyph} className="h-5 w-5" />{label}</li>
        ))}
      </ul>
    </footer>
  );
}
