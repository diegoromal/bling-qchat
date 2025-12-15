export function toWhatsappNumber(
  raw: string,
  defaultCountryCode = '55',
): string | null {
  if (!raw) return null

  const digits = raw.replace(/\D/g, '')

  if (!digits) return null

  if (digits.startsWith(defaultCountryCode)) {
    return digits
  }

  if (digits.length === 10 || digits.length === 11) {
    return defaultCountryCode + digits
  }

  return digits
}
