import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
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
      <div className="mt-5 rounded-3xl bg-ivory p-4 text-sm">
        <p className="font-medium text-forest-deep">Sample accounts for testing</p>
        <p className="mt-2">Citizen: sample.citizen@greenloop.local</p>
        <p>Partner: sample.partner@greenloop.local</p>
        <p>Password for both: sample-pass</p>
        <p className="mt-2 text-muted">These accounts and their pictures are labelled samples. They are not real people or real services.</p>
      </div>
      <p className="mt-4 text-sm text-muted">New here? <a href="/register" className="text-forest underline">Create an account</a></p>
    </div>
  );
}
