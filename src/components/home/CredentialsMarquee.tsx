const items: [string, string, string][] = [
 ['M.Ch ', 'Surgical Oncology', ''],
 ['FIAGES · FALS · FMAS ', 'fellowships', ''],
 ['Tamil Nadu Medical Council ', 'Reg. No. 90663', ''],
 ['Presented at ', 'ASCO, ESMO', ' and ESSO'],
 ['Consults in ', 'five', ' languages'],
 ['Plans made at a ', 'tumour board', ''],
];

/** Slow credentials marquee under the hero. The duplicate copy is aria-hidden. */
export default function CredentialsMarquee() {
 const row = (hidden: boolean) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
   {items.map(([a, b, c]) => (
    <li key={a + b} className="flex items-center whitespace-nowrap px-6 text-lg sm:text-xl">
     <span style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
      {a}
      <em style={{ color: '#9ed3ea' }}>{b}</em>
      {c}
     </span>
     <span aria-hidden="true" className="ml-12 opacity-40">✦</span>
    </li>
   ))}
  </ul>
 );
 return (
  <section
   aria-label="Credentials"
   className="marquee w-full overflow-hidden py-6"
   style={{ backgroundColor: 'var(--color-primary-dark)', color: '#ffffff' }}
  >
   <div className="marquee-track">
    {row(false)}
    {row(true)}
   </div>
  </section>
 );
}
