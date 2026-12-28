import { AppFrame } from "@/components/app-frame";
import { requireRole } from "@/server/auth/guards";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["admin"]);
  return <AppFrame title="Admin" nav={[{ href: "/admin", label: "Home" }]}>{children}</AppFrame>;
}
