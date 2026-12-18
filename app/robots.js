import { siteUrl as base } from '@/lib/seo';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/studio' },
    sitemap: `${base}/sitemap.xml`,
  };
}
