import MobileCarousel from '@/components/MobileCarousel';
import Image from 'next/image';

const galleryImages = [
 { src: '/images/gallery/gallery-01.jpg', alt: 'Iswarya Hospital reception area', caption: 'Reception' },
 { src: '/images/gallery/gallery-02.jpg', alt: 'CT scanner at Iswarya Hospital', caption: 'CT scanner' },
 { src: '/images/gallery/gallery-03.jpg', alt: 'Dr. Varadharajan speaking at an Iswarya Hospital event', caption: 'Dr. Varadharajan at a hospital event' },
 { src: '/images/gallery/gallery-04.jpg', alt: 'Patient room at Iswarya Hospital', caption: 'Patient room' },
 { src: '/images/gallery/gallery-05.jpg', alt: 'Private patient suite at Iswarya Hospital', caption: 'Private suite' },
 { src: '/images/gallery/gallery-06.jpg', alt: 'Iswarya Hospital front desk', caption: 'Front desk' },
 { src: '/images/gallery/gallery-07.jpg', alt: 'Operating theatre at Iswarya Hospital', caption: 'Operating theatre' },
];

export default function Gallery() {
 return (
  <section
   id="gallery"
   className="reveal w-full"
   style={{
    padding: 'var(--section-padding-y) 0',
    backgroundColor: 'var(--color-off-white)',
   }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-4xl sm:text-5xl text-center mb-4"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     <span className="eyebrow mb-3 block" style={{ fontFamily: 'var(--font-figtree)' }}>Iswarya Hospital, Tharamani</span>
     A real hospital, not a <span className="accent">stock</span> photo.
    </h2>
    <p className="text-center mb-12" style={{ color: 'var(--color-text-muted)' }}>
     Every photo here was taken at Iswarya Hospital, where Dr. Varadharajan consults and operates.
    </p>

    <MobileCarousel desktopClassName="sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
     {galleryImages.map((image, index) => (
      <div
       key={index}
       className="relative rounded-2xl overflow-hidden"
       style={{
        aspectRatio: '4/3',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        borderRadius: '16px',
       }}
      >
       <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
       />
       <span
        className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-sm font-medium"
        style={{ backgroundColor: 'rgba(255,255,255,0.92)', color: 'var(--ink)' }}
       >
        {image.caption}
       </span>
      </div>
     ))}
    </MobileCarousel>
   </div>
  </section>
 );
}