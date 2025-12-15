import { getNfseById } from '../bling/bling-nfse.service'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { getContatoById } from '../bling/contato.service'
import { toWhatsappNumber } from '@/utils/phone'
import { env } from '@repo/env'

interface PrepareNfseWhatsappDataParams {
  companyId: string
  nfseId: number | string
}

export async function prepareNfseWhatsappData({
  companyId,
  nfseId,
}: PrepareNfseWhatsappDataParams) {
  const nfse = await getNfseById(companyId, nfseId)
  const appPublicBaseUrl = env.APP_PUBLIC_BASE_URL
  const pdfUrl = `${appPublicBaseUrl}/public/nfse=${nfse.codigoVerificacao}`

  const contato = await getContatoById(companyId, nfse.contato.id)

  const rawPhone = contato.celular || contato.telefone || ''
  const whatsappNumber = toWhatsappNumber(rawPhone)

  const nome = nfse.contato?.nome ?? 'cliente'
  const data = format(parseISO(nfse.dataEmissao), 'dd/MM/yyyy', {
    locale: ptBR,
  })
  const valor = nfse.valor.toFixed(2).replace('.', ',')

  const message = [
    `Olá, ${nome}! 👋`,
    ``,
    `Segue a sua Nota Fiscal de Serviço, emitida em ${data}, no valor de R$${valor}.`,
    ``,
    `Você pode visualizar/imprimir a nota neste link:`,
    `${pdfUrl}`,
    ``,
    `Código de verificação: ${nfse.codigoVerificacao}`,
    ``,
    `Qualquer dúvida, estamos à disposição. 😊`,
  ].join('\n')

  return {
    nfse,
    contato,
    whatsappNumber,
    message,
    pdfUrl,
  }
}
