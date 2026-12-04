import InstagramGrid from './InstagramGrid';
import VideoGrid from './VideoGrid';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FollowInstagram from './FollowInstagram';
import { getInstagramPosts, getVideos, treatmentSocial, HOSPITAL_YOUTUBE, WATCH_PAGE_PATH } from '@/data/social';

/** Instagram posts and hospital-channel videos relevant to one treatment page. */
export default function TreatmentSocial({ slug, title }: { slug: string; title: string }) {
 const entry = treatmentSocial[slug];
 if (!entry) return null;
 const posts = getInstagramPosts(entry.instagram);
 const videos = getVideos(entry.youtube);
 if (posts.length === 0 && videos.length === 0) return null;

 return (
  <section
   id="watch-and-learn"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
  >
   <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-2xl sm:text-3xl font-bold text-center mb-3"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Watch and learn: {title}
    </h2>
    <p className="text-center max-w-2xl mx-auto mb-10" style={{ color: 'var(--color-text-muted)' }}>
     Explainers related to this treatment from Dr. Varadharajan&apos;s Instagram
     {videos.length > 0 ? " and from Iswarya Hospital's YouTube channel" : ''}.
    </p>

    {posts.length > 0 && (
     <div className="mb-12 last:mb-0">
      <h3 className="text-lg font-semibold mb-5" style={{ color: 'var(--color-primary-dark)' }}>
       On Instagram
      </h3>
      <InstagramGrid posts={posts} location="service_instagram" />
      <div className="mt-8 flex justify-center">
       <FollowInstagram location="service_instagram" />
      </div>
     </div>
    )}

    {videos.length > 0 && (
     <div>
      <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--color-primary-dark)' }}>
       From Iswarya Hospital&apos;s YouTube channel
      </h3>
      <p className="text-sm mb-5" style={{ color: 'var(--color-text-muted)' }}>
       These videos are published by{' '}
       <a
        href={HOSPITAL_YOUTUBE.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
        data-ga-cta-location="service_videos"
       >
        Iswarya Hospital, OMR
       </a>
       , where Dr. Varadharajan practises. Videos tagged &ldquo;Features Dr. Varadharajan&rdquo; show him; others are by the hospital&apos;s team.
      </p>
      <VideoGrid videos={videos} location="service_videos" />
     </div>
    )}

    <div className="mt-10 flex justify-center">
     <Link
      href={WATCH_PAGE_PATH}
      className="inline-flex min-h-[44px] items-center gap-2 font-semibold"
      style={{ color: 'var(--color-primary)' }}
      data-ga-cta-location="service_watch"
     >
      See all videos and reels <ArrowRight size={18} />
     </Link>
    </div>
   </div>
  </section>
 );
}
