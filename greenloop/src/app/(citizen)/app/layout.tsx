import { AppFrame } from "@/components/app-frame";
import { requireRole } from "@/server/auth/guards";

export const dynamic = "force-dynamic";

export default async function CitizenLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["citizen"]);
  return (
    <AppFrame title="Citizen workspace" nav={[
      { href: "/app", label: "Evidence" },
      { href: "/app/evidence/new", label: "Add evidence" },
      { href: "/app/recovery", label: "Recovery" },
      { href: "/app/reports", label: "Reports" },
    ]}>{children}</AppFrame>
  );
}
