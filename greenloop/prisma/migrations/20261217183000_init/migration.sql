-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('citizen', 'partner', 'admin');

-- CreateEnum
CREATE TYPE "EvidenceSource" AS ENUM ('gallery', 'camera');

-- CreateEnum
CREATE TYPE "AssessmentOutcome" AS ENUM ('likely_authentic', 'potentially_ai_generated', 'possibly_manipulated', 'inconclusive');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'citizen',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "displayName" TEXT,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificationToken_pkey" PRIMARY KEY ("identifier","token")
);

-- CreateTable
CREATE TABLE "Organisation" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isSample" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Organisation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrganisationMember" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "OrganisationMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartnerVerification" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "PartnerVerification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaterialCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "recoverabilityDefault" INTEGER NOT NULL,
    "repairReuseDefault" INTEGER NOT NULL,
    "recyclingSuitabilityDefault" INTEGER NOT NULL,

    CONSTRAINT "MaterialCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartnerMaterialCategory" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "materialCategoryId" TEXT NOT NULL,

    CONSTRAINT "PartnerMaterialCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartnerLocation" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,

    CONSTRAINT "PartnerLocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartnerAvailability" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "capacityNote" TEXT,

    CONSTRAINT "PartnerAvailability_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EvidenceRecord" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "source" "EvidenceSource" NOT NULL,
    "serverTimestamp" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EvidenceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EvidenceImage" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "storageKey" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "sha256" TEXT NOT NULL,

    CONSTRAINT "EvidenceImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImageMetadata" (
    "id" TEXT NOT NULL,
    "imageId" TEXT NOT NULL,
    "capturedAt" TIMESTAMP(3),
    "cameraMake" TEXT,
    "cameraModel" TEXT,
    "width" INTEGER,
    "height" INTEGER,
    "raw" JSONB,

    CONSTRAINT "ImageMetadata_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProvenanceResult" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "validation" TEXT,
    "summary" TEXT NOT NULL,

    CONSTRAINT "ProvenanceResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WatermarkResult" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "provider" TEXT,
    "score" DOUBLE PRECISION,
    "summary" TEXT NOT NULL,

    CONSTRAINT "WatermarkResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ForensicResult" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "score" DOUBLE PRECISION,
    "summary" TEXT NOT NULL,

    CONSTRAINT "ForensicResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImageHash" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "algorithm" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "ImageHash_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DuplicateMatch" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "matchedId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "distance" INTEGER,

    CONSTRAINT "DuplicateMatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EvidenceAssessment" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "outcome" "AssessmentOutcome" NOT NULL,
    "explanation" TEXT NOT NULL,
    "signals" JSONB NOT NULL,
    "observedCount" INTEGER NOT NULL,
    "signalCount" INTEGER NOT NULL,
    "flaggedForReview" BOOLEAN NOT NULL,

    CONSTRAINT "EvidenceAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EvidenceReview" (
    "id" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "reviewerId" TEXT,
    "note" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EvidenceReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IssueCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "IssueCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SystemSetting" (
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,

    CONSTRAINT "SystemSetting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "ImpactAssumption" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ImpactAssumption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaterialSubmission" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'awaiting_model',

    CONSTRAINT "MaterialSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaterialClassification" (
    "id" TEXT NOT NULL,
    "submissionId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'awaiting_model',

    CONSTRAINT "MaterialClassification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConditionAssessment" (
    "id" TEXT NOT NULL,
    "band" TEXT NOT NULL,
    "notes" TEXT,

    CONSTRAINT "ConditionAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecoveryScore" (
    "id" TEXT NOT NULL,
    "total" INTEGER NOT NULL,
    "factors" JSONB NOT NULL,

    CONSTRAINT "RecoveryScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecoveryRecommendation" (
    "id" TEXT NOT NULL,
    "method" TEXT NOT NULL,
    "reason" TEXT NOT NULL,

    CONSTRAINT "RecoveryRecommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartnerMatch" (
    "id" TEXT NOT NULL,
    "organisationId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,

    CONSTRAINT "PartnerMatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecoveryOutcome" (
    "id" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "RecoveryOutcome_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EnvironmentalReport" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',

    CONSTRAINT "EnvironmentalReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SeverityAssessment" (
    "id" TEXT NOT NULL,
    "reasons" JSONB NOT NULL,

    CONSTRAINT "SeverityAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Authority" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Authority_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReportingChannel" (
    "id" TEXT NOT NULL,
    "authorityId" TEXT,
    "kind" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "ReportingChannel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IssueStatusEvent" (
    "id" TEXT NOT NULL,
    "reportId" TEXT,
    "status" TEXT NOT NULL,

    CONSTRAINT "IssueStatusEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "message" TEXT NOT NULL,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feedback" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "message" TEXT NOT NULL,

    CONSTRAINT "Feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "actorId" TEXT,
    "action" TEXT NOT NULL,
    "detail" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "Organisation_name_key" ON "Organisation"("name");

-- CreateIndex
CREATE UNIQUE INDEX "MaterialCategory_slug_key" ON "MaterialCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "PartnerAvailability_organisationId_key" ON "PartnerAvailability"("organisationId");

-- CreateIndex
CREATE UNIQUE INDEX "EvidenceImage_recordId_key" ON "EvidenceImage"("recordId");

-- CreateIndex
CREATE UNIQUE INDEX "ImageMetadata_imageId_key" ON "ImageMetadata"("imageId");

-- CreateIndex
CREATE UNIQUE INDEX "ProvenanceResult_recordId_key" ON "ProvenanceResult"("recordId");

-- CreateIndex
CREATE UNIQUE INDEX "WatermarkResult_recordId_key" ON "WatermarkResult"("recordId");

-- CreateIndex
CREATE UNIQUE INDEX "ForensicResult_recordId_key" ON "ForensicResult"("recordId");

-- CreateIndex
CREATE INDEX "ImageHash_algorithm_value_idx" ON "ImageHash"("algorithm", "value");

-- CreateIndex
CREATE UNIQUE INDEX "EvidenceAssessment_recordId_key" ON "EvidenceAssessment"("recordId");

-- CreateIndex
CREATE UNIQUE INDEX "IssueCategory_slug_key" ON "IssueCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "ImpactAssumption_label_key" ON "ImpactAssumption"("label");

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganisationMember" ADD CONSTRAINT "OrganisationMember_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganisationMember" ADD CONSTRAINT "OrganisationMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartnerVerification" ADD CONSTRAINT "PartnerVerification_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartnerMaterialCategory" ADD CONSTRAINT "PartnerMaterialCategory_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartnerMaterialCategory" ADD CONSTRAINT "PartnerMaterialCategory_materialCategoryId_fkey" FOREIGN KEY ("materialCategoryId") REFERENCES "MaterialCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartnerLocation" ADD CONSTRAINT "PartnerLocation_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PartnerAvailability" ADD CONSTRAINT "PartnerAvailability_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvidenceRecord" ADD CONSTRAINT "EvidenceRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvidenceImage" ADD CONSTRAINT "EvidenceImage_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImageMetadata" ADD CONSTRAINT "ImageMetadata_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "EvidenceImage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProvenanceResult" ADD CONSTRAINT "ProvenanceResult_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WatermarkResult" ADD CONSTRAINT "WatermarkResult_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForensicResult" ADD CONSTRAINT "ForensicResult_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImageHash" ADD CONSTRAINT "ImageHash_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DuplicateMatch" ADD CONSTRAINT "DuplicateMatch_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvidenceAssessment" ADD CONSTRAINT "EvidenceAssessment_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvidenceReview" ADD CONSTRAINT "EvidenceReview_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "EvidenceRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

