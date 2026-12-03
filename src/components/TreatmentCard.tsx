import Link from 'next/link';
import Image from 'next/image';
import type { Treatment } from '@/config/site';

export default function TreatmentCard({
 treatment,
 eager = false,
}: {
 treatment: Treatment;
 eager?: boolean;
}) {
 return (
  <Link
   href={`/services/${treatment.slug}`}
   className="group block overflow-hidden rounded-2xl card-hover"
   style={{
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
   }}
   data-ga-event="cta_click"
   data-ga-cta-text={treatment.title}
   data-ga-cta-location="treatment_card"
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
   <div className="p-6 sm:p-7">
    <h3
     className="text-lg font-bold mb-2"
     style={{ color: 'var(--color-primary-dark)', fontSize: '18px' }}
    >
     {treatment.title}
    </h3>
    <p
     className="text-sm leading-relaxed"
     style={{ color: 'var(--color-text-muted)', fontSize: '15px', lineHeight: '1.6' }}
    >
     {treatment.shortDescription}
    </p>
   </div>
  </Link>
 );
}
