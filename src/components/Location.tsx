'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { GA_EVENTS, trackEvent } from '@/lib/analytics';
import {
 BOOKING_WHATSAPP_GENERIC_URL,
 bookingWhatsappUrl,
 validateBooking,
 type BookingError,
} from '@/lib/booking';
import { MapPin, Clock, Mail, Phone, CheckCircle2, MessageCircle } from 'lucide-react';

export default function Location() {
 const [formData, setFormData] = useState({
  name: '',
  phone: '',
  email: '',
  mode: 'in-person',
  message: '',
  botcheck: '',
  consent: false,
 });
 const [errors, setErrors] = useState<BookingError[]>([]);
 const [sent, setSent] = useState(false);
 const [sentUrl, setSentUrl] = useState('');
 const errorSummaryRef = useRef<HTMLDivElement>(null);
 const sentHeadingRef = useRef<HTMLHeadingElement>(null);

 useEffect(() => {
  const setMode = (mode: string) => setFormData((d) => ({ ...d, mode }));
  const onEvent = (e: Event) => setMode((e as CustomEvent).detail);
  if (new URLSearchParams(window.location.search).get('mode') === 'video') {
   setMode('video');
  }
  window.addEventListener('consult-mode', onEvent);
  return () => window.removeEventListener('consult-mode', onEvent);
 }, []);

 useEffect(() => {
  if (errors.length > 0) errorSummaryRef.current?.focus();
 }, [errors]);

 useEffect(() => {
  if (sent) sentHeadingRef.current?.focus();
 }, [sent]);

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  if (String(fd.get('botcheck') ?? '').trim()) return; // honeypot: ignore silently
  const values = {
   mode: formData.mode,
   name: String(fd.get('name') ?? ''),
   phone: String(fd.get('phone') ?? ''),
   email: String(fd.get('email') ?? ''),
   message: String(fd.get('message') ?? ''),
   consent: fd.get('consent') === 'on',
  };
  const errs = validateBooking(values);
  if (errs.length > 0) {
   setErrors(errs);
   return;
  }
  setErrors([]);
  const url = bookingWhatsappUrl(values);
  // Open synchronously inside the gesture so popup blockers allow it.
  if (window.matchMedia('(pointer: coarse)').matches) {
   window.location.href = url;
  } else {
   const w = window.open(url, '_blank', 'noopener,noreferrer');
   if (!w) window.location.href = url;
  }
  trackEvent(GA_EVENTS.whatsappClick, { placement: 'booking_form' });
  trackEvent(GA_EVENTS.generateLead, { form_type: 'booking_whatsapp' });
  setSentUrl(url);
  setSent(true);
 };

 return (
  <section
   id="location"
   className="reveal w-full scroll-mt-24"
   style={{
    padding: 'var(--section-padding-y) 0',
    backgroundColor: 'var(--color-off-white)',
   }}
  >
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2
     className="text-3xl sm:text-4xl font-bold text-center mb-12"
     style={{ color: 'var(--color-primary-dark)' }}
    >
     Location & Contact
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
     {/* Contact Information */}
     <div
      className="p-8 rounded-2xl"
      style={{
       backgroundColor: '#ffffff',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
      data-ga-cta-location="contact_info"
     >
      <h3
       className="text-xl font-bold mb-6"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Contact Information
      </h3>

      <div className="space-y-6">
       <div className="flex items-start gap-4">
        <MapPin
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Address
         </h4>
         <p
          className="text-sm"
          style={{ color: 'var(--color-text-muted)' }}
         >
          {siteConfig.address}
         </p>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Clock
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Working Hours
         </h4>
         <p
          className="text-sm"
          style={{ color: 'var(--color-text-muted)' }}
         >
          {siteConfig.workingHours}
         </p>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Phone
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Phone
         </h4>
         <a
          href={`tel:${siteConfig.phone}`}
          className="inline-flex min-h-11 items-center py-2 text-sm"
          style={{ color: 'var(--color-primary)' }}
         >
          {siteConfig.displayPhone}
         </a>
        </div>
       </div>

       <div className="flex items-start gap-4">
        <Mail
         size={20}
         style={{ color: 'var(--color-primary)', marginTop: '2px' }}
        />
        <div>
         <h4
          className="font-semibold mb-1"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Email
         </h4>
         <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex min-h-11 items-center break-all py-2 text-sm"
          style={{ color: 'var(--color-primary)' }}
         >
          {siteConfig.email}
         </a>
        </div>
       </div>
      </div>

      <div className="flex flex-col gap-3 mt-6 items-start">
       <a
        href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.mapLat},${siteConfig.mapLng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium"
        style={{
         backgroundColor: 'var(--color-primary)',
         color: '#ffffff',
         borderRadius: 'var(--radius-button)',
        }}
       >
        Get Directions
       </a>
       <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Hello Doctor, I would like to book a video consultation.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 py-2 text-sm underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
       >
        <MessageCircle size={16} />
        Video consultation available on WhatsApp
       </a>
       <Link
        href="/patients-from-outside-chennai"
        className="inline-flex min-h-11 items-center py-2 text-sm underline underline-offset-2"
        style={{ color: 'var(--color-primary)' }}
        data-ga-event="cta_click"
        data-ga-cta-text="Travelling for treatment?"
       >
        Travelling for treatment?
       </Link>
      </div>
     </div>

     {/* Contact Form */}
     <div
      className="p-8 rounded-2xl"
      style={{
       backgroundColor: '#ffffff',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
      data-ga-cta-location="form"
     >
      <h3
       className="text-xl font-bold mb-6"
       style={{ color: 'var(--color-primary-dark)' }}
      >
       Book an Appointment
      </h3>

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
        <label
         className="block text-sm font-medium mb-2"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         Consultation Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
         {[
          { value: 'in-person', label: 'In-Person Visit' },
          { value: 'video', label: 'Video Consultation' },
         ].map((opt) => (
          <button
           key={opt.value}
           type="button"
           onClick={() => setFormData({ ...formData, mode: opt.value })}
           className="px-4 py-3 rounded-lg border-2 font-medium text-sm transition-colors"
           style={{
            borderColor:
             formData.mode === opt.value
              ? 'var(--color-primary)'
              : 'rgba(0,0,0,0.1)',
            backgroundColor:
             formData.mode === opt.value
              ? 'var(--color-primary)'
              : '#ffffff',
            color:
             formData.mode === opt.value
              ? '#ffffff'
              : 'var(--color-primary-dark)',
            borderRadius: 'var(--radius-button)',
           }}
          >
           {opt.label}
          </button>
         ))}
        </div>
        {formData.mode === 'video' && (
         <p
          className="text-sm mt-2"
          style={{ color: 'var(--color-text-muted)' }}
         >
          Video consultations take place on WhatsApp. We will message you on
          your number to arrange a time.
         </p>
        )}
       </div>

       <div>
        <label
         htmlFor="appt-name"
         className="block text-sm font-medium mb-2"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         Name
        </label>
        <input
         id="appt-name"
         name="name"
         type="text"
         autoComplete="name"
         value={formData.name}
         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
         required
         className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
         style={{
          borderColor: 'rgba(0,0,0,0.1)',
          borderRadius: 'var(--radius-button)',
         }}
        />
       </div>

       <div>
        <label
         htmlFor="appt-phone"
         className="block text-sm font-medium mb-2"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         Phone
        </label>
        <input
         id="appt-phone"
         name="phone"
         type="tel"
         inputMode="tel"
         autoComplete="tel"
         value={formData.phone}
         onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
         required
         className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
         style={{
          borderColor: 'rgba(0,0,0,0.1)',
          borderRadius: 'var(--radius-button)',
         }}
        />
       </div>

       <div>
        <label
         htmlFor="appt-email"
         className="block text-sm font-medium mb-2"
         style={{ color: 'var(--color-primary-dark)' }}
        >
         Email <span style={{ color: 'var(--color-text-muted)' }}>(optional)</span>
        </label>
        <input
         id="appt-email"
         name="email"
         type="email"
         autoComplete="email"
         value={formData.email}
         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
         className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
         style={{
          borderColor: 'rgba(0,0,0,0.1)',
          borderRadius: 'var(--radius-button)',
         }}
        />
       </div>

       <div>
        <label
         htmlFor="appt-message"
         className="block text-sm font-medium mb-2"
         style={{ color: 'var(--color-text-muted)' }}
        >
         Message
        </label>
        <textarea
         id="appt-message"
         name="message"
         value={formData.message}
         onChange={(e) => setFormData({ ...formData, message: e.target.value })}
         rows={4}
         className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none resize-none"
         style={{
          borderColor: 'rgba(0,0,0,0.1)',
          borderRadius: 'var(--radius-button)',
         }}
        />
       </div>

       <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
       />

       <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
        We use your name, phone and message only to arrange this
        consultation. They are not used for marketing and are deleted on
        request. See our Privacy Policy.
       </p>

       <div className="flex items-start gap-3">
        <input
         id="appt-consent"
         name="consent"
         type="checkbox"
         required
         checked={formData.consent}
         onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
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
         <h4
          ref={sentHeadingRef}
          tabIndex={-1}
          className="text-lg font-bold mb-2 outline-none"
          style={{ color: 'var(--color-primary-dark)' }}
         >
          Your message is ready in WhatsApp
         </h4>
         <p className="text-sm mb-5" style={{ color: 'var(--color-text-muted)' }}>
          Press Send in WhatsApp to request your appointment.{' '}
          {siteConfig.doctorName}&apos;s team will confirm your time by
          WhatsApp or phone.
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
           onClick={() => setSent(false)}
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
          className="w-full px-6 py-3 text-white font-medium inline-flex items-center justify-center gap-2"
          style={{
           backgroundColor: 'var(--color-primary)',
           borderRadius: 'var(--radius-button)',
          }}
         >
          <MessageCircle size={18} />
          Send on WhatsApp
         </button>
         <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          WhatsApp opens with your details written for you. Press Send in
          WhatsApp to finish.
         </p>
        </>
       )}
      </form>

      <noscript>
       <p className="text-sm mt-4" style={{ color: 'var(--color-text-muted)' }}>
        Online booking needs JavaScript. You can{' '}
        <a
         href={BOOKING_WHATSAPP_GENERIC_URL}
         target="_blank"
         rel="noopener noreferrer"
         className="underline"
         style={{ color: 'var(--color-primary)' }}
        >
         message us on WhatsApp
        </a>{' '}
        or call {siteConfig.displayPhone}.
       </p>
      </noscript>
     </div>
    </div>

    {/* Hospital photo + Google Map */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
     <div
      className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto"
      style={{
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
       minHeight: '0',
      }}
     >
      <Image
       src="/images/hospital/hospital-exterior.webp"
       alt="Iswarya Hospital exterior, OMR, Chennai"
       width={1036}
       height={776}
       sizes="(max-width: 1024px) 100vw, 50vw"
       className="object-cover w-full h-full"
      />
     </div>
     <div
      className="rounded-2xl overflow-hidden"
      style={{
       height: '450px',
       borderRadius: '16px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
     >
      <iframe
       src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3518.334678369921!2d80.2485666!3d12.9791184!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d72345b2a2f%3A0x4273b03498241b31!2sDr%20Varadharajan%20V%20Surgical%20Oncologist%7C%20Cancer%20Specialist!5e1!3m2!1sen!2sin!4v1796276824730!5m2!1sen!2sin"
       width="100%"
       height="100%"
       style={{ border: 0 }}
       allowFullScreen
       loading="lazy"
       referrerPolicy="strict-origin-when-cross-origin"
       title="Map: Dr Varadharajan V Surgical Oncologist, Iswarya Hospital, Chennai"
      />
     </div>
    </div>
   </div>
  </section>
 );
}