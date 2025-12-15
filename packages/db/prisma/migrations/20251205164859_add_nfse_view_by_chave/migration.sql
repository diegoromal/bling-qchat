/*
  Warnings:

  - You are about to drop the column `nfse_id` on the `NfseView` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[company_id,chave_acesso]` on the table `NfseView` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `chave_acesso` to the `NfseView` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "NfseView_company_id_nfse_id_key";

-- AlterTable
ALTER TABLE "NfseView" DROP COLUMN "nfse_id",
ADD COLUMN     "chave_acesso" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "NfseView_company_id_chave_acesso_key" ON "NfseView"("company_id", "chave_acesso");
