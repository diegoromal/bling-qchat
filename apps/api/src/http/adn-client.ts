import https from 'node:https'
import { getCompanyNfseHttpsAgent } from '@/services/nfse/cert-loader.service'
import { env } from '@repo/env'
import axios from 'axios'

const NFSE_ADN_BASE_URL = env.NFSE_ADN_BASE_URL

export class AdnClient {
  static async getDanfsePdf(params: {
    companyId: string
    chaveAcesso: string
  }): Promise<Buffer> {
    const { companyId, chaveAcesso } = params

    const httpsAgent: https.Agent = await getCompanyNfseHttpsAgent(companyId)

    const url = `${NFSE_ADN_BASE_URL}/danfse/${chaveAcesso}`

    const response = await axios.get(url, {
      httpsAgent,
      responseType: 'arraybuffer',
      timeout: 30000,
    })

    if (response.status !== 200) {
      throw new Error(`Erro ao buscar DANFSe no ADN: HTTP ${response.status}`)
    }

    return Buffer.from(response.data)
  }
}
