import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs, type FaqItem } from '@/data/faqs';

interface FAQProps {
 items?: FaqItem[];
 id?: string;
 eyebrow?: string;
 title?: ReactNode;
 intro?: string;
}

export default function FAQ({
 items = faqs,
 id = 'faq',
 eyebrow = 'Frequently asked questions',
 title = <>Before you <span className="accent">book</span>.</>,
 intro = 'Plain answers to the questions patients ask most, written by Dr. Varadharajan.',
}: FAQProps) {
 return (
  <section
   id={id}
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0' }}
  >
   <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-4xl sm:text-5xl text-center mb-4"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     <span className="eyebrow mb-3 block" style={{ fontFamily: 'var(--font-figtree)' }}>{eyebrow}</span>
     {title}
    </h2>
    <p
     className="text-center mb-12"
     style={{ color: 'var(--color-text-muted)' }}
    >
     {intro}
    </p>

    <div className="space-y-4">
     {items.map((faq, index) => (
      <div
       key={index}
       className="rounded-2xl overflow-hidden"
       style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
       }}
      >
       <details name={`${id}-questions`} className="group">
        <summary className="flex w-full cursor-pointer list-none items-center justify-between p-6 text-left [&::-webkit-details-marker]:hidden">
         <span
          className="pr-4 font-semibold"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          {faq.question}
         </span>
         <ChevronDown
          size={20}
          aria-hidden="true"
          className="shrink-0 transition-transform group-open:rotate-180"
          style={{ color: 'var(--color-primary)' }}
         />
        </summary>
        <div id={`${id}-panel-${index}`} className="px-6 pb-6">
         <p
          className="leading-relaxed"
          style={{ color: 'var(--color-text-muted)', fontSize: '15px', lineHeight: '1.6' }}
         >
          {faq.answer}
         </p>
        </div>
       </details>
      </div>
     ))}
    </div>
   </div>
  </section>
 );
}
