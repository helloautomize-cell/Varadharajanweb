'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TreatmentIcon from '@/components/icons/TreatmentIcon';
import AskAboutLink from '@/components/home/AskAboutLink';

export interface ExplorerGroup {
 id: string;
 title: string;
 anchor: string;
 items: { slug: string; title: string; shortDescription: string }[];
}

/**
 * "What he treats" explorer: area tabs, icon tiles and a featured photo
 * card that changes as you pick a treatment. Every area and treatment name
 * is in the server HTML; the featured card links to the full guide.
 */
export default function TreatmentExplorer({ groups }: { groups: ExplorerGroup[] }) {
 const [g, setG] = useState(1 < groups.length ? 1 : 0);
 const [t, setT] = useState(0);
 const group = groups[g];
 const item = group.items[Math.min(t, group.items.length - 1)];

 return (
  <div>
   {/* Area tabs */}
   <div role="tablist" aria-label="Treatment areas" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
    {groups.map((gr, i) => {
     const active = i === g;
     return (
      <button
       key={gr.id}
       role="tab"
       id={`tab-${gr.anchor}`}
       aria-selected={active}
       aria-controls="explorer-panel"
       onClick={() => {
        setG(i);
        setT(0);
       }}
       className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full pl-2 pr-4 text-[15px] font-semibold transition-colors"
       style={
        active
         ? { backgroundColor: 'var(--color-primary-dark)', color: '#ffffff', border: '1px solid var(--color-primary-dark)' }
         : { backgroundColor: '#ffffff', color: 'var(--ink)', border: '1px solid var(--line)' }
       }
      >
       <span
        className="inline-flex h-8 w-8 items-center justify-center rounded-full"
        style={{ backgroundColor: active ? 'rgba(255,255,255,0.14)' : 'var(--paper-2)', color: active ? '#ffffff' : 'var(--color-primary-dark)', ['--icon-fill' as string]: active ? 'rgba(255,255,255,0.18)' : undefined }}
       >
        <TreatmentIcon slug={gr.items[0].slug} size={20} />
       </span>
       {gr.title}
       <span style={{ opacity: 0.6, fontWeight: 500 }}>{gr.items.length}</span>
      </button>
     );
    })}
   </div>

   <div
    id="explorer-panel"
    role="tabpanel"
    aria-labelledby={`tab-${group.anchor}`}
    className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]"
   >
    {/* Featured card */}
    <div className="overflow-hidden rounded-[28px]" style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}>
     <div className="relative aspect-[16/10] overflow-hidden">
      <Image
       key={item.slug}
       src={`/images/treatments/photos/cards/${item.slug}.webp`}
       alt={`${item.title} at Iswarya Hospital, Chennai`}
       fill
       sizes="(min-width: 1024px) 600px, 100vw"
       className="explorer-fade object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 45%, rgba(15,36,64,0.75) 100%)' }} />
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-white">
       <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(8px)', ['--icon-fill' as string]: 'rgba(255,255,255,0.2)' }}>
        <TreatmentIcon slug={item.slug} size={28} />
       </span>
       <p className="text-2xl leading-tight" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>{item.title}</p>
      </div>
     </div>
     <div className="p-6">
      <p aria-live="polite" style={{ color: 'var(--color-text-muted)', fontSize: '17px' }}>{item.shortDescription}</p>
      <div className="mt-5 flex flex-wrap gap-3">
       <Link
        href={`/services/${item.slug}`}
        className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-white"
        style={{ backgroundColor: 'var(--color-primary-dark)' }}
        data-ga-event="cta_click"
        data-ga-cta-text={item.title}
        data-ga-cta-location="treatment_explorer"
       >
        Read the guide <ArrowRight size={16} aria-hidden="true" />
       </Link>
       <AskAboutLink topic={item.title} location="treatment_explorer" />
      </div>
     </div>
    </div>

    {/* Icon tiles */}
    <ul className="order-first grid grid-cols-2 content-start gap-3 lg:order-none">
     {group.items.map((it, i) => {
      const active = it.slug === item.slug;
      return (
       <li key={it.slug}>
        <button
         type="button"
         aria-pressed={active}
         onClick={() => setT(i)}
         onMouseEnter={() => setT(i)}
         className="group flex h-full min-h-[104px] lg:min-h-[120px] w-full flex-col items-start justify-between gap-3 rounded-3xl p-4 text-left transition-all hover:-translate-y-0.5"
         style={
          active
           ? { backgroundColor: 'var(--color-primary-dark)', color: '#ffffff', border: '1px solid var(--color-primary-dark)', ['--icon-fill' as string]: 'rgba(255,255,255,0.2)' }
           : { backgroundColor: '#ffffff', color: 'var(--ink)', border: '1px solid var(--line)' }
         }
        >
         <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'var(--paper)', color: active ? '#ffffff' : 'var(--color-primary-dark)' }}
         >
          <TreatmentIcon slug={it.slug} size={30} />
         </span>
         <span className="text-[15px] font-semibold leading-snug">{it.title}</span>
        </button>
       </li>
      );
     })}
     <li className={group.items.length % 2 === 0 ? 'col-span-2' : ''}>
      <Link
       href={`/specialities#${group.anchor}`}
       className="flex h-full min-h-[64px] w-full items-center justify-between gap-3 rounded-3xl px-4 py-3 text-[15px] font-semibold"
       style={{ backgroundColor: 'var(--paper-2)', color: 'var(--color-primary-dark)', border: '1px dashed var(--line)' }}
      >
       All specialities
       <ArrowRight size={18} aria-hidden="true" />
      </Link>
     </li>
    </ul>
   </div>
  </div>
 );
}
