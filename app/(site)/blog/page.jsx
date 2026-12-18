import { getPosts, formatDate } from '@/lib/posts';
import { sanityReady } from '@/sanity/env';
import { pageMeta } from '@/lib/seo';

// Always fetch fresh, so a post published in /studio shows up straight away.
export const dynamic = 'force-dynamic';

export const metadata = pageMeta({
  title: 'Blog: freelance pricing and day rates',
  description: 'Notes on freelance pricing, day rates, hidden costs and quoting without flinching. Short reads from Halfday, the day rate calculator.',
  path: '/blog',
});

export default async function Blog() {
  const posts = await getPosts();
  return (
    <section className="band">
      <div className="wrap">
        <h1 className="page-h">The journal.</h1>
        <p className="page-lead">Notes on pricing, day rates and getting paid properly.</p>
        {posts.length === 0 ? (
          <p className="note-box">No posts yet. Publish one in the Studio.</p>
        ) : (
          <div className="posts">
            {posts.map(p => (
              <a className="post-row" key={p._id} href={`/blog/${p.slug}`}>
                <span className="date">{formatDate(p.publishedAt)}</span>
                <div><h2>{p.title}</h2>{p.excerpt && <p>{p.excerpt}</p>}</div>
                <span className="go" aria-hidden="true">Read →</span>
              </a>
            ))}
          </div>
        )}
        {!sanityReady && <p className="note-box">Sample post. Connect Sanity (see README) to publish real ones from /studio.</p>}
      </div>
    </section>
  );
}
