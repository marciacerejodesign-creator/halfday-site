'use client';
import dynamic from 'next/dynamic';

// Loaded in the browser only, so the Studio never ends up in the server bundle
// (Cloudflare Workers have a size limit).
const Studio = dynamic(() => import('./Studio'), { ssr: false, loading: () => <p style={{ padding: 32 }}>Loading Studio…</p> });

export default function StudioLoader() {
  return <Studio />;
}
