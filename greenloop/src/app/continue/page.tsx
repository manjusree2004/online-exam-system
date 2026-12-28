import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import { homeForRole } from "@/server/auth/guards";

export const dynamic = "force-dynamic";

export default async function ContinuePage() {
  const session = await auth();
  if (!session?.user?.role) redirect("/login");
  redirect(homeForRole(session.user.role));
}
