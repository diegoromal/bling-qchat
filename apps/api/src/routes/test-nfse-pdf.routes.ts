import { AdnClient } from '@/http/adn-client'
import { FastifyInstance, FastifyPluginAsync } from 'fastify'

interface Params {
  companyId: string
  chave: string
}

const testNfsePdfRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  // GET /api/test/nfse-pdf/:companyId/:chave
  fastify.get<{ Params: Params }>(
    '/test/nfse-pdf/:companyId/:chave',
    async (request, reply) => {
      const { companyId, chave } = request.params

      try {
        const pdfBuffer = await AdnClient.getDanfsePdf({
          companyId,
          chaveAcesso: chave,
        })

        reply
          .header('Content-Type', 'application/pdf')
          .header('Content-Disposition', `inline; filename="nfse-${chave}.pdf"`)
          .send(pdfBuffer)
      } catch (err: any) {
        return reply.status(500).send({
          ok: false,
          companyId,
          chave,
          error: err.message,
        })
      }
    },
  )
}

export default testNfsePdfRoutes
