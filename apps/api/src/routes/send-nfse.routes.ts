import { sendNfseByWhatsapp } from '@/services/whatsapp/send-nfse.service'
import { FastifyInstance, FastifyPluginAsync } from 'fastify'

interface SendParams {
  id: string
}

interface SendQuery {
  companyId: string
}

const nfseSendRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.post<{
    Params: SendParams
    Querystring: SendQuery
  }>('/nfse/:id/send-whatsapp', async (request, reply) => {
    const { id } = request.params
    const { companyId } = request.query

    if (!companyId) {
      return reply.status(400).send({ message: 'companyId é obrigatório' })
    }

    const result = await sendNfseByWhatsapp({
      companyId,
      nfseId: id,
    })

    return reply.send(result)
  })
}

export default nfseSendRoutes
