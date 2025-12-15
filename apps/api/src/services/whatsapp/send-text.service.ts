import { evolutionInstanceId, whatsappClient } from '@/http/whatsapp-client'
import { toWhatsappNumber } from '@/utils/phone'

interface WhatsappSendTextResponse {
  key: {
    remoteJid: string
    fromMe: boolean
    id: string
    participant?: string
  }
  message: {
    extendedTextMessage?: {
      text: string
    }
  }
  messageTimestamp: string
  status: string
}

export interface SendTextResult {
  success: boolean
  messageId?: string
  rawResponse: unknown
}

export async function sendWhatsappTextMessage(
  number: string,
  text: string,
): Promise<SendTextResult> {
  try {
    const response = await whatsappClient
      .post(`message/sendText/${evolutionInstanceId}`, {
        json: {
          number: number,
          text,
          options: {
            delay: 123,
            presence: 'composing',
            linkPreview: true,
          },
        },
      })
      .json<WhatsappSendTextResponse>()

    const messageId = response.key?.id
    const success = !!messageId

    return {
      success,
      messageId,
      rawResponse: response,
    }
  } catch (error: any) {
    if (error?.response) {
      try {
        const body = await error.response.text()
        return {
          success: false,
          rawResponse: {
            status: error.response.status,
            statusText: error.response.statusText,
            body,
          },
        }
      } catch {
        return {
          success: false,
          rawResponse: {
            status: error.response.status,
            statusText: error.response.statusText,
          },
        }
      }
    }

    return {
      success: false,
      rawResponse: error,
    }
  }
}
