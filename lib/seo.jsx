export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://halfday.nelsonpina.workers.dev';

const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Stop undercharging. Halfday, the day rate app for freelancers.' };

// Next replaces openGraph and twitter whole, not field by field, so every page
// that sets its own has to repeat the image.
export function pageMeta({ title, socialTitle = title, description, path, type = 'website', publishedTime }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type, siteName: 'Halfday', locale: 'en_US', title: socialTitle, description, url: path, images: [image],
      ...(publishedTime && { publishedTime }),
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  };
}

// Escape "<" so CMS text can't close the script tag.
export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
