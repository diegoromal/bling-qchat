import { updateCompanyNfseConfig } from '@/services/nfse/company-config-nfse.service'
import { FastifyInstance, FastifyPluginAsync } from 'fastify'

interface Params {
  id: string
}

interface Body {
  nfseEnabled: boolean
  certPassphrase?: string
}

const companyNfseRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.patch<{
    Params: Params
    Body: Body
  }>('/companies/:id/nfse-config', async (request, reply) => {
    const { id } = request.params
    const { nfseEnabled, certPassphrase } = request.body

    if (typeof nfseEnabled !== 'boolean') {
      return reply
        .status(400)
        .send({ message: 'nfseEnabled é obrigatório e boolean' })
    }

    const updated = await updateCompanyNfseConfig({
      companyId: id,
      nfseEnabled,
      certPassphrase,
    })

    return reply.send({
      id: updated.id,
      nfseEnabled: updated.nfseEnabled,
    })
  })
}

export default companyNfseRoutes
