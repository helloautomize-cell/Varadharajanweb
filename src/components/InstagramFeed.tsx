import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import InstagramGrid from '@/components/social/InstagramGrid';
import { getInstagramPosts, homeInstagram, WATCH_PAGE_PATH } from '@/data/social';

/** Home page teaser: one row of reels and a link to the full Watch & Learn page. */
export default function InstagramFeed() {
 const posts = getInstagramPosts(homeInstagram);
 if (posts.length === 0) return null;

 return (
  <section
   id="watch-and-learn"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--color-primary)' }}>
     Watch &amp; Learn
    </p>
    <h2
     className="text-4xl sm:text-5xl text-center mb-4"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Cancer, explained in a <span className="accent">minute</span>.
    </h2>
    <p className="text-center max-w-2xl mx-auto mb-12" style={{ color: 'var(--color-text-muted)' }}>
     Short reels and videos by Dr. Varadharajan on signs, tests and surgery, in English and Tamil.
    </p>
    <InstagramGrid posts={posts} location="home_watch" />
    <div className="mt-10 flex justify-center">
     <Link
      href={WATCH_PAGE_PATH}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-8 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
      style={{ background: 'linear-gradient(90deg, var(--color-primary-dark), var(--color-primary))' }}
      data-ga-cta-location="home_watch"
     >
      See all videos and reels <ArrowRight size={18} />
     </Link>
    </div>
   </div>
  </section>
 );
}
