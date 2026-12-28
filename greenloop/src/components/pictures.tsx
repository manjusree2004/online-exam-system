import type { ReactNode } from "react";

const glyphPaths: Record<string, ReactNode> = {
  recover: (<><path d="M12 19a7 7 0 1 1 2-4" /><path d="M12 15V8" /><path d="M9.5 10.5 12 8l2.5 2.5" /></>),
  report: (<><path d="M12 21s-6-4.4-6-9a6 6 0 1 1 12 0c0 4.6-6 9-6 9z" /><circle cx="12" cy="12" r="2" /></>),
  steps: (<><circle cx="6" cy="7" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="18" cy="17" r="2" /><path d="M8 8.2 10.2 10.4M14 13.6 16 15.6" /></>),
  partners: (<><circle cx="8" cy="9" r="2.2" /><circle cx="16" cy="9" r="2.2" /><path d="M4.5 18c.6-2.4 2.2-3.5 3.5-3.5s2.9 1.1 3.5 3.5" /><path d="M12.5 18c.6-2.4 2.2-3.5 3.5-3.5s2.9 1.1 3.5 3.5" /></>),
  impact: (<><path d="M5 19V11" /><path d="M10 19V7" /><path d="M15 19v-5" /><path d="M20 19V5" /></>),
  camera: (<><path d="M4 8h3l1.5-2h7L17 8h3v10H4z" /><circle cx="12" cy="13" r="3" /></>),
  gallery: (<><rect x="4" y="5" width="16" height="14" rx="2" /><path d="m4 15 4.5-4 3 3 2.5-2L20 16" /></>),
  shield: (<><path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6z" /><path d="m9 12 2 2 4-4" /></>),
  leaf: (<><path d="M5 19C5 11 11 5 19 5 19 13 13 19 5 19z" /><path d="M9 15c2-2 4-5 6-8" /></>),
  research: (<><path d="M6 4h8l4 4v12H6z" /><path d="M14 4v4h4" /><path d="M9 12h6M9 16h4" /></>),
};

export type GlyphName = keyof typeof glyphPaths;

export function Glyph({ name, className = "h-6 w-6" }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {glyphPaths[name]}
    </svg>
  );
}

export function Scene({ name, className = "" }: { name: "hero" | "recover" | "report" | "partners" | "impact" | "about" | "empty"; className?: string }) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      {name === "hero" ? <Hero /> : null}
      {name === "recover" ? <Recover /> : null}
      {name === "report" ? <Report /> : null}
      {name === "partners" ? <Partners /> : null}
      {name === "impact" ? <Impact /> : null}
      {name === "about" ? <About /> : null}
      {name === "empty" ? <Empty /> : null}
    </svg>
  );
}

function Hero() {
  return (<><rect width="320" height="220" rx="28" fill="#f7f3eb" /><path d="M0 168c40-28 70-18 110-28s70 8 110-8 70 6 100 18v70H0z" fill="#14362b" /><circle cx="250" cy="48" r="18" fill="#8a4632" /><path d="M78 150c-8-28 6-52 28-62 18 14 22 36 14 54" fill="#8aa392" /><rect x="150" y="78" width="78" height="58" rx="10" fill="#fff" stroke="#14362b" strokeWidth="3" /><circle cx="189" cy="107" r="12" fill="none" stroke="#14362b" strokeWidth="3" /></>);
}
function Recover() {
  return (<><rect width="320" height="220" rx="28" fill="#14362b" /><circle cx="160" cy="110" r="68" fill="none" stroke="#8aa392" strokeWidth="10" /><rect x="132" y="92" width="22" height="36" rx="4" fill="#d7e3d8" /><rect x="158" y="100" width="22" height="28" rx="4" fill="#f3e4dc" /><rect x="184" y="88" width="18" height="40" rx="9" fill="#8aa392" /></>);
}
function Report() {
  return (<><rect width="320" height="220" rx="28" fill="#efe6d6" /><path d="M40 160c40-20 70-50 90-50s40 30 70 30 50-24 80-10v50H40z" fill="#1e4a3a" /><path d="M150 150c0-36 18-58 40-58s40 22 40 58" fill="#14362b" /><circle cx="190" cy="92" r="10" fill="#f7f3eb" /></>);
}
function Partners() {
  return (<><rect width="320" height="220" rx="28" fill="#f7f3eb" /><rect x="48" y="120" width="224" height="18" rx="8" fill="#14362b" /><circle cx="110" cy="88" r="22" fill="#8aa392" /><circle cx="160" cy="78" r="26" fill="#1e4a3a" /><circle cx="214" cy="90" r="20" fill="#8a4632" /></>);
}
function Impact() {
  return (<><rect width="320" height="220" rx="28" fill="#0c241c" /><rect x="58" y="120" width="36" height="50" rx="8" fill="#1e4a3a" /><rect x="110" y="86" width="36" height="84" rx="8" fill="#8aa392" /><rect x="162" y="104" width="36" height="66" rx="8" fill="#d7e3d8" /><rect x="214" y="58" width="36" height="112" rx="8" fill="#f3e4dc" /></>);
}
function About() {
  return (<><rect width="320" height="220" rx="28" fill="#efe6d6" /><circle cx="160" cy="110" r="62" fill="#14362b" /><path d="M132 128c8-36 22-52 40-54 6 22 2 40-10 54" fill="#8aa392" /></>);
}
function Empty() {
  return (<><rect width="320" height="220" rx="28" fill="#f7f3eb" /><rect x="96" y="48" width="128" height="96" rx="16" fill="#fff" stroke="#14362b" strokeWidth="3" /><circle cx="126" cy="78" r="6" fill="#8a4632" /></>);
}

const materialShapes: Record<string, ReactNode> = {
  glass: <path d="M9 4h6l-1 7a4 4 0 0 1-4 0zM8 18h8" />,
  metal: <path d="M7 8h10l-1 10H8zM9 8V5h6v3" />,
  paper: <path d="M8 4h6l4 4v12H8zM14 4v4h4" />,
  plastic: <path d="M9 3h6l1 5-2 2v9H10V10L8 8z" />,
  textile: <path d="M6 8c2-3 4-3 6 0s4 3 6 0v10H6z" />,
  wood: <path d="M7 5h10v14H7zM7 9h10M7 13h10" />,
  "e-waste": <path d="M5 7h14v10H5zM9 17v2M15 17v2" />,
  organic: <path d="M12 20C8 14 6 10 8 6c4 1 6 4 4 8 3-1 6-1 8 2-4 1-6 2-8 4z" />,
  mixed: <path d="M5 8h6v6H5zM13 5h6v6h-6zM9 13h6v6H9z" />,
};

export function MaterialMark({ slug, className = "h-8 w-8" }: { slug: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{materialShapes[slug] ?? materialShapes.mixed}</svg>;
}

const issueShapes: Record<string, ReactNode> = {
  "illegal-dumping": <path d="M6 8h12l-1 11H7zM9 8V6h6v2" />,
  "water-pollution": <path d="M4 14c2 2 4 2 6 0s4-2 6 0 4 2 6 0" />,
  "blocked-drain": <path d="M5 16h14M8 16V8h8v8" />,
  "open-burning": <path d="M12 20c-4-2-5-6-2-9 1 2 2 2 3 1-1-3 2-6 5-6-1 4 2 5 2 8 0 3-3 6-8 6z" />,
  "tree-cutting": <path d="M12 21V10M8 14l4-8 4 8M6 14h12" />,
  "construction-debris": <path d="M4 18h16M7 18l3-12h4l3 12" />,
  "hazardous-waste": <path d="M12 4 4 19h16zM12 10v4" />,
};

export function IssueMark({ slug, className = "h-8 w-8" }: { slug: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{issueShapes[slug] ?? issueShapes["illegal-dumping"]}</svg>;
}
