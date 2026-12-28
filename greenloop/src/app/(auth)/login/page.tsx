import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
import { SampleLoginButtons } from "@/components/sample-login";
import { loginAction } from "@/server/actions";
import { auth } from "@/server/auth";
import { homeForRole } from "@/server/auth/guards";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage() {
  const session = await auth();
  if (session?.user?.role) redirect(homeForRole(session.user.role));
  return (
    <div className="rounded-[2rem] border border-line bg-white/80 p-6">
      <h1 className="font-serif text-4xl text-forest-deep">Log in</h1>
      <div className="mt-6"><LoginForm action={loginAction} /></div>
      <SampleLoginButtons />
      <p className="mt-3 text-xs text-muted">Sample buttons fill the form. Password: sample-pass.</p>
      <p className="mt-4 text-sm text-muted">New here? <a href="/register" className="text-forest underline">Create an account</a></p>
    </div>
  );
}
