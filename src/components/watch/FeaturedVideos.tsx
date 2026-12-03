'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import type { YouTubeVideo } from '@/data/social';
import { formatDate } from '@/components/social/format';

/** Large player plus a clickable playlist. The YouTube iframe loads only on click. */
export default function FeaturedVideos({ videos }: { videos: YouTubeVideo[] }) {
 const [current, setCurrent] = useState(0);
 const [playing, setPlaying] = useState(false);
 const video = videos[current];
 if (!video) return null;

 const select = (i: number) => {
  setCurrent(i);
  setPlaying(true);
 };

 return (
  <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-8">
   <div>
    <div
     className="relative overflow-hidden shadow-2xl"
     style={{ aspectRatio: '16/9', borderRadius: '20px', backgroundColor: '#0f2440' }}
    >
     {playing ? (
      <iframe
       key={video.id}
       src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
       title={video.title}
       className="h-full w-full"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
       allowFullScreen
      />
     ) : (
      <button
       type="button"
       onClick={() => setPlaying(true)}
       className="group relative flex h-full w-full items-center justify-center"
       aria-label={`Play video: ${video.title}`}
       data-ga-event="cta_click"
       data-ga-cta-text="Play featured video"
       data-ga-cta-location="watch_featured"
       style={{
        backgroundImage: `url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
       }}
      >
       <span
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(15,36,64,0.1) 30%, rgba(15,36,64,0.85) 100%)' }}
       />
       <span className="wl-pulse relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white/95 transition-transform duration-300 group-hover:scale-110">
        <Play size={34} fill="var(--color-primary-dark)" color="var(--color-primary-dark)" className="ml-1" />
       </span>
       <span className="absolute bottom-0 left-0 right-0 z-10 hidden p-5 text-left sm:block sm:p-7">
        <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
         Featured · {video.channel}
        </span>
        <span className="block text-lg font-bold leading-snug text-white sm:text-2xl">{video.title}</span>
       </span>
      </button>
     )}
    </div>
    <p className="mt-4 text-lg font-bold leading-snug sm:hidden" style={{ color: 'var(--color-primary-dark)' }}>
     {video.title}
    </p>
    {video.description && (
     <p className="mt-2 text-sm leading-relaxed sm:mt-4" style={{ color: 'var(--color-text-muted)' }}>
      {video.description}
     </p>
    )}
   </div>

   <ol className="flex flex-col gap-3" aria-label="More videos with Dr. Varadharajan">
    {videos.map((v, i) => {
     const active = i === current;
     return (
      <li key={v.id}>
       <button
        type="button"
        onClick={() => select(i)}
        aria-current={active ? 'true' : undefined}
        className="wl-card flex w-full items-center gap-4 p-3 text-left"
        style={{
         borderRadius: '16px',
         backgroundColor: active ? 'var(--color-accent-tint)' : '#fff',
         border: active ? '1.5px solid var(--color-primary)' : '1.5px solid rgba(15,36,64,0.06)',
        }}
        data-ga-event="cta_click"
        data-ga-cta-text="Play playlist video"
        data-ga-cta-location="watch_playlist"
       >
        <span
         className="relative block shrink-0 overflow-hidden"
         style={{
          width: '112px',
          aspectRatio: '16/9',
          borderRadius: '10px',
          backgroundColor: '#0f2440',
          backgroundImage: `url(https://img.youtube.com/vi/${v.id}/mqdefault.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
         }}
        >
         <span className="absolute inset-0 flex items-center justify-center bg-black/25">
          <Play size={18} fill="white" color="white" />
         </span>
         {v.duration && (
          <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1 text-[10px] font-medium text-white">
           {v.duration}
          </span>
         )}
        </span>
        <span className="min-w-0">
         <span className="line-clamp-2 text-sm font-semibold leading-snug" style={{ color: 'var(--color-primary-dark)' }}>
          {v.title}
         </span>
         <span className="mt-1 block text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {v.channel}
          {v.publishedAt ? ` · ${formatDate(v.publishedAt)}` : ''}
         </span>
        </span>
       </button>
      </li>
     );
    })}
   </ol>
  </div>
 );
}
