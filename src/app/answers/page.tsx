import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
 answerTopics,
 answersIndexGraph,
 formatAnswerDate,
 type AnswerPage,
} from '@/lib/answers';
import { siteConfig } from '@/config/site';
import Breadcrumbs from '@/components/Breadcrumbs';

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
   className="block rounded-2xl overflow-hidden card-hover h-full"
   style={{
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
   }}
  >
   <div className="w-full overflow-hidden">
    <Image
     src={page.image}
     alt={page.imageAlt}
     width={1280}
     height={720}
     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
     className="object-cover w-full h-auto"
    />
   </div>
   <div className="p-5">
    <p
     className="text-xs font-medium uppercase tracking-wide mb-2"
     style={{ color: 'var(--color-primary)' }}
    >
     {page.category}
    </p>
    <h3
     className="font-bold mb-2 leading-snug"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     {page.title}
    </h3>
    <p
     className="text-xs mb-2"
     style={{ color: 'var(--color-text-muted)' }}
    >
     Written by {siteConfig.doctorName}
     {' • '}
     <time dateTime={page.datePublished}>{formatAnswerDate(page.datePublished)}</time>
     {' • '}
     {page.readTime}
    </p>
    <p
     className="text-sm"
     style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
    >
     {page.excerpt}
    </p>
   </div>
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
      <h2
       className="text-2xl sm:text-3xl font-bold mb-8"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       {topic.name}
      </h2>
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
