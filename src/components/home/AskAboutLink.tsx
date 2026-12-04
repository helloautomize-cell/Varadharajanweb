import { MessageCircle } from 'lucide-react';
import { askAboutUrl } from '@/lib/whatsapp';

/** "Ask about this" button: opens WhatsApp with the treatment name prefilled. */
export default function AskAboutLink({
 topic,
 location,
 className = '',
}: {
 topic: string;
 location: string;
 className?: string;
}) {
 return (
  <a
   href={askAboutUrl(topic)}
   target="_blank"
   rel="noopener"
   className={`relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${className}`}
   style={{ border: '1px solid var(--line)', color: 'var(--color-primary-dark)', backgroundColor: '#ffffff' }}
   data-ga-event="whatsapp_click"
   data-ga-cta-text={`Ask about ${topic}`}
   data-ga-cta-location={location}
   aria-label={`Ask about this: ${topic} on WhatsApp`}
  >
   <MessageCircle size={16} aria-hidden="true" />
   Ask about this
  </a>
 );
}
