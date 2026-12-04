/**
 * Structured OPD hours (Asia/Kolkata). Single source for the live status
 * chip; keep in step with siteConfig.workingHours and the schema hours.
 * 0 = Sunday ... 6 = Saturday. null = closed.
 */
export const OPD_HOURS: (null | { open: number; close: number })[] = [
 null,
 { open: 9 * 60, close: 17 * 60 },
 { open: 9 * 60, close: 17 * 60 },
 { open: 9 * 60, close: 17 * 60 },
 { open: 9 * 60, close: 17 * 60 },
 { open: 9 * 60, close: 17 * 60 },
 { open: 9 * 60, close: 17 * 60 },
];

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function formatMinutes(m: number): string {
 const h = Math.floor(m / 60);
 const min = m % 60;
 const suffix = h >= 12 ? 'pm' : 'am';
 const h12 = h % 12 === 0 ? 12 : h % 12;
 return min ? `${h12}:${String(min).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

/** Current day and minute of day in India, whatever the visitor's time zone. */
export function nowInIndia(date = new Date()): { day: number; minutes: number } {
 const parts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
 }).formatToParts(date);
 const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
 const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
 const minutes = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
 return { day, minutes };
}

export function opdStatus(date = new Date()): string {
 const { day, minutes } = nowInIndia(date);
 const today = OPD_HOURS[day];
 if (today && minutes >= today.open && minutes < today.close) {
  return `Open now, until ${formatMinutes(today.close)}`;
 }
 for (let i = 0; i < 7; i++) {
  const d = (day + i) % 7;
  const h = OPD_HOURS[d];
  if (!h) continue;
  if (i === 0 && minutes < h.open) return `Closed now, opens today at ${formatMinutes(h.open)}`;
  if (i === 1) return `Closed now, opens tomorrow at ${formatMinutes(h.open)}`;
  if (i > 1) return `Closed now, opens ${DAY_NAMES[d]} at ${formatMinutes(h.open)}`;
 }
 return 'Closed now';
}
