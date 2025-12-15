import { evolutionInstanceId, whatsappClient } from '@/http/whatsapp-client'
import { toWhatsappNumber } from '@/utils/phone'

interface EvolutionWhatsappNumberInfo {
  exists: boolean
  jid: string
  number: string
}

type EvolutionWhatsappNumbersResponse = EvolutionWhatsappNumberInfo[]

export interface CheckNumberResult {
  hasWhatsapp: boolean
  info?: EvolutionWhatsappNumberInfo
  rawResponse: unknown
}

export async function checkWhatsappNumber(
  number: string,
): Promise<CheckNumberResult> {
  const cleaned = toWhatsappNumber(number)

  const response = await whatsappClient
    .post(`chat/whatsappNumbers/${evolutionInstanceId}`, {
      json: {
        numbers: [cleaned],
      },
    })
    .json<EvolutionWhatsappNumbersResponse>()

  const info = response[0]

  return {
    hasWhatsapp: !!info?.exists,
    info,
    rawResponse: response,
  }
}
