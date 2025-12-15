export interface BlingContatoDetail {
  id: number
  nome: string
  numeroDocumento: string
  email?: string
  telefone?: string
  celular?: string
}
export interface BlingContatoDetailResponse {
  data: BlingContatoDetail
}

export interface BlingNfse {
  id: number
  numero: string
  numeroRPS: string
  serie: string
  situacao: number
  dataEmissao: string
  valor: number
  contato: BlingContatoDetail
}

export interface BlingNfseListResponse {
  data: BlingNfse[]
}

export interface BlingNfseDetail {
  id: number
  numero: string
  numeroRPS: string
  serie: string
  situacao: number
  dataEmissao: string
  valor: number
  contato: BlingContatoDetail
  link: string
  codigoVerificacao: string
  baseCalculo: number
}

export interface BlingNfseDetailResponse {
  data: BlingNfseDetail
}
