'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import { allTreatments, siteConfig } from '@/config/site';
import { GA_EVENTS, trackEvent } from '@/lib/analytics';
import {
 bookingWhatsappUrl,
 validateBooking,
 type BookingError,
} from '@/lib/booking';
import { CheckCircle2, MessageCircle } from 'lucide-react';

const SENT_STORAGE_KEY = 'drvaradharajan.booking-sent';

const MODE_OPTIONS = [
 { value: 'in-person', label: 'In-Person Visit' },
 { value: 'video', label: 'Video Consultation (WhatsApp)' },
] as const;

const EXTRA_TREATMENT_OPTIONS = [
 'Second opinion on my reports',
 'Not sure yet',
];

/** Next 6 working days (Mon-Sat) starting from today, e.g. "Mon, 8 Dec". */
function nextWorkingDays(count: number): string[] {
 const days: string[] = [];
 const d = new Date();
 const fmt = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
 });
 while (days.length < count) {
  if (d.getDay() !== 0) days.push(fmt.format(d));
  d.setDate(d.getDate() + 1);
 }
 return days;
}

// Working days depend on the visitor's timezone, so they must be computed on
// the client, never during prerender. useSyncExternalStore keeps the server
// snapshot empty instead of risking a hydration mismatch.
let workingDaysCache: string[] | null = null;

function clientWorkingDays(): string[] {
 if (!workingDaysCache) workingDaysCache = nextWorkingDays(6);
 return workingDaysCache;
}

function serverWorkingDays(): string[] {
 return [];
}

function subscribeNoop(): () => void {
 return () => {};
}

const inputStyle = {
 borderColor: 'rgba(0,0,0,0.1)',
 borderRadius: 'var(--radius-button)',
} as const;

const labelClass = 'block text-sm font-medium mb-2';
const labelStyle = { color: 'var(--color-primary-dark)' } as const;

export default function BookingForm() {
 const searchParams = useSearchParams();

 const modeParam = searchParams.get('mode');
 const treatmentParam = searchParams.get('treatment');
 const fromParam = searchParams.get('from');

 const initialTreatment =
  treatmentParam && allTreatments.some((t) => t.slug === treatmentParam)
   ? treatmentParam
   : '';

 const [formData, setFormData] = useState({
  name: '',
  phone: '',
  email: '',
  mode: modeParam === 'video' || modeParam === 'in-person' ? modeParam : 'in-person',
  treatment: initialTreatment,
  preferredDay: '',
  preferredTime: '',
  message: '',
  botcheck: '',
  consent: false,
 });
 const dayOptions = useSyncExternalStore(subscribeNoop, clientWorkingDays, serverWorkingDays);
 const [errors, setErrors] = useState<BookingError[]>([]);
 const [sent, setSent] = useState(false);
 const [sentUrl, setSentUrl] = useState('');
 const errorSummaryRef = useRef<HTMLDivElement>(null);
 const sentHeadingRef = useRef<HTMLHeadingElement>(null);

 // Analytics: one form view per page mount.
 useEffect(() => {
  trackEvent(GA_EVENTS.bookFormView, {
   form_type: 'booking_whatsapp',
   cta_location: fromParam ?? undefined,
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, []);

 // Restore the confirmation state when a mobile user presses Back from
 // WhatsApp, so they land on "Open WhatsApp again" instead of an empty form.
 useEffect(() => {
  try {
   const raw = window.sessionStorage.getItem(SENT_STORAGE_KEY);
   if (!raw) return;
   const saved = JSON.parse(raw) as { sent?: boolean; url?: string };
   if (saved.sent && saved.url) {
    // One-time restore from an external system (sessionStorage) on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSentUrl(saved.url);
    setSent(true);
   }
  } catch {
   // sessionStorage unavailable (private mode etc.) — start empty
  }
 }, []);

 useEffect(() => {
  if (errors.length > 0) errorSummaryRef.current?.focus();
 }, [errors]);

 useEffect(() => {
  if (sent) sentHeadingRef.current?.focus();
 }, [sent]);

 const analyticsContext = useMemo(
  () => ({
   form_type: 'booking_whatsapp',
   consult_mode: formData.mode,
   treatment: formData.treatment || undefined,
   cta_location: fromParam ?? undefined,
  }),
  [formData.mode, formData.treatment, fromParam],
 );

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  if (String(fd.get('botcheck') ?? '').trim()) return; // honeypot: ignore silently
  const values = {
   mode: formData.mode,
   name: String(fd.get('name') ?? ''),
   phone: String(fd.get('phone') ?? ''),
   email: String(fd.get('email') ?? ''),
   treatment: formData.treatment,
   preferredDay: formData.preferredDay,
   preferredTime: formData.preferredTime,
   message: String(fd.get('message') ?? ''),
   consent: fd.get('consent') === 'on',
  };
  trackEvent(GA_EVENTS.bookFormSubmit, analyticsContext);
  const errs = validateBooking(values);
  if (errs.length > 0) {
   trackEvent(GA_EVENTS.formSubmitError, {
    form_type: 'booking_whatsapp',
    error_type: errs.map((err) => err.fieldId).join(','),
   });
   setErrors(errs);
   return;
  }
  setErrors([]);
  const url = bookingWhatsappUrl(values);
  trackEvent(GA_EVENTS.bookingWhatsappOpen, analyticsContext);
  // Open synchronously inside the gesture so popup blockers allow it.
  // window.open with noopener in the feature list always returns null, so
  // featureless open + manual opener reset is the reliable desktop path.
  if (window.matchMedia('(pointer: coarse)').matches) {
   window.location.href = url;
  } else {
   const w = window.open(url, '_blank');
   if (w) {
    w.opener = null;
   } else {
    window.location.href = url;
   }
  }
  try {
   window.sessionStorage.setItem(SENT_STORAGE_KEY, JSON.stringify({ sent: true, url }));
  } catch {
   // storage unavailable — confirmation still shows for this page life
  }
  setSentUrl(url);
  setSent(true);
 };

 const editDetails = () => {
  try {
   window.sessionStorage.removeItem(SENT_STORAGE_KEY);
  } catch {
   // storage unavailable — nothing to clear
  }
  setSent(false);
 };

 const update = (patch: Partial<typeof formData>) =>
  setFormData((d) => ({ ...d, ...patch }));

 return (
  <div
   className="p-5 sm:p-8 rounded-2xl"
   style={{
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
   }}
   data-ga-cta-location="form"
  >
   {errors.length > 0 && (
    <div
     ref={errorSummaryRef}
     tabIndex={-1}
     role="alert"
     className="mb-4 p-4 outline-none"
     style={{
      border: '1px solid rgba(185, 28, 28, 0.3)',
      borderRadius: 'var(--radius-button)',
     }}
    >
     <p className="text-sm font-medium mb-2" style={{ color: '#b91c1c' }}>
      Please check the following:
     </p>
     <ul className="list-disc pl-5 space-y-1">
      {errors.map((err) => (
       <li key={err.fieldId}>
        <a
         href={`#${err.fieldId}`}
         onClick={(ev) => {
          ev.preventDefault();
          document.getElementById(err.fieldId)?.focus();
         }}
         className="text-sm underline underline-offset-2"
         style={{ color: '#b91c1c' }}
        >
         {err.message}
        </a>
       </li>
      ))}
     </ul>
    </div>
   )}

   <form onSubmit={handleSubmit} noValidate className="space-y-4">
    <div>
     <span id="appt-mode-label" className={labelClass} style={labelStyle}>
      Consultation Type
     </span>
     <div
      role="radiogroup"
      aria-labelledby="appt-mode-label"
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
     >
      {MODE_OPTIONS.map((opt) => {
       const selected = formData.mode === opt.value;
       return (
        <label
         key={opt.value}
         className="flex items-center justify-center min-h-14 px-4 py-3 rounded-lg border-2 font-medium text-sm text-center transition-colors cursor-pointer"
         style={{
          borderColor: selected ? 'var(--color-primary)' : 'rgba(0,0,0,0.1)',
          backgroundColor: selected ? 'var(--color-primary)' : '#ffffff',
          color: selected ? '#ffffff' : 'var(--color-primary-dark)',
          borderRadius: 'var(--radius-button)',
         }}
        >
         <input
          type="radio"
          name="mode"
          value={opt.value}
          checked={selected}
          onChange={() => update({ mode: opt.value })}
          className="sr-only"
         />
         {opt.label}
        </label>
       );
      })}
     </div>
     {formData.mode === 'video' && (
      <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>
       Video consultations take place on WhatsApp. We will message you on
       your number to arrange a time.
      </p>
     )}
    </div>

    <div>
     <label htmlFor="appt-name" className={labelClass} style={labelStyle}>
      Name
     </label>
     <input
      id="appt-name"
      name="name"
      type="text"
      autoComplete="name"
      value={formData.name}
      onChange={(e) => update({ name: e.target.value })}
      required
      className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
      style={inputStyle}
     />
    </div>

    <div>
     <label htmlFor="appt-phone" className={labelClass} style={labelStyle}>
      Phone
     </label>
     <input
      id="appt-phone"
      name="phone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      value={formData.phone}
      onChange={(e) => update({ phone: e.target.value })}
      required
      className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
      style={inputStyle}
     />
    </div>

    <div>
     <label htmlFor="appt-treatment" className={labelClass} style={labelStyle}>
      What do you need help with?
     </label>
     <select
      id="appt-treatment"
      name="treatment"
      value={formData.treatment}
      onChange={(e) => update({ treatment: e.target.value })}
      className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none bg-white"
      style={inputStyle}
     >
      <option value="">Choose one</option>
      {allTreatments.map((t) => (
       <option key={t.slug} value={t.slug}>
        {t.title}
       </option>
      ))}
      {EXTRA_TREATMENT_OPTIONS.map((label) => (
       <option key={label} value={label}>
        {label}
       </option>
      ))}
     </select>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
     <div>
      <label htmlFor="appt-day" className={labelClass} style={labelStyle}>
       Preferred day{' '}
       <span style={{ color: 'var(--color-text-muted)' }}>(optional)</span>
      </label>
      <select
       id="appt-day"
       name="preferredDay"
       value={formData.preferredDay}
       onChange={(e) => update({ preferredDay: e.target.value })}
       className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none bg-white"
       style={inputStyle}
      >
       <option value="">Any day</option>
       {dayOptions.map((day) => (
        <option key={day} value={day}>
         {day}
        </option>
       ))}
      </select>
     </div>
     <div>
      <label htmlFor="appt-time" className={labelClass} style={labelStyle}>
       Preferred time{' '}
       <span style={{ color: 'var(--color-text-muted)' }}>(optional)</span>
      </label>
      <select
       id="appt-time"
       name="preferredTime"
       value={formData.preferredTime}
       onChange={(e) => update({ preferredTime: e.target.value })}
       className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none bg-white"
       style={inputStyle}
      >
       <option value="">Any time</option>
       <option value="Morning">Morning</option>
       <option value="Afternoon">Afternoon</option>
      </select>
     </div>
    </div>

    <div>
     <label htmlFor="appt-email" className={labelClass} style={labelStyle}>
      Email <span style={{ color: 'var(--color-text-muted)' }}>(optional)</span>
     </label>
     <input
      id="appt-email"
      name="email"
      type="email"
      autoComplete="email"
      value={formData.email}
      onChange={(e) => update({ email: e.target.value })}
      className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
      style={inputStyle}
     />
    </div>

    <div>
     <label htmlFor="appt-message" className={labelClass} style={{ color: 'var(--color-text-muted)' }}>
      Message <span>(optional)</span>
     </label>
     <textarea
      id="appt-message"
      name="message"
      value={formData.message}
      onChange={(e) => update({ message: e.target.value })}
      rows={4}
      className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none resize-none"
      style={inputStyle}
     />
    </div>

    <input
     type="text"
     name="botcheck"
     value={formData.botcheck}
     onChange={(e) => update({ botcheck: e.target.value })}
     className="hidden"
     tabIndex={-1}
     autoComplete="off"
     aria-hidden="true"
    />

    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
     We use your name, phone and message only to arrange this consultation.
     They are not used for marketing and are deleted on request.
    </p>

    <div className="flex items-start gap-3">
     <input
      id="appt-consent"
      name="consent"
      type="checkbox"
      required
      checked={formData.consent}
      onChange={(e) => update({ consent: e.target.checked })}
      className="mt-0.5 h-5 w-5 shrink-0"
     />
     <label
      htmlFor="appt-consent"
      className="text-sm"
      style={{ color: 'var(--color-text-muted)' }}
     >
      I agree to be contacted about my appointment request. See our{' '}
      <a href="/privacy" className="underline" style={{ color: 'var(--color-primary)' }}>
       Privacy Policy
      </a>
      .
     </label>
    </div>

    {sent ? (
     <div
      role="status"
      aria-live="polite"
      className="p-6 text-center"
      style={{
       backgroundColor: 'var(--color-off-white)',
       borderRadius: '16px',
      }}
     >
      <CheckCircle2
       size={40}
       className="mx-auto mb-3"
       style={{ color: 'var(--color-primary)' }}
      />
      <h2
       ref={sentHeadingRef}
       tabIndex={-1}
       className="text-lg font-bold mb-2 outline-none"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Your message is ready in WhatsApp
      </h2>
      <p className="text-sm mb-5" style={{ color: 'var(--color-text-muted)' }}>
       Press Send in WhatsApp to request your appointment.{' '}
       {siteConfig.doctorName}&apos;s team will confirm your time by WhatsApp
       or phone.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
       <a
        href={sentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-white"
        style={{
         backgroundColor: 'var(--color-primary)',
         borderRadius: 'var(--radius-button)',
        }}
       >
        <MessageCircle size={18} />
        Open WhatsApp again
       </a>
       <button
        type="button"
        onClick={editDetails}
        className="text-sm underline underline-offset-2"
        style={{ color: 'var(--color-text-muted)' }}
       >
        Edit details
       </button>
      </div>
      <a
       href={`tel:${siteConfig.phone}`}
       className="inline-block text-sm underline underline-offset-2 mt-4"
       style={{ color: 'var(--color-primary)' }}
      >
       No WhatsApp? Call {siteConfig.displayPhone}
      </a>
     </div>
    ) : (
     <>
      <button
       type="submit"
       className="w-full min-h-12 px-6 py-3 text-white font-medium inline-flex items-center justify-center gap-2"
       style={{
        backgroundColor: 'var(--color-primary)',
        borderRadius: 'var(--radius-button)',
       }}
      >
       <MessageCircle size={18} />
       Send request on WhatsApp
      </button>
      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
       WhatsApp opens with your details written for you. Press Send in
       WhatsApp to finish.
      </p>
      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
       <a
        href={`tel:${siteConfig.phone}`}
        className="underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
       >
        No WhatsApp? Call {siteConfig.displayPhone}
       </a>{' '}
       · {siteConfig.workingHours}
      </p>
     </>
    )}
   </form>
  </div>
 );
}
