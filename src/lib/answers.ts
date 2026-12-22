import rawPages from '@/data/answer-pages/index';
import { siteConfig } from '@/config/site';
import { siteGraph } from '@/lib/schema';
import type { AnswerIconName } from '@/components/answers/AnswerIcon';

/**
 * Answer pages: 30 patient questions answered by Dr. Varadharajan V.
 * Inline text in blocks may carry **bold** and [label](/href) markdown,
 * rendered by components/answers/InlineText.
 */
export type AnswerBlock =
 | { t: 'h2'; text: string }
 | { t: 'h3'; text: string }
 | { t: 'p'; text: string }
 | { t: 'ul' | 'ol'; items: string[] }
 | { t: 'table'; head: string[]; rows: string[][] }
 | { t: 'callout'; title: string; text: string };

export interface AnswerPage {
 n: number;
 slug: string;
 title: string;
 seoTitle: string;
 description: string;
 excerpt: string;
 category: string;
 readTime: string;
 quickAnswer: string;
 body: AnswerBlock[];
 faqs: { q: string; a: string }[];
 relatedQuestions: string[];
 related: { title: string; href: string }[];
 reviewer: string;
 sources: string[];
 wordCount: number;
 datePublished: string;
}

/** Reviewer line shown at the foot of every answer page. */
export const REVIEWER_LINE =
 'Medically reviewed and approved by Dr. Varadharajan V, MBBS, MS (General Surgery), MCh (Surgical Oncology), FIAGES, FALS (Oncology), FMAS · Tamil Nadu Medical Council Reg. No. 90663';

export const answers = (rawPages as unknown as AnswerPage[]).map((p) => ({
 ...p,
 reviewer: REVIEWER_LINE,
}));

export const answerBySlug = new Map(answers.map((a) => [a.slug, a]));

/** Icon shown on each answer page's card and hero, by page number. */
const PAGE_ICONS: Record<number, AnswerIconName> = {
 1: 'doctor',
 2: 'map-pin',
 3: 'stethoscope',
 4: 'scale',
 5: 'file-search',
 6: 'clipboard',
 7: 'ribbon',
 8: 'sparkles',
 9: 'scale',
 10: 'question',
 11: 'scan',
 12: 'trending-up',
 13: 'layers',
 14: 'activity',
 15: 'target',
 16: 'microscope',
 17: 'activity',
 18: 'thermometer',
 19: 'user-check',
 20: 'bot',
 21: 'scale',
 22: 'venus',
 23: 'scale',
 24: 'wind',
 25: 'video',
 26: 'stethoscope',
 27: 'smile',
 28: 'mic',
 29: 'shield-plus',
 30: 'message',
};

/** Icon shown beside each topic heading on the index. */
const TOPIC_ICONS: Record<string, AnswerIconName> = {
 'About the Doctor': 'doctor',
 'Plan Your Visit': 'map-pin',
 'Surgical Oncology': 'stethoscope',
 'Breast Cancer': 'ribbon',
 'Breast Health': 'scan',
 'GI and Abdominal Cancer': 'activity',
 'Peritoneal Cancer': 'thermometer',
 'Minimal Access Surgery': 'video',
 'Gynaecological Cancer': 'venus',
 'Thoracic Cancer': 'wind',
 'Head and Neck Cancer': 'mic',
};

export function pageIcon(page: AnswerPage): AnswerIconName {
 return PAGE_ICONS[page.n] ?? 'stethoscope';
}

export function topicIcon(category: string): AnswerIconName {
 return TOPIC_ICONS[category] ?? 'stethoscope';
}

/** Social share image for answer pages (no per-page photos). */
export const ANSWER_SHARE_IMAGE = '/og/og-default.webp';

export const ANSWERS_REVIEWED_LABEL = 'November 2026';

/** "1 November 2026", parsed in UTC so the day never shifts. */
export function formatAnswerDate(iso: string): string {
 return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
 });
}

export function topicAnchor(category: string): string {
 return `topic-${category
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '')}`;
}

export interface AnswerTopic {
 name: string;
 anchor: string;
 pages: AnswerPage[];
}

/** Topics in the order they first appear (page 1 to 30). */
export const answerTopics: AnswerTopic[] = answers.reduce<AnswerTopic[]>((acc, a) => {
 let topic = acc.find((t) => t.name === a.category);
 if (!topic) {
  topic = { name: a.category, anchor: topicAnchor(a.category), pages: [] };
  acc.push(topic);
 }
 topic.pages.push(a);
 return acc;
}, []);

export function sameTopic(page: AnswerPage): AnswerPage[] {
 return answers.filter((a) => a.category === page.category && a.slug !== page.slug);
}

/** Strip inline markdown for plain-text uses (schema, meta). */
export function plainText(s: string): string {
 return s.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*/g, '');
}

const url = () => siteConfig.url;

/** Answer page @graph: site nodes + MedicalWebPage + Article + FAQPage + BreadcrumbList. */
export function answerGraph(page: AnswerPage) {
 const path = `/answers/${page.slug}`;
 const pageUrl = `${url()}${path}`;
 const imageUrl = `${url()}${ANSWER_SHARE_IMAGE}`;
 const crumbs = [
  { name: 'Answer Pages', path: '/answers' },
  { name: page.category, path: `/answers#${topicAnchor(page.category)}` },
  { name: page.title, path },
 ];
 return {
  '@context': 'https://schema.org',
  '@graph': [
   ...siteGraph()['@graph'],
   {
    '@type': 'MedicalWebPage',
    '@id': `${pageUrl}#webpage`,
    name: page.title,
    url: pageUrl,
    description: page.description,
    isPartOf: { '@id': `${url()}/#website` },
    audience: { '@type': 'PeopleAudience', audienceType: 'patients and caregivers' },
    author: { '@id': `${url()}/#physician` },
    reviewedBy: { '@id': `${url()}/#physician` },
    publisher: { '@id': `${url()}/#organization` },
    datePublished: page.datePublished,
    dateModified: page.datePublished,
    lastReviewed: page.datePublished,
    inLanguage: 'en-IN',
    primaryImageOfPage: imageUrl,
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
   },
   {
    '@type': 'Article',
    '@id': `${pageUrl}#article`,
    headline: page.title,
    description: page.description,
    abstract: plainText(page.quickAnswer),
    image: imageUrl,
    author: { '@id': `${url()}/#physician` },
    publisher: { '@id': `${url()}/#organization` },
    datePublished: page.datePublished,
    dateModified: page.datePublished,
    mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    inLanguage: 'en-IN',
    wordCount: page.wordCount,
    articleSection: page.category,
    citation: page.sources.map((s) => ({ '@type': 'CreativeWork', name: s })),
   },
   {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
     { '@type': 'ListItem', position: 1, name: 'Home', item: url() },
     ...crumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name: b.name,
      item: `${url()}${b.path}`,
     })),
    ],
   },
   {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: page.faqs.map((f) => ({
     '@type': 'Question',
     name: f.q,
     acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
   },
  ],
 };
}

/** /answers index @graph: CollectionPage + ItemList. */
export function answersIndexGraph() {
 const pageUrl = `${url()}/answers`;
 return {
  '@context': 'https://schema.org',
  '@graph': [
   ...siteGraph()['@graph'],
   {
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    name: 'Answer Pages: Patient Questions on Cancer Surgery',
    url: pageUrl,
    isPartOf: { '@id': `${url()}/#website` },
    about: { '@id': `${url()}/#physician` },
    inLanguage: 'en-IN',
    mainEntity: { '@id': `${pageUrl}#itemlist` },
   },
   {
    '@type': 'ItemList',
    '@id': `${pageUrl}#itemlist`,
    numberOfItems: answers.length,
    itemListElement: answers.map((a, i) => ({
     '@type': 'ListItem',
     position: i + 1,
     name: a.title,
     url: `${url()}/answers/${a.slug}`,
    })),
   },
   {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
     { '@type': 'ListItem', position: 1, name: 'Home', item: url() },
     { '@type': 'ListItem', position: 2, name: 'Answer Pages', item: pageUrl },
    ],
   },
  ],
 };
}