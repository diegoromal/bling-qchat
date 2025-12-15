import { NFSE_PDFS_DIR } from '@/config/nfse'
import { AdnClient } from '@/http/adn-client'
import { registerNfseView } from '@/services/nfse/nfse-view.service'
import { extractCnpjFromChave } from '@/utils/nfse'
import { prisma } from '@repo/db'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import fs from 'node:fs'
import path from 'node:path'

interface Params {
  chaveAcesso: string
}

const publicNfseRoutes: FastifyPluginAsync = async (
  fastify: FastifyInstance,
) => {
  fastify.get<{ Params: Params }>(
    '/nfse=:chaveAcesso',
    async (request, reply) => {
      const { chaveAcesso } = request.params

      const pdfPath = `/public/nfse=${encodeURIComponent(chaveAcesso)}`

      try {
        const cnpj = extractCnpjFromChave(chaveAcesso)
        if (!cnpj) {
          return reply.status(400).send({ message: 'Chave de acesso inválida' })
        }

        const company = await prisma.company.findFirst({
          where: {
            cnpj: cnpj,
            nfseEnabled: true,
          },
        })

        if (!company) {
          return reply.status(404).send({
            message: 'Empresa emissora não encontrada para essa chave',
          })
        }

        const companyId = company.id

        const companyDir = path.join(NFSE_PDFS_DIR, companyId)
        const pdfPath = path.join(companyDir, `${chaveAcesso}.pdf`)

        if (!fs.existsSync(companyDir)) {
          fs.mkdirSync(companyDir, { recursive: true })
        }

        if (!fs.existsSync(pdfPath)) {
          const pdfBuffer = await AdnClient.getDanfsePdf({
            companyId,
            chaveAcesso,
          })

          fs.writeFileSync(pdfPath, pdfBuffer)
        }

        await registerNfseView(companyId, chaveAcesso)

        const stream = fs.createReadStream(pdfPath)

        return reply
          .header('Content-Type', 'application/pdf')
          .header(
            'Content-Disposition',
            `inline; filename="nfse-${chaveAcesso}.pdf"`,
          )
          .send(stream)
      } catch (error: any) {
        request.log.error({ error }, 'Erro ao servir NFSe curta')
        return reply.status(500).send({
          message: 'Erro ao carregar DANFSe',
          error: error.message,
        })
      }
    },
  )
}

export default publicNfseRoutes
