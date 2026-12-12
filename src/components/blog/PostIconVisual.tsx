import AnswerIcon, { type AnswerIconName } from '@/components/answers/AnswerIcon';

/**
 * Icon panel shown in place of a photo for icon-led blog posts. It keeps the
 * same frame as the photo it replaces: 16:9 on cards, 2:1 in the hero.
 */

const badgeStyle = {
 backgroundColor: '#ffffff',
 borderRadius: '14px',
 boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
 border: '1px solid rgba(0,0,0,0.05)',
};

function shortDate(iso: string): string {
 return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
 });
}

function Roundel({
 icon,
 size,
 iconSize,
 ring,
}: {
 icon: AnswerIconName;
 size: number;
 iconSize: number;
 ring: number;
}) {
 return (
  <div className="relative" style={{ width: `${size}px`, height: `${size}px` }}>
   <div
    className="absolute rounded-full"
    style={{ inset: `-${ring}px`, border: '2px dashed rgba(46,111,142,0.22)' }}
    aria-hidden="true"
   />
   <div
    className="absolute inset-0 rounded-full flex items-center justify-center"
    style={{
     background:
      'radial-gradient(circle at 30% 25%, var(--color-primary) 0%, var(--color-primary-dark) 70%)',
     boxShadow: '0 16px 32px rgba(30,58,95,0.22)',
     color: '#ffffff',
    }}
   >
    <AnswerIcon name={icon} size={iconSize} strokeWidth={1.6} />
   </div>
  </div>
 );
}

export function PostCardIcon({ icon }: { icon: AnswerIconName }) {
 return (
  <div
   className="w-full aspect-[16/9] flex items-center justify-center"
   style={{
    background: 'linear-gradient(135deg, var(--color-accent-tint) 0%, #ffffff 100%)',
   }}
   aria-hidden="true"
  >
   <Roundel icon={icon} size={96} iconSize={44} ring={10} />
  </div>
 );
}

export function PostHeroIcon({
 icon,
 datePublished,
}: {
 icon: AnswerIconName;
 datePublished: string;
}) {
 return (
  <div
   className="relative w-full aspect-[2/1] flex items-center justify-center"
   style={{
    background: 'linear-gradient(135deg, var(--color-accent-tint) 0%, #ffffff 100%)',
   }}
  >
   <div className="sm:hidden">
    <Roundel icon={icon} size={120} iconSize={56} ring={12} />
   </div>
   <div className="hidden sm:block">
    <Roundel icon={icon} size={180} iconSize={80} ring={16} />
   </div>
   <div
    className="absolute hidden sm:flex items-center gap-3 px-4 py-3"
    style={{ ...badgeStyle, top: '14%', left: '6%' }}
   >
    <span style={{ color: 'var(--color-primary)' }}>
     <AnswerIcon name="shield-check" size={20} />
    </span>
    <span className="leading-tight">
     <span
      className="block text-[10px] font-semibold uppercase"
      style={{ color: 'var(--color-text-muted)', letterSpacing: '0.14em' }}
     >
      Reviewed by
     </span>
     <span
      className="block text-sm font-semibold whitespace-nowrap"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Dr. Varadharajan V
     </span>
    </span>
   </div>
   <div
    className="absolute hidden sm:flex items-center gap-3 px-4 py-3"
    style={{ ...badgeStyle, bottom: '14%', right: '6%' }}
   >
    <span style={{ color: 'var(--color-primary)' }}>
     <AnswerIcon name="calendar" size={20} />
    </span>
    <span className="leading-tight">
     <span
      className="block text-[10px] font-semibold uppercase"
      style={{ color: 'var(--color-text-muted)', letterSpacing: '0.14em' }}
     >
      Published
     </span>
     <span
      className="block text-sm font-semibold whitespace-nowrap"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      {shortDate(datePublished)}
     </span>
    </span>
   </div>
  </div>
 );
}
