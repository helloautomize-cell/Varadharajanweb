'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Images } from 'lucide-react';
import MobileCarousel from '@/components/MobileCarousel';
import type { InstagramPost } from '@/data/social';
import { formatDate } from './format';
import InstagramModal from './InstagramModal';

interface InstagramGridProps {
 posts: InstagramPost[];
 /** Analytics location, e.g. "home_instagram" or "service_instagram". */
 location: string;
}

/**
 * Instagram posts as cards with locally served covers. Clicking one plays the
 * post in Instagram's embed player inside a dialog; nothing loads from
 * Instagram until then.
 */
export default function InstagramGrid({ posts, location }: InstagramGridProps) {
 const [open, setOpen] = useState<InstagramPost | null>(null);
 const cols =
  posts.length % 3 === 0 ? 'md:grid-cols-3' : posts.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-2';
 const narrow = posts.length <= 2 ? 'md:max-w-2xl md:mx-auto' : '';

 return (
  <div className={narrow}>
   <MobileCarousel until="md" desktopClassName={`${cols} md:gap-6`}>
    {posts.map((post) => (
     <button
      type="button"
      key={post.id}
      onClick={() => setOpen(post)}
      className="group relative flex w-full flex-col overflow-hidden bg-white text-left"
      style={{ borderRadius: '16px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
      data-ga-event="cta_click"
      data-ga-cta-text="Play Instagram post"
      data-ga-cta-location={location}
     >
      <span className="block relative w-full" style={{ aspectRatio: '4/5', backgroundColor: '#f1f5f9' }}>
       <Image
        src={post.image}
        alt={`Instagram ${post.type === 'reel' ? 'reel' : 'post'} by Dr. Varadharajan: ${post.excerpt.slice(0, 90)}`}
        fill
        sizes="(min-width: 768px) 25vw, 85vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
       />
       {post.type !== 'image' && (
        <span
         className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-white"
         style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
         aria-hidden="true"
        >
         {post.type === 'reel' ? <Play size={14} fill="white" /> : <Images size={14} />}
        </span>
       )}
      </span>
      <span className="flex flex-1 flex-col gap-2 p-4">
       <span className="text-sm leading-relaxed line-clamp-3" style={{ color: 'var(--color-foreground)' }}>
        {post.excerpt}
       </span>
       <span className="block mt-auto text-xs" style={{ color: 'var(--color-text-muted)' }}>
        {formatDate(post.postedAt)} · {post.type === 'reel' ? 'Watch reel' : 'View post'}
       </span>
      </span>
     </button>
    ))}
   </MobileCarousel>
   <InstagramModal post={open} onClose={() => setOpen(null)} />
  </div>
 );
}
