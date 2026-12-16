import { ImageResponse } from 'next/og';

export const alt = 'Halfday: stop undercharging. The day rate app for freelancers.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

async function loadFont() {
  try {
    // Google serves TTF to a plain request; Satori can't read WOFF2.
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700')).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const font = await loadFont();
  const head = font ? 'Head' : 'sans-serif';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F2F2F2', padding: 64, fontFamily: head }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 44, color: '#000' }}>HALFDAY</div>
          <div style={{ display: 'flex', background: '#FF2ED1', color: '#000', fontSize: 30, padding: '12px 26px', borderRadius: 999, transform: 'rotate(6deg)' }}>NOBODY BILLS 52 WEEKS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 136, lineHeight: 0.9, color: '#000', letterSpacing: -3 }}>
          <div>STOP</div>
          <div>UNDERCHARGING.</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 34, color: '#000', fontFamily: 'sans-serif' }}>The day rate app for freelancers.</div>
          <div style={{ display: 'flex', background: '#000', color: '#F0ECE3', fontSize: 72, padding: '6px 22px', borderRadius: 10 }}>$538/day</div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: 'Head', data: font, weight: 700, style: 'normal' }] : [] }
  );
}
