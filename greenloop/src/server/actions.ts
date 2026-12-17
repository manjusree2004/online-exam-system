"use server";

import { redirect } from "next/navigation";
import { auth, signIn, signOut } from "@/server/auth";
import { createAccount, registerSchema } from "@/server/auth/register";
import { homeForRole } from "@/server/auth/guards";

export type FormState = { error: string };

export async function loginAction(_state: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  try {
    await signIn("credentials", { email, password, redirectTo: "/continue" });
  } catch (error) {
    if (isRedirect(error)) throw error;
    return { error: "Those details did not match an account." };
  }
  return { error: "" };
}

export async function registerAction(_state: FormState, formData: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  if (!parsed.success) return { error: "Name, email, a password of 8 or more characters, and a role are required." };
  const created = await createAccount(parsed.data);
  if (!created.ok) return { error: created.error };
  try {
    await signIn("credentials", { email: parsed.data.email, password: parsed.data.password, redirectTo: "/continue" });
  } catch (error) {
    if (isRedirect(error)) throw error;
    return { error: "The account was created, but sign-in did not complete." };
  }
  return { error: "" };
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function continueAction() {
  const session = await auth();
  if (!session?.user?.role) redirect("/login");
  redirect(homeForRole(session.user.role));
}

function isRedirect(error: unknown): boolean {
  return typeof error === "object" && error !== null && "digest" in error && String((error as { digest: unknown }).digest).startsWith("NEXT_REDIRECT");
}
