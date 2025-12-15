export function extractCnpjFromChave(chave: string): string | null {
  const digits = chave.replace(/\D/g, '')
  console.log('[NFSe] chave normalizada:', digits, 'len=', digits.length)

  if (digits.length === 44) {
    return digits.slice(6, 20)
  }

  if (digits.length === 50) {
    return digits.slice(9, 23)
  }

  return null
}
