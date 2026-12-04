import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { pageGraph } from '@/lib/schema';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
 title: { absolute: 'Patient Rights and Responsibilities | Dr. Varadharajan V, Chennai' },
 description:
  'Your rights and responsibilities as a patient of Dr. Varadharajan V at Iswarya Hospital, Chennai, based on the Charter of Patients’ Rights.',
 alternates: { canonical: '/patient-rights' },
};

const graph = pageGraph({
 path: '/patient-rights',
 name: 'Patient Rights and Responsibilities',
 description:
  'Your rights and responsibilities as a patient of Dr. Varadharajan V at Iswarya Hospital, Chennai, based on the Charter of Patients’ Rights.',
 breadcrumbs: [{ name: 'Patient Rights and Responsibilities', path: '/patient-rights' }],
});

const sections: { heading: string; body: string[] }[] = [
 {
  heading: 'Your rights',
  body: [
   'This page follows the Charter of Patients’ Rights published by the Ministry of Health and Family Welfare, Government of India. As a patient you have the right to:',
   'Information about your illness, the tests you need, the treatment options, their likely benefits and risks, and the expected costs, in words you understand.',
   'Copies of your case papers, reports and discharge summary.',
   'Give or refuse informed consent before any operation or major procedure, after the risks and alternatives have been explained to you.',
   'Privacy and confidentiality. Your medical information is shared only with the people caring for you, or as the law requires.',
   'Seek a second opinion from another doctor at any point, and receive the records needed for it.',
   'Choose where you buy medicines or have tests done.',
   'Be treated with dignity and without discrimination of any kind.',
   'Raise a concern or complaint and receive a response.',
  ],
 },
 {
  heading: 'Your responsibilities',
  body: [
   'Share your full medical history, current medicines, allergies and earlier reports, so that the plan is based on complete information.',
   'Follow the treatment plan you have agreed to, and tell the team if you decide to stop or change it.',
   'Let the team know as early as you can if you need to cancel or move an appointment.',
   'Treat doctors, nurses and other patients with respect.',
   'Settle hospital bills as per Iswarya Hospital’s billing policy.',
  ],
 },
 {
  heading: 'Concerns and complaints',
  body: [
   `If you have a concern about your care, please tell ${siteConfig.doctorName} or the team directly by phone or WhatsApp on ${siteConfig.displayPhone}. Concerns about hospital services can also be raised with the Iswarya Hospital front desk.`,
  ],
 },
];

export default function PatientRightsPage() {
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
     <Breadcrumbs items={[{ name: 'Patient Rights and Responsibilities', path: '/patient-rights' }]} />
     <h1
      className="text-3xl sm:text-4xl font-bold mb-3"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Patient Rights and Responsibilities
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
