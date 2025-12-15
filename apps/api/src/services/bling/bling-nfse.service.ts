import { createBlingClient } from '@/http/bling-client'
import type {
  BlingNfseDetail,
  BlingNfseDetailResponse,
  BlingNfseListResponse,
} from '@/types/bling'
import { format } from 'date-fns'

interface ListNfseParams {
  companyId: string
  page?: number
  limit?: number
  situacao?: number
  dataEmissaoInicial?: Date | string
  dataEmissaoFinal?: Date | string
}

function formatBlingDate(value: Date | string) {
  if (typeof value === 'string') return value
  return format(value, 'yyyy-MM-dd HH:mm:ss')
}

export async function listNfse({
  companyId,
  page = 1,
  limit = 100,
  situacao,
  dataEmissaoInicial,
  dataEmissaoFinal,
}: ListNfseParams) {
  const client = createBlingClient(companyId)

  const searchParams: Record<string, string | number> = {
    pagina: page,
    limite: limit,
  }

  if (situacao) {
    searchParams['situacao'] = situacao
  }

  if (dataEmissaoInicial) {
    searchParams['dataEmissaoInicial'] = formatBlingDate(dataEmissaoInicial)
  }

  if (dataEmissaoFinal) {
    searchParams['dataEmissaoFinal'] = formatBlingDate(dataEmissaoFinal)
  }

  const data = await client
    .get('nfse', { searchParams })
    .json<BlingNfseListResponse>()

  return data
}

export async function getNfseById(
  companyId: string,
  id: number | string,
): Promise<BlingNfseDetail> {
  const client = createBlingClient(companyId)

  const response = await client
    .get(`nfse/${id}`)
    .json<BlingNfseDetailResponse>()

  return response.data
}
