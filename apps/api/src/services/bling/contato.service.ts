import { createBlingClient } from '@/http/bling-client'
import {
  BlingContatoDetailResponse,
  type BlingContatoDetail,
} from '@/types/bling'

export async function getContatoById(
  companyId: string,
  contatoId: number | string,
): Promise<BlingContatoDetail> {
  const client = createBlingClient(companyId)

  const response = await client
    .get(`contatos/${contatoId}`)
    .json<BlingContatoDetailResponse>()

  return response.data
}
