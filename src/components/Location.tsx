import Link from 'next/link';
import { directionsUrl, siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';
import HospitalMap from '@/components/HospitalMap';
import StatusChip from '@/components/home/StatusChip';
import WeekHours from '@/components/contact/WeekHours';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

const whatsappQuestionUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
 'Hello Dr. Varadharajan, I have a question.',
)}`;

export default function Location({ showHeading = true }: { showHeading?: boolean }) {
 const contactRows = [
  {
   label: 'Phone',
   value: siteConfig.displayPhone,
   href: `tel:${siteConfig.phone}`,
   icon: Phone,
   external: false,
  },
  {
   label: 'WhatsApp',
   value: siteConfig.displayPhone,
   href: whatsappQuestionUrl,
   icon: MessageCircle,
   external: true,
  },
  {
   label: 'Email',
   value: siteConfig.email,
   href: `mailto:${siteConfig.email}`,
   icon: Mail,
   external: false,
  },
 ];

 return (
  <section
   id="location"
   className="reveal w-full scroll-mt-24"
   style={{
    padding: showHeading ? 'var(--section-padding-y) 0' : '32px 0 var(--section-padding-y)',
    backgroundColor: 'var(--paper-2)',
   }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {showHeading && (
     <div className="mb-10 max-w-3xl">
      <h2
       className="text-4xl sm:text-5xl"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       <span className="eyebrow mb-3 block" style={{ fontFamily: 'var(--font-figtree)' }}>
        Location and contact
       </span>
       Find us in <span className="accent">Tharamani</span>.
      </h2>
     </div>
    )}

    <div
     className="grid overflow-hidden rounded-[32px] lg:grid-cols-[0.9fr_1.1fr]"
     style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}
     data-ga-cta-location="contact_info"
    >
     <div className="p-8 sm:p-10">
      <div>
       <p className="text-[17px] font-bold" style={{ color: 'var(--ink)' }}>
        {siteConfig.clinicName}
       </p>
       <p className="mt-2 text-[17px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        {siteConfig.address}
       </p>
      </div>

      <div className="mt-5">
       <StatusChip hours={siteConfig.workingHours} />
      </div>

      <div className="mt-7">
       <p className="mb-3 text-sm font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
        Consultation hours
       </p>
       <WeekHours />
      </div>

      <div className="mt-7" style={{ borderTop: '1px solid var(--line)' }}>
       {contactRows.map((row) => {
        const Icon = row.icon;
        return (
         <a
          key={row.label}
          href={row.href}
          target={row.external ? '_blank' : undefined}
          rel={row.external ? 'noopener' : undefined}
          className="flex min-h-12 items-center gap-4 py-3"
          style={{ borderBottom: '1px solid var(--line)', color: 'var(--ink)' }}
         >
          <span
           className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
           style={{ backgroundColor: 'var(--color-accent-tint)', color: 'var(--color-primary)' }}
          >
           <Icon size={19} aria-hidden="true" />
          </span>
          <span className="min-w-0">
           <span className="block text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {row.label}
           </span>
           <span className="block break-words text-[17px] font-semibold">{row.value}</span>
          </span>
         </a>
        );
       })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-ga-cta-location="location_section">
       <BookLink
        from="location_section"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full px-6 text-[17px] font-semibold text-white"
        style={{ backgroundColor: 'var(--color-primary-dark)' }}
       >
        Book an appointment
       </BookLink>
       <a
        href={directionsUrl}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border px-6 text-[17px] font-semibold"
        style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}
       >
        Get directions
       </a>
      </div>

      <div className="mt-3 flex flex-col sm:flex-row sm:gap-6">
       <BookLink
        mode="video"
        from="location_section"
        className="inline-flex min-h-12 items-center text-[17px] font-medium underline underline-offset-4"
        style={{ color: 'var(--color-primary)' }}
       >
        Book a video consultation
       </BookLink>
       <Link
        href="/patients-from-outside-chennai"
        className="inline-flex min-h-12 items-center text-[17px] font-medium underline underline-offset-4"
        style={{ color: 'var(--color-primary)' }}
        data-ga-event="cta_click"
        data-ga-cta-text="Travelling for treatment?"
       >
        Travelling for treatment?
       </Link>
      </div>

      <p className="mt-5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
       Medical emergency? Call{' '}
       <a href="tel:108" className="font-semibold" style={{ color: '#b42318' }}>
        108
       </a>{' '}
       or{' '}
       <a href="tel:112" className="font-semibold" style={{ color: '#b42318' }}>
        112
       </a>
       .
      </p>
     </div>

     <div
      className="relative h-[320px] border-t lg:h-auto lg:min-h-[520px] lg:border-l lg:border-t-0"
      style={{ borderColor: 'var(--line)' }}
     >
      <HospitalMap />
      <div
       className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
       style={{
        backgroundColor: 'rgba(255,255,255,0.94)',
        border: '1px solid var(--line)',
        color: 'var(--ink)',
        boxShadow: '0 8px 20px rgba(27,40,54,0.10)',
       }}
      >
       <MapPin size={16} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
       Iswarya Hospital, OMR
      </div>
     </div>
    </div>
   </div>
  </section>
 );
}
