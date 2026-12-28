"use client";

import { usePathname } from "next/navigation";
import { Glyph, type GlyphName } from "@/components/pictures";

const icons: Record<string, GlyphName> = {
  "/app": "gallery",
  "/app/evidence/new": "camera",
  "/app/recovery": "recover",
  "/app/reports": "report",
  "/partner": "partners",
  "/admin": "shield",
};

export function WorkspaceNav({ nav }: { nav: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Workspace" className="flex gap-2 overflow-x-auto md:flex-col">
      {nav.map((item) => {
        const current = pathname === item.href || (item.href !== "/app" && item.href !== "/partner" && pathname.startsWith(item.href));
        const evidenceOpen = (item.href === "/app" && pathname.startsWith("/app/evidence/") && pathname !== "/app/evidence/new")
          || (item.href === "/partner" && pathname.startsWith("/partner/evidence/"));
        const active = current || evidenceOpen;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-w-[5.5rem] flex-col items-center gap-1 rounded-2xl px-3 py-3 text-xs font-medium md:flex-row md:text-sm ${active ? "bg-forest text-ivory" : "bg-white text-forest"}`}
          >
            <Glyph name={icons[item.href] ?? "leaf"} className="h-5 w-5" />
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
