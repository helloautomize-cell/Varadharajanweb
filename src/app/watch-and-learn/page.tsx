import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, Languages, PlayCircle, Sparkles, Tv } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { pageGraph } from '@/lib/schema';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookLink from '@/components/BookLink';
import VideoGrid from '@/components/social/VideoGrid';
import InstagramIcon from '@/components/social/InstagramIcon';
import FeaturedVideos from '@/components/watch/FeaturedVideos';
import InstagramWall from '@/components/watch/InstagramWall';
import {
 CellsIllustration,
 HelixIllustration,
 HospitalIllustration,
 PulseLine,
} from '@/components/watch/Illustrations';
import {
 allInstagramPosts,
 doctorVideos,
 getInstagramPosts,
 getVideos,
 hospitalVideos,
 HOSPITAL_YOUTUBE,
 INSTAGRAM_PROFILE,
 WATCH_PAGE_PATH,
} from '@/data/social';

const TITLE = 'Watch & Learn: Cancer Explained by Dr. Varadharajan V';
const DESCRIPTION =
 'Short videos and Instagram explainers by Dr. Varadharajan V, surgical oncologist in Chennai, on breast, head and neck and other cancers, in English and Tamil.';

export const metadata: Metadata = {
 title: { absolute: `${TITLE} | Surgical Oncologist, Chennai` },
 description: DESCRIPTION,
 alternates: { canonical: WATCH_PAGE_PATH },
 openGraph: { title: TITLE, description: DESCRIPTION, url: WATCH_PAGE_PATH },
};

const featured = getVideos(doctorVideos);
const hospital = getVideos(hospitalVideos);
const posts = [...allInstagramPosts].sort((a, b) => b.postedAt.localeCompare(a.postedAt));
const heroPost = getInstagramPosts(['DewV0SoFa1I'])[0];
const tamilCount = posts.filter((p) => p.language === 'ta').length;

const videoNodes = [...featured, ...hospital]
 .filter((v) => v.publishedAt)
 .map((v) => ({
  '@type': 'VideoObject',
  name: v.title,
  description: v.description ?? v.title,
  uploadDate: v.publishedAt,
  thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  embedUrl: `https://www.youtube.com/embed/${v.id}`,
  contentUrl: v.url,
  ...(v.duration ? { duration: isoDuration(v.duration) } : {}),
  publisher: { '@type': 'Organization', name: v.channel },
 }));

function isoDuration(d: string) {
 const parts = d.split(':').map(Number);
 const [h, m, s] = parts.length === 3 ? parts : [0, parts[0], parts[1]];
 return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s}S`;
}

const graph = pageGraph({
 path: WATCH_PAGE_PATH,
 name: TITLE,
 description: DESCRIPTION,
 breadcrumbs: [{ name: 'Watch & Learn', path: WATCH_PAGE_PATH }],
 extra: [
  {
   '@type': 'ItemList',
   name: 'Videos with Dr. Varadharajan and Iswarya Hospital',
   itemListElement: videoNodes.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
  },
 ],
});

function SectionHeading({
 eyebrow,
 title,
 children,
}: {
 eyebrow: string;
 title: string;
 children?: React.ReactNode;
}) {
 return (
  <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
   <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--color-primary)' }}>
    {eyebrow}
   </p>
   <h2 className="text-3xl font-bold sm:text-4xl" style={{ color: 'var(--color-primary-dark)' }}>
    {title}
   </h2>
   {children && (
    <p className="mt-4 text-base sm:text-lg" style={{ color: 'var(--color-text-muted)' }}>
     {children}
    </p>
   )}
  </div>
 );
}

export default function WatchAndLearnPage() {
 return (
  <>
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

   {/* Hero */}
   <section className="wl-hero relative w-full overflow-hidden text-white">
    <div className="wl-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
    <div
     className="wl-blob pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
     style={{ background: 'radial-gradient(circle, #ee2a7b 0%, transparent 70%)' }}
     aria-hidden="true"
    />
    <HelixIllustration className="pointer-events-none absolute -left-6 top-10 hidden h-[420px] w-auto opacity-60 lg:block" />

    <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:px-8">
     <div style={{ ['--color-primary' as string]: 'rgba(255,255,255,0.9)', ['--color-text-muted' as string]: 'rgba(255,255,255,0.7)' }}>
      <Breadcrumbs items={[{ name: 'Watch & Learn', path: WATCH_PAGE_PATH }]} />
     </div>

     <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
      <div>
       <span className="wl-glass hero-stagger inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
        <Sparkles size={14} /> Watch &amp; Learn
       </span>
       <h1 className="hero-stagger hero-stagger-2 mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
        Cancer, <span className="wl-gradient-text">explained clearly</span> by a cancer surgeon
       </h1>
       <p className="hero-stagger hero-stagger-3 mt-5 max-w-xl text-base text-white/80 sm:text-lg">
        Short explainers from {siteConfig.doctorName} on warning signs, tests, treatment choices and life
        after surgery, in English and Tamil.
       </p>
       <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
         href="#videos"
         className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 font-semibold transition-transform hover:-translate-y-0.5"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         <PlayCircle size={20} /> Watch videos
        </a>
        <a
         href={INSTAGRAM_PROFILE.url}
         target="_blank"
         rel="noopener noreferrer"
         className="wl-glass inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 font-semibold text-white transition-transform hover:-translate-y-0.5"
         data-ga-cta-location="watch_hero"
        >
         <InstagramIcon size={18} /> Follow @{INSTAGRAM_PROFILE.handle}
        </a>
       </div>
       <PulseLine className="mt-10 hidden h-10 w-full max-w-md sm:block" />
      </div>

      {/* Visual: phone with a reel, floating glass cards */}
      <div className="relative mx-auto h-[400px] w-full max-w-[420px] sm:h-[500px]" aria-hidden="true">
       <div
        className="wl-float absolute left-1/2 top-0 w-[205px] -translate-x-1/2 sm:w-[260px]"
        style={{ ['--wl-rot' as string]: '-4deg' }}
       >
        <div className="wl-ring rounded-[38px] p-[3px] shadow-2xl">
         <div className="overflow-hidden rounded-[35px] bg-black p-2">
          <div className="relative overflow-hidden rounded-[28px]" style={{ aspectRatio: '9/16' }}>
           {heroPost && (
            <Image src={heroPost.image} alt="" fill priority sizes="260px" className="object-cover" />
           )}
           <div className="absolute inset-x-0 top-0 flex items-center gap-2 bg-gradient-to-b from-black/60 to-transparent p-3">
            <Image
             src="/images/social/ig-profile.webp"
             alt=""
             width={28}
             height={28}
             className="rounded-full ring-2 ring-white"
            />
            <span className="text-xs font-semibold text-white">{INSTAGRAM_PROFILE.handle}</span>
           </div>
          </div>
         </div>
        </div>
       </div>

       <div className="wl-glass wl-float wl-float-delay absolute -left-2 bottom-24 hidden w-52 rounded-2xl p-4 sm:block">
        <div className="flex items-center gap-3">
         <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
          <PlayCircle size={22} />
         </span>
         <div>
          <p className="text-2xl font-bold leading-none">{featured.length}</p>
          <p className="mt-1 text-xs text-white/80">videos with the doctor</p>
         </div>
        </div>
       </div>

       <div className="wl-glass wl-float absolute -right-2 top-16 hidden w-48 rounded-2xl p-4 sm:block">
        <div className="flex items-center gap-3">
         <span className="wl-ring flex h-10 w-10 items-center justify-center rounded-xl text-white">
          <InstagramIcon size={20} />
         </span>
         <div>
          <p className="text-2xl font-bold leading-none">{posts.length}</p>
          <p className="mt-1 text-xs text-white/80">Instagram explainers</p>
         </div>
        </div>
       </div>

       <div className="wl-glass wl-float wl-float-delay absolute bottom-2 right-4 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
        <Languages size={16} /> English · தமிழ்
       </div>
      </div>
     </div>
    </div>

    {/* Curved bottom edge */}
    <svg className="absolute bottom-0 left-0 block h-12 w-full sm:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
     <path d="M0 80 C 360 0, 1080 0, 1440 80 Z" fill="#ffffff" />
    </svg>
   </section>

   {/* Featured videos */}
   <section id="videos" className="reveal relative w-full scroll-mt-24 overflow-hidden" style={{ padding: 'var(--section-padding-y) 0' }}>
    <CellsIllustration className="pointer-events-none absolute -right-16 top-6 hidden h-64 w-64 opacity-70 md:block" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <SectionHeading eyebrow="Videos" title="Dr. Varadharajan explains">
      Talks recorded with Iswarya Hospital and Tamil TV interviews. Pick a video from the list to play it.
     </SectionHeading>
     <FeaturedVideos videos={featured} />
    </div>
   </section>

   {/* Instagram wall */}
   <section
    id="instagram"
    className="reveal relative w-full scroll-mt-24"
    style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--color-off-white)' }}
   >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
      <div className="wl-ring mb-5 rounded-full p-[3px]">
       <Image
        src="/images/social/ig-profile.webp"
        alt={`${siteConfig.doctorName} on Instagram`}
        width={88}
        height={88}
        className="rounded-full border-4 border-white"
       />
      </div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--color-primary)' }}>
       On Instagram · @{INSTAGRAM_PROFILE.handle}
      </p>
      <h2 className="text-3xl font-bold sm:text-4xl" style={{ color: 'var(--color-primary-dark)' }}>
       Quick explainers, one topic at a time
      </h2>
      <p className="mt-4 max-w-2xl text-base sm:text-lg" style={{ color: 'var(--color-text-muted)' }}>
       {posts.length} posts and reels{tamilCount > 0 ? `, ${tamilCount} of them in Tamil` : ''}. Filter by
       topic, then tap a post to watch it right here.
      </p>
     </div>
     <InstagramWall posts={posts} />
     <div className="mt-10 flex justify-center">
      <a
       href={INSTAGRAM_PROFILE.url}
       target="_blank"
       rel="noopener noreferrer"
       className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 px-7 font-semibold transition-transform hover:-translate-y-0.5"
       style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
       data-ga-cta-location="watch_instagram"
      >
       <InstagramIcon /> Follow on Instagram
       <span className="sr-only"> (opens in a new tab)</span>
      </a>
     </div>
    </div>
   </section>

   {/* Hospital channel */}
   {hospital.length > 0 && (
    <section id="hospital-channel" className="reveal w-full scroll-mt-24" style={{ padding: 'var(--section-padding-y) 0' }}>
     <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
       className="mb-10 grid items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8"
       style={{ borderRadius: '24px', background: 'linear-gradient(135deg, var(--color-accent-tint), #fff)', border: '1px solid rgba(46,111,142,0.12)' }}
      >
       <HospitalIllustration className="mx-auto h-24 w-auto sm:h-28" />
       <div>
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--color-primary)' }}>
         <Tv size={16} /> From the hospital&apos;s channel
        </p>
        <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-primary-dark)' }}>
         More from Iswarya Hospital, OMR
        </h2>
        <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--color-text-muted)' }}>
         These videos are published on{' '}
         <a
          href={HOSPITAL_YOUTUBE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
          style={{ color: 'var(--color-primary)' }}
          data-ga-cta-location="watch_hospital"
         >
          {HOSPITAL_YOUTUBE.name}&apos;s YouTube channel
         </a>
         , where Dr. Varadharajan practises. They cover conditions he treats but are presented by the
         hospital&apos;s team, not by him.
        </p>
       </div>
      </div>
      <VideoGrid videos={hospital} location="watch_hospital" />
     </div>
    </section>
   )}

   {/* CTA */}
   <section className="reveal w-full" style={{ padding: '0 0 var(--section-padding-y)' }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="wl-hero relative overflow-hidden p-8 text-center text-white sm:p-14" style={{ borderRadius: '28px' }}>
      <div className="wl-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <PulseLine className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto h-10 w-full max-w-3xl opacity-60" />
      <div className="relative">
       <h2 className="text-2xl font-bold sm:text-4xl">Have a question about your own diagnosis?</h2>
       <p className="mx-auto mt-4 max-w-xl text-white/80">
        Videos explain the basics. For advice on your reports and treatment options, meet Dr. Varadharajan
        in person or on a WhatsApp video consultation.
       </p>
       <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <BookLink
         from="watch_page"
         className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-8 font-semibold"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         Book an appointment <ArrowRight size={18} />
        </BookLink>
        <BookLink
         from="watch_page"
         mode="video"
         className="wl-glass inline-flex min-h-[48px] items-center justify-center rounded-full px-8 font-semibold text-white"
        >
         Book a video consultation
        </BookLink>
       </div>
      </div>
     </div>
    </div>
   </section>
  </>
 );
}
