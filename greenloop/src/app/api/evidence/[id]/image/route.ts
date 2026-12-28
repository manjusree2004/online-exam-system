import { NextResponse } from "next/server";
import { auth } from "@/server/auth";
import { getEvidenceForViewer } from "@/server/services/evidence/queries";
import { renderSampleImage } from "@/server/services/evidence/sample-images";
import { getObject } from "@/server/services/storage";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Sign in to view evidence." }, { status: 401 });
  const { id } = await context.params;
  const record = await getEvidenceForViewer(id, session.user.id, session.user.role);
  if (!record?.image) return NextResponse.json({ error: "That evidence file was not found." }, { status: 404 });
  const bytes = record.image.storageKey.startsWith("sample:")
    ? await renderSampleImage(record.image.storageKey.slice("sample:".length))
    : await getObject(record.image.storageKey);
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "content-type": record.image.mimeType,
      "cache-control": "private, no-store",
    },
  });
}
