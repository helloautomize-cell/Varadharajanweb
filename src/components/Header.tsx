'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Clock, Phone, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import { allTreatments, treatmentCategories, siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';
import TreatmentIcon from '@/components/icons/TreatmentIcon';
import { askAboutUrl } from '@/lib/whatsapp';

const groupTitle: Record<string, string> = {
 General: 'Surgical oncology',
 Breast: 'Breast',
 'GI & Abdominal': 'Stomach, bowel and abdomen',
 'Gynae, Thoracic & Head-Neck': 'Gynae, chest, head and neck',
};

const groups = treatmentCategories
 .map((c) => ({ id: c.id, title: groupTitle[c.id] ?? c.label, items: allTreatments.filter((t) => t.category === c.id) }))
 .filter((g) => g.items.length > 0);

const linksBefore = [{ label: 'About', href: '/about' }];
const linksAfter = [
 { label: 'Watch & Learn', href: '/watch-and-learn' },
 { label: 'Blog', href: '/blog' },
 { label: 'Answer Pages', href: '/answers' },
 { label: 'Contact', href: '/contact' },
];

function isActive(pathname: string, href: string) {
 return pathname === href || pathname.startsWith(href + '/');
}

export default function Header() {
 const pathname = usePathname() ?? '/';
 const [isMenuOpen, setIsMenuOpen] = useState(false);
 const [megaOpen, setMegaOpen] = useState(false);
 const [mobileSpecOpen, setMobileSpecOpen] = useState(false);
 const megaRef = useRef<HTMLDivElement>(null);
 const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

 // Close menus on route change
 const [lastPath, setLastPath] = useState(pathname);
 if (lastPath !== pathname) {
  setLastPath(pathname);
  setMegaOpen(false);
  setIsMenuOpen(false);
 }

 useEffect(() => {
  if (!megaOpen) return;
  const onKey = (e: KeyboardEvent) => {
   if (e.key === 'Escape') {
    setMegaOpen(false);
    megaRef.current?.querySelector<HTMLButtonElement>('button[aria-controls="mega-specialities"]')?.focus();
   }
  };
  const onClick = (e: MouseEvent) => {
   if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
  };
  document.addEventListener('keydown', onKey);
  document.addEventListener('mousedown', onClick);
  return () => {
   document.removeEventListener('keydown', onKey);
   document.removeEventListener('mousedown', onClick);
  };
 }, [megaOpen]);

 useEffect(() => {
  if (!isMenuOpen) return;
  const prev = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false);
  document.addEventListener('keydown', onKey);
  return () => {
   document.body.style.overflow = prev;
   document.removeEventListener('keydown', onKey);
  };
 }, [isMenuOpen]);

 const openSoon = () => {
  if (closeTimer.current) clearTimeout(closeTimer.current);
  setMegaOpen(true);
 };
 const closeSoon = () => {
  if (closeTimer.current) clearTimeout(closeTimer.current);
  closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
 };

 const navLink = (l: { label: string; href: string }) => {
  const active = isActive(pathname, l.href);
  return (
   <Link
    key={l.href}
    href={l.href}
    aria-current={active ? 'page' : undefined}
    className="relative py-2 text-[15px] font-medium whitespace-nowrap transition-colors"
    style={{ color: active ? 'var(--color-primary)' : 'var(--ink)' }}
   >
    {l.label}
    {active && <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />}
   </Link>
  );
 };

 const specActive = isActive(pathname, '/specialities') || pathname.startsWith('/services/');

 return (
  <>
   {/* Utility bar (desktop): emergency line, hours, phone (kit v3, 3.1) */}
   <div className="hidden md:block" style={{ backgroundColor: 'var(--paper-2)', borderBottom: '1px solid var(--line)' }} data-ga-cta-location="header">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="flex items-center justify-between gap-6 py-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
      <p>
       Medical emergency? Call{' '}
       <a href="tel:108" className="font-semibold" style={{ color: '#b42318' }}>108</a> or{' '}
       <a href="tel:112" className="font-semibold" style={{ color: '#b42318' }}>112</a>
      </p>
      <div className="flex items-center gap-6">
       <span className="hidden lg:flex items-center gap-2">
        <Clock size={14} aria-hidden="true" />
        OPD {siteConfig.workingHours}
       </span>
       <a
        href={`tel:${siteConfig.phone}`}
        className="flex items-center gap-2 font-medium"
        style={{ color: 'var(--color-primary-dark)' }}
       >
        <Phone size={14} aria-hidden="true" />
        <span>{siteConfig.displayPhone}</span>
       </a>
      </div>
     </div>
    </div>
   </div>

   {/* Main Header */}
   <header
    className="sticky top-0 z-50"
    style={{
     backgroundColor: 'rgba(248,244,238,0.94)',
     backdropFilter: 'blur(10px)',
     WebkitBackdropFilter: 'blur(10px)',
     borderBottom: '1px solid var(--line)',
    }}
    data-ga-cta-location="header"
   >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="flex justify-between items-center h-16 gap-6">
      <Link href="/" className="flex-shrink-0" aria-label={`${siteConfig.doctorName}, home`}>
       <Image
        src="/images/logo.png"
        alt={siteConfig.clinicName}
        width={625}
        height={125}
        className="h-10 w-auto"
        sizes="200px"
        preload
       />
      </Link>

      {/* Desktop navigation */}
      <nav aria-label="Main" className="hidden xl:flex items-center gap-7 min-w-0">
       {linksBefore.map(navLink)}

       <div ref={megaRef} onMouseEnter={openSoon} onMouseLeave={closeSoon}>
        <button
         type="button"
         aria-expanded={megaOpen}
         aria-controls="mega-specialities"
         onClick={() => setMegaOpen((o) => !o)}
         className="relative inline-flex items-center gap-1 py-2 text-[15px] font-medium whitespace-nowrap"
         style={{ color: specActive || megaOpen ? 'var(--color-primary)' : 'var(--ink)' }}
        >
         Specialities
         <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
         {specActive && <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />}
        </button>

        {/* Mega panel: always in the HTML so every treatment link is crawlable */}
        <div
         id="mega-specialities"
         hidden={!megaOpen}
         className="absolute inset-x-0 top-full z-50 px-6 pt-2"
        >
         <div
          className="mx-auto grid max-w-[1120px] grid-cols-[1fr_1fr_1fr_270px] overflow-hidden rounded-3xl"
          style={{ backgroundColor: '#ffffff', border: '1px solid var(--line)', boxShadow: '0 24px 60px rgba(27,40,54,0.18)' }}
         >
          {[
           [groups[0], groups[1]],
           [groups[2]],
           [groups[3]],
          ].map((col, ci) => (
           <div key={ci} className="p-5" style={{ borderRight: '1px solid var(--line)' }}>
            {col.filter(Boolean).map((g) => (
             <div key={g.id} className="mb-4 last:mb-0">
              <p className="eyebrow mb-2 px-2" style={{ fontSize: '11px' }}>{g.title}</p>
              <ul>
               {g.items.map((t) => (
                <li key={t.slug}>
                 <Link
                  href={`/services/${t.slug}`}
                  className="group flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[var(--paper)]"
                  data-ga-event="cta_click"
                  data-ga-cta-text={t.title}
                  data-ga-cta-location="mega_menu"
                 >
                  <span
                   className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                   style={{ backgroundColor: 'var(--paper)', color: 'var(--color-primary-dark)' }}
                  >
                   <TreatmentIcon slug={t.slug} size={24} />
                  </span>
                  <span className="min-w-0">
                   <span className="block text-[15px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>{t.title}</span>
                   <span className="block text-[13px] leading-snug" style={{ color: 'var(--color-text-muted)' }}>{t.shortDescription}</span>
                  </span>
                 </Link>
                </li>
               ))}
              </ul>
             </div>
            ))}
           </div>
          ))}
          <div className="flex flex-col justify-between p-6" style={{ backgroundColor: 'var(--color-primary-dark)', color: '#fff' }}>
           <div>
            <p className="eyebrow" style={{ color: '#9ed3ea', fontSize: '11px' }}>Not sure where to start?</p>
            <p className="mt-2 text-2xl leading-tight" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
             Send your reports. <span style={{ fontStyle: 'italic', color: '#9ed3ea' }}>He will guide you.</span>
            </p>
            <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
             Share your biopsy or scan report on WhatsApp and the team will tell you which consultation fits.
            </p>
           </div>
           <div className="mt-6 space-y-2">
            <a
             href={askAboutUrl('which treatment fits my reports')}
             target="_blank"
             rel="noopener"
             className="flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
             style={{ backgroundColor: '#ffffff', color: 'var(--color-primary-dark)' }}
             data-ga-event="whatsapp_click"
             data-ga-cta-location="mega_menu"
            >
             <MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp
            </a>
            <Link
             href="/specialities"
             className="flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold"
             style={{ borderColor: 'rgba(255,255,255,0.4)' }}
            >
             All specialities <ArrowRight size={16} aria-hidden="true" />
            </Link>
           </div>
          </div>
         </div>
        </div>
       </div>

       {linksAfter.map(navLink)}
      </nav>

      <div className="hidden lg:block flex-shrink-0">
       <BookLink
        from="header"
        className="inline-flex min-h-11 items-center px-6 text-white font-semibold whitespace-nowrap rounded-full"
        style={{ backgroundColor: 'var(--color-primary-dark)' }}
       >
        Book a consultation
       </BookLink>
      </div>

      <button
       className="xl:hidden inline-flex items-center justify-center p-3 -m-3"
       onClick={() => setIsMenuOpen(true)}
       aria-label="Open menu"
       aria-expanded={isMenuOpen}
      >
       <Menu size={24} />
      </button>
     </div>
    </div>
   </header>

   {/* Mobile menu: full-screen sheet, Book and Call fixed at the bottom */}
   {isMenuOpen && (
    <div
     className="fixed inset-0 z-[60] flex flex-col xl:hidden"
     style={{ backgroundColor: 'var(--paper)' }}
     role="dialog"
     aria-modal="true"
     aria-label="Menu"
     data-ga-cta-location="mobile_menu"
    >
     <div className="flex h-16 shrink-0 items-center justify-between px-4" style={{ borderBottom: '1px solid var(--line)' }}>
      <Image src="/images/logo.png" alt={siteConfig.clinicName} width={625} height={125} className="h-9 w-auto" sizes="180px" />
      <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu" className="inline-flex items-center justify-center p-3 -m-3">
       <X size={24} />
      </button>
     </div>

     <nav aria-label="Main" className="flex-1 overflow-y-auto px-4 py-2">
      <Link href="/" className="flex min-h-12 items-center text-lg font-medium" style={{ borderBottom: '1px solid var(--line)' }} onClick={() => setIsMenuOpen(false)}>
       Home
      </Link>
      {linksBefore.map((l) => (
       <Link key={l.href} href={l.href} className="flex min-h-12 items-center text-lg font-medium" style={{ borderBottom: '1px solid var(--line)' }} onClick={() => setIsMenuOpen(false)}>
        {l.label}
       </Link>
      ))}
      <div style={{ borderBottom: '1px solid var(--line)' }}>
       <button
        type="button"
        aria-expanded={mobileSpecOpen}
        aria-controls="mobile-specialities"
        onClick={() => setMobileSpecOpen((o) => !o)}
        className="flex min-h-12 w-full items-center justify-between text-lg font-medium"
       >
        Specialities
        <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${mobileSpecOpen ? 'rotate-180' : ''}`} />
       </button>
       <div id="mobile-specialities" hidden={!mobileSpecOpen} className="pb-3">
        {groups.map((g) => (
         <div key={g.id} className="mt-2">
          <p className="eyebrow px-1 py-1" style={{ fontSize: '11px' }}>{g.title}</p>
          <ul className="grid grid-cols-1 gap-1">
           {g.items.map((t) => (
            <li key={t.slug}>
             <Link
              href={`/services/${t.slug}`}
              className="flex min-h-12 items-center gap-3 rounded-xl px-1"
              onClick={() => setIsMenuOpen(false)}
              data-ga-event="cta_click"
              data-ga-cta-text={t.title}
              data-ga-cta-location="mobile_menu"
             >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#ffffff', color: 'var(--color-primary-dark)', border: '1px solid var(--line)' }}>
               <TreatmentIcon slug={t.slug} size={22} />
              </span>
              <span className="text-base">{t.title}</span>
             </Link>
            </li>
           ))}
          </ul>
         </div>
        ))}
        <Link href="/specialities" className="mt-2 flex min-h-12 items-center gap-2 px-1 font-semibold" style={{ color: 'var(--color-primary)' }} onClick={() => setIsMenuOpen(false)}>
         All specialities <ArrowRight size={16} aria-hidden="true" />
        </Link>
       </div>
      </div>
      {linksAfter.map((l) => (
       <Link key={l.href} href={l.href} className="flex min-h-12 items-center text-lg font-medium" style={{ borderBottom: '1px solid var(--line)' }} onClick={() => setIsMenuOpen(false)}>
        {l.label}
       </Link>
      ))}
     </nav>

     <div className="shrink-0 px-4 pt-3" style={{ borderTop: '1px solid var(--line)', paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}>
      <div className="grid grid-cols-2 gap-3" onClick={() => setIsMenuOpen(false)}>
       <BookLink from="mobile_menu" className="flex min-h-12 items-center justify-center rounded-full font-semibold text-white" style={{ backgroundColor: 'var(--color-primary-dark)' }}>
        Book
       </BookLink>
       <a href={`tel:${siteConfig.phone}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full border font-semibold" style={{ borderColor: 'var(--color-primary-dark)', color: 'var(--color-primary-dark)' }}>
        <Phone size={18} aria-hidden="true" /> Call
       </a>
      </div>
      <p className="mt-2 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>OPD {siteConfig.workingHours}</p>
     </div>
    </div>
   )}
  </>
 );
}
