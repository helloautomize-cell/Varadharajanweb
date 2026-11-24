import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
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
 type AnswerPage,
} from '@/lib/answers';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import AuthorBox from '@/components/blog/AuthorBox';
import InlineText from '@/components/answers/InlineText';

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
   images: [{ url: page.image, width: 1280, height: 720, alt: page.imageAlt }],
   publishedTime: page.datePublished,
   modifiedTime: page.datePublished,
   authors: [siteConfig.doctorName],
   section: page.category,
  },
  twitter: {
   card: 'summary_large_image',
   title: page.seoTitle,
   description: page.description,
   images: [page.image],
  },
 };
}

const boxStyle = {
 backgroundColor: 'var(--color-accent-tint)',
 borderRadius: '16px',
 border: '1px solid rgba(46,111,142,0.25)',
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs
      items={[
       { name: 'Answer Pages', path: '/answers' },
       { name: page.category, path: `/answers#${anchor}` },
       { name: page.title, path: `/answers/${page.slug}` },
      ]}
     />
     <p
      className="text-sm font-medium mb-3 uppercase tracking-wide"
      style={{ color: 'var(--color-primary)' }}
     >
      {page.category}
     </p>
     <h1
      className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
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
     <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
      Published{' '}
      <time dateTime={page.datePublished}>{formatAnswerDate(page.datePublished)}</time>
      {' · '}
      Medically reviewed by Dr. Varadharajan V
      {' · '}
      Last reviewed: {ANSWERS_REVIEWED_LABEL}
      {' · '}
      {page.readTime}
     </p>
     <div
      className="w-full overflow-hidden mb-8"
      style={{
       borderRadius: '16px',
       boxShadow: '0 10px 30px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)',
      }}
     >
      <Image
       src={page.image}
       alt={page.imageAlt}
       width={1280}
       height={720}
       priority
       sizes="(max-width: 1024px) 100vw, 896px"
       className="object-cover w-full h-auto"
      />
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
     className="text-xs mb-3"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     <strong>Author and medical reviewer:</strong> {page.reviewer}
    </p>
    <p
     className="text-xs mb-3"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     <strong>Seek urgent medical care</strong> for severe bleeding, fever above
     100.4 F, breathing difficulty, chest pain, uncontrolled vomiting, a wound
     that opens or leaks, or any sudden worsening after surgery. Call 108 or 112.
    </p>
    <p
     className="text-xs"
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
