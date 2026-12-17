"use client";

import { useActionState } from "react";
import type { FormState } from "@/server/actions";

export function LoginForm({ action }: { action: (state: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, { error: "" });
  return (
    <form action={formAction} className="space-y-4">
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Password" name="password" type="password" autoComplete="current-password" />
      {state.error ? <p role="alert" className="text-sm text-clay">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="w-full rounded-full bg-forest px-4 py-3 text-ivory disabled:opacity-60">{pending ? "Signing in…" : "Log in"}</button>
    </form>
  );
}

export function RegisterForm({ action }: { action: (state: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, { error: "" });
  return (
    <form action={formAction} className="space-y-4">
      <Field label="Name" name="name" type="text" autoComplete="name" />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Password" name="password" type="password" autoComplete="new-password" />
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Role</legend>
        <label className="flex gap-2 text-sm"><input type="radio" name="role" value="citizen" defaultChecked /> Citizen</label>
        <label className="flex gap-2 text-sm"><input type="radio" name="role" value="partner" /> Partner</label>
      </fieldset>
      {state.error ? <p role="alert" className="text-sm text-clay">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="w-full rounded-full bg-forest px-4 py-3 text-ivory disabled:opacity-60">{pending ? "Creating account…" : "Create account"}</button>
    </form>
  );
}

function Field({ label, name, type, autoComplete }: { label: string; name: string; type: string; autoComplete: string }) {
  return (
    <label className="block text-sm font-medium" htmlFor={name}>
      {label}
      <input id={name} name={name} type={type} autoComplete={autoComplete} required className="mt-1 w-full rounded-2xl border border-line bg-ivory px-3 py-2 font-normal" />
    </label>
  );
}
