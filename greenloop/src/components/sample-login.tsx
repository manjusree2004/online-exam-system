"use client";

export function SampleLoginButtons() {
  function fill(email: string) {
    const emailInput = document.querySelector<HTMLInputElement>('input[name="email"]');
    const passwordInput = document.querySelector<HTMLInputElement>('input[name="password"]');
    if (emailInput) emailInput.value = email;
    if (passwordInput) passwordInput.value = "sample-pass";
    emailInput?.focus();
  }
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <button type="button" onClick={() => fill("sample.citizen@greenloop.local")} className="rounded-2xl bg-forest px-4 py-3 text-left text-sm text-ivory">
        Citizen sample
      </button>
      <button type="button" onClick={() => fill("sample.partner@greenloop.local")} className="rounded-2xl border border-line bg-ivory px-4 py-3 text-left text-sm text-forest">
        Partner sample
      </button>
    </div>
  );
}
