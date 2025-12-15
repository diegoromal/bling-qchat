CREATE EXTENSION IF NOT EXISTS "pgcrypto";

ALTER TABLE "companies" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
ALTER TABLE "bling_tokens" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
