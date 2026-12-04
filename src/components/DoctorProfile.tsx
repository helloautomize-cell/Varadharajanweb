import { siteConfig } from '@/config/site';
import Image from 'next/image';
import BookLink from '@/components/BookLink';
import { Phone, Video } from 'lucide-react';

const path = [
 { step: 'MBBS', line: 'Medical degree' },
 { step: 'M.S General Surgery', line: 'Surgical training' },
 { step: 'M.Ch Surgical Oncology', line: 'Super-specialty in cancer surgery' },
 { step: 'FIAGES · FALS · FMAS', line: 'Fellowships in keyhole surgery' },
 { step: 'Sri Ramachandra · Gleneagles', line: 'Senior oncology roles' },
 { step: 'Today', line: 'Iswarya Hospital, Tharamani' },
];

const principles = [
 { n: 'i.', title: 'Remove it completely, and safely.', body: 'The goal of every operation is clear margins with the least harm.' },
 { n: 'ii.', title: 'Say it plainly.', body: 'What surgery can do, what it cannot, and when keyhole is not the right choice.' },
 { n: 'iii.', title: 'Decide as a team.', body: 'Major plans go to a tumour board, not to one doctor alone.' },
];

const panelInk = 'rgba(255,255,255,0.82)';

/** Doctor feature on a dark panel (kit v3, D-A): credentials grid, path, principles. */
export default function DoctorProfile() {
 const grid = [
  { k: 'Qualifications', v: 'M.Ch Surgical Oncology, M.S General Surgery, MBBS' },
  { k: 'Fellowships', v: 'FIAGES, FALS, FMAS' },
  { k: 'Registration', v: siteConfig.registrationDisplay },
  { k: 'Languages', v: siteConfig.languages.map((l) => l.name).join(', ') },
  { k: 'Memberships', v: siteConfig.memberships.map((m) => m.abbr).join(' · '), title: siteConfig.memberships.map((m) => `${m.abbr}: ${m.name}`).join(' · ') },
  { k: 'Practises at', v: `${siteConfig.clinicName}, Tharamani, Chennai` },
 ];
 return (
  <section
   id="meet_doctor"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0' }}
   data-ga-cta-location="doctor_profile"
  >
   <div
    className="mx-3 sm:mx-4 overflow-hidden rounded-[32px] lg:rounded-[40px]"
    style={{ backgroundColor: 'var(--color-primary-dark)', color: '#ffffff' }}
   >
    <div className="max-w-7xl mx-auto px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
     <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      {/* Portrait */}
      <div className="mx-auto w-full max-w-[380px] lg:mx-0">
       <div className="relative aspect-[4/5] overflow-hidden" style={{ borderRadius: '200px 200px 24px 24px' }}>
        <Image
         src="/images/doctor/bio-photo.webp"
         alt="Dr. Varadharajan V, Surgical Oncologist"
         fill
         sizes="(min-width: 1024px) 380px, 90vw"
         className="object-cover"
        />
        <div
         className="absolute inset-x-3 bottom-3 rounded-2xl px-4 py-3"
         style={{ backgroundColor: 'rgba(15,36,64,0.78)', backdropFilter: 'blur(8px)' }}
        >
         <p className="font-semibold">{siteConfig.doctorName}</p>
         <p className="text-sm" style={{ color: panelInk }}>M.Ch Surgical Oncology · TNMC 90663</p>
        </div>
       </div>
      </div>

      {/* Text */}
      <div className="space-y-6">
       <p className="eyebrow" style={{ color: '#9ed3ea' }}>Meet your doctor</p>
       <h2 className="text-4xl sm:text-5xl lg:text-6xl">
        Dr. <span className="accent" style={{ color: '#9ed3ea' }}>Varadharajan</span> V.
       </h2>
       {siteConfig.personalLine && (
        <blockquote
         className="border-l-2 pl-5 text-xl sm:text-2xl"
         style={{ borderColor: '#9ed3ea', fontFamily: 'var(--font-display), Georgia, serif', fontStyle: 'italic' }}
        >
         {siteConfig.personalLine}
        </blockquote>
       )}
       <p className="text-lg leading-relaxed" style={{ color: panelInk }}>
        {siteConfig.bioLongForm}
       </p>
       <p className="text-lg leading-relaxed" style={{ color: panelInk }}>
        {siteConfig.visionLongForm}
       </p>

       {/* Credentials grid */}
       <dl
        className="grid grid-cols-1 sm:grid-cols-2 overflow-hidden rounded-2xl"
        style={{ border: '1px solid rgba(255,255,255,0.18)' }}
       >
        {grid.map((g) => (
         <div key={g.k} className="p-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', borderRight: '1px solid rgba(255,255,255,0.12)' }}>
          <dt className="eyebrow" style={{ color: '#9ed3ea', fontSize: '11.5px' }}>{g.k}</dt>
          <dd className="mt-1" style={{ fontSize: '16px' }} title={g.title}>{g.v}</dd>
         </div>
        ))}
       </dl>
      </div>
     </div>

     {/* His path */}
     <div className="mt-14">
      <p className="eyebrow mb-5" style={{ color: '#9ed3ea' }}>His path</p>
      <ol className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
       {path.map((p, i) => (
        <li key={p.step} className="relative rounded-2xl p-4" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
         <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '11px' }}>{String(i + 1).padStart(2, '0')}</span>
         <p className="mt-1 font-semibold">{p.step}</p>
         <p className="text-sm" style={{ color: panelInk }}>{p.line}</p>
        </li>
       ))}
      </ol>
     </div>

     {/* How he works */}
     <div className="mt-14">
      <p className="eyebrow mb-5" style={{ color: '#9ed3ea' }}>How he works</p>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
       {principles.map((p) => (
        <li key={p.n} className="border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
         <p className="text-2xl" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
          <span className="accent mr-2" style={{ color: '#9ed3ea' }}>{p.n}</span>
          {p.title}
         </p>
         <p className="mt-2" style={{ color: panelInk }}>{p.body}</p>
        </li>
       ))}
      </ul>
     </div>

     <div className="mt-12 flex flex-col gap-3 sm:flex-row">
      <BookLink
       mode="in-person"
       from="doctor_profile"
       className="inline-flex min-h-12 items-center justify-center rounded-full px-7 font-semibold"
       style={{ backgroundColor: '#ffffff', color: 'var(--color-primary-dark)' }}
      >
       Book a consultation
      </BookLink>
      <BookLink
       mode="video"
       from="doctor_profile"
       className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-7 font-semibold"
       style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#ffffff' }}
      >
       <Video size={18} aria-hidden="true" /> Book a video consultation
      </BookLink>
      <a
       href={`tel:${siteConfig.phone}`}
       className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-7 font-semibold"
       style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#ffffff' }}
      >
       <Phone size={18} aria-hidden="true" /> Call
      </a>
     </div>
    </div>
   </div>
  </section>
 );
}
