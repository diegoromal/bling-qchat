import Fastify from 'fastify'
import blingNfseRoutes from './routes/bling-nfse.routes'
import { env } from '@repo/env'
import blingAuthRoutes from './routes/bling-auth.routes'
import nfsePreviewRoutes from './routes/nfse-preview.routes'
import nfseSendRoutes from './routes/send-nfse.routes'
import companyNfseRoutes from './routes/nfse/company-config-nfse.routes'
import multipart from '@fastify/multipart'
import companyNfseCertRoutes from './routes/nfse/company-nfse-cert.routes'
import testNfsePdfRoutes from './routes/test-nfse-pdf.routes'
import publicNfseRoutes from './routes/nfse/public-nfse.routes'

async function bootstrap() {
  const fastify = Fastify({ logger: true })

  await fastify.register(multipart, { limits: { fileSize: 5 * 1024 * 1024 } })

  fastify.register(blingNfseRoutes, { prefix: '/bling' })
  fastify.register(blingAuthRoutes, { prefix: '/bling' })
  fastify.register(nfsePreviewRoutes, { prefix: '/bling' })
  fastify.register(nfseSendRoutes, { prefix: '/bling' })

  fastify.register(publicNfseRoutes, { prefix: '/public' })

  fastify.register(companyNfseRoutes, { prefix: '/api' })
  fastify.register(companyNfseCertRoutes, { prefix: '/api' })
  fastify.register(testNfsePdfRoutes, { prefix: '/api' })

  const port = Number(env.SERVER_PORT)
  const host = '0.0.0.0'

  try {
    await fastify.listen({ port, host })
    fastify.log.info(`Server rodando em http://${host}:${port}`)
  } catch (error) {
    fastify.log.error(error)
    process.exit(1)
  }
}

bootstrap()
