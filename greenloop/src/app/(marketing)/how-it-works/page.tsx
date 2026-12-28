import type { Metadata } from "next";
import { Glyph, type GlyphName } from "@/components/pictures";

export const metadata: Metadata = { title: "How it works" };

const steps: { title: string; state: string; text: string; glyph: GlyphName }[] = [
  { title: "Upload", state: "Now", text: "Gallery and live capture stay labelled apart.", glyph: "gallery" },
  { title: "Verify", state: "Now", text: "Hashes, EXIF, and duplicates. Detectors stay unavailable until configured.", glyph: "shield" },
  { title: "Choose", state: "Next", text: "Recovery or a report.", glyph: "steps" },
  { title: "Classify", state: "Next", text: "Waits for a vision model. No guessed category.", glyph: "camera" },
  { title: "Score", state: "Next", text: "Weights already live in the database.", glyph: "recover" },
  { title: "Track", state: "Next", text: "Outcomes are stored when they exist.", glyph: "impact" },
];

export default function HowItWorksPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-5xl text-forest-deep">Six steps. Two are live.</h1>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-[1.7rem] border border-line bg-white/80 p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-ivory"><Glyph name={step.glyph} className="h-7 w-7" /></span>
              <span className="rounded-full bg-sage-soft px-3 py-1 text-xs text-forest-deep">{index + 1} · {step.state}</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl text-forest-deep">{step.title}</h2>
            <p className="mt-2 text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
