import VideoGrid from '@/components/social/VideoGrid';
import { getVideos, homeVideos, HOSPITAL_YOUTUBE } from '@/data/social';

export default function Videos() {
 const videos = getVideos(homeVideos);

 return (
  <section
   id="videos"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0' }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-3xl sm:text-4xl font-bold text-center mb-4"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Videos
    </h2>
    <p className="text-center max-w-2xl mx-auto mb-12" style={{ color: 'var(--color-text-muted)' }}>
     Dr. Varadharajan explains cancer care on{' '}
     <a
      href={HOSPITAL_YOUTUBE.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2"
      style={{ color: 'var(--color-primary)' }}
      data-ga-cta-location="videos"
     >
      Iswarya Hospital&apos;s YouTube channel
     </a>{' '}
     and in Tamil TV interviews.
    </p>

    <VideoGrid videos={videos} location="videos" showFeatureTag={false} />
   </div>
  </section>
 );
}
