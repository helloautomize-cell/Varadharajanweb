'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

const EMBED =
 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3518.334678369921!2d80.2485666!3d12.9791184!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d72345b2a2f%3A0x4273b03498241b31!2sDr%20Varadharajan%20V%20Surgical%20Oncologist%7C%20Cancer%20Specialist!5e1!3m2!1sen!2sin!4v1796276824730!5m2!1sen!2sin';
const OPEN_URL = 'https://maps.google.com/?q=Dr+Varadharajan+V+Surgical+Oncologist,+Iswarya+Hospital,+Tharamani,+Chennai';

/**
 * LazyMap (kit v3, 4.2): a same-size placeholder until the visitor scrolls
 * within 300px (or clicks), then the plain Google Maps embed, once.
 * Nothing loads from Google on first paint.
 */
export default function HospitalMap() {
 const ref = useRef<HTMLDivElement>(null);
 const [load, setLoad] = useState(false);

 useEffect(() => {
  const el = ref.current;
  if (!el || load) return;
  const io = new IntersectionObserver(
   (entries) => {
    if (entries.some((e) => e.isIntersecting)) {
     setLoad(true);
     io.disconnect();
    }
   },
   { rootMargin: '300px 0px' },
  );
  io.observe(el);
  return () => io.disconnect();
 }, [load]);

 return (
  <div ref={ref} className="relative h-full w-full" style={{ backgroundColor: 'var(--paper-2)' }}>
   {load ? (
    <iframe
     src={EMBED}
     width="100%"
     height="100%"
     style={{ border: 0 }}
     allowFullScreen
     loading="lazy"
     referrerPolicy="no-referrer-when-downgrade"
     title="Map showing Dr. Varadharajan V, Iswarya Hospital, 110 Rajiv Gandhi Salai, Tharamani, Chennai"
    />
   ) : (
    <button
     type="button"
     onClick={() => setLoad(true)}
     className="flex h-full w-full flex-col items-center justify-center gap-2 text-center"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     <MapPin size={32} aria-hidden="true" style={{ color: 'var(--color-primary)' }} />
     <span className="font-semibold">Iswarya Hospital, Tharamani</span>
     <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
      Map loads as you scroll. Tap to load it now.
     </span>
    </button>
   )}
   <noscript>
    <a href={OPEN_URL} className="absolute inset-0 flex items-center justify-center font-semibold">
     Open in Google Maps
    </a>
   </noscript>
  </div>
 );
}
