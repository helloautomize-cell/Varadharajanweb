'use client';

import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';
import { CalendarCheck, Phone, MessageCircle } from 'lucide-react';

export default function MobileStickyBar() {
 const pathname = usePathname();
 // Never cover the booking form's submit button on the booking page itself.
 if (pathname === '/book') return null;

 return (
  <div
   className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
   style={{ backgroundColor: 'var(--color-primary-dark)', paddingBottom: 'env(safe-area-inset-bottom)' }}
   data-ga-cta-location="sticky_mobile"
  >
   <div className="flex">
    <BookLink
     from="sticky_mobile"
     className="flex-1 flex flex-col items-center justify-center py-3 text-white overflow-hidden"
     style={{ backgroundColor: 'var(--color-primary)' }}
    >
     <CalendarCheck size={20} />
     <span className="text-xs mt-1">Book Now</span>
    </BookLink>
    <a
     href={`tel:${siteConfig.phone}`}
     className="flex-1 flex flex-col items-center justify-center py-3 text-white border-l overflow-hidden"
     style={{ borderColor: 'rgba(255,255,255,0.2)' }}
    >
     <Phone size={20} />
     <span className="text-xs mt-1">Call Now</span>
    </a>
    <a
     href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Hello Doctor, I have a question about an appointment.')}`}
     target="_blank"
     rel="noopener noreferrer"
     className="flex-1 flex flex-col items-center justify-center py-3 text-white border-l overflow-hidden"
     style={{ borderColor: 'rgba(255,255,255,0.2)' }}
    >
     <MessageCircle size={20} />
     <span className="text-xs mt-1 whitespace-nowrap">WhatsApp</span>
    </a>
   </div>
  </div>
 );
}
