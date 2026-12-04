import type { Metadata } from 'next';
import { CalendarCheck, Phone, Video } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { faqNode, pageGraph } from '@/lib/schema';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookLink from '@/components/BookLink';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import QuestionForm from '@/components/contact/QuestionForm';
import StatusChip from '@/components/home/StatusChip';

export const metadata: Metadata = {
 title: { absolute: 'Contact | Dr. Varadharajan V, Iswarya Hospital Chennai' },
 description:
  'Contact Dr. Varadharajan V at Iswarya Hospital, 110 Rajiv Gandhi Salai (OMR), Tharamani, Chennai 600041. Phone, WhatsApp video consults, directions and hours.',
 alternates: { canonical: '/contact' },
};

const contactFaqs = [
 {
  question: 'What are the consultation hours?',
  answer:
   'Dr. Varadharajan consults at Iswarya Hospital, 110 Rajiv Gandhi Salai (OMR), Tharamani, Chennai, from Monday to Saturday, 9 am to 5 pm. The clinic is closed on Sunday. Consultations are by appointment, so please book or call before you visit.',
 },
 {
  question: 'What should I bring to my first consultation?',
  answer:
   'Bring your biopsy or pathology reports, scan films and CDs, discharge summaries, operation notes if you have them, and a list of your current medicines. These records help Dr. Varadharajan understand what has already been done and avoid repeating tests unless they are needed.',
 },
 {
  question: 'Can I get a first opinion without travelling?',
  answer:
   'Yes. A first opinion by WhatsApp video is available for patients who would otherwise need to travel. Share your reports with the team, and Dr. Varadharajan will review them. He will tell you if an in-person examination is needed before a decision can be made.',
 },
 {
  question: 'Can I ask for a second opinion on a planned surgery?',
  answer:
   'Yes. You can ask for a second opinion on a planned surgery. Bring your reports and the proposed plan to the consultation, or share them on WhatsApp first. Dr. Varadharajan will explain whether the plan sounds appropriate and what other options may exist.',
 },
];

const graph = pageGraph({
 path: '/contact',
 name: 'Contact',
 description:
  'Contact and location details for Dr. Varadharajan V at Iswarya Hospital, Tharamani, Chennai.',
 breadcrumbs: [{ name: 'Contact', path: '/contact' }],
 extra: [faqNode(`${siteConfig.url}/contact`, contactFaqs)],
});

const actionCards = [
 {
  id: 'visit',
  icon: CalendarCheck,
  title: 'Visit the clinic.',
  body: 'Request an in-person appointment at Iswarya Hospital.',
  dark: false,
  action: 'book',
 },
 {
  id: 'video',
  icon: Video,
  title: 'First opinion by video.',
  body: 'For patients outside Chennai, a WhatsApp video consultation before you travel.',
  dark: true,
  action: 'video',
 },
 {
  id: 'call',
  icon: Phone,
  title: 'Call the team.',
  body: `${siteConfig.displayPhone} · Mon to Sat, 9 am to 5 pm`,
  dark: false,
  action: 'call',
 },
] as const;

export default function ContactPage() {
 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />

   <section
    className="reveal w-full py-8 md:py-16 lg:py-28"
    style={{ backgroundColor: 'var(--paper)' }}
    data-ga-cta-location="contact_intro"
   >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
     <div className="max-w-3xl">
      <h1
       className="text-[40px] sm:text-6xl lg:text-[68px]"
       style={{ color: 'var(--color-primary-dark)', lineHeight: 1.05 }}
      >
       <span
        className="eyebrow mb-4 block"
        style={{ fontFamily: 'var(--font-figtree)', letterSpacing: '0.14em', lineHeight: 1.4 }}
       >
        Contact Dr. Varadharajan V
       </span>
       Three ways to <span className="accent">reach</span> him.
      </h1>
      <p className="mt-5 text-lg sm:text-xl" style={{ color: 'var(--color-text-muted)' }}>
       He consults at Iswarya Hospital, Tharamani, Chennai. Pick whichever is easiest for you.
      </p>
      <div className="mt-6">
       <StatusChip hours={siteConfig.workingHours} />
      </div>
     </div>
    </div>
   </section>

   <section className="w-full pb-8 md:pb-16 lg:pb-24" style={{ backgroundColor: 'var(--paper)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {actionCards.map((card) => {
       const Icon = card.icon;
       const textColor = card.dark ? '#ffffff' : 'var(--color-primary-dark)';
       const mutedColor = card.dark ? 'rgba(255,255,255,0.82)' : 'var(--color-text-muted)';
       return (
        <article
         key={card.id}
         className="flex h-full flex-col rounded-[28px] p-6 sm:p-7"
         style={{
          backgroundColor: card.dark ? 'var(--color-primary-dark)' : '#ffffff',
          border: card.dark ? '1px solid var(--color-primary-dark)' : '1px solid var(--line)',
         }}
        >
         <span
          className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{
           backgroundColor: card.dark ? 'rgba(255,255,255,0.12)' : 'var(--color-accent-tint)',
           color: card.dark ? '#ffffff' : 'var(--color-primary)',
          }}
         >
          <Icon size={24} aria-hidden="true" />
         </span>
         <h3 className="text-2xl font-semibold" style={{ color: textColor }}>
          {card.title}
         </h3>
         {card.action === 'call' ? (
          <div className="mt-3">
           <p className="text-2xl font-semibold tracking-tight" style={{ color: textColor }}>
            {siteConfig.displayPhone}
           </p>
           <p className="mt-2 text-[17px] leading-relaxed" style={{ color: mutedColor }}>
            Mon to Sat, 9 am to 5 pm
           </p>
          </div>
         ) : (
          <p className="mt-3 text-[17px] leading-relaxed" style={{ color: mutedColor }}>
           {card.body}
          </p>
         )}
         <div className="mt-auto pt-6">
          {card.action === 'book' && (
           <BookLink
            from="contact_card"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-[17px] font-semibold text-white"
            style={{ backgroundColor: 'var(--color-primary-dark)' }}
           >
            Book an appointment
           </BookLink>
          )}
          {card.action === 'video' && (
           <BookLink
            mode="video"
            from="contact_card"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-[17px] font-semibold"
            style={{ backgroundColor: '#ffffff', color: 'var(--color-primary-dark)' }}
           >
            Book a video consultation
           </BookLink>
          )}
          {card.action === 'call' && (
           <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border px-6 text-[17px] font-semibold"
            style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}
           >
            Call now
           </a>
          )}
         </div>
        </article>
       );
      })}
     </div>
    </div>
   </section>

   <div style={{ backgroundColor: 'var(--paper-2)', paddingTop: 'var(--section-padding-y)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <h2 className="max-w-3xl text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
      <span className="eyebrow mb-3 block" style={{ fontFamily: 'var(--font-figtree)' }}>
       Location
      </span>
      Find us in <span className="accent">Tharamani</span>.
     </h2>
    </div>
    <Location showHeading={false} />
   </div>

   <FAQ
    items={contactFaqs}
    id="contact-faq"
    eyebrow="Before you visit"
    title={<>Before you <span className="accent">visit</span>.</>}
    intro="Practical answers for your first consultation with Dr. Varadharajan."
   />

   <section className="w-full" style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--paper-2)' }}>
    <div className="px-4 sm:px-6 lg:px-8">
     <QuestionForm />
    </div>
   </section>
  </>
 );
}
