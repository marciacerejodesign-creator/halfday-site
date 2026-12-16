'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const LINKS = [
  ['/#calculator', 'Calculator'],
  ['/#how', 'How it works'],
  ['/#quote', 'Check a quote'],
  ['/#pricing', 'Pricing'],
  ['/#faq', 'FAQ'],
  ['/blog', 'Blog'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === '/';
  const year = new Date().getFullYear();

  // close the menu on Escape and whenever the page changes
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="chrome">
      <nav className="menubar" aria-label="Sections">
        <div className="wrap">
          <a href="/#calculator">Sheet</a>
          <a href="/#how">Ledger</a>
          <a href="/#quote">Invoice</a>
          <a href="/#pricing">Pricing</a>
          <a href="/blog">Journal</a>
          <a href="/#faq">Help</a>
          <span className="r" suppressHydrationWarning>FY {year} · Autosaved</span>
        </div>
      </nav>
      <nav className="main" aria-label="Main">
        <div className="wrap">
          <a className="logo" href="/">HALFDAY</a>
          <ul>
            {LINKS.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          {onHome && (
            <div className="cells cur" role="group" aria-label="Currency">
              <button type="button" data-c="USD" aria-pressed="true">USD</button>
              <button type="button" data-c="EUR" aria-pressed="false">EUR</button>
            </div>
          )}
          <a className="btn" href="/#calculator" data-go="">Find my rate</a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            <span />
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className={`mobile-menu${open ? ' open' : ''}`}>
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <a className="btn" href="/#calculator" onClick={() => setOpen(false)}>Find my rate</a>
      </div>
    </header>
  );
}
