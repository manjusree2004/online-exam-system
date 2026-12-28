import { notFound } from "next/navigation";
import { EvidenceDetail } from "@/components/evidence-detail";
import { auth } from "@/server/auth";
import { getEvidenceForViewer } from "@/server/services/evidence/queries";

export default async function PartnerEvidencePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) notFound();
  const { id } = await params;
  const record = await getEvidenceForViewer(id, session.user.id, session.user.role);
  if (!record) notFound();
  return <EvidenceDetail record={record} backHref="/partner" />;
}
