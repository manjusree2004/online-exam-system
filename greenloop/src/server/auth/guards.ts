import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { auth } from "@/server/auth";

export function homeForRole(role: Role): string {
  if (role === "admin") return "/admin";
  if (role === "partner") return "/partner";
  return "/app";
}

export async function requireRole(roles: Role[]) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (!roles.includes(session.user.role)) redirect("/forbidden");
  return session;
}
