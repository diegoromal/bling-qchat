-- CreateTable
CREATE TABLE "NfseView" (
    "id" TEXT NOT NULL,
    "company_id" TEXT NOT NULL,
    "nfse_id" TEXT NOT NULL,
    "first_viewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_viewed_at" TIMESTAMP(3) NOT NULL,
    "views_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "NfseView_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "NfseView_company_id_nfse_id_key" ON "NfseView"("company_id", "nfse_id");
