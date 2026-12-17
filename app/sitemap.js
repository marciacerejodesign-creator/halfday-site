import { getPosts } from '@/lib/posts';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://halfday.nelsonpina.workers.dev';
export const dynamic = 'force-dynamic';

export default async function sitemap() {
  let posts = [];
  try { posts = await getPosts(); } catch {}
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    ...posts.map(p => ({ url: `${base}/blog/${p.slug}`, lastModified: p.publishedAt, priority: 0.6 })),
  ];
}
