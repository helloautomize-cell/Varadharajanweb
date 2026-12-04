import Image from 'next/image';
import { MessageCircle, Phone } from 'lucide-react';
import BookLink from '@/components/BookLink';
import { siteConfig } from '@/config/site';
import StatusChip from '@/components/home/StatusChip';

/** Closing CTA: one quiet line with Book, Call and WhatsApp (kit v3, 5.12). */
export default function ConsultCTA() {
 const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Hello Dr. Varadharajan, I have a question about an appointment.')}`;
 return (
  <section
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--paper)' }}
   data-ga-cta-location="consult_cta"
  >
   <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <Image
     src="/images/doctor/consult-photo.webp"
     alt="Dr. Varadharajan V"
     width={96}
     height={96}
     className="mx-auto mb-6 h-24 w-24 rounded-full object-cover"
     style={{ border: '4px solid #ffffff', boxShadow: '0 8px 20px rgba(27,40,54,0.12)' }}
    />
    <h2 className="text-4xl sm:text-6xl" style={{ color: 'var(--color-primary-dark)' }}>
     Start with a <span className="accent">conversation</span>.
    </h2>
    <p className="mx-auto mt-4 max-w-xl text-lg" style={{ color: 'var(--color-text-muted)' }}>
     Bring your reports. Dr. Varadharajan will explain what they mean and what your options are, in plain words.
    </p>
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
     <BookLink
      from="consult_cta"
      className="inline-flex min-h-12 items-center justify-center rounded-full px-8 font-semibold text-white"
      style={{ backgroundColor: 'var(--color-primary-dark)' }}
     >
      Book a consultation
     </BookLink>
     <a
      href={`tel:${siteConfig.phone}`}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-7 font-semibold"
      style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}
     >
      <Phone size={18} aria-hidden="true" /> Call
     </a>
     <a
      href={wa}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-7 font-semibold"
      style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}
      data-ga-event="whatsapp_click"
      data-ga-cta-location="consult_cta"
     >
      <MessageCircle size={18} aria-hidden="true" /> WhatsApp
     </a>
    </div>
    <div className="mt-6 flex justify-center">
     <StatusChip hours={siteConfig.workingHours} />
    </div>
   </div>
  </section>
 );
}
