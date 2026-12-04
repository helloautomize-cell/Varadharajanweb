import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { pageGraph } from '@/lib/schema';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
 title: { absolute: 'Appointment, Cancellation and Refund | Dr. Varadharajan V, Chennai' },
 description:
  'How appointment requests, rescheduling, cancellation and fees work for consultations with Dr. Varadharajan V at Iswarya Hospital, Chennai.',
 alternates: { canonical: '/appointments' },
};

const graph = pageGraph({
 path: '/appointments',
 name: 'Appointment, Cancellation and Refund',
 description:
  'How appointment requests, rescheduling, cancellation and fees work for consultations with Dr. Varadharajan V at Iswarya Hospital, Chennai.',
 breadcrumbs: [{ name: 'Appointment, Cancellation and Refund', path: '/appointments' }],
});

const sections: { heading: string; body: string[] }[] = [
 {
  heading: 'How booking works',
  body: [
   'You request an appointment through the form on this website, which opens WhatsApp with your details written for you. You press Send in WhatsApp to finish. The website itself does not store or email your request.',
   `Your appointment is confirmed only when the team replies by WhatsApp or phone. Outpatient consultations run ${siteConfig.workingHours}.`,
  ],
 },
 {
  heading: 'Rescheduling and cancellation',
  body: [
   `If you need to move or cancel an appointment, please message or call ${siteConfig.displayPhone} as early as you can, so the time can be offered to another patient.`,
   'If the doctor is called away for an emergency operation, the team will contact you to offer another time.',
  ],
 },
 {
  heading: 'Fees and refunds',
  body: [
   'No payment is taken on this website. Consultation, test and treatment charges are billed by Iswarya Hospital at the time of your visit, as per the hospital’s current rates.',
   'Questions about bills, estimates or refunds are handled by the Iswarya Hospital billing desk under the hospital’s own policy.',
  ],
 },
 {
  heading: 'Video consultations',
  body: [
   'First opinions by WhatsApp video are available for patients who live away from Chennai. The doctor will tell you if you need to come in person before a decision can be made.',
  ],
 },
];

export default function AppointmentsPolicyPage() {
 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />
   <section
    className="reveal w-full flex-1"
    style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
   >
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs items={[{ name: 'Appointment, Cancellation and Refund', path: '/appointments' }]} />
     <h1
      className="text-3xl sm:text-4xl font-bold mb-3"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Appointment, Cancellation and Refund
     </h1>
     <p className="text-sm mb-10" style={{ color: 'var(--color-text-muted)' }}>
      Last updated: December 2026
     </p>
     {sections.map((s) => (
      <div key={s.heading} className="mb-8">
       <h2
        className="text-xl font-bold mb-3"
        style={{ color: 'var(--color-primary-dark)' }}
       >
        {s.heading}
       </h2>
       {s.body.map((p, i) => (
        <p
         key={i}
         className="leading-relaxed mb-3"
         style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}
        >
         {p}
        </p>
       ))}
      </div>
     ))}
    </div>
   </section>
  </>
 );
}
