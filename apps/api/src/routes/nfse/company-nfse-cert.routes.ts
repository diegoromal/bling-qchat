import { FastifyInstance, FastifyPluginAsync } from 'fastify'
import { pipeline } from 'node:stream/promises'
import fs from 'node:fs'
import path from 'node:path'

import { env } from '@repo/env'
import { updateCompanyNfseConfig } from '@/services/nfse/company-config-nfse.service'
import { getMultipartFieldValue } from '@/utils/multipart'
import { NFSE_CERTS_DIR } from '@/config/nfse'

interface Params {
  id: string
}

const companyNfseCertRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.post<{ Params: Params }>(
    '/companies/:id/nfse-cert',
    async (request, reply) => {
      const { id: companyId } = request.params

      // autentication here:
      // if (request.user.companyId !== companyId) return reply.status(403)...

      const mp = await request.file()
      if (!mp) {
        return reply
          .status(400)
          .send({ message: 'Arquivo de certificado (cert) é obrigatório' })
      }

      if (mp.fieldname !== 'cert') {
        return reply
          .status(400)
          .send({ message: "Campo de arquivo deve se chamar 'cert'" })
      }

      const passphraseField = mp.fields.passphrase
      const nfseEnabledField = mp.fields.nfseEnabled

      const passphrase = getMultipartFieldValue(mp.fields, 'passphrase')
      const nfseEnabledRaw = getMultipartFieldValue(mp.fields, 'nfseEnabled')

      if (!passphrase) {
        return reply
          .status(400)
          .send({ message: "Campo 'passphrase' é obrigatório" })
      }

      const nfseEnabled = nfseEnabledRaw ? nfseEnabledRaw === 'true' : true

      if (!fs.existsSync(NFSE_CERTS_DIR)) {
        fs.mkdirSync(NFSE_CERTS_DIR, { recursive: true })
      }

      const certFilename = `${companyId}.pfx`
      const certPath = path.join(NFSE_CERTS_DIR, certFilename)

      await pipeline(mp.file, fs.createWriteStream(certPath))

      const company = await updateCompanyNfseConfig({
        companyId,
        nfseEnabled,
        certPassphrase: passphrase,
      })

      return reply.send({
        id: company.id,
        nfseEnabled: company.nfseEnabled,
        certFilename,
      })
    },
  )
}

export default companyNfseCertRoutes
