'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import MobileCarousel from '@/components/MobileCarousel';
import type { YouTubeVideo } from '@/data/social';

interface VideoGridProps {
 videos: YouTubeVideo[];
 /** Analytics location, e.g. "videos" or "service_videos". */
 location: string;
 /** Show the "Features Dr. Varadharajan" tag (off where every video features him). */
 showFeatureTag?: boolean;
}

/** YouTube videos as thumbnails; the player only loads when a video is clicked. */
export default function VideoGrid({ videos, location, showFeatureTag = true }: VideoGridProps) {
 const [activeVideo, setActiveVideo] = useState<string | null>(null);
 const cols = videos.length >= 3 ? 'md:grid-cols-3' : videos.length === 2 ? 'md:grid-cols-2' : '';
 const narrow = videos.length <= 2 ? 'md:max-w-4xl md:mx-auto' : '';
 const single = videos.length === 1 ? 'max-w-2xl mx-auto' : '';

 const items = videos.map((video) => (
     <div key={video.id} className="flex flex-col gap-3">
      <div
       className="relative overflow-hidden"
       style={{ aspectRatio: '16/9', backgroundColor: '#000', borderRadius: '16px' }}
      >
       {activeVideo === video.id ? (
        <iframe
         src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
         title={video.title}
         className="w-full h-full"
         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
         allowFullScreen
        />
       ) : (
        <button
         type="button"
         className="w-full h-full flex items-center justify-center cursor-pointer relative"
         onClick={() => setActiveVideo(video.id)}
         aria-label={`Play video: ${video.title}`}
         data-ga-event="cta_click"
         data-ga-cta-text="Play video"
         data-ga-cta-location={location}
         style={{
          backgroundImage: `url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
         }}
        >
         <span className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }} />
         <span
          className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'var(--color-primary)' }}
         >
          <Play size={32} fill="white" color="white" />
         </span>
         {video.duration && (
          <span
           className="absolute bottom-2 right-2 z-10 rounded px-1.5 py-0.5 text-xs font-medium text-white"
           style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
          >
           {video.duration}
          </span>
         )}
        </button>
       )}
      </div>
      <div className="flex flex-col gap-1.5 px-1">
       <p className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: 'var(--color-primary-dark)' }}>
        {video.title}
       </p>
       <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        <span>{video.channel}</span>
        {showFeatureTag && video.featuresDoctor && (
         <span
          className="rounded-full px-2 py-0.5 font-medium"
          style={{ backgroundColor: 'var(--color-accent-tint)', color: 'var(--color-primary)' }}
         >
          Features Dr. Varadharajan
         </span>
        )}
       </p>
      </div>
     </div>
  ));

 return (
  <div className={`${narrow} ${single}`}>
   {/* Two or fewer videos stack in one even column on phones; more scroll as a carousel. */}
   {videos.length <= 2 ? (
    <div className={`grid gap-8 ${cols}`}>{items}</div>
   ) : (
    <MobileCarousel until="md" desktopClassName={`${cols} md:gap-8`}>
     {items}
    </MobileCarousel>
   )}
  </div>
 );
}
