const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://halfday.nelsonpina.workers.dev';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/studio' },
    sitemap: `${base}/sitemap.xml`,
  };
}
