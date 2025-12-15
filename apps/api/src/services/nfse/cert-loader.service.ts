import { NFSE_CERTS_DIR } from '@/config/nfse'
import { decryptText } from '@/security/crypto'
import { prisma } from '@repo/db'
import fs from 'node:fs'
import https from 'node:https'
import path from 'node:path'

export async function getCompanyNfseHttpsAgent(
  companyId: string,
): Promise<https.Agent> {
  const company = await prisma.company.findUnique({
    where: { id: companyId },
  })

  if (!company || !company.nfseEnabled) {
    throw new Error('Empresa não possui certificado NFSe configurado')
  }

  const certPath = path.join(NFSE_CERTS_DIR, `${companyId}.pfx`)

  if (!fs.existsSync(certPath)) {
    throw new Error(`Certificado NFSe não encontrado em ${certPath}`)
  }
  const pfx = fs.readFileSync(certPath)

  if (!company.certPassphrase) {
    throw new Error('Empresa não possui passphrase de certificado configurada')
  }
  const passphrase = decryptText(company.certPassphrase)

  return new https.Agent({
    pfx,
    passphrase,
    rejectUnauthorized: true,
  })
}
