import { siteConfig } from '@/config/site';
import Image from 'next/image';
import BookLink from '@/components/BookLink';
import StatusChip from '@/components/home/StatusChip';

const cards = [
 { label: 'Your doctor', value: 'M.Ch Surgical Oncology', pos: 'top-6 -left-10' },
 { label: 'Registration', value: 'TNMC Reg. No. 90663', pos: 'top-1/2 -right-8' },
 { label: 'Inside', value: 'Breast · GI · Gynae · Chest · Head and neck', pos: 'bottom-8 -left-14' },
];

export default function Hero() {
 return (
  <section
   id="home"
   className="relative w-full overflow-hidden"
   style={{ padding: 'var(--section-padding-y) 0', background: 'var(--paper)' }}
   data-ga-cta-location="hero"
  >
   <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 lg:items-center">
     <div className="order-2 lg:order-1 space-y-6">
      <h1
       className="hero-stagger text-[40px] sm:text-6xl lg:text-[76px]"
       style={{ color: 'var(--color-primary-dark)', lineHeight: 1.04 }}
      >
       <span className="eyebrow mb-4 block" style={{ fontFamily: 'var(--font-figtree)', letterSpacing: '0.14em', lineHeight: 1.4 }}>
        Surgical oncologist in Chennai
       </span>
       Cancer surgery, <span className="accent">clearly</span> explained.
      </h1>
      <p
       className="hero-stagger hero-stagger-2 text-lg sm:text-xl max-w-xl"
       style={{ color: 'var(--color-text-muted)' }}
      >
       {siteConfig.heroSubheading}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
       <BookLink
        from="hero"
        className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full py-2 pl-7 pr-2 text-white font-semibold"
        style={{ backgroundColor: 'var(--color-primary-dark)' }}
       >
        Book a consultation
        <span
         aria-hidden="true"
         className="inline-flex h-9 w-9 items-center justify-center rounded-full"
         style={{ backgroundColor: 'var(--color-primary)' }}
        >
         →
        </span>
       </BookLink>
       <a
        href={`tel:${siteConfig.phone}`}
        className="inline-flex min-h-12 items-center justify-center rounded-full px-7 font-semibold border"
        style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}
       >
        Call {siteConfig.displayPhone}
       </a>
      </div>
      <StatusChip hours={siteConfig.workingHours} />
     </div>

     <div className="order-1 lg:order-2 relative flex justify-center">
      <div className="relative w-full max-w-[480px] lg:max-w-[420px]">
       <div
        className="relative aspect-square lg:aspect-[4/5] overflow-hidden rounded-[24px] lg:rounded-[220px_220px_28px_28px] shadow-[0_16px_32px_rgba(27,40,54,0.14)] lg:shadow-[0_24px_48px_rgba(27,40,54,0.16)]"
        style={{ background: 'var(--paper-2)' }}
       >
        <Image
         src="/images/doctor/hero-photo.webp"
         alt="Dr. Varadharajan V, Surgical Oncologist at Iswarya Hospital, Chennai"
         fill
         className="object-cover"
         sizes="(max-width: 511px) 90vw, (max-width: 1023px) 480px, 420px"
         preload
         fetchPriority="high"
        />
       </div>

       <div
        className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 lg:hidden"
        style={{ backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', border: '1px solid var(--line)' }}
       >
        <div className="min-w-0 text-sm leading-snug" style={{ color: 'var(--ink)' }}>
         <p className="font-semibold">{siteConfig.doctorName}</p>
         <p style={{ color: 'var(--color-text-muted)' }}>M.Ch Surgical Oncology</p>
        </div>
        <p className="shrink-0 text-right text-xs leading-snug" style={{ color: 'var(--color-text-muted)' }}>
         TNMC Reg.
         <br />
         No. 90663
        </p>
       </div>

       {cards.map((c) => (
        <div
         key={c.label}
         className={`absolute ${c.pos} hidden lg:block max-w-[230px] rounded-2xl px-4 py-3`}
         style={{
          backgroundColor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(8px)',
          border: '1px solid var(--line)',
          boxShadow: '0 10px 24px rgba(27,40,54,0.10)',
         }}
        >
         <p className="eyebrow" style={{ fontSize: '11px' }}>{c.label}</p>
         <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>{c.value}</p>
        </div>
       ))}
      </div>
     </div>
    </div>
   </div>
  </section>
 );
}
