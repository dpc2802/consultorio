import { siteConfig } from "../config/site";

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
