export const dynamic = "force-dynamic";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="mx-auto max-w-lg px-4 py-6">
        <a href="/" className="font-serif text-2xl text-forest-deep">GreenLoop</a>
      </header>
      <main id="content" className="mx-auto max-w-lg px-4 pb-16">{children}</main>
    </div>
  );
}
