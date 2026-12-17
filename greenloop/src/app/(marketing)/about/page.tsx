import type { Metadata } from "next";
import { Scene } from "@/components/pictures";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-2">
      <Scene name="about" className="h-auto w-full" />
      <div>
        <h1 className="font-serif text-5xl text-forest-deep">Waste, context, and the picture.</h1>
        <p className="mt-3 text-muted">An evidence check for recovery or a report. Missing EXIF is not proof of AI. Sample partners are samples. No helpline is invented.</p>
      </div>
    </div>
  );
}
