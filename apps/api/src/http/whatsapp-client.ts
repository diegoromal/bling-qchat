import { env } from '@repo/env'
import ky from 'ky'

if (
  !env.EVOLUTION_API_BASE ||
  !env.EVOLUTION_API_INSTANCE ||
  !env.EVOLUTION_API_TOKEN
) {
  throw new Error('Env da EvolutionAPI não configurado (BASE/INSTANCE/TOKEN)')
}

export const evolutionInstanceId = env.EVOLUTION_API_INSTANCE

export const whatsappClient = ky.create({
  prefixUrl: env.EVOLUTION_API_BASE,
  headers: {
    apikey: env.EVOLUTION_API_TOKEN,
    'Content-Type': 'application/json',
  },
  timeout: 30000,
  retry: {
    limit: 2,
    methods: ['get', 'post'],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
})
