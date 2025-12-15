/*
  Warnings:

  - You are about to drop the `NfseView` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `cnpj` on table `companies` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "companies" ALTER COLUMN "cnpj" SET NOT NULL;

-- DropTable
DROP TABLE "NfseView";

-- CreateTable
CREATE TABLE "nfse_view_log" (
    "id" TEXT NOT NULL,
    "company_id" TEXT NOT NULL,
    "chave_acesso" TEXT NOT NULL,
    "first_viewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_viewed_at" TIMESTAMP(3) NOT NULL,
    "views_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "nfse_view_log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "nfse_view_log_company_id_chave_acesso_key" ON "nfse_view_log"("company_id", "chave_acesso");
