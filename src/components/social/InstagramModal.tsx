'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { InstagramPost } from '@/data/social';
import { formatDate } from './format';
import InstagramIcon from './InstagramIcon';

/** Plays an Instagram post or reel inside the site, using Instagram's own embed player. */
export default function InstagramModal({
 post,
 onClose,
}: {
 post: InstagramPost | null;
 onClose: () => void;
}) {
 const ref = useRef<HTMLDialogElement>(null);

 useEffect(() => {
  const dialog = ref.current;
  if (!dialog) return;
  if (post && !dialog.open) {
   dialog.showModal();
   document.documentElement.style.overflow = 'hidden';
  } else if (!post && dialog.open) {
   dialog.close();
  }
  return () => {
   document.documentElement.style.overflow = '';
  };
 }, [post]);

 const kind = post?.type === 'reel' ? 'reel' : 'p';

 return (
  <dialog
   ref={ref}
   onClose={onClose}
   onClick={(e) => {
    if (e.target === ref.current) onClose();
   }}
   className="m-auto max-h-[96vh] w-[min(440px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-[#0f2440]/80 backdrop:backdrop-blur-sm"
   aria-label={post ? `Instagram ${post.type} by Dr. Varadharajan` : undefined}
  >
   {post && (
    <div className="relative">
     <button
      type="button"
      onClick={onClose}
      className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
      aria-label="Close"
     >
      <X size={22} />
     </button>
     <div className="overflow-hidden bg-white shadow-2xl" style={{ borderRadius: '20px' }}>
      <div
       className="relative"
       style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.75), rgba(255,255,255,0.75)), url(${post.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
       }}
      >
       <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#2e6f8e]/20 border-t-[#2e6f8e]" />
       </span>
       <iframe
       key={post.id}
       src={`https://www.instagram.com/${kind}/${post.id}/embed/`}
       title={`Instagram ${post.type} by Dr. Varadharajan, ${formatDate(post.postedAt)}`}
       className="relative block w-full border-0"
       style={{ height: 'min(74vh, 720px)' }}
       allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
       allowFullScreen
      />
      </div>
      <div className="flex items-center justify-between gap-3 border-t px-4 py-3 text-xs" style={{ color: 'var(--color-text-muted)', borderColor: 'rgba(15,36,64,0.08)' }}>
       <span>{formatDate(post.postedAt)}</span>
       <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-medium"
        style={{ color: 'var(--color-primary)' }}
        data-ga-cta-location="instagram_player"
       >
        <InstagramIcon size={14} /> Open in Instagram
       </a>
      </div>
     </div>
    </div>
   )}
  </dialog>
 );
}
