import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Privacy policy',
  description: 'How Halfday handles your numbers: the calculator runs in your browser and nothing you type is sent to us.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <section className="band">
      <div className="wrap">
        <h1 className="page-h">Privacy.</h1>
        <p className="page-lead">Short version: your numbers stay in your browser. We never see them.</p>
        <div className="doc">
          <h2>What we keep</h2>
          <p>The calculator runs on your device. What you type is saved in your own browser (local storage) so it is still there next time. It is never sent to Halfday.</p>
          <p>If you press Save this receipt, that one rate is saved in your browser too. Clear your browser data and it is gone.</p>
          <h2>The blog</h2>
          <p>Journal posts are stored with Sanity, our content system. Reading a post loads it from Sanity. Nothing you type in the calculator goes there.</p>
          <h2>What we don&apos;t do</h2>
          <ul>
            <li>No account needed for the calculator.</li>
            <li>No selling your data. We don&apos;t have it.</li>
            <li>No ad trackers.</li>
          </ul>
          <h2>Pro accounts</h2>
          <p>When Pro launches you will need an account to keep rates per client. We will keep your email and your saved rates, and nothing else. Payments go through our payment provider, not us.</p>
          <h2>Questions</h2>
          <p>Email us at hello@halfday.app. A real person answers.</p>
          <p className="note-box">Placeholder policy for the launch site. Last updated December 2026. Not legal advice. Halfday is a calculator, not your accountant.</p>
        </div>
      </div>
    </section>
  );
}
