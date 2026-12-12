/**
 * Line icons for the Answer Pages and icon-led blog posts (24px grid, 2px
 * stroke, Lucide style).
 * Inline SVG so the section does not depend on icon-library names.
 */
const ICONS = {
 doctor: [
  'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  'M16 17v4',
  'M14 19h4',
 ],
 'map-pin': [
  'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0z',
  'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 ],
 stethoscope: [
  'M5 3v5a5 5 0 0 0 10 0V3',
  'M10 13v2a5 5 0 0 0 10 0v-2',
  'M20 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  'M4 3h2',
  'M14 3h2',
 ],
 scale: [
  'M12 3v18',
  'M7 21h10',
  'M5 7h14',
  'M5 7l-3 7a3 3 0 0 0 6 0z',
  'M19 7l-3 7a3 3 0 0 0 6 0z',
  'M10 4h4',
 ],
 'file-search': [
  'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h5',
  'M14 2v6h6',
  'M20 8v3',
  'M16.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  'M18.5 18.5 21 21',
 ],
 clipboard: [
  'M9 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2',
  'M9 2h6v4H9z',
  'M9 11h6',
  'M9 15h6',
  'M9 19h3',
 ],
 ribbon: [
  'M12 3a4 4 0 0 0-4 4c0 3 3 6 4 7 1-1 4-4 4-7a4 4 0 0 0-4-4z',
  'M10.5 12.5 6 21l3-1 1.5 3',
  'M13.5 12.5 18 21l-3-1-1.5 3',
 ],
 sparkles: [
  'M12 3l1.8 4.8L18.6 9.6 13.8 11.4 12 16.2 10.2 11.4 5.4 9.6l4.8-1.8z',
  'M19 15v4',
  'M17 17h4',
  'M5 3v3',
  'M3.5 4.5h3',
 ],
 question: [
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
  'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3',
  'M12 17h.01',
 ],
 scan: [
  'M3 7V5a2 2 0 0 1 2-2h2',
  'M17 3h2a2 2 0 0 1 2 2v2',
  'M21 17v2a2 2 0 0 1-2 2h-2',
  'M7 21H5a2 2 0 0 1-2-2v-2',
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 ],
 'trending-up': [
  'M22 7l-8.5 8.5-5-5L2 17',
  'M16 7h6v6',
 ],
 layers: [
  'M12 2 2 7l10 5 10-5z',
  'M2 17l10 5 10-5',
  'M2 12l10 5 10-5',
 ],
 microscope: [
  'M6 18h8',
  'M3 22h18',
  'M14 22a7 7 0 1 0 0-14h-1',
  'M9 14h2',
  'M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z',
  'M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3',
 ],
 target: [
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
  'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
  'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
 ],
 activity: [
  'M22 12h-4l-3 9L9 3l-3 9H2',
 ],
 thermometer: [
  'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z',
  'M12 18v-6',
 ],
 'user-check': [
  'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 4 1.5',
  'M16 18l2 2 4-4',
 ],
 bot: [
  'M12 8V4H8',
  'M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z',
  'M2 14h2',
  'M20 14h2',
  'M15 13v2',
  'M9 13v2',
 ],
 venus: [
  'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
  'M12 15v7',
  'M9 19h6',
 ],
 wind: [
  'M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2',
  'M9.6 4.6A2 2 0 1 1 11 8H2',
  'M12.6 19.4A2 2 0 1 0 14 16H2',
 ],
 video: [
  'M16 10l5.2-3a.5.5 0 0 1 .8.4v9.2a.5.5 0 0 1-.8.4L16 14',
  'M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
 ],
 smile: [
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
  'M8 14s1.5 2 4 2 4-2 4-2',
  'M9 9h.01',
  'M15 9h.01',
 ],
 mic: [
  'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z',
  'M19 10v2a7 7 0 0 1-14 0v-2',
  'M12 19v3',
 ],
 'shield-plus': [
  'M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z',
  'M9 12h6',
  'M12 9v6',
 ],
 message: [
  'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  'M8 9h8',
  'M8 13h5',
 ],
 calendar: [
  'M8 2v4',
  'M16 2v4',
  'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'M3 10h18',
 ],
 'shield-check': [
  'M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z',
  'M9 12l2 2 4-4',
 ],
 clock: [
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
  'M12 6v6l4 2',
 ],
 lungs: [
  'M12 3v7',
  'M12 10l-2 2',
  'M12 10l2 2',
  'M9.5 6.2C6 5 2.5 8.5 2.5 14.5c0 3.4 1.4 5.5 3.8 5.5 2.2 0 3.2-1.4 3.2-3.6z',
  'M14.5 6.2C18 5 21.5 8.5 21.5 14.5c0 3.4-1.4 5.5-3.8 5.5-2.2 0-3.2-1.4-3.2-3.6z',
 ],
 gauge: [
  'M12 14l4-4',
  'M3.34 19a10 10 0 1 1 17.32 0',
 ],
 kidney: [
  'M9 3C5.5 3 3.5 6.5 3.5 11S5.5 21 9.5 21c2.5 0 3.5-1.8 3.5-3.8 0-1.7-1.6-2.4-1.6-5.2s1.6-3.5 1.6-5.2C13 4.8 11.5 3 9 3z',
  'M12 12h3a3 3 0 0 1 3 3v6',
 ],
 'alert-triangle': [
  'M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z',
  'M12 9v4',
  'M12 17h.01',
 ],
 users: [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'M22 21v-2a4 4 0 0 0-3-3.87',
  'M16 3.13a4 4 0 0 1 0 7.75',
 ],
 syringe: [
  'M18 2l4 4',
  'M17 7l3-3',
  'M19 9L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5',
  'M9 11l4 4',
  'M5 19l-3 3',
  'M14 4l6 6',
 ],
 ruler: [
  'M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0z',
  'M14.5 12.5l2-2',
  'M11.5 9.5l2-2',
  'M8.5 6.5l2-2',
  'M17.5 15.5l2-2',
 ],
 'arrow-right': [
  'M5 12h14',
  'M12 5l7 7-7 7',
 ],
} satisfies Record<string, string[]>;

export type AnswerIconName = keyof typeof ICONS;

export default function AnswerIcon({
 name,
 size = 24,
 strokeWidth = 2,
 className,
 style,
}: {
 name: AnswerIconName;
 size?: number;
 strokeWidth?: number;
 className?: string;
 style?: React.CSSProperties;
}) {
 return (
  <svg
   xmlns="http://www.w3.org/2000/svg"
   width={size}
   height={size}
   viewBox="0 0 24 24"
   fill="none"
   stroke="currentColor"
   strokeWidth={strokeWidth}
   strokeLinecap="round"
   strokeLinejoin="round"
   aria-hidden="true"
   focusable="false"
   className={className}
   style={style}
  >
   {ICONS[name].map((d) => (
    <path key={d} d={d} />
   ))}
  </svg>
 );
}