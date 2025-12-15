/*
  Warnings:

  - You are about to drop the `NfseWhatsappLog` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "NfseWhatsappLog" DROP CONSTRAINT "NfseWhatsappLog_companyId_fkey";

-- DropTable
DROP TABLE "NfseWhatsappLog";

-- CreateTable
CREATE TABLE "nfse_whatsapp_log" (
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

    CONSTRAINT "nfse_whatsapp_log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "nfse_whatsapp_log_companyId_nfseId_idx" ON "nfse_whatsapp_log"("companyId", "nfseId");

-- AddForeignKey
ALTER TABLE "nfse_whatsapp_log" ADD CONSTRAINT "nfse_whatsapp_log_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;
