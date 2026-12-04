import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { allTreatments, treatmentCategories, categoryAnchor } from '@/config/site';
import ConcernFinder from '@/components/home/ConcernFinder';
import AskAboutLink from '@/components/home/AskAboutLink';

const groupTitle: Record<string, string> = {
 General: 'Surgical oncology',
 Breast: 'Breast',
 'GI & Abdominal': 'Stomach, bowel and abdomen',
 'Gynae, Thoracic & Head-Neck': 'Gynaecological, chest, head and neck',
};

/**
 * Home page services: concern finder plus a compact grouped list (kit v3,
 * SV-A/SV-C). Every treatment link is server-rendered; each row has
 * "Ask about this" (WhatsApp, prefilled) and a guide link.
 */
export default function Treatments() {
 const groups = treatmentCategories
  .map((c) => ({ ...c, items: allTreatments.filter((t) => t.category === c.id) }))
  .filter((g) => g.items.length > 0);
 return (
  <section id="specialities" className="reveal w-full" style={{ padding: 'var(--section-padding-y) 0' }}>
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
     <div className="lg:sticky lg:top-28 lg:self-start space-y-6">
      <p className="eyebrow">What he treats</p>
      <h2 className="text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
       Start with what <span className="accent">worries</span> you.
      </h2>
      <p className="text-lg" style={{ color: 'var(--color-text-muted)' }}>
       Pick what is closest to your situation, or browse all {allTreatments.length} treatments.
      </p>
      <ConcernFinder />
     </div>

     <div className="space-y-10">
      {groups.map((g, gi) => (
       <div key={g.id} id={categoryAnchor(g.id)} className="scroll-mt-24">
        <div className="mb-2 flex items-baseline gap-3">
         <span className="eyebrow">{String(gi + 1).padStart(2, '0')}</span>
         <h3
          className="text-2xl"
          style={{ fontFamily: 'var(--font-display), Georgia, serif', color: 'var(--color-primary-dark)', fontWeight: 600 }}
         >
          {groupTitle[g.id] ?? g.label}
         </h3>
        </div>
        <ul className="divide-y" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
         {g.items.map((t) => (
          <li
           key={t.slug}
           className="relative flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
           style={{ borderColor: 'var(--line)' }}
          >
           <div className="min-w-0">
            <Link
             href={`/services/${t.slug}`}
             className="text-lg font-semibold after:absolute after:inset-0 after:content-['']"
             style={{ color: 'var(--ink)' }}
             data-ga-event="cta_click"
             data-ga-cta-text={t.title}
             data-ga-cta-location="treatment_row"
            >
             {t.title}
            </Link>
            <p className="mt-1" style={{ color: 'var(--color-text-muted)', fontSize: '16px' }}>
             {t.shortDescription}
            </p>
           </div>
           <div className="flex shrink-0 items-center gap-3">
            <AskAboutLink topic={t.title} location="treatment_row" />
            <ArrowRight size={20} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
           </div>
          </li>
         ))}
        </ul>
       </div>
      ))}
     </div>
    </div>
   </div>
  </section>
 );
}
