import type { Multipart, MultipartFields } from '@fastify/multipart'

export function getMultipartFieldValue(
  fields: MultipartFields,
  name: string,
): string | undefined {
  const field = fields[name] as Multipart | Multipart[] | undefined
  if (!field) return undefined

  const item = Array.isArray(field) ? field[0] : field

  return (item as any).value as string | undefined
}
