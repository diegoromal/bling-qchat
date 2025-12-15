import {
  exchangeCodeForTokens,
  getBlingAuthorizationUrl,
} from '@/services/bling/bling-auth.service'
import { prisma } from '@repo/db'
import type {
  FastifyInstance,
  FastifyPluginAsync,
  FastifyReply,
  FastifyRequest,
} from 'fastify'

interface AuthorizeQuery {
  companyId: string
}

interface CallbackQuery {
  code?: string
  state?: string
  error?: string
}

const blingAuthRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.get<{ Querystring: AuthorizeQuery }>(
    '/authorize',
    async (request, reply) => {
      const { companyId } = request.query

      if (!companyId) {
        return reply.status(400).send({ message: 'companyId é obrigatório' })
      }

      const company = await prisma.company.findUnique({
        where: { id: companyId },
      })
      if (!company) {
        return reply.status(400).send({ message: 'Empresa não encontrada' })
      }

      const authUrl = getBlingAuthorizationUrl(companyId)

      return reply.redirect(authUrl)
    },
  )

  fastify.get<{ Querystring: CallbackQuery }>(
    '/callback',
    async (request, reply) => {
      const { code, state, error } = request.query

      if (error) {
        request.log.error({ error }, 'Erro retornado pelo Bling')
        return reply
          .status(400)
          .send({ message: 'Erro na autorização do Bling', error })
      }

      if (!code || !state) {
        return reply
          .status(400)
          .send({ message: 'Code ou state não informado no callback' })
      }

      const companyId = state

      const company = await prisma.company.findUnique({
        where: { id: companyId },
      })
      if (!company) {
        return reply
          .status(404)
          .send({ message: 'Empresa não encontrada para esse state' })
      }

      try {
        await exchangeCodeForTokens(companyId, code)
        return reply.send({
          message: `Bling autorizado com sucesso para ${company.name}. Já pode fechar esta aba.`,
        })
      } catch (error: any) {
        request.log.error(
          { error: error?.response?.data || error },
          'Erro ao trocar code por tokens no Bling',
        )

        return reply.status(500).send({
          message: 'Erro ao salvar tokens do Bling',
          error: error?.response?.data || error?.message,
        })
      }
    },
  )
}

export default blingAuthRoutes
