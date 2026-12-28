ALTER TABLE "EvidenceRecord" ADD COLUMN "isSample" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "EvidenceRecord" ADD COLUMN "title" TEXT;
ALTER TABLE "EvidenceRecord" ADD COLUMN "pathway" TEXT;
ALTER TABLE "EvidenceRecord" ADD COLUMN "statedCategory" TEXT;
ALTER TABLE "EvidenceRecord" ADD COLUMN "sampleNote" TEXT;
