export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-3xl border border-line bg-white/70 p-6 shadow-sm ${className}`}>{children}</section>;
}
