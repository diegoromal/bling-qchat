import {
  getValidAccessToken,
  refreshAccessToken,
} from '@/services/bling/bling-auth.service'
import { env } from '@repo/env'
import type { Hooks } from 'ky'
import ky from 'ky'

if (!env.BLING_API_BASE) {
  throw new Error('BLING_API_BASE não definido no .env')
}

export function createBlingClient(companyId: string) {
  const hooks: Hooks = {
    beforeRequest: [
      async (request, options) => {
        const token = await getValidAccessToken(companyId)
        request.headers.set('Authorization', `Bearer ${token}`)
        request.headers.set('Accept', 'application/json')
      },
    ],
    afterResponse: [
      async (request, options, response) => {
        if (response.status !== 401) return

        const newToken = await refreshAccessToken(companyId)

        const retryRequest = new Request(request, {
          headers: {
            ...Object.fromEntries(request.headers.entries()),
            Authorization: `Bearer ${newToken}`,
          },
        })

        return ky(retryRequest, options)
      },
    ],
  }

  return ky.create({
    prefixUrl: env.BLING_API_BASE,
    hooks,
    timeout: 30000,
    retry: {
      limit: 1,
      methods: ['get', 'post'],
      statusCodes: [408, 429, 500, 502, 503, 504],
    },
  })
}
