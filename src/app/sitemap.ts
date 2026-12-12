import type { MetadataRoute } from 'next';
import { allTreatments, siteConfig } from '@/config/site';
import { posts, postDateModified, POSTS_LAST_MODIFIED } from '@/lib/blog';
import { answers } from '@/lib/answers';

const SITE_URL = siteConfig.url;
const LAST_MODIFIED = new Date(siteConfig.lastReviewed);

export default function sitemap(): MetadataRoute.Sitemap {
 return [
  {
   url: `${SITE_URL}/`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 1,
  },
  {
   url: `${SITE_URL}/specialities`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 0.8,
  },
  {
   url: `${SITE_URL}/patients-from-outside-chennai`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 0.7,
  },
  {
   url: `${SITE_URL}/watch-and-learn`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'weekly',
   priority: 0.7,
  },
  {
   url: `${SITE_URL}/book`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 0.9,
  },
  {
   url: `${SITE_URL}/about`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 0.8,
  },
  {
   url: `${SITE_URL}/contact`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly',
   priority: 0.8,
  },
  {
   url: `${SITE_URL}/editorial-policy`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.3,
  },
  {
   url: `${SITE_URL}/medical-disclaimer`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.3,
  },
  {
   url: `${SITE_URL}/patient-rights`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.3,
  },
  {
   url: `${SITE_URL}/appointments`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.3,
  },
  {
   url: `${SITE_URL}/accessibility`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.3,
  },
  ...allTreatments.map((treatment) => ({
   url: `${SITE_URL}/services/${treatment.slug}`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'monthly' as const,
   priority: 0.9,
  })),
  {
   url: `${SITE_URL}/blog`,
   lastModified: new Date(POSTS_LAST_MODIFIED),
   changeFrequency: 'weekly' as const,
   priority: 0.8,
  },
  ...posts.map((post) => ({
   url: `${SITE_URL}/blog/${post.slug}`,
   lastModified: new Date(postDateModified(post)),
   changeFrequency: 'monthly' as const,
   priority: post.type === 'pillar' ? 0.8 : 0.7,
  })),
  {
   url: `${SITE_URL}/answers`,
   lastModified: new Date(answers[answers.length - 1].datePublished),
   changeFrequency: 'weekly' as const,
   priority: 0.8,
  },
  ...answers.map((a) => ({
   url: `${SITE_URL}/answers/${a.slug}`,
   lastModified: new Date(a.datePublished),
   changeFrequency: 'monthly' as const,
   priority: 0.7,
  })),
  {
   url: `${SITE_URL}/privacy`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.5,
  },
  {
   url: `${SITE_URL}/terms`,
   lastModified: LAST_MODIFIED,
   changeFrequency: 'yearly',
   priority: 0.5,
  },
 ];
}
