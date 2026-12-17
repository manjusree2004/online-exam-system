import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth-forms";
import { registerAction } from "@/server/actions";
import { auth } from "@/server/auth";
import { homeForRole } from "@/server/auth/guards";

export const metadata: Metadata = { title: "Register" };

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user?.role) redirect(homeForRole(session.user.role));
  return (
    <div className="rounded-[2rem] border border-line bg-white/80 p-6">
      <h1 className="font-serif text-4xl text-forest-deep">Create an account</h1>
      <div className="mt-6"><RegisterForm action={registerAction} /></div>
    </div>
  );
}
