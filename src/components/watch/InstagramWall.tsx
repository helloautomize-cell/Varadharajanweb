'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Images, Play } from 'lucide-react';
import { CATEGORY_LABELS, type InstagramCategory, type InstagramPost } from '@/data/social';
import { formatDate } from '@/components/social/format';
import InstagramModal from '@/components/social/InstagramModal';

const PAGE = 12;
type Filter = 'all' | 'ta' | InstagramCategory;

/** Filterable grid of every Instagram post, linking out to Instagram. */
export default function InstagramWall({ posts }: { posts: InstagramPost[] }) {
 const [filter, setFilter] = useState<Filter>('all');
 const [shown, setShown] = useState(PAGE);
 const [open, setOpen] = useState<InstagramPost | null>(null);

 const chips = useMemo(() => {
  const counts = new Map<InstagramCategory, number>();
  posts.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
  const cats = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const tamil = posts.filter((p) => p.language === 'ta').length;
  return [
   { id: 'all' as Filter, label: 'All', count: posts.length },
   ...cats.map(([id, count]) => ({ id: id as Filter, label: CATEGORY_LABELS[id], count })),
   ...(tamil > 0 ? [{ id: 'ta' as Filter, label: 'தமிழ் / Tamil', count: tamil }] : []),
  ];
 }, [posts]);

 const filtered = posts.filter((p) =>
  filter === 'all' ? true : filter === 'ta' ? p.language === 'ta' : p.category === filter,
 );
 const visible = filtered.slice(0, shown);

 return (
  <div>
   <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter posts by topic">
    {chips.map((c) => (
     <button
      key={c.id}
      type="button"
      aria-pressed={filter === c.id}
      onClick={() => {
       setFilter(c.id);
       setShown(PAGE);
      }}
      className="wl-chip inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors"
      style={{ borderColor: 'rgba(15,36,64,0.15)', color: 'var(--color-primary-dark)', backgroundColor: '#fff' }}
     >
      {c.label}
      <span className="rounded-full px-1.5 text-xs opacity-70">{c.count}</span>
     </button>
    ))}
   </div>

   <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
    {visible.map((post) => (
     <li key={post.id}>
      <button
       type="button"
       onClick={() => setOpen(post)}
       className="wl-card group relative block w-full overflow-hidden bg-white text-left"
       style={{ borderRadius: '18px', boxShadow: '0 4px 16px rgba(15,36,64,0.07)' }}
       data-ga-event="cta_click"
       data-ga-cta-text="Play Instagram post"
       data-ga-cta-location="watch_instagram"
      >
       <span className="block relative w-full overflow-hidden" style={{ aspectRatio: '4/5', backgroundColor: '#eef4f8' }}>
        <Image
         src={post.image}
         alt={`Instagram ${post.type === 'reel' ? 'reel' : 'post'} by Dr. Varadharajan: ${post.excerpt.slice(0, 90)}`}
         fill
         sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
         className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0f2440]/95 via-[#0f2440]/50 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
         <span className="line-clamp-5 text-xs leading-relaxed text-white sm:text-sm">{post.excerpt}</span>
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold" style={{ color: 'var(--color-primary-dark)' }}>
         {CATEGORY_LABELS[post.category]}
        </span>
        {post.type !== 'image' && (
         <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white" aria-hidden="true">
          {post.type === 'reel' ? <Play size={14} fill="white" /> : <Images size={14} />}
         </span>
        )}
       </span>
       <span className="flex items-center justify-between gap-2 px-4 py-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        <span>{formatDate(post.postedAt)}</span>
        {post.language === 'ta' && <span className="font-medium">தமிழ்</span>}
        <span className="sr-only">{post.type === 'reel' ? ' Play reel' : ' View post'}</span>
       </span>
      </button>
     </li>
    ))}
   </ul>

   {filtered.length > shown && (
    <div className="mt-10 flex justify-center">
     <button
      type="button"
      onClick={() => setShown((n) => n + PAGE)}
      className="min-h-[48px] rounded-full px-8 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
      style={{ background: 'linear-gradient(90deg, var(--color-primary-dark), var(--color-primary))' }}
     >
      Show more posts ({filtered.length - shown} more)
     </button>
    </div>
   )}
   <InstagramModal post={open} onClose={() => setOpen(null)} />
  </div>
 );
}
