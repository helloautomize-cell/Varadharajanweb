import Link from 'next/link';
import type { Metadata } from 'next';
import {
 answerTopics,
 answersIndexGraph,
 formatAnswerDate,
 pageIcon,
 topicIcon,
 type AnswerPage,
} from '@/lib/answers';
import { siteConfig } from '@/config/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import AnswerIcon from '@/components/answers/AnswerIcon';

export const metadata: Metadata = {
 title: { absolute: 'Answer Pages: Cancer Surgery Questions | Dr Varadharajan V' },
 description:
  'Direct, medically reviewed answers to the questions patients and families ask about cancer surgery, by Dr. Varadharajan V, surgical oncologist in Chennai.',
 alternates: { canonical: '/answers' },
 openGraph: {
  type: 'website',
  title: 'Answer Pages: Cancer Surgery Questions | Dr Varadharajan V',
  description:
   'Direct, medically reviewed answers to the questions patients and families ask about cancer surgery, by Dr. Varadharajan V, surgical oncologist in Chennai.',
  images: [{ url: '/og/og-default.webp', width: 1200, height: 630 }],
 },
};

function AnswerCard({ page }: { page: AnswerPage }) {
 return (
  <Link
   href={`/answers/${page.slug}`}
   className="group flex flex-col rounded-2xl card-hover h-full p-6 sm:p-7"
   style={{
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
    border: '1px solid rgba(0,0,0,0.04)',
   }}
  >
   <div className="flex items-start justify-between gap-4 mb-6">
    <span
     className="flex items-center justify-center flex-shrink-0"
     style={{
      width: '56px',
      height: '56px',
      borderRadius: '16px',
      backgroundColor: 'var(--color-accent-tint)',
      color: 'var(--color-primary)',
     }}
    >
     <AnswerIcon name={pageIcon(page)} size={26} />
    </span>
    <p
     className="text-xs font-semibold uppercase text-right pt-2"
     style={{ color: 'var(--color-primary)', letterSpacing: '0.14em' }}
    >
     {page.category}
    </p>
   </div>
   <h3
    className="text-xl font-bold mb-3 leading-snug"
    style={{ color: 'var(--color-primary-dark)' }}
   >
    {page.title}
   </h3>
   <p
    className="text-sm mb-4"
    style={{ color: 'var(--color-text-muted)', lineHeight: '1.65' }}
   >
    {page.excerpt}
   </p>
   <p
    className="text-xs mb-5"
    style={{ color: 'var(--color-text-muted)' }}
   >
    <time dateTime={page.datePublished}>{formatAnswerDate(page.datePublished)}</time>
    {' • '}
    {page.readTime}
   </p>
   <span
    className="mt-auto inline-flex items-center gap-2 font-semibold"
    style={{ color: 'var(--color-primary)' }}
   >
    Read the answer
    <AnswerIcon
     name="arrow-right"
     size={18}
     className="transition-transform group-hover:translate-x-1"
    />
   </span>
  </Link>
 );
}

export default function AnswersIndex() {
 const graph = answersIndexGraph();

 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />
   <section
    className="w-full"
    style={{
     padding: 'var(--section-padding-y) 0',
     background: 'linear-gradient(135deg, var(--color-accent-tint) 0%, white 100%)',
    }}
   >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs items={[{ name: 'Answer Pages', path: '/answers' }]} />
     <h1
      className="text-4xl sm:text-5xl font-bold leading-tight mb-4"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Answer Pages
     </h1>
     <p
      className="text-lg max-w-2xl"
      style={{ color: 'var(--color-text-muted)', lineHeight: '1.7' }}
     >
      Direct answers to the questions patients and families most often ask
      about cancer surgery, written and medically reviewed by{' '}
      {siteConfig.doctorName}, {siteConfig.specialty} at{' '}
      {siteConfig.clinicName}, Chennai. Each page starts with a short answer,
      followed by the full guide and common questions.
     </p>
    </div>
   </section>

   {answerTopics.map((topic, i) => (
    <section
     key={topic.anchor}
     id={topic.anchor}
     className="w-full"
     style={{
      padding: 'var(--section-padding-y) 0',
      backgroundColor: i % 2 === 0 ? '#ffffff' : 'var(--color-off-white)',
     }}
    >
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4 sm:gap-5 mb-8">
       <span
        className="flex items-center justify-center flex-shrink-0"
        style={{
         width: '64px',
         height: '64px',
         borderRadius: '18px',
         backgroundColor: 'var(--color-accent-tint)',
         color: 'var(--color-primary)',
        }}
       >
        <AnswerIcon name={topicIcon(topic.name)} size={30} />
       </span>
       <div>
        <h2
         className="text-2xl sm:text-3xl font-bold leading-tight"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         {topic.name}
        </h2>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
         {topic.pages.length} {topic.pages.length === 1 ? 'answer' : 'answers'}
        </p>
       </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {topic.pages.map((p) => (
        <AnswerCard key={p.slug} page={p} />
       ))}
      </div>
     </div>
    </section>
   ))}
  </>
 );
}
