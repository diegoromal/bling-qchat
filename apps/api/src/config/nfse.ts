import path from 'node:path'
import { env } from '@repo/env'

export const NFSE_CERTS_DIR = path.resolve(env.NFSE_CERTS_DIR ?? 'cert')

export const NFSE_PDFS_DIR = path.resolve(
  env.NFSE_PDFS_DIR ?? 'storage/nfse-pdfs',
)
