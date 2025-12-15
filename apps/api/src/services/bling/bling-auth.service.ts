import { env } from '@repo/env'
import { addSeconds } from 'date-fns'
import ky from 'ky'
import { prisma } from '@repo/db'

if (!env.BLING_CLIENT_ID || !env.BLING_CLIENT_SECRET) {
  throw new Error('Env BLING_CLIENT_ID/BLING_CLIENT_SECRET não configurados')
}

interface BlingTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token: string
  scope?: string
}

function basicAuthHeader() {
  const token = Buffer.from(
    `${env.BLING_CLIENT_ID}:${env.BLING_CLIENT_SECRET}`,
  ).toString('base64')

  return `Basic ${token}`
}

export async function exchangeCodeForTokens(
  companyId: string,
  code: string,
): Promise<BlingTokenResponse> {
  const url = `${env.BLING_OAUTH_BASE}/token`

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
  })

  const data = await ky
    .post(url, {
      headers: {
        Authorization: basicAuthHeader(),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    })
    .json<BlingTokenResponse>()

  const expiresAt = addSeconds(new Date(), data.expires_in ?? 0)

  await prisma.blingToken.upsert({
    where: { companyId },
    update: {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      scope: data.scope ?? '',
      expiresAt,
    },
    create: {
      companyId,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      scope: data.scope ?? '',
      expiresAt,
    },
  })

  return data
}

export async function refreshAccessToken(companyId: string): Promise<string> {
  const tokenRow = await prisma.blingToken.findUnique({
    where: { companyId },
  })

  if (!tokenRow) {
    throw new Error(
      'Nenhum token do Bling encontrado para esta empresa (refreshAccessToken)',
    )
  }

  const url = `${env.BLING_OAUTH_BASE}/token`

  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: tokenRow.refreshToken,
  })

  const data = await ky
    .post(url, {
      headers: {
        Authorization: basicAuthHeader(),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    })
    .json<BlingTokenResponse>()

  const expiresAt = addSeconds(new Date(), data.expires_in ?? 0)

  await prisma.blingToken.update({
    where: { companyId },
    data: {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      scope: data.scope ?? tokenRow.scope,
      expiresAt,
    },
  })

  return data.access_token
}

export async function getValidAccessToken(companyId: string): Promise<string> {
  const tokenRow = await prisma.blingToken.findUnique({
    where: { companyId },
  })

  if (!tokenRow) {
    throw new Error('Empresa ainda não autorizou o Bling (getValidAccessToken)')
  }

  const now = new Date()
  const bufferMs = 5 * 60 * 1000

  if (tokenRow.expiresAt.getTime() - now.getTime() <= bufferMs) {
    return await refreshAccessToken(companyId)
  }

  return tokenRow.accessToken
}

export function getBlingAuthorizationUrl(companyId: string) {
  if (!env.BLING_CLIENT_ID) {
    throw new Error('BLING_CLIENT_ID não configurado')
  }
  const url = new URL(`${env.BLING_OAUTH_BASE}/authorize`)

  url.searchParams.set('response_type', 'code')
  url.searchParams.set('client_id', env.BLING_CLIENT_ID)
  url.searchParams.set('state', companyId)

  return url.toString()
}
