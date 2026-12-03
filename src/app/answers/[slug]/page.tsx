import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import {
 answers,
 answerBySlug,
 answerGraph,
 sameTopic,
 topicAnchor,
 formatAnswerDate,
 ANSWERS_REVIEWED_LABEL,
 ANSWER_SHARE_IMAGE,
 pageIcon,
 type AnswerPage,
} from '@/lib/answers';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import AuthorBox from '@/components/blog/AuthorBox';
import InlineText from '@/components/answers/InlineText';
import AnswerIcon from '@/components/answers/AnswerIcon';

export const dynamicParams = false;

export function generateStaticParams() {
 return answers.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
 params,
}: {
 params: Promise<{ slug: string }>;
}): Promise<Metadata> {
 const { slug } = await params;
 const page = answerBySlug.get(slug);
 if (!page) return {};
 return {
  title: { absolute: page.seoTitle },
  description: page.description,
  alternates: { canonical: `/answers/${slug}` },
  openGraph: {
   type: 'article',
   title: page.seoTitle,
   description: page.description,
   images: [{ url: ANSWER_SHARE_IMAGE, width: 1200, height: 630 }],
   publishedTime: page.datePublished,
   modifiedTime: page.datePublished,
   authors: [siteConfig.doctorName],
   section: page.category,
  },
  twitter: {
   card: 'summary_large_image',
   title: page.seoTitle,
   description: page.description,
   images: [ANSWER_SHARE_IMAGE],
  },
 };
}

const boxStyle = {
 backgroundColor: 'var(--color-accent-tint)',
 borderRadius: '16px',
 border: '1px solid rgba(46,111,142,0.25)',
};

function shortDate(iso: string): string {
 return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
 });
}

const badgeStyle = {
 backgroundColor: '#ffffff',
 borderRadius: '14px',
 boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
 border: '1px solid rgba(0,0,0,0.05)',
};

/** Decorative icon roundel for the hero, with reviewer and date badges. */
function HeroVisual({ page }: { page: AnswerPage }) {
 return (
  <div className="relative hidden lg:block mx-auto" style={{ width: '260px', height: '260px' }}>
   <div
    className="absolute rounded-full"
    style={{ inset: '-18px', border: '2px dashed rgba(46,111,142,0.22)' }}
    aria-hidden="true"
   />
   <div
    className="absolute inset-0 rounded-full flex items-center justify-center"
    style={{
     background:
      'radial-gradient(circle at 30% 25%, var(--color-primary) 0%, var(--color-primary-dark) 70%)',
     boxShadow: '0 20px 40px rgba(30,58,95,0.25)',
     color: '#ffffff',
    }}
   >
    <AnswerIcon name={pageIcon(page)} size={96} strokeWidth={1.6} />
    <span
     className="absolute rounded-full"
     style={{
      width: '14px',
      height: '14px',
      top: '22%',
      right: '20%',
      backgroundColor: 'rgba(255,255,255,0.55)',
     }}
     aria-hidden="true"
    />
   </div>
   <div
    className="absolute flex items-center gap-3 px-4 py-3"
    style={{ ...badgeStyle, top: '6px', left: '-56px' }}
   >
    <span style={{ color: 'var(--color-primary)' }}>
     <AnswerIcon name="shield-check" size={20} />
    </span>
    <span className="leading-tight">
     <span
      className="block text-[10px] font-semibold uppercase"
      style={{ color: 'var(--color-text-muted)', letterSpacing: '0.14em' }}
     >
      Reviewed by
     </span>
     <span
      className="block text-sm font-semibold whitespace-nowrap"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Dr. Varadharajan V
     </span>
    </span>
   </div>
   <div
    className="absolute flex items-center gap-3 px-4 py-3"
    style={{ ...badgeStyle, bottom: '0px', right: '-28px' }}
   >
    <span style={{ color: 'var(--color-primary)' }}>
     <AnswerIcon name="calendar" size={20} />
    </span>
    <span className="leading-tight">
     <span
      className="block text-[10px] font-semibold uppercase"
      style={{ color: 'var(--color-text-muted)', letterSpacing: '0.14em' }}
     >
      Published
     </span>
     <span
      className="block text-sm font-semibold whitespace-nowrap"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      {shortDate(page.datePublished)}
     </span>
    </span>
   </div>
  </div>
 );
}

const chipStyle = {
 backgroundColor: '#ffffff',
 borderRadius: '999px',
 border: '1px solid rgba(0,0,0,0.08)',
 color: 'var(--color-primary-dark)',
};

function RelatedBlock({ page }: { page: AnswerPage }) {
 const relatedHrefs = new Set(page.related.map((r) => r.href));
 const more = sameTopic(page).filter((p) => !relatedHrefs.has(`/answers/${p.slug}`));

 return (
  <section
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
  >
   <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-2xl font-bold mb-3"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Related questions this page covers
    </h2>
    <ul
     className="mb-10 space-y-2 list-disc pl-6"
     style={{ color: 'var(--color-text-muted)' }}
    >
     {page.relatedQuestions.map((q) => (
      <li key={q} style={{ lineHeight: '1.7' }}>
       {q}
      </li>
     ))}
    </ul>

    <h2
     className="text-2xl font-bold mb-3"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Related pages
    </h2>
    <ul className={`space-y-2 ${more.length > 0 ? 'mb-10' : ''}`}>
     {page.related.map((r) => (
      <li key={r.href}>
       <Link
        href={r.href}
        className="underline underline-offset-2 font-medium"
        style={{ color: 'var(--color-primary)' }}
       >
        {r.title}
       </Link>
      </li>
     ))}
    </ul>

    {more.length > 0 && (
     <>
      <h2
       className="text-2xl font-bold mb-3"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       More answers on {page.category}
      </h2>
      <ul className="space-y-2">
       {more.map((p) => (
        <li key={p.slug}>
         <Link
          href={`/answers/${p.slug}`}
          className="underline underline-offset-2 font-medium"
          style={{ color: 'var(--color-primary)' }}
         >
          {p.title}
         </Link>
        </li>
       ))}
      </ul>
     </>
    )}
   </div>
  </section>
 );
}

export default async function AnswerPageRoute({
 params,
}: {
 params: Promise<{ slug: string }>;
}) {
 const { slug } = await params;
 const page = answerBySlug.get(slug);
 if (!page) notFound();

 const graph = answerGraph(page);
 const anchor = topicAnchor(page.category);
 const faqItems = page.faqs.map((f) => ({
  id: f.q,
  question: f.q,
  answer: f.a,
 }));

 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />

   {/* Hero */}
   <section
    className="w-full"
    style={{
     padding: 'var(--section-padding-y) 0',
     background: 'linear-gradient(135deg, var(--color-accent-tint) 0%, white 100%)',
    }}
   >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs
      items={[
       { name: 'Answer Pages', path: '/answers' },
       { name: page.category, path: `/answers#${anchor}` },
       { name: page.title, path: `/answers/${page.slug}` },
      ]}
     />
     <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-16 items-center mb-10">
      <div>
       <div className="flex items-center gap-3 mb-3">
        <span
         className="flex lg:hidden items-center justify-center flex-shrink-0"
         style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          backgroundColor: 'var(--color-accent-tint)',
          color: 'var(--color-primary)',
         }}
        >
         <AnswerIcon name={pageIcon(page)} size={22} />
        </span>
        <p
         className="text-sm font-medium uppercase tracking-wide"
         style={{ color: 'var(--color-primary)' }}
        >
         {page.category}
        </p>
       </div>
       <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4"
        style={{ color: 'var(--color-primary-dark)' }}
       >
        {page.title}
       </h1>
       <p className="text-sm mb-2" style={{ color: 'var(--color-text-muted)' }}>
        Written by{' '}
        <Link
         href="/about"
         className="underline underline-offset-2 font-medium"
         style={{ color: 'var(--color-primary)' }}
        >
         Dr. Varadharajan V, Surgical Oncologist, Chennai
        </Link>
       </p>
       <p className="text-sm mb-5" style={{ color: 'var(--color-text-muted)' }}>
        Published{' '}
        <time dateTime={page.datePublished}>{formatAnswerDate(page.datePublished)}</time>
        {' · '}
        Medically reviewed by Dr. Varadharajan V
        {' · '}
        Last reviewed: {ANSWERS_REVIEWED_LABEL}
       </p>
       <div className="flex flex-wrap gap-3">
        <span className="inline-flex items-center gap-2 px-4 py-2 text-sm" style={chipStyle}>
         <span style={{ color: 'var(--color-primary)' }}>
          <AnswerIcon name={pageIcon(page)} size={16} />
         </span>
         {page.category}
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-2 text-sm" style={chipStyle}>
         <span style={{ color: 'var(--color-primary)' }}>
          <AnswerIcon name="clock" size={16} />
         </span>
         {page.readTime}
        </span>
       </div>
      </div>
      <HeroVisual page={page} />
     </div>

     {/* Direct answer callout directly under the H1 */}
     <div className="p-6 mb-2" style={boxStyle}>
      <p
       className="text-sm font-semibold uppercase tracking-wide mb-2"
       style={{ color: 'var(--color-primary)' }}
      >
       Quick Answer
      </p>
      <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.75' }}>
       <InlineText text={page.quickAnswer} />
      </p>
     </div>
    </div>
   </section>

   {/* Body */}
   <article className="w-full">
    {(() => {
     let sectionIndex = 0;
     const sectionBg = () =>
      sectionIndex++ % 2 === 0 ? '#ffffff' : 'var(--color-off-white)';
     const sections: { bg: string; nodes: React.ReactNode[] }[] = [];
     let cur: React.ReactNode[] = [];
     const pushSection = () => {
      if (cur.length) {
       sections.push({ bg: sectionBg(), nodes: cur });
       cur = [];
      }
     };
     page.body.forEach((b, i) => {
      if (b.t === 'h2') {
       pushSection();
       cur.push(
        <h2
         key={i}
         className="text-2xl sm:text-3xl font-bold mb-5"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         {b.text}
        </h2>
       );
      } else if (b.t === 'h3') {
       cur.push(
        <h3
         key={i}
         className="text-xl font-bold mt-6 mb-3"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         {b.text}
        </h3>
       );
      } else if (b.t === 'p') {
       cur.push(
        <p
         key={i}
         className="text-lg mb-5"
         style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}
        >
         <InlineText text={b.text} />
        </p>
       );
      } else if (b.t === 'table') {
       cur.push(
        <div
         key={i}
         className="mb-6 w-full overflow-x-auto"
         style={{
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
          backgroundColor: '#ffffff',
         }}
        >
         <table className="w-full text-left text-base border-collapse">
          <thead style={{ backgroundColor: 'var(--color-accent-tint)' }}>
           <tr>
            {b.head.map((h, j) => (
             <th
              key={j}
              scope="col"
              className="px-4 py-3 font-semibold align-top"
              style={{ color: 'var(--color-primary-dark)' }}
             >
              <InlineText text={h} />
             </th>
            ))}
           </tr>
          </thead>
          <tbody>
           {b.rows.map((row, r) => (
            <tr
             key={r}
             style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
            >
             {row.map((cell, j) => (
              <td
               key={j}
               className="px-4 py-3 align-top"
               style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
              >
               <InlineText text={cell} />
              </td>
             ))}
            </tr>
           ))}
          </tbody>
         </table>
        </div>
       );
      } else if (b.t === 'callout') {
       cur.push(
        <div key={i} className="p-6 mb-5" style={boxStyle}>
         {b.title && (
          <p
           className="text-sm font-semibold uppercase tracking-wide mb-2"
           style={{ color: 'var(--color-primary)' }}
          >
           {b.title}
          </p>
         )}
         <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.75' }}>
          <InlineText text={b.text} />
         </p>
        </div>
       );
      } else {
       const Tag = b.t;
       cur.push(
        <Tag
         key={i}
         className={`mb-5 space-y-2 ${b.t === 'ol' ? 'list-decimal' : 'list-disc'} pl-6`}
         style={{ color: 'var(--color-text-muted)' }}
        >
         {b.items.map((item, j) => (
          <li key={j} style={{ lineHeight: '1.7' }}>
           <InlineText text={item} />
          </li>
         ))}
        </Tag>
       );
      }
     });
     pushSection();
     return sections.map((s, i) => (
      <section
       key={i}
       className="w-full"
       style={{ padding: 'var(--section-padding-y) 0', backgroundColor: s.bg }}
      >
       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">{s.nodes}</div>
      </section>
     ));
    })()}
   </article>

   {/* Next steps: booking + location links */}
   <section
    className="w-full"
    style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-accent-tint)' }}
    data-ga-cta-location="answer_next_steps"
   >
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <h2
      className="text-2xl font-bold mb-4"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Discuss this with a specialist
     </h2>
     <p className="mb-3" style={{ color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
      Every patient is different, so the safest next step is a personal
      evaluation.{' '}
      <Link
       href="/contact"
       className="underline underline-offset-2 font-medium"
       style={{ color: 'var(--color-primary)' }}
       data-ga-event="book_appointment_click"
       data-ga-cta-text="Book an appointment"
      >
       Book an appointment with Dr. Varadharajan
      </Link>{' '}
      to review your reports and options.
     </p>
     <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
      <Link
       href="/contact"
       className="underline underline-offset-2 font-medium"
       style={{ color: 'var(--color-primary)' }}
       data-ga-event="cta_click"
       data-ga-cta-text="Clinic location and directions"
      >
       Find the clinic location, hours and directions
      </Link>{' '}
      at {siteConfig.clinicName}, Tharamani, Chennai.
     </p>
    </div>
   </section>

   {/* Sources */}
   <section
    className="w-full"
    style={{ padding: 'var(--section-padding-y) 0', backgroundColor: '#ffffff' }}
   >
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <h2
      className="text-2xl font-bold mb-4"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Sources and further reading
     </h2>
     <ol
      className="space-y-2 list-decimal pl-6"
      style={{ color: 'var(--color-text-muted)' }}
     >
      {page.sources.map((s) => (
       <li key={s} style={{ lineHeight: '1.7' }}>
        {s}
       </li>
      ))}
     </ol>
    </div>
   </section>

   <FAQ items={faqItems} id="answer-faq" />

   <RelatedBlock page={page} />

   <AuthorBox />

   {/* Reviewer, disclaimer + red-flag line */}
   <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
    <p
     className="text-sm mb-3"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     <strong>Author and medical reviewer:</strong> {page.reviewer}
    </p>
    <p
     className="text-sm mb-3"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     <strong>Seek urgent medical care</strong> for severe bleeding, fever above
     100.4 F, breathing difficulty, chest pain, uncontrolled vomiting, a wound
     that opens or leaks, or any sudden worsening after surgery. Call 108 or 112.
    </p>
    <p
     className="text-sm"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     This page is general medical information only. It is not a diagnosis
     and does not replace a consultation with your own oncologist or with Dr.
     Varadharajan V. Diagnosis, stage and fitness decide the right treatment
     for each person. In an emergency, go to the nearest hospital.
    </p>
   </div>

   <Location />
  </>
 );
}
