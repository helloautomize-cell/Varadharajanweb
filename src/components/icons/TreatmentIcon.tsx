import type { ReactNode } from 'react';

/**
 * Custom line icons, one per treatment (kit v3, D8: 1.75 stroke, rounded
 * joins, soft accent fill, no text in the art). Decorative: always
 * aria-hidden, the treatment name is real text beside it.
 */
const FILL = 'var(--icon-fill, rgba(46,111,142,0.14))';

const shapes: Record<string, ReactNode> = {
 // Scalpel over an awareness ribbon
 'surgical-oncology': (
  <>
   <path d="M16 7c-3 0-4.5 2.2-4.5 4.6 0 3.2 2.6 6.4 4.5 9.4 1.9-3 4.5-6.2 4.5-9.4C20.5 9.2 19 7 16 7Z" fill={FILL} />
   <path d="M13.5 18 9 26M18.5 18l4.5 8" />
   <path d="M5 9.5 11 6l1.2 2.1-6 3.5Z" fill={FILL} />
   <path d="m12.2 8.1 2 -1.2" />
  </>
 ),
 // Awareness ribbon
 'breast-cancer-surgeries': (
  <>
   <path d="M16 5c-3.4 0-5 2.4-5 5 0 3.6 3 7.2 5 10.4 2-3.2 5-6.8 5-10.4 0-2.6-1.6-5-5-5Z" fill={FILL} />
   <path d="M13.2 16.5 8 27l3.8-.8 1.6 3.3L18.8 19M18.8 16.5 24 27l-3.8-.8-1.6 3.3L13.2 19" />
  </>
 ),
 // Breast contour with a stitched curve
 'breast-oncoplasty': (
  <>
   <path d="M5 10c0 7 4 13 11 13s11-6 11-13" />
   <path d="M7.5 15.5c1.8 3.4 4.8 5.5 8.5 5.5s6.7-2.1 8.5-5.5" fill={FILL} />
   <circle cx="16" cy="17" r="1.4" />
   <path d="M10 25.5h12M12 24.3v2.4M16 24.3v2.4M20 24.3v2.4" />
  </>
 ),
 // Lump being examined, with a check
 'benign-breast-condition-surgery': (
  <>
   <circle cx="14" cy="15" r="9" />
   <circle cx="12" cy="13" r="3" fill={FILL} />
   <path d="m20.5 21.5 5 5" />
   <path d="m22 9 2 2 4-4.5" />
  </>
 ),
 // Stomach
 'gi-oncology': (
  <>
   <path d="M12 4v6c0 2-1 3-3 4.5S5 19 6.5 23c1.6 4 7 5 11.5 3.5 5-1.6 8-6 7.5-11-.4-3.6-3.3-5.6-6.5-4.6-2 .6-3 2.2-3.2 4" fill={FILL} />
   <path d="M16 4v5" />
   <path d="M18 26.5 21 29" />
  </>
 ),
 // Abdomen outline with warm wash droplets
 hipec: (
  <>
   <rect x="7" y="5" width="18" height="22" rx="9" fill={FILL} />
   <path d="M12 13c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0M12 18c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0" />
   <path d="M16 22.5c-1 1.2-1.5 2-1.5 2.7a1.5 1.5 0 0 0 3 0c0-.7-.5-1.5-1.5-2.7Z" />
  </>
 ),
 // Robotic arm
 'laparoscopic-robotic-gi-surgery': (
  <>
   <path d="M6 27h12" />
   <rect x="9" y="22" width="6" height="5" rx="1.5" fill={FILL} />
   <path d="M12 22 9.5 13l9-5" />
   <circle cx="9.5" cy="13" r="2" fill={FILL} />
   <circle cx="18.5" cy="8" r="2" fill={FILL} />
   <path d="m20.2 9 5.3 6.5M25.5 15.5l-2 2.5M25.5 15.5l2.5 1.5" />
  </>
 ),
 // Kidney at the back of the abdomen
 'retroperitoneal-tumor-surgery': (
  <>
   <path d="M19 5c-5 0-9 4.6-9 10.5S14 27 19 27c3.5 0 5-2.4 5-4.8 0-2-1.6-3-3.2-3.4-1.6-.4-2.3-1.6-2.3-3.3s.7-2.9 2.3-3.3C22.4 11.8 24 10.8 24 8.8 24 6.6 22.3 5 19 5Z" fill={FILL} />
   <path d="M18.5 15.5H8M8 15.5v11" />
  </>
 ),
 // Three small ports with an instrument
 'minimal-access-surgery': (
  <>
   <path d="M5 21c3.5-3 7.3-4.5 11-4.5S23.5 18 27 21" />
   <circle cx="10" cy="18.6" r="1.6" fill={FILL} />
   <circle cx="16" cy="16.5" r="1.6" fill={FILL} />
   <circle cx="22" cy="18.6" r="1.6" fill={FILL} />
   <path d="M16 16.5V5M14 7.5h4" />
   <path d="M7 25h18" />
  </>
 ),
 // Uterus and ovaries
 'gynaecological-malignancies': (
  <>
   <path d="M11 9h10c0 5-1.6 8-3 9.5V25h-4v-6.5C12.6 17 11 14 11 9Z" fill={FILL} />
   <path d="M11 9c-2.5 0-4 1.2-4.5 3M21 9c2.5 0 4 1.2 4.5 3" />
   <circle cx="5.5" cy="14" r="2" />
   <circle cx="26.5" cy="14" r="2" />
  </>
 ),
 // Lungs and windpipe
 'thoracic-cancer': (
  <>
   <path d="M16 4v10M16 11l-3 3M16 11l3 3" />
   <path d="M12.5 10C9 10 6 16 6 22c0 3 1.5 4.5 3.5 4.5 2.5 0 3.5-2 3.5-5V12.8" fill={FILL} />
   <path d="M19.5 10C23 10 26 16 26 22c0 3-1.5 4.5-3.5 4.5-2.5 0-3.5-2-3.5-5V12.8" fill={FILL} />
  </>
 ),
 // One lung lobe with a camera scope
 'vats-lobectomy': (
  <>
   <path d="M13 8C8.5 8 6 15 6 21c0 3.5 1.8 5.5 4.2 5.5 2.9 0 4.3-2.3 4.3-5.6V8.8" fill={FILL} />
   <path d="M9 18.5h5.5" strokeDasharray="2 2" />
   <path d="M27 9 19.5 16.5" />
   <rect x="23.5" y="4.5" width="5" height="5" rx="1.2" transform="rotate(45 26 7)" />
   <circle cx="18.6" cy="17.4" r="1" />
  </>
 ),
 // Head in profile with the throat
 'head-and-neck-cancer': (
  <>
   <path d="M20 27v-4.5c2.6-1 4-3 4-5.5l2.2-1-2-3C24 7.5 20.5 5 16 5c-5 0-9 3.8-9 9 0 3 1.4 5.4 3.5 7V27" />
   <path d="M13.5 17.5h4.5v5.5h-4.5Z" fill={FILL} />
   <circle cx="19" cy="12" r="0.9" />
  </>
 ),
 // Head in profile with a planned incision line
 'complex-head-neck-resection': (
  <>
   <path d="M20 27v-4.5c2.6-1 4-3 4-5.5l2.2-1-2-3C24 7.5 20.5 5 16 5c-5 0-9 3.8-9 9 0 3 1.4 5.4 3.5 7V27" fill={FILL} />
   <path d="M11 19.5c2.5 1.6 5.5 2 8.5 1" strokeDasharray="1.6 1.6" />
   <path d="M12.5 18.5v2M15.5 19.4v2M18.5 19.5v2" />
  </>
 ),
};

export default function TreatmentIcon({
 slug,
 size = 28,
 className,
}: {
 slug: string;
 size?: number;
 className?: string;
}) {
 return (
  <svg
   aria-hidden="true"
   viewBox="0 0 32 32"
   width={size}
   height={size}
   fill="none"
   stroke="currentColor"
   strokeWidth={1.75}
   strokeLinecap="round"
   strokeLinejoin="round"
   className={className}
  >
   {shapes[slug] ?? shapes['surgical-oncology']}
  </svg>
 );
}
