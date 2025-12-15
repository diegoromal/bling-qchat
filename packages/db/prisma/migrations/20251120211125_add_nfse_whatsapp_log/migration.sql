-- CreateEnum
CREATE TYPE "NfseWhatsappStatus" AS ENUM ('PENDING', 'SENT', 'FAILED', 'NO_WHATSAPP', 'NO_PHONE');

-- AlterTable
ALTER TABLE "bling_tokens" ALTER COLUMN "id" DROP DEFAULT;

-- AlterTable
ALTER TABLE "companies" ALTER COLUMN "id" DROP DEFAULT;

-- CreateTable
CREATE TABLE "NfseWhatsappLog" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "nfseId" TEXT NOT NULL,
    "contatoId" TEXT,
    "number" TEXT NOT NULL,
    "status" "NfseWhatsappStatus" NOT NULL,
    "evolutionMsgId" TEXT,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NfseWhatsappLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "NfseWhatsappLog_companyId_nfseId_idx" ON "NfseWhatsappLog"("companyId", "nfseId");

-- AddForeignKey
ALTER TABLE "NfseWhatsappLog" ADD CONSTRAINT "NfseWhatsappLog_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;
