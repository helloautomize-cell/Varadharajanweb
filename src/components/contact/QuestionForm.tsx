'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

type Field = 'name' | 'mobile' | 'question' | 'consent';
type Errors = Partial<Record<Field, string>>;

const fieldOrder: Field[] = ['name', 'mobile', 'question', 'consent'];
const fieldLabels: Record<Field, string> = {
 name: 'Name',
 mobile: 'Mobile',
 question: 'Your question',
 consent: 'Consent',
};

const inputStyle = {
 borderColor: 'rgba(0,0,0,0.1)',
 borderRadius: 'var(--radius-button)',
} as const;

function normaliseMobile(value: string): string | null {
 const digits = value.replace(/\D/g, '');
 let local = digits;
 if (local.startsWith('0091') && local.length === 14) local = local.slice(4);
 else if (local.startsWith('91') && local.length === 12) local = local.slice(2);
 else if (local.startsWith('0') && local.length === 11) local = local.slice(1);
 return /^[6-9]\d{9}$/.test(local) ? local : null;
}

function cleanText(value: string): string {
 return value.replace(/[*_~`]/g, '').trim();
}

function validate(values: { name: string; mobile: string; question: string; consent: boolean }): Errors {
 const errors: Errors = {};
 if (!values.name.trim()) errors.name = 'Enter your name.';
 if (!normaliseMobile(values.mobile)) errors.mobile = 'Enter a valid 10 digit Indian mobile number.';
 if (!values.question.trim()) errors.question = 'Write your question.';
 else if (values.question.trim().length > 300) errors.question = 'Keep your question under 300 characters.';
 if (!values.consent) errors.consent = 'Please agree to be contacted about this question.';
 return errors;
}

export default function QuestionForm() {
 const [formData, setFormData] = useState({
  name: '',
  mobile: '',
  question: '',
  consent: false,
  botcheck: '',
 });
 const [errors, setErrors] = useState<Errors>({});
 const [sent, setSent] = useState(false);
 const [sentUrl, setSentUrl] = useState('');
 const errorSummaryRef = useRef<HTMLDivElement>(null);
 const sentHeadingRef = useRef<HTMLHeadingElement>(null);

 useEffect(() => {
  if (Object.keys(errors).length > 0) errorSummaryRef.current?.focus();
 }, [errors]);

 useEffect(() => {
  if (sent) sentHeadingRef.current?.focus();
 }, [sent]);

 const update = (patch: Partial<typeof formData>) =>
  setFormData((data) => ({ ...data, ...patch }));

 const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  if (formData.botcheck.trim()) return;

  const validationErrors = validate(formData);
  if (Object.keys(validationErrors).length > 0) {
   setErrors(validationErrors);
   return;
  }

  setErrors({});
  const mobile = normaliseMobile(formData.mobile);
  if (!mobile) return;

  const message = [
   'Hello Dr. Varadharajan, I have a question.',
   `*Name:* ${cleanText(formData.name)}`,
   `*Mobile:* +91${mobile}`,
   `*Question:* ${cleanText(formData.question)}`,
   'I agree to be contacted about this question.',
   'Sent from drvaradharajan.com',
  ].join('\n');
  const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  if (window.matchMedia('(pointer: coarse)').matches) {
   window.location.href = url;
  } else {
   const opened = window.open(url, '_blank');
   if (opened) {
    opened.opener = null;
   } else {
    window.location.href = url;
   }
  }

  setSentUrl(url);
  setSent(true);
 };

 const activeErrors = fieldOrder.filter((field) => errors[field]);

 return (
  <div
   className="mx-auto w-full max-w-[640px] rounded-[28px] bg-white p-6 sm:p-8"
   style={{ border: '1px solid var(--line)' }}
   data-ga-cta-location="contact_question_form"
  >
   {sent ? (
    <div role="status" className="text-center">
     <span
      className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
      style={{ backgroundColor: 'var(--color-accent-tint)', color: 'var(--color-primary)' }}
     >
      <CheckCircle2 size={24} aria-hidden="true" />
     </span>
     <h2
      ref={sentHeadingRef}
      tabIndex={-1}
      className="text-3xl outline-none"
      style={{ color: 'var(--color-primary-dark)' }}
     >
      Your message is ready in WhatsApp.
     </h2>
     <p className="mt-3 text-[17px]" style={{ color: 'var(--color-text-muted)' }}>
      Press Send in WhatsApp to finish.
     </p>
     <a
      href={sentUrl}
      target="_blank"
      rel="noopener"
      className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-[17px] font-semibold text-white sm:w-auto"
      style={{ backgroundColor: 'var(--color-primary-dark)' }}
     >
      Open WhatsApp again
     </a>
     <p className="mt-5 text-[15px]" style={{ color: 'var(--color-text-muted)' }}>
      No WhatsApp? Call{' '}
      <a href={`tel:${siteConfig.phone}`} className="font-semibold underline underline-offset-2" style={{ color: 'var(--color-primary)' }}>
       {siteConfig.displayPhone}
      </a>
     </p>
    </div>
   ) : (
    <>
     <div className="mb-6 text-center">
      <span
       className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
       style={{ backgroundColor: 'var(--color-accent-tint)', color: 'var(--color-primary)' }}
      >
       <MessageCircle size={24} aria-hidden="true" />
      </span>
      <h2 className="text-3xl sm:text-4xl" style={{ color: 'var(--color-primary-dark)' }}>
       A quick question?
      </h2>
      <p className="mt-3 text-[17px]" style={{ color: 'var(--color-text-muted)' }}>
       Send a short general question to the team on WhatsApp.
      </p>
     </div>

     {activeErrors.length > 0 && (
      <div
       ref={errorSummaryRef}
       tabIndex={-1}
       role="alert"
       className="mb-5 p-4 outline-none"
       style={{ border: '1px solid rgba(185, 28, 28, 0.3)', borderRadius: 'var(--radius-button)' }}
      >
       <p className="text-sm font-medium mb-2" style={{ color: '#b91c1c' }}>
        Please check the following:
       </p>
       <ul className="list-disc pl-5 space-y-1">
        {activeErrors.map((field) => (
         <li key={field}>
          <a
           href={`#question-${field}`}
           onClick={(event) => {
            event.preventDefault();
            document.getElementById(`question-${field}`)?.focus();
           }}
           className="text-sm underline underline-offset-2"
           style={{ color: '#b91c1c' }}
          >
           {fieldLabels[field]}: {errors[field]}
          </a>
         </li>
        ))}
       </ul>
      </div>
     )}

     <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
       type="text"
       name="botcheck"
       value={formData.botcheck}
       onChange={(event) => update({ botcheck: event.target.value })}
       tabIndex={-1}
       autoComplete="off"
       aria-hidden="true"
       className="absolute -left-[10000px] h-px w-px opacity-0"
      />

      <div>
       <label htmlFor="question-name" className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-primary-dark)' }}>
        Name
       </label>
       <input
        id="question-name"
        name="name"
        type="text"
        autoComplete="name"
        required
        value={formData.name}
        onChange={(event) => update({ name: event.target.value })}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? 'question-name-error' : undefined}
        className="min-h-12 w-full rounded-lg border-2 px-4 py-3 text-[17px]"
        style={inputStyle}
       />
       {errors.name && (
        <p id="question-name-error" className="mt-2 text-sm" style={{ color: '#b91c1c' }}>
         {errors.name}
        </p>
       )}
      </div>

      <div>
       <label htmlFor="question-mobile" className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-primary-dark)' }}>
        Mobile
       </label>
       <input
        id="question-mobile"
        name="mobile"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
        value={formData.mobile}
        onChange={(event) => update({ mobile: event.target.value })}
        aria-invalid={Boolean(errors.mobile)}
        aria-describedby={errors.mobile ? 'question-mobile-error' : undefined}
        className="min-h-12 w-full rounded-lg border-2 px-4 py-3 text-[17px]"
        style={inputStyle}
       />
       {errors.mobile && (
        <p id="question-mobile-error" className="mt-2 text-sm" style={{ color: '#b91c1c' }}>
         {errors.mobile}
        </p>
       )}
      </div>

      <div>
       <label htmlFor="question-question" className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-primary-dark)' }}>
        Your question
       </label>
       <textarea
        id="question-question"
        name="question"
        required
        rows={5}
        maxLength={300}
        value={formData.question}
        onChange={(event) => update({ question: event.target.value })}
        aria-invalid={Boolean(errors.question)}
        aria-describedby={errors.question ? 'question-question-error' : undefined}
        className="w-full rounded-lg border-2 px-4 py-3 text-[17px]"
        style={inputStyle}
       />
       {errors.question && (
        <p id="question-question-error" className="mt-2 text-sm" style={{ color: '#b91c1c' }}>
         {errors.question}
        </p>
       )}
      </div>

      <div>
       <label className="flex min-h-12 items-start gap-3 text-[15px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        <input
         id="question-consent"
         name="consent"
         type="checkbox"
         required
         checked={formData.consent}
         onChange={(event) => update({ consent: event.target.checked })}
         aria-invalid={Boolean(errors.consent)}
         aria-describedby={errors.consent ? 'question-consent-error' : undefined}
         className="mt-1 h-5 w-5 shrink-0"
        />
        <span>I agree to be contacted by Dr. Varadharajan&apos;s team about this question.</span>
       </label>
       {errors.consent && (
        <p id="question-consent-error" className="mt-2 text-sm" style={{ color: '#b91c1c' }}>
         {errors.consent}
        </p>
       )}
      </div>

      <button
       type="submit"
       className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-[17px] font-semibold text-white"
       style={{ backgroundColor: 'var(--color-primary-dark)' }}
      >
       Send by WhatsApp
      </button>

      <p className="text-[15px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
       Please do not include detailed medical information. WhatsApp opens with your message written for you. Press Send in WhatsApp to finish.
      </p>
     </form>
    </>
   )}
  </div>
 );
}
