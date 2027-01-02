import BookLink from '@/components/BookLink';
import { siteConfig } from '@/config/site';

/** Mid-article prompt, placed after the "who needs it / symptoms" section. */
export default function MidCta({ topic, second = false }: { topic: string; second?: boolean }) {
 const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hello Dr. Varadharajan, I would like to discuss ${topic}.`)}`;
 return (
  <aside
   aria-label="Book a consultation"
   className="my-10 flex flex-col gap-5 rounded-2xl p-6 sm:p-7"
   style={{ background: 'linear-gradient(135deg, var(--color-accent-tint), #ffffff 75%)', border: '1px solid rgba(46,111,142,0.18)' }}
   data-ga-cta-location="blog_mid_article"
  >
   <div>
    <p className="text-xl font-bold" style={{ color: 'var(--color-primary-dark)' }}>
     {second ? 'Live outside Chennai?' : "Have reports you'd like a surgeon to look at?"}
    </p>
    <p className="mt-2" style={{ color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
     {second
      ? 'Start with a video consultation. Share your reports beforehand and get a clear opinion on surgery without travelling first.'
      : 'Dr. Varadharajan reviews scans, biopsy results and treatment plans in person or by video consultation, and explains what the options really are.'}
    </p>
   </div>
   <div className="flex flex-col gap-3 sm:flex-row">
    <BookLink from="blog_mid_article" mode={second ? 'video' : undefined} className="inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold text-white" style={{ backgroundColor: 'var(--color-primary-dark)' }}>
     {second ? 'Book a video consultation' : 'Book a consultation'}
    </BookLink>
    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border px-6 font-semibold" style={{ borderColor: 'rgba(46,111,142,0.35)', color: 'var(--color-primary-dark)', backgroundColor: '#fff' }}>
     WhatsApp
    </a>
   </div>
  </aside>
 );
}
