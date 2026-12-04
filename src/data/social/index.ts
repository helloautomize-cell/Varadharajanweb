import instagramData from './instagram.json';
import youtubeData from './youtube.json';

/**
 * Social content collected from public profiles on 2026-12-03.
 *
 * Instagram: https://www.instagram.com/surgoncologist (the doctor's own account).
 * YouTube: https://www.youtube.com/@IswaryaHospitalOMRChennai (the HOSPITAL's channel,
 * not the doctor's). Only videos that feature Dr. Varadharajan or cover a treatment
 * he performs are listed, and the UI always labels them as the hospital's channel.
 *
 * Captions are the original text, whitespace collapsed and cut to ~200 characters.
 * To add a post: add it to instagram.json, save its cover as
 * public/images/social/ig-<shortcode>.webp (480px wide), then list its id below.
 */

export interface InstagramPost {
 id: string;
 url: string;
 type: string;
 postedAt: string;
 excerpt: string;
 image: string;
 category: InstagramCategory;
 language: 'en' | 'ta';
}

export type InstagramCategory =
 | 'breast'
 | 'awareness'
 | 'academic'
 | 'head-neck'
 | 'lung'
 | 'sarcoma'
 | 'gi'
 | 'gynae'
 | 'surgery';

export const CATEGORY_LABELS: Record<InstagramCategory, string> = {
 breast: 'Breast cancer',
 awareness: 'Cancer awareness',
 academic: 'Conferences & teaching',
 'head-neck': 'Head & neck',
 lung: 'Lung & chest',
 sarcoma: 'Sarcoma',
 gi: 'GI & peritoneal',
 gynae: 'Gynaecological',
 surgery: 'Surgery',
};

export interface YouTubeVideo {
 id: string;
 url: string;
 type: string;
 title: string;
 publishedAt: string | null;
 duration: string | null;
 channel: string;
 featuresDoctor: boolean;
 description: string | null;
}

export const INSTAGRAM_PROFILE = {
 handle: 'surgoncologist',
 url: 'https://www.instagram.com/surgoncologist/',
};

export const HOSPITAL_YOUTUBE = {
 name: 'Iswarya Hospital OMR Chennai',
 url: 'https://www.youtube.com/@IswaryaHospitalOMRChennai',
};

const instagram = new Map((instagramData as InstagramPost[]).map((p) => [p.id, p]));
const youtube = new Map((youtubeData as YouTubeVideo[]).map((v) => [v.id, v]));

export const allInstagramPosts = instagramData as InstagramPost[];

export function getInstagramPosts(ids: string[]): InstagramPost[] {
 return ids.map((id) => instagram.get(id)).filter((p): p is InstagramPost => Boolean(p));
}

export function getVideos(ids: string[]): YouTubeVideo[] {
 return ids.map((id) => youtube.get(id)).filter((v): v is YouTubeVideo => Boolean(v));
}

/** Home page teaser: one row. */
export const homeInstagram = ['DbUbgG8TgCL', 'DaaDfkpzNos', 'DewV0SoFa1I', 'DfqhEzBC03X'];

/** /watch-and-learn: videos in which Dr. Varadharajan appears, featured first. */
export const doctorVideos = [
 '8tF8ImgXjBo',
 'p40SASkSxsg',
 'YGj_LsrazjA',
 'AO8RjQiKl6g',
 'jCkym_mbXY8',
 'FDpyrlgc6-U',
];

/** /watch-and-learn: treatment-related videos from the hospital channel (not of the doctor). */
export const hospitalVideos = [
 'rqkS7rmfIIU',
 'rd8GwUuprjI',
 'i9x8mau2kGY',
 'Y6CPr4I4n0U',
 'r40mrX_v4nE',
 'z1lGbvJyKac',
];

export const WATCH_PAGE_PATH = '/watch-and-learn';

/** Per treatment page (keys are slugs from allTreatments in config/site.ts). */
export const treatmentSocial: Record<string, { instagram: string[]; youtube: string[] }> = {
 'surgical-oncology': {
  instagram: ['DZ0Br6hTctH', 'DewV0SoFa1I', 'DfqhEzBC03X', 'DbUbgG8TgCL', 'DfccNg7zLGC', 'Db8M1XmAuUb'],
  youtube: ['8tF8ImgXjBo', 'p40SASkSxsg', 'YGj_LsrazjA'],
 },
 'breast-cancer-surgeries': {
  instagram: ['DgMyZRdTOzs', 'DeCeHpWzbmD', 'DeE6lYhTYfS', 'DecNW9fz1pu', 'DfXEF4gjT_P', 'DeAIAEyT7ao'],
  youtube: ['AO8RjQiKl6g', 'rqkS7rmfIIU'],
 },
 'breast-oncoplasty': {
  instagram: ['DeQYrX4huYf', 'DeE6lYhTYfS', 'DgMyZRdTOzs'],
  youtube: [],
 },
 'benign-breast-condition-surgery': {
  instagram: ['DeAIAEyT7ao', 'DeAF5T5zFTm', 'DeCeHpWzbmD'],
  youtube: ['rd8GwUuprjI'],
 },
 'gi-oncology': {
  instagram: ['Dbydq6xTFKA', 'Df6razBk2J3', 'DZ0Br6hTctH'],
  youtube: [],
 },
 hipec: {
  instagram: ['DZ0Br6hTctH'],
  youtube: [],
 },
 'laparoscopic-robotic-gi-surgery': {
  instagram: ['Dbydq6xTFKA', 'DZ0Br6hTctH'],
  youtube: [],
 },
 'retroperitoneal-tumor-surgery': {
  instagram: ['DaaDfkpzNos', 'DfwGdGpEwqv', 'Dfv-TsGzy73'],
  youtube: [],
 },
 'minimal-access-surgery': {
  instagram: ['Dbydq6xTFKA', 'DZ0Br6hTctH'],
  youtube: [],
 },
 'gynaecological-malignancies': {
  instagram: ['DZ0Br6hTctH'],
  youtube: ['r40mrX_v4nE', 'z1lGbvJyKac', 'TrmAJ4fJVRA'],
 },
 'thoracic-cancer': {
  instagram: ['DbfKHxHipHS', 'DZ0Br6hTctH'],
  youtube: [],
 },
 'vats-lobectomy': {
  instagram: ['DbfKHxHipHS', 'DZ0Br6hTctH'],
  youtube: [],
 },
 'head-and-neck-cancer': {
  instagram: ['DgAGQ3wlF77', 'Dc_XEJ7E_Iu'],
  youtube: ['i9x8mau2kGY', 'Y6CPr4I4n0U'],
 },
 'complex-head-neck-resection': {
  instagram: ['Dc_XEJ7E_Iu', 'DgAGQ3wlF77'],
  youtube: ['i9x8mau2kGY'],
 },
};
