import { siteConfig } from '@/config/site';

/** wa.me link with a prefilled question about one treatment ("Ask about this"). */
export function askAboutUrl(topic: string): string {
 const text = `Hello Dr. Varadharajan, I would like to ask about ${topic}. Sent from drvaradharajan.com`;
 return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}
