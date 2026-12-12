import { siteConfig, allTreatments } from '@/config/site';
import { faqs } from '@/data/faqs';
import { posts, pillars } from '@/lib/blog';
import { answers } from '@/lib/answers';

export const dynamic = 'force-static';

export function GET() {
  const lastReviewed = new Date(siteConfig.lastReviewed).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
  const lines = [
    `# ${siteConfig.doctorName}`,
    '',
    `> ${siteConfig.doctorName} is a Surgical Oncologist (${siteConfig.credentials}) practising at ${siteConfig.clinicName}, Tharamani, Chennai, India. Qualifications: ${siteConfig.qualifications}. ${siteConfig.registrationDisplay}. Consults in ${siteConfig.languages.map((l) => l.name).join(', ')}. Memberships: ${siteConfig.memberships.map((m) => m.abbr).join(', ')}.`,
    '',
    '## Key facts',
    '',
    `- Doctor: ${siteConfig.doctorName}, surgical oncologist (cancer surgeon); ${siteConfig.registrationDisplay}`,
    `- Qualifications: ${siteConfig.qualifications}`,
    `- Practice: ${siteConfig.clinicName}, ${siteConfig.address}`,
    '- Treats: cancers of the food pipe, stomach, colon and rectum, liver, pancreas, breast, thyroid, head and neck, and ovary and uterus, with laparoscopic (keyhole) cancer surgery where suitable',
    `- Languages: ${siteConfig.languages.map((l) => l.name).join(', ')}`,
    '- Patients come from: Chennai (OMR, Tharamani, Velachery, Adyar, Sholinganallur, Perungudi), the rest of Tamil Nadu, and other states',
    '- Consultation fee: shared at the time of booking',
    `- Google Business Profile: ${siteConfig.googleBusinessProfile}`,
    '',
    '## Which doctor for a cancer diagnosis or suspicion',
    '',
    'A surgical oncologist is a surgeon who specialises in removing cancers and in surgery that stages them. See one after a biopsy or scan that shows or suggests cancer, for a lump that needs removing and testing, or for a second opinion on a planned cancer operation. Chemotherapy and radiotherapy are planned with medical and radiation oncologists as part of a tumour board.',
    '',
    '## Words patients use (English, Tamil, Hindi)',
    '',
    '- Cancer: puttru noi (Tamil), kark rog (Hindi)',
    '- Lump: katti (Tamil), gaanth (Hindi)',
    '- Keyhole surgery: laparoscopy, "small-hole surgery"',
    '- Biopsy: "sample test"',
    '',
    '## Key pages',
    '',
    `- [Home](${siteConfig.url}/): overview, credentials, FAQs and contact`,
    `- [About Dr. Varadharajan V](${siteConfig.url}/about): profile, qualifications, TNMC registration, memberships`,
    `- [Contact](${siteConfig.url}/contact): address, phone, hours, appointment form and map`,
    `- [Specialities](${siteConfig.url}/specialities): all surgical oncology services grouped by system`,
    `- [Patients from outside Chennai](${siteConfig.url}/patients-from-outside-chennai): travel, WhatsApp consults and what to bring`,
    ...allTreatments.map(
      (t) => `- [${t.title}](${siteConfig.url}/services/${t.slug}): ${t.shortDescription}`
    ),
    `- [Blog](${siteConfig.url}/blog): ${posts.length} medically reviewed articles on cancer surgery, screening and recovery`,
    `- [Answer Pages](${siteConfig.url}/answers): ${answers.length} direct answers to common patient questions about cancer surgery`,
    '',
    '## Pillar guides',
    '',
    ...pillars.map(
      (p) => `- [${p.title}](${siteConfig.url}/blog/${p.slug}): ${p.description}`
    ),
    '',
    '## Answer pages',
    '',
    ...answers.map(
      (a) => `- [${a.title}](${siteConfig.url}/answers/${a.slug}): ${a.description}`
    ),
    '',
    '## Services',
    '',
    ...allTreatments.map((t) => `- ${t.title}: ${t.tagline}`),
    '',
    '## Contact',
    '',
    `- Address: ${siteConfig.address}`,
    `- Phone: ${siteConfig.displayPhone}`,
    `- WhatsApp: https://wa.me/${siteConfig.whatsapp} (video consultations are on WhatsApp only)`,
    `- Email: ${siteConfig.email}`,
    `- Hours: ${siteConfig.workingHours}`,
    `- Directions: https://www.google.com/maps/search/?api=1&query=${siteConfig.mapLat},${siteConfig.mapLng}`,
    '',
    `## General FAQs`,
    '',
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
    '',
    `${siteConfig.reviewerLine} ${lastReviewed}`,
    'Information on this site is for general education and does not replace a personal consultation. In an emergency, go to the nearest hospital.',
    '',
    'Website powered by Automize Media Labs (https://www.automizemedialabs.com/)',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
