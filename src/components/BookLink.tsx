import Link from 'next/link';
import type { ComponentProps } from 'react';

interface BookLinkProps extends Omit<ComponentProps<typeof Link>, 'href'> {
 /** Preselects the consultation type on /book. */
 mode?: 'in-person' | 'video';
 /** Treatment slug preselected in the "What do you need help with?" field. */
 treatment?: string;
 /** Placement identifier, stored only for analytics (cta_location). */
 from?: string;
}

/**
 * Every "Book" CTA on the site routes through here so they all land on /book
 * with consistent query params and GA4 click tracking attributes.
 */
/** Best-effort visible label for GA4 cta_text when children mix icons and text. */
function childText(children: unknown): string {
 if (typeof children === 'string') return children.trim();
 if (Array.isArray(children)) {
  for (const child of children) {
   const text = childText(child);
   if (text) return text;
  }
 }
 return '';
}

export default function BookLink({
 mode,
 treatment,
 from,
 children,
 ...rest
}: BookLinkProps) {
 const params = new URLSearchParams();
 if (mode) params.set('mode', mode);
 if (treatment) params.set('treatment', treatment);
 if (from) params.set('from', from);
 const query = params.toString();

 return (
  <Link
   href={`/book${query ? `?${query}` : ''}`}
   {...rest}
   className={['cta-book', rest.className].filter(Boolean).join(' ')}
   data-ga-event="book_appointment_click"
   data-ga-cta-text={childText(children) || 'Book an appointment'}
  >
   {children}
  </Link>
 );
}
