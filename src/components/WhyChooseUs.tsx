/**
 * "Listen, Look, Plan": the consultation story (kit v3, D1.3 / D5.4).
 * Server-rendered; three steps stack on mobile. Each vignette is labelled
 * as an example and contains no patient data.
 */
const steps = [
 {
  n: '01',
  tag: 'Listen',
  title: 'You tell your story first.',
  body: 'Your first consultation starts with your symptoms, your reports and your questions. Bring every scan, biopsy and discharge summary you have. Nothing is decided before Dr. Varadharajan has examined you.',
 },
 {
  n: '02',
  tag: 'Look',
  title: 'Every report, read again.',
  body: 'He goes through your scans and biopsy with you, in plain words. Dr. Varadharajan decides the right tests and treatment for you after examining you, and says so when the picture is not yet clear.',
 },
 {
  n: '03',
  tag: 'Plan',
  title: 'Decided as a team.',
  body: 'Major decisions go to a tumour board with medical and radiation oncologists. You leave knowing your options, what each involves, and what surgery can and cannot do.',
 },
];

function Vignette({ step }: { step: string }) {
 const box = 'rounded-2xl p-4 text-sm';
 const boxStyle = { backgroundColor: '#ffffff', border: '1px solid var(--line)', color: 'var(--ink)' };
 if (step === 'Listen') {
  return (
   <div className={box} style={boxStyle}>
    <div className="space-y-2">
     <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2" style={{ backgroundColor: 'var(--paper-2)' }}>
      I found a lump about a month ago.
     </p>
     <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2" style={{ backgroundColor: 'var(--paper-2)' }}>
      My biopsy report is here.
     </p>
     <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm px-3 py-2 text-white" style={{ backgroundColor: 'var(--color-primary)' }}>
      Noted: lump, 4 weeks, biopsy done.
     </p>
    </div>
    <p className="eyebrow mt-3" style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Example only</p>
   </div>
  );
 }
 if (step === 'Look') {
  return (
   <div className={box} style={boxStyle}>
    <ul className="space-y-2">
     {['Scan reviewed', 'Biopsy reviewed', 'Stage worked out', 'Further tests, only if needed'].map((t, i) => (
      <li key={t} className="flex items-center gap-2">
       <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] text-white"
        style={{ backgroundColor: i < 3 ? '#1f9d55' : 'var(--line)' }}
       >
        {i < 3 ? '✓' : ''}
       </span>
       {t}
      </li>
     ))}
    </ul>
    <p className="eyebrow mt-3" style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Example review</p>
   </div>
  );
 }
 return (
  <div className={box} style={boxStyle}>
   <div className="grid grid-cols-3 gap-2 text-center">
    {['Option A', 'Option B', 'Option C'].map((o) => (
     <p key={o} className="rounded-xl px-2 py-3 font-semibold" style={{ backgroundColor: 'var(--paper-2)' }}>
      {o}
     </p>
    ))}
   </div>
   <p className="mt-3">Every option explained. You choose.</p>
   <p className="eyebrow mt-2" style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Example only</p>
  </div>
 );
}

export default function WhyChooseUs() {
 return (
  <section
   id="why_choose"
   className="reveal w-full"
   style={{ padding: 'var(--section-padding-y) 0', backgroundColor: 'var(--paper-2)' }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-2xl mb-12">
     <p className="eyebrow mb-3">Your first visit</p>
     <h2 className="text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
      Listen. Look. Then <span className="accent">plan</span>.
     </h2>
     <p className="mt-4 text-lg" style={{ color: 'var(--color-text-muted)' }}>
      How treatment is planned here, before any operation is discussed.
     </p>
    </div>

    <ol className="grid grid-cols-1 gap-8 lg:grid-cols-3">
     {steps.map((s) => (
      <li key={s.n} className="flex flex-col gap-4">
       <div className="flex items-baseline gap-3 border-t pt-4" style={{ borderColor: 'var(--color-primary)' }}>
        <span className="eyebrow">Step {s.n}</span>
        <span className="eyebrow" style={{ color: 'var(--color-text-muted)' }}>{s.tag}</span>
       </div>
       <h3
        className="text-2xl"
        style={{ fontFamily: 'var(--font-display), Georgia, serif', color: 'var(--color-primary-dark)', fontWeight: 600 }}
       >
        {s.title}
       </h3>
       <p style={{ color: 'var(--color-text-muted)', fontSize: '17px', lineHeight: 1.65 }}>{s.body}</p>
       <div className="mt-auto">
        <Vignette step={s.tag} />
       </div>
      </li>
     ))}
    </ol>
   </div>
  </section>
 );
}
