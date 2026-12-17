import { AppFrame } from "@/components/app-frame";
import { requireRole } from "@/server/auth/guards";

export const dynamic = "force-dynamic";

export default async function PartnerLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["partner"]);
  return <AppFrame title="Partner workspace" nav={[{ href: "/partner", label: "Home" }]}>{children}</AppFrame>;
}
