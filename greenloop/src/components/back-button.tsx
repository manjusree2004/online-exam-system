"use client";

export function BackButton({ fallback }: { fallback: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) window.history.back();
        else window.location.href = fallback;
      }}
      className="inline-flex rounded-full bg-white px-4 py-2 text-sm text-forest"
    >
      Back
    </button>
  );
}
