'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AskAboutLink from '@/components/home/AskAboutLink';

export const concerns = [
 { label: 'a breast lump that needs checking', slug: 'benign-breast-condition-surgery', topic: 'a breast lump' },
 { label: 'been told I have breast cancer', slug: 'breast-cancer-surgeries', topic: 'breast cancer surgery' },
 { label: 'breast cancer and want to keep my breast shape', slug: 'breast-oncoplasty', topic: 'breast oncoplasty' },
 { label: 'a stomach, bowel, liver or pancreas cancer', slug: 'gi-oncology', topic: 'GI cancer surgery' },
 { label: 'cancer that has spread to the abdomen lining', slug: 'hipec', topic: 'HIPEC' },
 { label: 'a cancer of the womb, cervix or ovary', slug: 'gynaecological-malignancies', topic: 'gynaecological cancer surgery' },
 { label: 'a lung or chest tumour', slug: 'thoracic-cancer', topic: 'thoracic cancer surgery' },
 { label: 'a mouth, throat or thyroid cancer', slug: 'head-and-neck-cancer', topic: 'head and neck cancer surgery' },
 { label: 'a surgery planned and want a second opinion', slug: 'surgical-oncology', topic: 'a second opinion on planned surgery' },
];

/**
 * Sentence selector (kit v3, F-A): "Right now, I have [ ▾ ]. Here is where
 * to start." Every option is in the server HTML as a real <select>, and the
 * full treatment list below carries every link for crawlers.
 */
export default function ConcernFinder() {
 const [i, setI] = useState(0);
 const c = concerns[i];
 return (
  <div
   className="rounded-[28px] p-6 sm:p-8"
   style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)' }}
  >
   <label
    htmlFor="concern"
    className="block text-2xl sm:text-3xl leading-snug"
    style={{ fontFamily: 'var(--font-display), Georgia, serif', color: 'var(--color-primary-dark)' }}
   >
    Right now, I have
   </label>
   <select
    id="concern"
    value={i}
    onChange={(e) => setI(Number(e.target.value))}
    className="mt-3 w-full min-h-12 rounded-xl px-4 text-lg font-semibold"
    style={{ backgroundColor: 'var(--paper)', border: '1px solid var(--line)', color: 'var(--ink)' }}
   >
    {concerns.map((o, idx) => (
     <option key={o.slug + idx} value={idx}>
      {o.label}
     </option>
    ))}
   </select>
   <p className="mt-4 text-lg" style={{ color: 'var(--color-text-muted)' }}>Here is where to start.</p>
   <div className="mt-4 flex flex-wrap gap-3" aria-live="polite">
    <Link
     href={`/services/${c.slug}`}
     className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-white"
     style={{ backgroundColor: 'var(--color-primary-dark)' }}
     data-ga-event="cta_click"
     data-ga-cta-text={`Finder: ${c.topic}`}
     data-ga-cta-location="concern_finder"
    >
     Read the guide <ArrowRight size={16} aria-hidden="true" />
    </Link>
    <AskAboutLink topic={c.topic} location="concern_finder" />
   </div>
  </div>
 );
}
