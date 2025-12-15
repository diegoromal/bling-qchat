import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
    CORS_ORIGIN: z.string().default("http://localhost:3000"),
    APP_PUBLIC_BASE_URL: z.string().url().default("http://localhost:3303"),
    SERVER_PORT: z.coerce.number().default(3303),
    DATABASE_URL: z.string().url(),
    BLING_CLIENT_ID: z.string(),
    BLING_CLIENT_SECRET: z.string(),
    BLING_REDIRECT_URI: z.string().url(),
    BLING_OAUTH_BASE: z.string().url(),
    BLING_API_BASE: z.string().url(),
    BLING_APP_BASE: z.string().url(),
    EVOLUTION_API_BASE: z.string().url(),
    EVOLUTION_API_INSTANCE: z.string(),
    EVOLUTION_API_TOKEN: z.string(),
    NFSE_CERTS_DIR: z.string(),
    NFSE_CRYPTO_KEY: z.string(),
    NFSE_ADN_BASE_URL: z.string().url(),
    NFSE_PDFS_DIR: z.string(),
  },
  client: {
    NEXT_PUBLIC_API_URL: z.string().default("http://localhost:3303"),
  },
  clientPrefix: "NEXT_PUBLIC_",
  shared: {},
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    CORS_ORIGIN: process.env.CORS_ORIGIN,
    APP_PUBLIC_BASE_URL: process.env.APP_PUBLIC_BASE_URL,
    SERVER_PORT: process.env.SERVER_PORT,
    DATABASE_URL: process.env.DATABASE_URL,
    BLING_CLIENT_ID: process.env.BLING_CLIENT_ID,
    BLING_CLIENT_SECRET: process.env.BLING_CLIENT_SECRET,
    BLING_REDIRECT_URI: process.env.BLING_REDIRECT_URI,
    BLING_OAUTH_BASE: process.env.BLING_OAUTH_BASE,
    BLING_API_BASE: process.env.BLING_API_BASE,
    BLING_APP_BASE: process.env.BLING_APP_BASE,
    EVOLUTION_API_BASE: process.env.EVOLUTION_API_BASE,
    EVOLUTION_API_INSTANCE: process.env.EVOLUTION_API_INSTANCE,
    EVOLUTION_API_TOKEN: process.env.EVOLUTION_API_TOKEN,
    NFSE_CERTS_DIR: process.env.NFSE_CERTS_DIR,
    NFSE_CRYPTO_KEY: process.env.NFSE_CRYPTO_KEY,
    NFSE_ADN_BASE_URL: process.env.NFSE_ADN_BASE_URL,
    NFSE_PDFS_DIR: process.env.NFSE_PDFS_DIR,
  },
  emptyStringAsUndefined: true,
});
