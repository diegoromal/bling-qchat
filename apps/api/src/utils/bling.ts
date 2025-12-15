import { BLING_APP_BASE } from '../config/bling'
import { BlingNfseDetail } from '../types/bling'

export function buildNfsePublicUrl(nfse: BlingNfseDetail): string {
  return new URL(nfse.link, BLING_APP_BASE).toString()
}
