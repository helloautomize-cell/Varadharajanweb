import Link from 'next/link';
import Image from 'next/image';
import type { Treatment } from '@/config/site';
import AskAboutLink from '@/components/home/AskAboutLink';

/**
 * Treatment card. Uses the stretched-link pattern (the title link covers the
 * card) so the "Ask about this" WhatsApp button can sit inside without
 * nesting one link in another.
 */
export default function TreatmentCard({
 treatment,
 eager = false,
}: {
 treatment: Treatment;
 eager?: boolean;
}) {
 return (
  <div
   className="group relative flex flex-col overflow-hidden rounded-2xl card-hover"
   style={{
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
   }}
  >
   <div className="relative aspect-[16/10] overflow-hidden">
    <Image
     src={`/images/treatments/photos/cards/${treatment.slug}.webp`}
     alt={`${treatment.title} at Iswarya Hospital, Chennai`}
     fill
     sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
     loading={eager ? 'eager' : 'lazy'}
     className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
   </div>
   <div className="flex flex-1 flex-col p-6 sm:p-7">
    <h3
     className="text-lg font-bold mb-2"
     style={{ color: 'var(--color-primary-dark)', fontSize: '18px' }}
    >
     <Link
      href={`/services/${treatment.slug}`}
      className="after:absolute after:inset-0 after:content-['']"
      data-ga-event="cta_click"
      data-ga-cta-text={treatment.title}
      data-ga-cta-location="treatment_card"
     >
      {treatment.title}
     </Link>
    </h3>
    <p
     className="text-sm leading-relaxed"
     style={{ color: 'var(--color-text-muted)', fontSize: '16px', lineHeight: '1.6' }}
    >
     {treatment.shortDescription}
    </p>
    <div className="mt-auto pt-4">
     <AskAboutLink topic={treatment.title} location="treatment_card" />
    </div>
   </div>
  </div>
 );
}
