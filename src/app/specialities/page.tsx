import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Clock, FileText, Plane, Languages, ArrowRight } from 'lucide-react';
import { allTreatments, treatmentCategories, categoryAnchor, siteConfig } from '@/config/site';
import SpecialityCard from '@/components/SpecialityCard';
import TreatmentIcon from '@/components/icons/TreatmentIcon';
import ConcernFinder from '@/components/home/ConcernFinder';
import WhyChooseUs from '@/components/WhyChooseUs';
import ConsultCTA from '@/components/ConsultCTA';
import StatusChip from '@/components/home/StatusChip';
import Breadcrumbs from '@/components/Breadcrumbs';
import ReviewerLine from '@/components/ReviewerLine';
import FAQ from '@/components/FAQ';
import { pageGraph, faqNode } from '@/lib/schema';
import { askAboutUrl } from '@/lib/whatsapp';

const specialitiesFaqs = [
 {
  question: 'Which speciality should I consult for my diagnosis?',
  answer: 'Match the speciality to the organ involved: breast surgery for breast tumours, GI oncology for stomach or bowel cancers, and so on. If you are unsure, share your reports by phone or WhatsApp and we will point you to the right consultation.',
 },
 {
  question: 'Are all these surgeries done by one surgeon?',
  answer: 'Yes. Dr. Varadharajan V is a surgical oncologist covering breast, GI, gynaecological, thoracic, head and neck, and peritoneal cancers, so patients are not passed between multiple surgeons as the diagnosis becomes clearer.',
 },
 {
  question: 'Do you offer laparoscopic or robotic surgery for all specialities?',
  answer: 'Keyhole techniques are used wherever they can achieve the same complete removal as open surgery. Suitability depends on the tumour, its position and stage, and is decided case by case after reviewing your scans.',
 },
 {
  question: 'How do I book a consultation for a speciality?',
  answer: 'Call +91 94442 46315 or message on WhatsApp to request an appointment. Consultations run Monday to Saturday, 9 AM to 5 PM at Iswarya Hospital, Tharamani, Chennai.',
 },
];

export const metadata: Metadata = {
  title: { absolute: 'Cancer Surgery Specialities in Chennai | Dr Varadharajan V' },
  description:
    'All surgical oncology specialities at Iswarya Hospital, Chennai: breast, GI, gynaecological, thoracic, head and neck, HIPEC and minimal access surgery.',
  alternates: {
    canonical: '/specialities',
  },
};

const graph = pageGraph({
  path: '/specialities',
  name: 'Our Specialities',
  description:
    'Surgical oncology specialities at Iswarya Hospital, Chennai: breast, GI, gynaecological, thoracic, head and neck, HIPEC and minimal access surgery.',
  breadcrumbs: [{ name: 'Specialities', path: '/specialities' }],
  extra: [faqNode(`${siteConfig.url}/specialities`, specialitiesFaqs)],
});

const groupMeta: Record<string, { title: string; intro: string }> = {
 General: { title: 'Surgical oncology', intro: 'For any solid cancer where an operation is part of the plan.' },
 Breast: { title: 'Breast', intro: 'Breast lumps, breast cancer, and keeping the shape of the breast where it is safe.' },
 'GI & Abdominal': {
  title: 'Stomach, bowel and abdomen',
  intro: 'Cancers of the food pipe, stomach, bowel, liver and pancreas, and of the lining of the abdomen.',
 },
 'Gynae, Thoracic & Head-Neck': {
  title: 'Gynae, chest, head and neck',
  intro: 'The womb, cervix and ovaries; the lungs and chest; the mouth, throat and thyroid.',
 },
};

export default function SpecialitiesPage() {
 const groups = treatmentCategories
  .map((c) => ({ ...c, ...groupMeta[c.id], items: allTreatments.filter((t) => t.category === c.id) }))
  .filter((g) => g.items.length > 0);
 let n = 0;

 return (
  <>
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

   {/* Hero */}
   <section className="w-full" style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--paper)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs items={[{ name: 'Specialities', path: '/specialities' }]} />
     <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
      <div>
       <h1 className="text-[40px] sm:text-6xl lg:text-7xl" style={{ color: 'var(--color-primary-dark)', lineHeight: 1.04 }}>
        <span className="eyebrow mb-4 block" style={{ fontFamily: 'var(--font-figtree)', letterSpacing: '0.14em', lineHeight: 1.4 }}>
         Cancer surgery specialities in Chennai
        </span>
        {allTreatments.length} treatments. <span className="accent">One</span> surgeon.
       </h1>
       <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        Dr. Varadharajan V treats cancers of the breast, digestive system, womb and ovaries, chest, head and neck, and
        the lining of the abdomen at Iswarya Hospital, Tharamani. Every plan is made case by case, using open, keyhole or
        robotic surgery, and major decisions are reviewed by a tumour board. You see the same surgeon from the first
        consultation to follow-up.
       </p>
       {/* Jump chips */}
       <ul className="mt-8 flex flex-wrap gap-2">
        {groups.map((g) => (
         <li key={g.id}>
          <a
           href={`#${categoryAnchor(g.id)}`}
           className="inline-flex min-h-12 items-center gap-2 rounded-full pl-2 pr-4 text-[15px] font-semibold"
           style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)', color: 'var(--ink)' }}
          >
           <span className="inline-flex h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--paper-2)', color: 'var(--color-primary-dark)' }}>
            <TreatmentIcon slug={g.items[0].slug} size={20} />
           </span>
           {g.title}
           <span style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>{g.items.length}</span>
          </a>
         </li>
        ))}
       </ul>
      </div>
      <ConcernFinder />
     </div>
    </div>
   </section>

   {/* Groups */}
   {groups.map((g, gi) => (
    <section
     key={g.id}
     id={categoryAnchor(g.id)}
     className="reveal w-full scroll-mt-24"
     style={{ padding: 'var(--section-padding-y) 0', backgroundColor: gi % 2 === 0 ? 'var(--paper-2)' : 'var(--paper)' }}
    >
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
       <div>
        <p className="eyebrow mb-2">{String(gi + 1).padStart(2, '0')} · {g.items.length} {g.items.length === 1 ? 'treatment' : 'treatments'}</p>
        <h2 className="text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
         {g.title}
        </h2>
       </div>
       <p className="text-lg lg:text-right" style={{ color: 'var(--color-text-muted)' }}>{g.intro}</p>
      </div>
      {g.items.length === 1 ? (
       <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <SpecialityCard treatment={g.items[0]} index={++n} />
        <figure className="relative min-h-[260px] overflow-hidden rounded-3xl lg:col-span-2">
         <Image
          src="/images/hospital/hospital-exterior-banner.webp"
          alt="Iswarya Hospital on OMR, Tharamani, Chennai"
          fill
          sizes="(min-width: 1024px) 800px, 100vw"
          className="object-cover"
         />
         <figcaption
          className="absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-medium"
          style={{ backgroundColor: 'rgba(255,255,255,0.92)', color: 'var(--ink)' }}
         >
          Iswarya Hospital, OMR, Chennai. Where he consults and operates.
         </figcaption>
        </figure>
       </div>
      ) : (
       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {g.items.map((t) => (
         <SpecialityCard key={t.slug} treatment={t} index={++n} />
        ))}
       </div>
      )}
     </div>
    </section>
   ))}

   <WhyChooseUs />

   {/* Planning your visit: bento */}
   <section className="reveal w-full" style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--paper)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <p className="eyebrow mb-3">Planning your visit</p>
     <h2 className="mb-10 text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
      Small steps that make the first visit <span className="accent">count</span>.
     </h2>
     <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-3xl p-6 lg:col-span-2" style={{ backgroundColor: 'var(--color-primary-dark)', color: '#fff' }}>
       <Clock size={24} aria-hidden="true" style={{ color: '#9ed3ea' }} />
       <p className="mt-4 text-2xl" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>OPD hours</p>
       <p className="mt-2" style={{ color: 'rgba(255,255,255,0.82)' }}>
        Iswarya Hospital, 110 Rajiv Gandhi Salai (OMR), Tharamani. Consultations by appointment.
       </p>
       <div className="mt-4">
        <StatusChip hours={siteConfig.workingHours} tone="dark" />
       </div>
      </div>
      <div className="rounded-3xl p-6" style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}>
       <FileText size={24} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
       <p className="mt-4 text-xl font-semibold" style={{ color: 'var(--ink)' }}>What to bring</p>
       <ul className="mt-2 space-y-1" style={{ color: 'var(--color-text-muted)' }}>
        <li>Biopsy reports</li>
        <li>Scan films and CDs</li>
        <li>Discharge summaries</li>
        <li>A list of your medicines</li>
       </ul>
      </div>
      <div className="rounded-3xl p-6" style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}>
       <Languages size={24} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
       <p className="mt-4 text-xl font-semibold" style={{ color: 'var(--ink)' }}>Your language</p>
       <p className="mt-2" style={{ color: 'var(--color-text-muted)' }}>
        Consults in {siteConfig.languages.map((l) => l.name).join(', ')}.
       </p>
      </div>
      <div className="rounded-3xl p-6 md:col-span-2" style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}>
       <Plane size={24} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
       <p className="mt-4 text-xl font-semibold" style={{ color: 'var(--ink)' }}>Coming from outside Chennai?</p>
       <p className="mt-2" style={{ color: 'var(--color-text-muted)' }}>
        A first opinion by WhatsApp video can help you decide before you travel.
       </p>
       <Link
        href="/patients-from-outside-chennai"
        className="mt-3 inline-flex min-h-12 items-center gap-2 font-semibold"
        style={{ color: 'var(--color-primary)' }}
        data-ga-event="cta_click"
        data-ga-cta-text="Travelling for treatment?"
       >
        Travelling for treatment <ArrowRight size={16} aria-hidden="true" />
       </Link>
      </div>
      <div className="rounded-3xl p-6 md:col-span-2" style={{ backgroundColor: 'var(--paper-2)', border: '1px solid var(--line)' }}>
       <MessageCircle size={24} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
       <p className="mt-4 text-xl font-semibold" style={{ color: 'var(--ink)' }}>Not sure which speciality fits?</p>
       <p className="mt-2" style={{ color: 'var(--color-text-muted)' }}>
        Share your reports on WhatsApp and the team will point you to the right consultation. Second opinions on a
        planned surgery are welcome.
       </p>
       <a
        href={askAboutUrl('which speciality fits my reports')}
        target="_blank"
        rel="noopener"
        className="mt-3 inline-flex min-h-12 items-center gap-2 font-semibold"
        style={{ color: 'var(--color-primary)' }}
        data-ga-event="whatsapp_click"
        data-ga-cta-location="specialities_bento"
       >
        Ask on WhatsApp <ArrowRight size={16} aria-hidden="true" />
       </a>
      </div>
     </div>
    </div>
   </section>

   <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
    <ReviewerLine />
   </div>
   <FAQ items={specialitiesFaqs} id="specialities-faq" />
   <ConsultCTA />
  </>
 );
}
