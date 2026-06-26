import { siteConfig } from '@/config/site'

export function buildWhatsAppUrl(message?: string) {
  const msg = message || siteConfig.whatsappGreeting
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`
}
