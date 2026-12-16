import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion, sanityReady } from '@/sanity/env';

const client = sanityReady ? createClient({ projectId, dataset, apiVersion, useCdn: false }) : null;

const FIELDS = '_id, title, "slug": slug.current, publishedAt, excerpt';

// Shown until Sanity is connected, so the blog never looks empty.
const SAMPLE = [
  {
    _id: 'sample-1',
    title: 'Nobody bills 52 weeks',
    slug: 'nobody-bills-52-weeks',
    publishedAt: '2026-12-01T09:00:00Z',
    excerpt: 'Holidays, sick days, admin, the week between projects. Why your rate has to cover them.',
    body: null,
    text: [
      'Most freelancers work out a rate by dividing what they want to earn by 52 weeks. Then the year happens.',
      'Take six weeks off and bill four days a week, and you have 184 billable days, not 260. Your rate has to cover the gap.',
    ],
  },
];

export async function getPosts() {
  if (!client) return SAMPLE;
  return client.fetch(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${FIELDS} }`);
}

export async function getPost(slug) {
  if (!client) return SAMPLE.find(p => p.slug === slug) || null;
  return client.fetch(`*[_type == "post" && slug.current == $slug][0] { ${FIELDS}, body }`, { slug });
}

export const formatDate = iso =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
