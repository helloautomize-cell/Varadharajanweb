import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { pageGraph } from '@/lib/schema';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
 title: { absolute: 'Accessibility Statement | Dr. Varadharajan V, Chennai' },
 description:
  'How this website is built to be usable by everyone, and how to contact us if something does not work for you.',
 alternates: { canonical: '/accessibility' },
};

const graph = pageGraph({
 path: '/accessibility',
 name: 'Accessibility Statement',
 description:
  'How this website is built to be usable by everyone, and how to contact us if something does not work for you.',
 breadcrumbs: [{ name: 'Accessibility Statement', path: '/accessibility' }],
});

const sections: { heading: string; body: string[] }[] = [
 {
  heading: 'Our aim',
  body: [
   'This website aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, so that patients and families can use it whatever their age, eyesight or device.',
  ],
 },
 {
  heading: 'What we have done',
  body: [
   'Body text is large, and colours are chosen to keep text readable against its background.',
   'Every page can be used with a keyboard alone, with visible focus outlines and a skip to content link.',
   'Images have text descriptions, and headings follow a clear order for screen readers.',
   'Buttons and links are large enough to tap easily on a phone.',
   'Animations are turned off when your device asks for reduced motion.',
   'Phone numbers, WhatsApp and directions work with one tap.',
  ],
 },
 {
  heading: 'Known limits',
  body: [
   'Some content comes from other services, such as Google Maps, YouTube and Instagram. We cannot fully control how accessible those embedded players and maps are. The address, hours and video titles are always available as plain text on the page.',
  ],
 },
 {
  heading: 'Tell us if something does not work',
  body: [
   `If any part of this website is hard to use, please call or WhatsApp ${siteConfig.displayPhone}, or email ${siteConfig.email}. We will help you directly and fix the problem where we can.`,
  ],
 },
];

export default function AccessibilityPage() {
 return (
  <>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
   />
   <section
    className="reveal w-full flex-1"
    style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
   >
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
     <Breadcrumbs items={[{ name: 'Accessibility Statement', path: '/accessibility' }]} />
     <h1
      className="text-3xl sm:text-4xl font-bold mb-3"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Accessibility Statement
     </h1>
     <p className="text-sm mb-10" style={{ color: 'var(--color-text-muted)' }}>
      Last updated: December 2026
     </p>
     {sections.map((s) => (
      <div key={s.heading} className="mb-8">
       <h2
        className="text-xl font-bold mb-3"
        style={{ color: 'var(--color-primary-dark)' }}
       >
        {s.heading}
       </h2>
       {s.body.map((p, i) => (
        <p
         key={i}
         className="leading-relaxed mb-3"
         style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}
        >
         {p}
        </p>
       ))}
      </div>
     ))}
    </div>
   </section>
  </>
 );
}
