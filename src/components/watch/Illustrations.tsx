/** Decorative, theme-matched line illustrations for the Watch & Learn page. */

export function PulseLine({ className = '' }: { className?: string }) {
 return (
  <svg viewBox="0 0 600 80" className={`wl-draw ${className}`} fill="none" aria-hidden="true">
   <path
    d="M0 40 H170 L190 40 L205 12 L222 70 L238 26 L250 40 H330 L345 40 L358 20 L370 58 L382 40 H600"
    stroke="rgba(158,224,245,0.7)"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
   />
  </svg>
 );
}

/** Soft cell / microscope motif for light sections. */
export function CellsIllustration({ className = '' }: { className?: string }) {
 return (
  <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
   <circle cx="120" cy="120" r="88" stroke="var(--color-primary)" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="4 8" />
   <circle cx="120" cy="120" r="56" fill="var(--color-primary)" fillOpacity="0.06" stroke="var(--color-primary)" strokeOpacity="0.25" strokeWidth="2" />
   <circle cx="132" cy="108" r="18" fill="var(--color-primary)" fillOpacity="0.18" />
   <circle cx="62" cy="58" r="14" fill="#ee2a7b" fillOpacity="0.12" />
   <circle cx="190" cy="176" r="10" fill="#6228d7" fillOpacity="0.12" />
   <circle cx="196" cy="62" r="6" fill="var(--color-primary)" fillOpacity="0.3" />
   <circle cx="48" cy="182" r="8" fill="var(--color-primary)" fillOpacity="0.2" />
  </svg>
 );
}

/** Simple hospital building line drawing for the hospital channel section. */
export function HospitalIllustration({ className = '' }: { className?: string }) {
 return (
  <svg viewBox="0 0 200 140" className={className} fill="none" aria-hidden="true">
   <rect x="40" y="30" width="120" height="100" rx="6" stroke="var(--color-primary)" strokeOpacity="0.5" strokeWidth="2" fill="var(--color-primary)" fillOpacity="0.05" />
   <rect x="85" y="96" width="30" height="34" rx="3" stroke="var(--color-primary)" strokeOpacity="0.5" strokeWidth="2" />
   <path d="M100 42 V66 M88 54 H112" stroke="#ee2a7b" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
   {[0, 1, 2].map((r) =>
    [0, 1, 2, 3].map((c) =>
     r === 0 && (c === 1 || c === 2) ? null : (
      <rect key={`${r}-${c}`} x={52 + c * 26} y={44 + r * 20} width="14" height="10" rx="2" fill="var(--color-primary)" fillOpacity="0.18" />
     ),
    ),
   )}
   <path d="M10 130 H190" stroke="var(--color-primary)" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
  </svg>
 );
}
