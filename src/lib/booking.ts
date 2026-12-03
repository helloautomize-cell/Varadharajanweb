/**
 * Appointment form -> WhatsApp handoff.
 *
 * The booking form does not submit to a server or email service. Values are
 * validated here, formatted into a WhatsApp message, and opened as a
 * `https://wa.me/<number>?text=...` link so the patient sends the request
 * themselves. The WhatsApp number comes only from `siteConfig.whatsapp`.
 */

import { allTreatments, siteConfig } from '@/config/site';

export interface BookingValues {
 mode: string;
 name: string;
 phone: string;
 email: string;
 message: string;
 consent: boolean;
 /** Treatment slug from allTreatments, or a free-text option label. Optional. */
 treatment?: string;
 /** Human-readable preferred day, e.g. "Mon, 8 Dec". Optional. */
 preferredDay?: string;
 /** "Morning" or "Afternoon". Optional. */
 preferredTime?: string;
}

export interface BookingError {
 /** id of the form control the error links to */
 fieldId: string;
 message: string;
}

const MODE_LABELS: Record<string, string> = {
 'in-person': 'In-Person Visit',
 video: 'Video Consultation',
};

export function validateBooking(values: BookingValues): BookingError[] {
 const errors: BookingError[] = [];

 const name = values.name.trim();
 if (!name) {
  errors.push({ fieldId: 'appt-name', message: 'Please enter your name.' });
 } else if (name.length < 2 || name.length > 80) {
  errors.push({
   fieldId: 'appt-name',
   message: 'Please enter a name between 2 and 80 characters.',
  });
 }

 const phone = values.phone.trim();
 if (!phone) {
  errors.push({ fieldId: 'appt-phone', message: 'Please enter your phone number.' });
 } else {
  const digits = phone.replace(/[\s\-().]/g, '').replace(/^(\+|00)/, '');
  if (!/^\d{6,15}$/.test(digits)) {
   errors.push({
    fieldId: 'appt-phone',
    message: 'Please enter a valid phone number.',
   });
  }
 }

 const email = values.email.trim();
 if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  errors.push({
   fieldId: 'appt-email',
   message: 'Please enter a valid email address, or leave it blank.',
  });
 }

 if (!values.consent) {
  errors.push({
   fieldId: 'appt-consent',
   message: 'Please agree to be contacted about your appointment request.',
  });
 }

 return errors;
}

/** Trim, collapse whitespace, drop line breaks and WhatsApp markup chars, cap length. */
function cleanText(value: string, cap = 200): string {
 return value
  .replace(/[\n\r]+/g, ' ')
  .replace(/[*_~`]/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, cap);
}

function siteDomain(): string {
 try {
  return new URL(siteConfig.url).hostname;
 } catch {
  return 'drvaradharajan.com';
 }
}

export function buildBookingMessage(values: BookingValues): string {
 const lines: string[] = [
  `Hello ${siteConfig.doctorName}, I would like to request an appointment.`,
  '',
  `*Consultation Type:* ${MODE_LABELS[values.mode] ?? cleanText(values.mode)}`,
  `*Name:* ${cleanText(values.name)}`,
  `*Phone:* ${cleanText(values.phone)}`,
 ];

 const treatment = values.treatment?.trim();
 if (treatment) {
  const known = allTreatments.find((t) => t.slug === treatment);
  lines.push(`*Need help with:* ${cleanText(known ? known.title : treatment)}`);
 }

 const preferredDay = cleanText(values.preferredDay ?? '', 60);
 if (preferredDay) lines.push(`*Preferred day:* ${preferredDay}`);

 const preferredTime = cleanText(values.preferredTime ?? '', 30);
 if (preferredTime) lines.push(`*Preferred time:* ${preferredTime}`);

 const email = cleanText(values.email);
 if (email) lines.push(`*Email:* ${email}`);

 const message = cleanText(values.message);
 if (message) lines.push(`*Message:* ${message}`);

 lines.push(
  '',
  'I agree to be contacted about this appointment.',
  `Sent from ${siteDomain()}`,
 );

 return lines.join('\n').slice(0, 1500);
}

export function bookingWhatsappUrl(values: BookingValues): string {
 return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  buildBookingMessage(values),
 )}`;
}

/** Plain wa.me link used by the no-JavaScript fallback. */
export const BOOKING_WHATSAPP_GENERIC_URL = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
 `Hello ${siteConfig.doctorName}, I would like to request an appointment.`,
)}`;
