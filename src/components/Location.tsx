import Image from 'next/image';
import Link from 'next/link';
import { directionsUrl, siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';
import HospitalMap from '@/components/HospitalMap';
import { MapPin, Clock, Mail, Phone, MessageCircle } from 'lucide-react';

export default function Location() {
 return (
  <section
   id="location"
   className="reveal w-full scroll-mt-24"
   style={{
    padding: 'var(--section-padding-y) 0',
    backgroundColor: 'var(--color-off-white)',
   }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-4xl sm:text-5xl text-center mb-12"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     <span className="eyebrow mb-3 block" style={{ fontFamily: 'var(--font-figtree)' }}>Location and contact</span>
     Find us in <span className="accent">Tharamani</span>.
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
     {/* Contact Information */}
     <div
      className="p-8 rounded-2xl"
      style={{
       backgroundColor: '#ffffff',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
      data-ga-cta-location="contact_info"
     >
      <h3
       className="text-xl font-bold mb-6"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Contact details
      </h3>

      <div className="space-y-6">
       <div className="flex items-start gap-4">
        <MapPin
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Address
         </h4>
         <p
          className="text-sm"
          style={{ color: 'var(--color-text-muted)' }}
         >
          {siteConfig.address}
         </p>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Clock
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Working Hours
         </h4>
         <p
          className="text-sm"
          style={{ color: 'var(--color-text-muted)' }}
         >
          {siteConfig.workingHours}
         </p>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Phone
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Phone
         </h4>
         <a
          href={`tel:${siteConfig.phone}`}
          className="inline-flex min-h-11 items-center py-2 text-sm"
          style={{ color: 'var(--color-primary)' }}
         >
          {siteConfig.displayPhone}
         </a>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Mail
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Email
         </h4>
         <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex min-h-11 items-center break-all py-2 text-sm"
          style={{ color: 'var(--color-primary)' }}
         >
          {siteConfig.email}
         </a>
        </div>
       </div>
      </div>

      <div className="flex flex-col gap-3 mt-6 items-start">
       <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium"
        style={{
         backgroundColor: 'var(--color-primary)',
         color: '#ffffff',
         borderRadius: 'var(--radius-button)',
        }}
       >
        Get Directions
       </a>
       <BookLink
        mode="video"
        from="location_section"
        className="inline-flex min-h-11 items-center gap-2 py-2 text-sm underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
       >
        <MessageCircle size={16} />
        Book a video consultation
       </BookLink>
       <Link
        href="/patients-from-outside-chennai"
        className="inline-flex min-h-11 items-center py-2 text-sm underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
        data-ga-event="cta_click"
        data-ga-cta-text="Travelling for treatment?"
       >
        Travelling for treatment?
       </Link>
      </div>
     </div>

     {/* Book an Appointment */}
     <div
      className="p-8 rounded-2xl flex flex-col items-start justify-center"
      style={{
       backgroundColor: '#ffffff',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
      data-ga-cta-location="location_section"
     >
      <h3
       className="text-xl font-bold mb-3"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Book an appointment
      </h3>
      <p
       className="text-sm mb-6"
       style={{ color: 'var(--color-text-muted)' }}
      >
       Request an in-person visit or a WhatsApp video consultation. Reply
       within working hours, {siteConfig.workingHours}.
      </p>
      <BookLink
       from="location_section"
       className="inline-flex items-center justify-center px-8 py-3 text-white font-medium"
       style={{
        backgroundColor: 'var(--color-primary)',
        borderRadius: 'var(--radius-button)',
       }}
      >
       Book an appointment
      </BookLink>
     </div>
    </div>

    {/* Hospital photo + Google Map */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
     <div
      className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto"
      style={{
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
       minHeight: '0',
      }}
     >
      <Image
       src="/images/hospital/hospital-exterior.webp"
       alt="Iswarya Hospital exterior, OMR, Chennai"
       width={1036}
       height={776}
       sizes="(max-width: 1024px) 100vw, 50vw"
       className="object-cover w-full h-full"
      />
     </div>
     <div
      className="rounded-2xl overflow-hidden"
      style={{
       height: '450px',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
     >
      <HospitalMap />
     </div>
    </div>
   </div>
  </section>
 );
}
