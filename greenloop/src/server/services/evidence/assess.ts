export type Availability = "observed" | "missing" | "unavailable" | "not_present";
export type Stance = "neutral" | "supports_authentic" | "concern_ai" | "concern_manipulation";

export type EvidenceSignal = {
  key: string;
  title: string;
  availability: Availability;
  stance: Stance;
  summary: string;
};

export type AssessmentInput = {
  provenance: { availability: Availability; validation: string | null; aiTraining: boolean; summary: string };
  watermark: { availability: Availability; score: number | null; concern: boolean; summary: string };
  forensic: { availability: Availability; score: number | null; concern: boolean; summary: string };
  metadata: { availability: Availability; concern: Stance; summary: string };
  duplicate: { matched: boolean; detail: string };
  capture: { source: "gallery" | "camera" };
};

const SIGNAL_COUNT = 6;

export function decideAssessment(input: AssessmentInput): {
  outcome: "likely_authentic" | "potentially_ai_generated" | "possibly_manipulated" | "inconclusive";
  flaggedForReview: boolean;
  observedCount: number;
  signalCount: number;
  explanation: string;
  signals: EvidenceSignal[];
} {
  const signals = [
    provenanceSignal(input.provenance),
    watermarkSignal(input.watermark),
    forensicSignal(input.forensic),
    metadataSignal(input.metadata),
    duplicateSignal(input.duplicate),
    captureSignal(input.capture),
  ];
  const observedCount = signals.filter((signal) => signal.availability === "observed").length;
  const ai = signals.filter((signal) => signal.stance === "concern_ai").length;
  const manipulation = signals.filter((signal) => signal.stance === "concern_manipulation").length;
  const concerns = ai + manipulation;

  let outcome: "likely_authentic" | "potentially_ai_generated" | "possibly_manipulated" | "inconclusive" = "inconclusive";
  if (ai > 0 && manipulation > 0) outcome = "inconclusive";
  else if (ai >= 2) outcome = "potentially_ai_generated";
  else if (manipulation >= 2) outcome = "possibly_manipulated";
  else if (concerns === 0 && observedCount === SIGNAL_COUNT && provenanceSupports(input.provenance)) outcome = "likely_authentic";
  else outcome = "inconclusive";

  const flaggedForReview = concerns > 0 || input.duplicate.matched;
  const explanation = explain(outcome, signals, observedCount);
  return { outcome, flaggedForReview, observedCount, signalCount: SIGNAL_COUNT, explanation, signals };
}

function provenanceSupports(input: AssessmentInput["provenance"]): boolean {
  return input.availability === "observed" && (input.validation === "Valid" || input.validation === "Trusted") && !input.aiTraining;
}

function explain(outcome: string, signals: EvidenceSignal[], observedCount: number): string {
  const parts = signals.map((signal) => `${signal.title}: ${signal.summary}`);
  return `${outcome.replaceAll("_", " ")}. ${observedCount} of ${SIGNAL_COUNT} signals were observed. ${parts.join(" ")}`;
}

function provenanceSignal(input: AssessmentInput["provenance"]): EvidenceSignal {
  if (input.availability === "unavailable") {
    return { key: "provenance", title: "Provenance", availability: "unavailable", stance: "neutral", summary: input.summary };
  }
  if (input.availability === "not_present") {
    return {
      key: "provenance",
      title: "Provenance",
      availability: "not_present",
      stance: "neutral",
      summary: "No C2PA manifest was found. A missing manifest is a missing credential, not evidence that the image was generated.",
    };
  }
  const stance: Stance = input.aiTraining ? "concern_ai" : input.validation === "Invalid" ? "concern_manipulation" : "supports_authentic";
  return { key: "provenance", title: "Provenance", availability: "observed", stance, summary: input.summary };
}

function watermarkSignal(input: AssessmentInput["watermark"]): EvidenceSignal {
  return {
    key: "watermark",
    title: "Watermark",
    availability: input.availability,
    stance: input.concern ? "concern_ai" : "neutral",
    summary: input.summary,
  };
}

function forensicSignal(input: AssessmentInput["forensic"]): EvidenceSignal {
  return {
    key: "forensic",
    title: "Forensic model",
    availability: input.availability,
    stance: input.concern ? "concern_ai" : "neutral",
    summary: input.summary,
  };
}

function metadataSignal(input: AssessmentInput["metadata"]): EvidenceSignal {
  return {
    key: "metadata",
    title: "Metadata",
    availability: input.availability,
    stance: input.concern,
    summary: input.summary,
  };
}

function duplicateSignal(input: AssessmentInput["duplicate"]): EvidenceSignal {
  return {
    key: "duplicate",
    title: "Duplicate check",
    availability: "observed",
    stance: input.matched ? "concern_manipulation" : "neutral",
    summary: input.detail,
  };
}

function captureSignal(input: AssessmentInput["capture"]): EvidenceSignal {
  if (input.source === "camera") {
    return {
      key: "capture",
      title: "Capture",
      availability: "observed",
      stance: "neutral",
      summary:
        "Camera capture. This is a live still or a camera file. GreenLoop stored the bytes it received, this evidence id, and a server timestamp. The capture label is not proof of a physical scene.",
    };
  }
  return {
    key: "capture",
    title: "Capture",
    availability: "missing",
    stance: "neutral",
    summary:
      "Gallery upload. This file was not captured in GreenLoop. Gallery and camera submissions are labelled differently. Missing capture evidence is not a finding of manipulation.",
  };
}
