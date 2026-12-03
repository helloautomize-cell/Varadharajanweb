import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

interface BookLinkProps {
 /** Preselects the consultation type on /book. */
 mode?: 'in-person' | 'video';
 /** Treatment slug preselected in the "What do you need help with?" field. */
 treatment?: string;
 /** Placement identifier, stored only for analytics (cta_location). */
 from?: string;
 className?: string;
 style?: CSSProperties;
 children: ReactNode;
}

/**
 * Every "Book" CTA on the site routes through here so they all land on /book
 * with consistent query params and GA4 click tracking attributes.
 */
export default function BookLink({
 mode,
 treatment,
 from,
 className,
 style,
 children,
}: BookLinkProps) {
 const params = new URLSearchParams();
 if (mode) params.set('mode', mode);
 if (treatment) params.set('treatment', treatment);
 if (from) params.set('from', from);
 const query = params.toString();

 return (
  <Link
   href={`/book${query ? `?${query}` : ''}`}
   className={className}
   style={style}
   data-ga-event="book_appointment_click"
   data-ga-cta-text={typeof children === 'string' ? children : 'Book an appointment'}
  >
   {children}
  </Link>
 );
}
