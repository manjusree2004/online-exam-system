import exifr from "exifr";

export type ExifRead = {
  availability: "observed" | "missing";
  concern: "neutral" | "concern_ai" | "concern_manipulation";
  summary: string;
  capturedAt: Date | null;
  cameraMake: string | null;
  cameraModel: string | null;
  width: number | null;
  height: number | null;
  raw: Record<string, unknown> | null;
};

export async function readExif(bytes: Buffer, serverTimestamp: Date, decodedWidth: number | null, decodedHeight: number | null): Promise<ExifRead> {
  let parsed: Record<string, unknown> | null = null;
  try {
    parsed = (await exifr.parse(bytes, { reviveValues: true })) ?? null;
  } catch {
    parsed = null;
  }
  if (!parsed || Object.keys(parsed).length === 0) {
    return {
      availability: "missing",
      concern: "neutral",
      summary: "No EXIF metadata was found. A missing EXIF block is a missing signal, not proof of AI generation.",
      capturedAt: null,
      cameraMake: null,
      cameraModel: null,
      width: null,
      height: null,
      raw: null,
    };
  }
  const capturedAt = date(parsed.DateTimeOriginal) ?? date(parsed.CreateDate);
  const width = number(parsed.ExifImageWidth) ?? number(parsed.ImageWidth);
  const height = number(parsed.ExifImageHeight) ?? number(parsed.ImageHeight);
  const software = text(parsed.Software);
  const problems: string[] = [];
  let concern: ExifRead["concern"] = "neutral";
  if (capturedAt && capturedAt.getTime() > serverTimestamp.getTime() + 5 * 60 * 1000) {
    problems.push("The EXIF capture time is after the server receipt time.");
    concern = "concern_manipulation";
  }
  if (width && decodedWidth && Math.abs(width - decodedWidth) > 2) {
    problems.push("The EXIF width does not match the decoded image.");
    concern = "concern_manipulation";
  }
  if (height && decodedHeight && Math.abs(height - decodedHeight) > 2) {
    problems.push("The EXIF height does not match the decoded image.");
    concern = "concern_manipulation";
  }
  if (software && /midjourney|stable diffusion|dall-?e|firefly|generative/i.test(software)) {
    problems.push(`Software tag names a generative tool (${software}).`);
    concern = "concern_ai";
  }
  return {
    availability: "observed",
    concern,
    summary: problems.length ? problems.join(" ") : "EXIF metadata was read and did not conflict with the stored file.",
    capturedAt,
    cameraMake: text(parsed.Make),
    cameraModel: text(parsed.Model),
    width,
    height,
    raw: parsed,
  };
}

function date(value: unknown): Date | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  return null;
}

function number(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
