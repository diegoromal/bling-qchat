/*
  Warnings:

  - You are about to drop the column `cert_password` on the `companies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "companies" DROP COLUMN "cert_password",
ADD COLUMN     "cert_passphrase" TEXT;
