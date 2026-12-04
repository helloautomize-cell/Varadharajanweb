import Link from 'next/link';
import { siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

const careLinks = [
 { href: '/specialities', label: 'All specialities' },
 { href: '/services/breast-cancer-surgeries', label: 'Breast cancer surgeries' },
 { href: '/services/gi-oncology', label: 'GI oncology' },
 { href: '/services/head-and-neck-cancer', label: 'Head and neck cancer' },
 { href: '/services/hipec', label: 'HIPEC' },
];

const patientLinks = [
 { href: '/about', label: 'About Dr. Varadharajan' },
 { href: '/patients-from-outside-chennai', label: 'Travelling for treatment' },
 { href: '/watch-and-learn', label: 'Watch & Learn' },
 { href: '/blog', label: 'Blog' },
 { href: '/answers', label: 'Answer pages' },
 { href: '/contact', label: 'Contact' },
];

const policyLinks = [
 { href: '/editorial-policy', label: 'Editorial policy' },
 { href: '/medical-disclaimer', label: 'Medical disclaimer' },
 { href: '/terms', label: 'Terms of use' },
 { href: '/privacy', label: 'Privacy policy' },
 { href: '/patient-rights', label: 'Patient rights' },
 { href: '/appointments', label: 'Appointments and cancellation' },
 { href: '/accessibility', label: 'Accessibility' },
];

export default function Footer() {
 return (
  <footer
   className="w-full"
   style={{
    backgroundColor: 'var(--color-primary-dark)',
    color: '#ffffff',
   }}
   data-ga-cta-location="footer"
  >
   <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <div className="grid gap-8 pb-6 lg:grid-cols-[1.1fr_1.4fr] lg:gap-16 lg:pb-8">
     <div>
      <p className="text-xl font-bold tracking-tight">Dr. Varadharajan V</p>
      <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
       Surgical oncology care at {siteConfig.clinicName}, Chennai, using laparoscopic,
       robotic and HIPEC techniques.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-6">
       <BookLink
        from="footer"
        className="inline-flex px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
        style={{
         backgroundColor: 'var(--color-primary)',
         borderRadius: 'var(--radius-button)',
         boxShadow: '0 10px 24px rgba(6,20,38,0.22)',
        }}
       >
        Book an appointment
       </BookLink>
       <BookLink
        mode="video"
        from="footer"
        aria-label="Book a video consultation"
        className="inline-flex min-h-10 items-center gap-2 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
       >
        <MessageCircle size={16} aria-hidden="true" />
        Book a video consultation
       </BookLink>
      </div>

      <address className="mt-5 space-y-2 text-sm not-italic text-white/70 lg:mt-7">
       <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a
         href={`tel:${siteConfig.phone}`}
         className="flex min-h-10 items-center gap-2.5 py-2 transition-colors hover:text-white"
        >
         <Phone size={15} aria-hidden="true" />
         {siteConfig.displayPhone}
        </a>
        <a
         href={`mailto:${siteConfig.email}`}
         className="flex min-h-10 items-center gap-2.5 break-all py-2 transition-colors hover:text-white"
        >
         <Mail size={15} aria-hidden="true" />
         {siteConfig.email}
        </a>
       </div>
       <Link
        href="/contact"
        className="flex min-h-10 items-center gap-2.5 py-2 transition-colors hover:text-white"
       >
        <MapPin size={15} aria-hidden="true" />
        {siteConfig.clinicName}, OMR, Tharamani, Chennai
       </Link>
       <p className="flex items-center gap-2.5">
        <Clock size={15} aria-hidden="true" />
        {siteConfig.workingHours}
       </p>
      </address>
     </div>

     <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:pt-1">
      <nav aria-label="Cancer care">
       <p className="text-sm font-semibold text-white">Cancer care</p>
       <ul className="mt-4 space-y-1 text-sm text-white/70">
        {careLinks.map((link) => (
         <li key={link.href}>
          <Link href={link.href} className="inline-flex min-h-10 min-w-10 items-center px-1 py-2 transition-colors hover:text-white">
           {link.label}
          </Link>
         </li>
        ))}
       </ul>
      </nav>

      <nav aria-label="Patient resources">
       <p className="text-sm font-semibold text-white">Patient resources</p>
       <ul className="mt-4 space-y-1 text-sm text-white/70">
        {patientLinks.map((link) => (
         <li key={link.href}>
          <Link href={link.href} className="inline-flex min-h-10 min-w-10 items-center px-1 py-2 transition-colors hover:text-white">
           {link.label}
          </Link>
         </li>
        ))}
       </ul>
      </nav>
     </div>
    </div>

    <div className="border-t pt-5" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
     <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <p className="max-w-2xl text-sm leading-6 text-white/60">
       Information on this website is for general education and does not replace a
       personal consultation. In an emergency, call 108 or 112, or go to the nearest hospital.
      </p>
      <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
       {policyLinks.map((link) => (
        <Link key={link.href} href={link.href} className="inline-flex min-h-10 min-w-10 items-center px-1 py-2 transition-colors hover:text-white">
         {link.label}
        </Link>
       ))}
      </nav>
     </div>

     <div className="mt-5 flex flex-col gap-3 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
      <p>© Dr. Varadharajan V 2026 · {siteConfig.clinicName}, Chennai</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
       {siteConfig.socialLinks.map((link) => (
        <a
         key={link.platform}
         href={link.url}
         target="_blank"
         rel="noopener noreferrer"
         className="inline-flex min-h-10 min-w-10 items-center px-1 py-2 capitalize transition-colors hover:text-white"
        >
         {link.platform}
        </a>
       ))}
       <p className="sm:border-l sm:border-white/20 sm:pl-4">
        Powered by{' '}
        <a
         href="https://www.automizemedialabs.com/"
         target="_blank"
         rel="noopener nofollow"
         className="font-medium text-white/75 transition-colors hover:text-white"
        >
         Automize Media Labs
        </a>
       </p>
      </div>
     </div>
    </div>
   </div>
  </footer>
 );
}
