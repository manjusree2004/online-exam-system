import { SiteFooter, SiteHeader } from "@/components/site-header";
import { auth } from "@/server/auth";
import { homeForRole } from "@/server/auth/guards";

export const dynamic = "force-dynamic";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  let href: string | null = null;
  try {
    const session = await auth();
    if (session?.user?.role) href = homeForRole(session.user.role);
  } catch {
    href = null;
  }
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader signedInHref={href} />
      <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">{children}</main>
      <SiteFooter />
    </div>
  );
}
