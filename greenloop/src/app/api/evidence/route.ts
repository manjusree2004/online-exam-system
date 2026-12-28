import { NextResponse } from "next/server";
import { auth } from "@/server/auth";
import { ingestEvidence, UploadError } from "@/server/services/evidence/ingest";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "citizen") {
    return NextResponse.json({ error: "Sign in as a citizen to upload evidence." }, { status: 401 });
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "Send multipart form data." }, { status: 400 });
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "The upload could not be read." }, { status: 400 });
  }
  const sourceField = String(form.get("source") ?? "");
  if (sourceField !== "gallery" && sourceField !== "camera") {
    return NextResponse.json({ error: "Set source to gallery or camera." }, { status: 400 });
  }
  const file = form.get("image");
  if (!(file instanceof File)) return NextResponse.json({ error: "Attach an image file in the image field." }, { status: 400 });
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const created = await ingestEvidence({
      userId: session.user.id,
      source: sourceField,
      filename: file.name || "upload",
      bytes,
      serverTimestamp: new Date(),
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof UploadError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("evidence upload failed");
    return NextResponse.json({ error: "The evidence could not be stored." }, { status: 500 });
  }
}
