export type DetectorRead = {
  availability: "unavailable" | "observed";
  score: number | null;
  concern: boolean;
  summary: string;
  provider?: string | null;
};

export async function readWatermark(): Promise<DetectorRead> {
  const provider = process.env.WATERMARK_PROVIDER?.trim() || null;
  return {
    availability: "unavailable",
    score: null,
    concern: false,
    provider,
    summary: provider
      ? `Watermark provider ${provider} is named, but no client is running. No watermark score was produced.`
      : "Watermark provider is not configured. No watermark score was produced.",
  };
}

export async function readForensic(): Promise<DetectorRead> {
  const url = process.env.FORENSIC_API_URL?.trim();
  const key = process.env.FORENSIC_API_KEY?.trim();
  if (!url || !key) {
    return {
      availability: "unavailable",
      score: null,
      concern: false,
      summary: "Forensic detector credentials are not set. No forensic score was produced.",
    };
  }
  return {
    availability: "unavailable",
    score: null,
    concern: false,
    summary: "A forensic endpoint is configured, but this slice does not call it. No forensic score was produced.",
  };
}

export async function readProvenance(): Promise<{
  availability: "not_present" | "unavailable";
  validation: string | null;
  aiTraining: boolean;
  summary: string;
}> {
  return {
    availability: "not_present",
    validation: null,
    aiTraining: false,
    summary: "No C2PA manifest was parsed in this build. A missing manifest is not evidence of generation.",
  };
}
