import type { Metadata } from 'next';
import { Suspense } from 'react';
import { directionsUrl, siteConfig } from '@/config/site';
import { pageGraph } from '@/lib/schema';
import { BOOKING_WHATSAPP_GENERIC_URL } from '@/lib/booking';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookingForm from '@/components/booking/BookingForm';
import HospitalMap from '@/components/HospitalMap';
import { GraduationCap, MapPin } from 'lucide-react';

export const metadata: Metadata = {
 title: { absolute: 'Book an Appointment | Dr. Varadharajan V, Surgical Oncologist, Chennai' },
 description:
  'Request an appointment with Dr. Varadharajan V, surgical oncologist at Iswarya Hospital, Tharamani, Chennai. In-person visits and WhatsApp video consultations, Mon to Sat.',
 alternates: { canonical: '/book' },
};

const graph = pageGraph({
 path: '/book',
 name: 'Book an Appointment',
 description:
  'Request an in-person or video consultation appointment with Dr. Varadharajan V at Iswarya Hospital, Tharamani, Chennai.',
 breadcrumbs: [{ name: 'Book an Appointment', path: '/book' }],
});

export default function BookPage() {
 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />
   <section
    className="w-full flex-1"
    style={{
     padding: 'var(--section-padding-y) 0',
     backgroundColor: 'var(--color-off-white)',
    }}
   >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="max-w-2xl mx-auto">
      <Breadcrumbs items={[{ name: 'Book an Appointment', path: '/book' }]} />
      <h1
       className="text-3xl sm:text-4xl font-bold mb-2"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Book an Appointment
      </h1>
      <p className="mb-6" style={{ color: 'var(--color-text-muted)' }}>
       Reply within working hours, Mon to Sat, 9 AM to 5 PM.
      </p>

      <Suspense fallback={<div className="min-h-[640px]" aria-hidden="true" />}>
       <BookingForm />
      </Suspense>

      <noscript>
       <p className="text-sm mt-4" style={{ color: 'var(--color-text-muted)' }}>
        Online booking needs JavaScript. You can{' '}
        <a
         href={BOOKING_WHATSAPP_GENERIC_URL}
         target="_blank"
         rel="noopener noreferrer"
         className="underline"
         style={{ color: 'var(--color-primary)' }}
        >
         message us on WhatsApp
        </a>{' '}
        or call{' '}
        <a
         href={`tel:${siteConfig.phone}`}
         className="underline"
         style={{ color: 'var(--color-primary)' }}
        >
         {siteConfig.displayPhone}
        </a>
        .
       </p>
      </noscript>
     </div>

     {/* Trust block */}
     <div className="max-w-2xl mx-auto mt-8">
      <div
       className="p-5 sm:p-6 rounded-2xl"
       style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
       }}
      >
       <div className="flex items-start gap-3">
        <GraduationCap
         size={20}
         className="shrink-0"
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
         {siteConfig.doctorName} · {siteConfig.qualifications}
        </p>
       </div>
       <div className="flex items-start gap-3 mt-4">
        <MapPin
         size={20}
         className="shrink-0"
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {siteConfig.clinicName}, {siteConfig.address}
         </p>
         <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm underline underline-offset-2"
          style={{ color: 'var(--color-primary)' }}
         >
          Get directions
         </a>
        </div>
       </div>
      </div>
     </div>

     {/* Map */}
     <div className="max-w-2xl mx-auto mt-8">
      <div
       className="rounded-2xl overflow-hidden"
       style={{
        height: '360px',
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
       }}
      >
       <HospitalMap />
      </div>
     </div>
    </div>
   </section>
  </>
 );
}
