import Ledger from '@/components/Ledger';
import { JsonLd, siteUrl } from '@/lib/seo';

// Keep in step with the FAQ and pricing in components/Ledger.jsx.
const faq = [
  ['Is this before tax?', 'Your take home is what you keep. Put your tax money in costs.'],
  ['I charge by project. Now what?', 'Check it against your day rate. A 10 day project is at least 10 day rates.'],
  ['Do I need an account?', 'No. The calculator works without one.'],
  ['Can I cancel Pro?', 'Any time. Two clicks. Your rates stay on Free.'],
  ['Are you my accountant?', 'No. But you should probably call yours.'],
];

const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Halfday',
      url: siteUrl,
      description: 'A day rate calculator for freelancers.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: [
        { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Pro, monthly', price: '8', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Pro, yearly', price: '80', priceCurrency: 'USD' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={data} />
      <Ledger />
    </>
  );
}
