import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import { getPost, formatDate } from '@/lib/posts';
import { JsonLd, pageMeta, siteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Post not found' };
  return pageMeta({
    title: post.title,
    description: post.excerpt || 'From the Halfday journal.',
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
  });
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <article className="band">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt || undefined,
        datePublished: post.publishedAt,
        url: `${siteUrl}/blog/${post.slug}`,
        image: `${siteUrl}/opengraph-image`,
        author: { '@type': 'Organization', name: 'Halfday', url: siteUrl },
        publisher: { '@type': 'Organization', name: 'Halfday', url: siteUrl },
      }} />
      <div className="wrap">
        <a className="back" href="/blog">← All posts</a>
        <p className="date mono" style={{ color: 'var(--mute)' }}>{formatDate(post.publishedAt)}</p>
        <h1 className="page-h" style={{ marginTop: 12 }}>{post.title}</h1>
        {post.excerpt && <p className="page-lead">{post.excerpt}</p>}
        <div className="doc" style={{ marginTop: 40 }}>
          {post.body ? <PortableText value={post.body} /> : post.text?.map((t, i) => <p key={i}>{t}</p>)}
          <p className="note-box">Work out yours: <a href="/#calculator">open the calculator</a>.</p>
        </div>
      </div>
    </article>
  );
}
