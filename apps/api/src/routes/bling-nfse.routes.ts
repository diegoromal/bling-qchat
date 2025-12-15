import { getNfseById, listNfse } from '@/services/bling/bling-nfse.service'
import { endOfMonth, startOfMonth } from 'date-fns'
import { FastifyInstance, FastifyPluginAsync } from 'fastify'

interface GetNfseQuery {
  companyId: string
  page?: string
  limit?: string
  situacao?: number
  mesAtual?: string
  dataEmissaoInicial?: string
  dataEmissaoFinal?: string
}

interface GetNfseByIdParams {
  id: string
}

interface GetNfseByIdQuery {
  companyId: string
}

const blingNfseRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.get<{ Querystring: GetNfseQuery }>(
    '/nfse',
    async (request, reply) => {
      try {
        const {
          companyId,
          page = '1',
          limit = '20',
          situacao,
          mesAtual,
          dataEmissaoInicial,
          dataEmissaoFinal,
        } = request.query

        if (!companyId) {
          return reply.status(400).send({ message: 'companyId é obrigatório' })
        }

        let dataIni: Date | string | undefined = dataEmissaoInicial
        let dataFim: Date | string | undefined = dataEmissaoFinal

        if (mesAtual === 'true' && !dataIni && !dataFim) {
          const now = new Date()
          dataIni = startOfMonth(now)
          dataFim = endOfMonth(now)
        }

        const data = await listNfse({
          companyId,
          page: Number(page),
          limit: Number(limit),
          situacao,
          dataEmissaoInicial: dataIni,
          dataEmissaoFinal: dataFim,
        })

        return reply.send(data)
      } catch (error: any) {
        fastify.log.error(
          { error: error?.response?.data || error },
          'Erro ao listar NFSe do Bling',
        )

        return reply.status(500).send({
          message: 'Erro ao listar NFSe do Bling',
          error: error?.response?.data || error?.message,
        })
      }
    },
  )

  fastify.get<{
    Params: GetNfseByIdParams
    Querystring: GetNfseByIdQuery
  }>('/nfse/:id', async (request, reply) => {
    try {
      const { id } = request.params
      const { companyId } = request.query

      if (!companyId) {
        return reply.status(400).send({ message: 'companyId é obrigatório' })
      }

      const data = await getNfseById(companyId, id)

      request.log.info({ nfse: data }, 'NFSe detalhada do Bling')

      return reply.send(data)
    } catch (error: any) {
      fastify.log.error(
        { error: error?.response?.data || error },
        'Erro ao buscar NFSe por ID no Bling',
      )

      return reply.status(500).send({
        message: 'Erro ao buscar NFSe por ID no Bling',
        error: error?.response?.data || error?.message,
      })
    }
  })
}

export default blingNfseRoutes
