import ky from 'ky'

export type HttpClient = typeof ky

interface CreateClientOptions {
  baseUrl: string
  defaultHeaders?: Record<string, string>
}

export function createHttpClient({
  baseUrl,
  defaultHeaders,
}: CreateClientOptions) {
  const client = ky.create({
    prefixUrl: baseUrl,
    headers: defaultHeaders,
    retry: {
      limit: 2,
      methods: ['get', 'post', 'put', 'delete'],
      statusCodes: [408, 429, 500, 502, 503, 504],
    },
    timeout: 30000,
  })

  return client
}
