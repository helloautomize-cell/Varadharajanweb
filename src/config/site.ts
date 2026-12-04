export interface Specialization {
 id: string;
 title: string;
 description: string;
 icon?: string;
 image?: string;
}

export interface Service {
 id: string;
 title: string;
 description: string;
 image?: string;
 price?: string;
}

export interface DoctorStat {
 id: string;
 label: string;
 value: string | number;
 icon?: string;
}

export interface Review {
 id: string;
 patientName: string;
 rating: number;
 comment: string;
 date?: string;
 treatment?: string;
}

export interface Update {
 id: string;
 title: string;
 description: string;
 image?: string;
 date?: string;
 type?: 'offer' | 'news' | 'event';
}

export interface FAQ {
 id: string;
 question: string;
 answer: string;
 category?: string;
}

export interface GalleryImage {
 id: string;
 src: string;
 alt: string;
 caption?: string;
 category?: string;
}

export interface SocialLink {
 platform: 'facebook' | 'linkedin' | 'instagram' | 'twitter' | 'youtube';
 url: string;
}

export interface SiteConfig {
 doctorName: string;
 credentials: string;
 qualifications: string;
 licenceNumber: string;
 specialty: string;
 phone: string;
 displayPhone: string;
 email: string;
 whatsapp: string;
 googleBusinessProfile: string;
 clinicName: string;
 address: string;
 mapLat: number;
 mapLng: number;
 workingHours: string;
 url: string;
 registrationDisplay: string;
 languages: { code: string; name: string }[];
 memberships: { abbr: string; name: string }[];
 stats: { value: string; label: string }[];
 reviewerLine: string;
 lastReviewed: string;
 firstPublished: string;
 heroHeadline: string;
 heroSubheading: string;
 bioLongForm: string;
 /** One human line in the doctor's own words. Shown only when non-empty. */
 personalLine: string;
 visionLongForm: string;
 socialLinks: SocialLink[];
 specializations: Specialization[];
 services: Service[];
 doctorStats: DoctorStat[];
 reviews: Review[];
 updates: Update[];
 faqs: FAQ[];
 galleryImages: GalleryImage[];
}

export type TreatmentCategory =
 | 'General'
 | 'Breast'
 | 'GI & Abdominal'
 | 'Gynae, Thoracic & Head-Neck';

export interface Treatment {
 slug: string;
 title: string;
 category: TreatmentCategory;
 shortDescription: string;
 tagline: string;
 hasFullContent: boolean;
}

export const allTreatments: Treatment[] = [
 {
  slug: 'surgical-oncology',
  title: 'Surgical Oncology',
  category: 'General',
  shortDescription: 'Cancer surgery for the breast, digestive system, womb and ovaries, chest, and the lining of the abdomen.',
  tagline: 'Comprehensive surgical treatment across all major cancer types.',
  hasFullContent: true,
 },
 {
  slug: 'breast-cancer-surgeries',
  title: 'Breast Cancer Surgeries',
  category: 'Breast',
  shortDescription: 'Removing breast cancer while keeping as much of the breast as is safely possible.',
  tagline: 'Surgical treatment planned around both cure and quality of life',
  hasFullContent: true,
 },
 {
  slug: 'breast-oncoplasty',
  title: 'Breast Oncoplasty',
  category: 'Breast',
  shortDescription: 'Removing the cancer and reshaping the breast in the same operation.',
  tagline: 'Removing the tumour while preserving the natural shape of the breast',
  hasFullContent: true,
 },
 {
  slug: 'benign-breast-condition-surgery',
  title: 'Benign Breast Condition Surgery',
  category: 'Breast',
  shortDescription: 'Checking and, where needed, removing breast lumps that are not cancer.',
  tagline: 'Careful evaluation and treatment for non-cancerous breast changes',
  hasFullContent: true,
 },
 {
  slug: 'gi-oncology',
  title: 'GI Oncology',
  category: 'GI & Abdominal',
  shortDescription: 'Surgery for cancers of the food pipe, stomach, bowel, liver and pancreas.',
  tagline: 'Surgical management of stomach, colorectal, liver, and pancreatic cancers',
  hasFullContent: true,
 },
 {
  slug: 'hipec',
  title: 'HIPEC',
  category: 'GI & Abdominal',
  shortDescription: 'Warm chemotherapy washed through the abdomen during surgery, for selected patients.',
  tagline: 'Heated chemotherapy delivered directly where microscopic disease remains.',
  hasFullContent: true,
 },
 {
  slug: 'laparoscopic-robotic-gi-surgery',
  title: 'Laparoscopic & Robotic GI Surgery',
  category: 'GI & Abdominal',
  shortDescription: 'Keyhole and robot-assisted surgery for digestive cancers, where it suits the case.',
  tagline: 'Minimally invasive GI surgery with enhanced precision and faster recovery.',
  hasFullContent: true,
 },
 {
  slug: 'retroperitoneal-tumor-surgery',
  title: 'Retroperitoneal Tumour Surgery',
  category: 'GI & Abdominal',
  shortDescription: 'Surgery for rare tumours that grow at the back of the abdomen.',
  tagline: 'Specialised surgery for tumours in a technically demanding part of the abdomen',
  hasFullContent: true,
 },
 {
  slug: 'minimal-access-surgery',
  title: 'Minimal Access Surgery',
  category: 'GI & Abdominal',
  shortDescription: 'Cancer surgery through small cuts, which often means less pain afterwards.',
  tagline: 'Keyhole techniques that reduce trauma without compromising cancer care',
  hasFullContent: true,
 },
 {
  slug: 'gynaecological-malignancies',
  title: 'Gynaecological Malignancies',
  category: 'Gynae, Thoracic & Head-Neck',
  shortDescription: 'Surgery for cancers of the womb, cervix and ovaries.',
  tagline: 'Surgical care for cancers of the female reproductive system',
  hasFullContent: true,
 },
 {
  slug: 'thoracic-cancer',
  title: 'Thoracic Cancer',
  category: 'Gynae, Thoracic & Head-Neck',
  shortDescription: 'Surgery for cancers of the lung, food pipe and chest wall.',
  tagline: 'Surgical treatment for cancers of the lungs and chest cavity',
  hasFullContent: true,
 },
 {
  slug: 'vats-lobectomy',
  title: 'VATS Lobectomy',
  category: 'Gynae, Thoracic & Head-Neck',
  shortDescription: 'Removing part of a lung through small cuts with a camera.',
  tagline: 'Removing a diseased lung lobe through small incisions, guided by camera',
  hasFullContent: true,
 },
 {
  slug: 'head-and-neck-cancer',
  title: 'Head and Neck Cancer',
  category: 'Gynae, Thoracic & Head-Neck',
  shortDescription: 'Surgery for mouth, throat, thyroid and neck cancers, early or advanced.',
  tagline: 'Complete surgical care for cancers of the mouth, throat, and neck.',
  hasFullContent: true,
 },
 {
  slug: 'complex-head-neck-resection',
  title: 'Complex Head & Neck Resection',
  category: 'Gynae, Thoracic & Head-Neck',
  shortDescription: 'Larger head and neck operations planned to protect speech and swallowing.',
  tagline: 'Advanced resection and microvascular reconstruction preserving function and appearance.',
  hasFullContent: true,
 },
];

/** Google Maps directions link using the practice name, not raw coordinates. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
 'Dr Varadharajan V Surgical Oncologist, Iswarya Hospital, Tharamani, Chennai',
)}`;

export const treatmentCategories: { id: TreatmentCategory; label: string }[] = [
 { id: 'General', label: 'General' },
 { id: 'Breast', label: 'Breast' },
 { id: 'GI & Abdominal', label: 'GI & Abdominal' },
 { id: 'Gynae, Thoracic & Head-Neck', label: 'Gynae, Thoracic & Head-Neck' },
];

export function categoryAnchor(category: TreatmentCategory): string {
 return category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const siteConfig: SiteConfig = {
 doctorName: "Dr. Varadharajan V",
 credentials: "Surgical Oncologist, Breast Oncologist, Head & Neck Oncologist",
 qualifications: "M.Ch Surgical Oncology, FIAGES, FALS, FMAS, M.S General Surgery, MBBS",
 licenceNumber: "90663-TNMC",
 specialty: "Surgical Oncology",
 phone: "+919444246315",
 displayPhone: "+91 94442 46315",
 email: "dr.varadharajan@gmail.com",
 whatsapp: "919444246315",
 googleBusinessProfile: "https://share.google/BGRsV105dewQtEwIf",
 clinicName: "Iswarya Hospital",
 address: "110, Rajiv Gandhi Salai, OMR, Tharamani, Chennai 600041, Tamil Nadu",
 mapLat: 12.9803155,
 mapLng: 80.2529862,
 workingHours: "Mon to Sat, 9:00 AM to 5:00 PM · Sunday closed",
 url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://drvaradharajan.com",
 registrationDisplay: "Tamil Nadu Medical Council Reg. No. 90663",
 languages: [
  { code: "en", name: "English" },
  { code: "ta", name: "Tamil" },
  { code: "hi", name: "Hindi" },
  { code: "te", name: "Telugu" },
  { code: "kn", name: "Kannada" },
 ],
 memberships: [
  { abbr: "IAGES", name: "Indian Association of Gastrointestinal Endoscopic Surgeons" },
  { abbr: "AMASI", name: "Association of Minimal Access Surgeons of India" },
  { abbr: "IASO", name: "Indian Association of Surgical Oncology" },
  { abbr: "SSO", name: "Society of Surgical Oncology" },
 ],
 stats: [
  { value: "M.Ch", label: "Surgical Oncology" },
  { value: "FIAGES · FALS · FMAS", label: "fellowships in minimal access surgery" },
  { value: "ASCO · ESMO · ESSO", label: "conference presentations" },
 ],
 reviewerLine:
  "Medically reviewed by Dr. Varadharajan V, Surgical Oncologist (M.Ch Surgical Oncology), Iswarya Hospital, Chennai, Tamil Nadu, India · Tamil Nadu Medical Council Reg. No. 90663 · Last reviewed:",
 lastReviewed: "2026-09-28",
 firstPublished: "2026-09-28",
 heroHeadline: "Surgical Oncologist in Chennai",
 heroSubheading: "Dr. Varadharajan V performs breast, GI, gynaecological, thoracic and peritoneal cancer surgery at Iswarya Hospital, Tharamani, using laparoscopic, robotic and HIPEC techniques.",
 // PLACEHOLDER, needs Dr. Varadharajan's written approval before it is filled.
 // One true, personal sentence in his own words (why he chose cancer surgery,
 // for example). Leave empty until approved: the doctor section hides it.
 personalLine: "",
 bioLongForm: "I am Dr. Varadharajan V, a surgical oncologist at Iswarya Hospital, Tharamani, Chennai. I hold an M.Ch in Surgical Oncology with fellowships in minimal access surgery (FIAGES, FALS, FMAS), and I treat cancers of the breast, gastrointestinal tract, gynaecological system, chest, head and neck, and peritoneal surface. I trained and worked in senior oncology roles at Sri Ramachandra Institute of Higher Education and Gleneagles Global Health City. I have presented research at conferences including ASCO, ESMO, ESSO, IFHNOS and NATCON, and published in journals such as the Indian Journal of Surgical Oncology, BMJ Case Reports, Frontiers in Health Informatics and Diagnostic Pathology.",
 visionLongForm: "My approach is straightforward: remove the cancer completely and safely, and be honest about what surgery can and cannot do. Where a keyhole or robotic approach can match the result of open surgery, I offer it; where it cannot, I say so. Major decisions are made at a multidisciplinary tumour board rather than by one doctor alone. I consult in English, Tamil, Hindi, Telugu and Kannada, and see patients from across Tamil Nadu, neighbouring states and overseas. A first opinion on WhatsApp video is available for patients who would otherwise need to travel before knowing their options.",
 socialLinks: [
  { platform: 'facebook', url: 'https://www.facebook.com/dr.varadharajan/' },
  { platform: 'linkedin', url: 'https://www.linkedin.com/in/dr-varadharajan-vijayakumar-9b205224/' },
  { platform: 'instagram', url: 'https://www.instagram.com/answers.to.cancer?utm_source=qr&igsh=MXI1ZHhlZndtcHZoZg%3D%3D' },
 ],
 specializations: [],
 services: [],
 doctorStats: [],
 reviews: [],
 updates: [],
 faqs: [],
 galleryImages: [],
};