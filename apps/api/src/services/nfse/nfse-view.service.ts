import { prisma } from '@repo/db'

export async function registerNfseView(companyId: string, chaveAcesso: string) {
  const now = new Date()

  return prisma.nfseViewLog.upsert({
    where: {
      company_chave_unique: {
        companyId,
        chaveAcesso,
      },
    },
    update: {
      viewsCount: { increment: 1 },
      lastViewedAt: now,
    },
    create: {
      companyId,
      chaveAcesso,
      viewsCount: 1,
      lastViewedAt: now,
    },
  })
}
