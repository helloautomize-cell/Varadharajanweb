import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Treatment } from '@/config/site';
import TreatmentIcon from '@/components/icons/TreatmentIcon';
import AskAboutLink from '@/components/home/AskAboutLink';

/** Icon card for the Specialities page. Stretched title link plus WhatsApp. */
export default function SpecialityCard({ treatment, index }: { treatment: Treatment; index: number }) {
 return (
  <div
   className="group relative flex flex-col rounded-3xl p-6 transition-shadow hover:shadow-[0_16px_40px_rgba(27,40,54,0.10)]"
   style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}
  >
   <div className="flex items-start justify-between">
    <span
     className="inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-colors group-hover:bg-[var(--color-primary-dark)] group-hover:text-white"
     style={{ backgroundColor: 'var(--paper)', color: 'var(--color-primary-dark)' }}
    >
     <TreatmentIcon slug={treatment.slug} size={32} />
    </span>
    <span className="eyebrow" style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>
     {String(index).padStart(2, '0')}
    </span>
   </div>
   <h3
    className="mt-5 text-xl"
    style={{ fontFamily: 'var(--font-display), Georgia, serif', fontWeight: 600, color: 'var(--color-primary-dark)' }}
   >
    <Link
     href={`/services/${treatment.slug}`}
     className="after:absolute after:inset-0 after:rounded-3xl after:content-['']"
     data-ga-event="cta_click"
     data-ga-cta-text={treatment.title}
     data-ga-cta-location="speciality_card"
    >
     {treatment.title}
    </Link>
   </h3>
   <p className="mt-2 flex-1" style={{ color: 'var(--color-text-muted)', fontSize: '16px', lineHeight: 1.6 }}>
    {treatment.shortDescription}
   </p>
   <div className="mt-5 flex items-center justify-between gap-3">
    <AskAboutLink topic={treatment.title} location="speciality_card" />
    <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--color-primary)' }} aria-hidden="true">
     Read the guide <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
    </span>
   </div>
  </div>
 );
}
