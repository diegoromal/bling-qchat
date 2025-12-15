import { prisma } from '@repo/db'
import { prepareNfseWhatsappData } from './prepare-nfse.service'
import { checkWhatsappNumber } from './check-number.service'
import { sendWhatsappTextMessage } from './send-text.service'

interface SendParams {
  companyId: string
  nfseId: string | number
}

export async function sendNfseByWhatsapp({ companyId, nfseId }: SendParams) {
  const { nfse, contato, whatsappNumber, message } =
    await prepareNfseWhatsappData({ companyId, nfseId })

  if (!whatsappNumber) {
    await prisma.nfseWhatsappLog.create({
      data: {
        companyId,
        nfseId: String(nfse.id),
        contatoId: String(contato.id),
        number: '',
        status: 'NO_PHONE',
        errorMessage: 'Contato no Bling não possui telefone/celular cadastrado',
      },
    })

    return { status: 'NO_PHONE' as const }
  }

  const check = await checkWhatsappNumber(whatsappNumber)

  if (!check?.hasWhatsapp) {
    await prisma.nfseWhatsappLog.create({
      data: {
        companyId,
        nfseId: String(nfse.id),
        contatoId: String(contato.id),
        number: whatsappNumber,
        status: 'NO_WHATSAPP',
        errorMessage: 'Número não possui WhatsApp, segundo EvolutionAPI',
      },
    })

    return { status: 'NO_WHATSAPP' as const }
  }

  const log = await prisma.nfseWhatsappLog.create({
    data: {
      companyId,
      nfseId: String(nfse.id),
      contatoId: String(contato.id),
      number: whatsappNumber,
      status: 'PENDING',
    },
  })

  const sendResult = await sendWhatsappTextMessage(whatsappNumber, message)

  if (!sendResult.success) {
    await prisma.nfseWhatsappLog.update({
      where: { id: log.id },
      data: {
        status: 'FAILED',
        errorMessage: JSON.stringify(sendResult.rawResponse).slice(0, 500),
      },
    })

    return {
      status: 'FAILED' as const,
      logId: log.id,
      raw: sendResult.rawResponse,
    }
  }

  await prisma.nfseWhatsappLog.update({
    where: { id: log.id },
    data: {
      status: 'SENT',
      evolutionMsgId: sendResult.messageId ?? null,
    },
  })

  return {
    status: 'SENT' as const,
    logId: log.id,
    messageId: sendResult.messageId,
  }
}
