import { sanityReady } from '@/sanity/env';
import StudioLoader from './StudioLoader';

export const metadata = { title: 'Studio', robots: { index: false, follow: false } };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function StudioPage() {
  if (!sanityReady) {
    return (
      <main className="band">
        <div className="wrap doc">
          <h1 className="page-h">Studio.</h1>
          <p className="page-lead">Sanity isn&apos;t connected yet. Add NEXT_PUBLIC_SANITY_PROJECT_ID to .env.local (see README), then reload.</p>
        </div>
      </main>
    );
  }
  return <div style={{ height: '100vh' }}><StudioLoader /></div>;
}
