import { prepareNfseWhatsappData } from '@/services/whatsapp/prepare-nfse.service'
import { FastifyInstance, FastifyPluginAsync } from 'fastify'

interface PreviewParams {
  id: string
}

interface PreviewQuery {
  companyId: string
}

const nfsePreviewRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.get<{
    Params: PreviewParams
    Querystring: PreviewQuery
  }>('/nfse/:id/preview-whatsapp', async (request, reply) => {
    try {
      const { id } = request.params
      const { companyId } = request.query

      if (!companyId) {
        return reply.status(400).send({ message: 'companyId é obrigatório' })
      }

      const preview = await prepareNfseWhatsappData({
        companyId,
        nfseId: id,
      })

      return reply.send(preview)
    } catch (err: any) {
      request.log.error(
        { err: err?.response?.data || err },
        'Erro ao montar preview de NFSe para WhatsApp',
      )

      return reply.status(500).send({
        message: 'Erro ao montar preview de NFSe para WhatsApp',
        error: err?.response?.data || err?.message,
      })
    }
  })
}

export default nfsePreviewRoutes
