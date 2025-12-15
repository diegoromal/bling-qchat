import { encryptText } from '@/security/crypto'
import { prisma } from '@repo/db'

interface UpdateNfseConfigInput {
  companyId: string
  nfseEnabled: boolean
  certPassphrase?: string
}

export async function updateCompanyNfseConfig(input: UpdateNfseConfigInput) {
  const { companyId, nfseEnabled, certPassphrase } = input

  let passphraseEncrypted: string | undefined

  if (certPassphrase) {
    passphraseEncrypted = encryptText(certPassphrase)
  }

  return prisma.company.update({
    where: { id: companyId },
    data: {
      nfseEnabled,
      ...(passphraseEncrypted && { certPassphrase: passphraseEncrypted }),
    },
  })
}
