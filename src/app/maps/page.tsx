"use client";

import { useState } from 'react';
import Link from 'next/link';

const views = [
  { name: 'All locations', bounds: '72.78%2C33.48%2C73.20%2C33.82', note: 'A regional view of Islamabad and the surrounding focus areas.' },
  { name: 'Faisal Hills', bounds: '72.84%2C33.70%2C72.94%2C33.78', note: 'A closer, approximate map view of the Faisal Hills area.' },
  { name: 'Multi Gardens (B-17)', bounds: '72.88%2C33.63%2C72.99%2C33.72', note: 'A closer, approximate map view of Multi Gardens, including B-17.' },
  { name: 'Faisal Margalla City', bounds: '72.94%2C33.65%2C73.05%2C33.75', note: 'A closer, approximate map view of Faisal Margalla City.' },
  { name: 'Shared location pin', bounds: '72.78%2C33.68%2C72.83%2C33.73', note: 'A location pin added from coordinates shared with Monarch Marketing. The specific area or property name has not yet been confirmed.' },
];

const sharedPin = { latitude: 33.7017503, longitude: 72.8031296 };

export default function MapsPage() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  const marker = selected === 4 ? '&marker=' + sharedPin.latitude + '%2C' + sharedPin.longitude : '';
  const mapUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=' + view.bounds + '&layer=mapnik' + marker;
  const largerMapUrl = selected === 4
    ? 'https://www.openstreetmap.org/?mlat=' + sharedPin.latitude + '&mlon=' + sharedPin.longitude + '#map=16/' + sharedPin.latitude + '/' + sharedPin.longitude
    : 'https://www.openstreetmap.org/?#map=12/' + (selected === 1 ? '33.74/72.89' : selected === 2 ? '33.675/72.935' : selected === 3 ? '33.70/72.995' : '33.65/72.99');

  const areas = [
    ['Faisal Hills', '/locations/faisal-hills', 'Explore the Faisal Hills area guide.'],
    ['Multi Gardens (including B-17)', '/locations/multi-gardens', 'Explore Multi Gardens and B-17.'],
    ['Faisal Margalla City', '/locations/faisal-margalla-city', 'Explore the Faisal Margalla City area guide.'],
  ];

  return (
    <main style={{ background: '#f5f3ee', minHeight: '80vh', overflowX: 'clip' }}>
      <section style={{ position: 'relative', minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center', backgroundImage: "linear-gradient(90deg, rgba(13,27,40,.86) 0%, rgba(20,37,53,.58) 58%, rgba(20,37,53,.18) 100%), url('https://images.unsplash.com/photo-1772536888848-c0e7f0f6cf39?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=85&w=2400')", backgroundSize: 'cover', backgroundPosition: 'center 48%', padding: '74px 0 88px' }}>
        <div className="container" style={{ width: '100%', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="eyebrow" style={{ color: '#d5e2eb', letterSpacing: '.18em', textAlign: 'center' }}>MONARCH MARKETING · MAP EXPERIENCE</div>
          <h1 className="serif" style={{ maxWidth: 800, fontSize: 'clamp(42px,6vw,72px)', lineHeight: 1.04, fontWeight: 500, margin: '18px auto' }}>Step into the map.</h1>
          <p style={{ maxWidth: 600, color: '#f0f3f5', fontSize: 15, lineHeight: 1.85, margin: '0 auto' }}>Explore the communities around Islamabad and move between locations in one connected map experience.</p>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(13,27,40,.38), transparent 48%)', pointerEvents: 'none' }} />
      </section>

      <section style={{ padding: '34px 0 0' }}>
        <div className="container" style={{ width: '100%', paddingBottom: 24, textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 12, textAlign: 'center' }}>
            <div>
              <div className="eyebrow">EXPLORE THE REGION</div>
              <h2 className="serif" style={{ color: '#26394f', fontSize: 'clamp(27px,3vw,38px)', fontWeight: 500, margin: '8px 0 0' }}>{view.name}</h2>
              <p style={{ color: '#65727e', fontSize: 13, lineHeight: 1.7, margin: '6px 0 0' }}>{view.note}</p>
            </div>
            <a href={largerMapUrl} target="_blank" rel="noreferrer" style={{ color: '#26394f', fontSize: 13, fontWeight: 700, textDecoration: 'none', paddingBottom: 4 }}>Open larger map ↗</a>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 9, flexWrap: 'wrap', marginTop: 22 }} aria-label="Choose map area">
            {views.map((item, index) => (
              <button key={item.name} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}
                style={{ border: selected === index ? '1px solid #26394f' : '1px solid #d8d8d2', background: selected === index ? '#26394f' : '#fff', color: selected === index ? '#fff' : '#26394f', padding: '11px 16px', borderRadius: 999, fontSize: 12, lineHeight: 1.4, cursor: 'pointer', whiteSpace: 'normal', textAlign: 'center' }}>
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '18px clamp(12px, 3vw, 42px) 0', background: 'linear-gradient(180deg, #f5f3ee 0%, #eeece6 100%)' }}>
          <div style={{ width: '100%', maxWidth: 1600, margin: '0 auto', overflow: 'hidden', borderRadius: 22, background: '#e7e8e4', border: '1px solid rgba(38,57,79,.12)', boxShadow: '0 18px 48px rgba(38,57,79,.10)' }}>
            <iframe key={selected} title={'OpenStreetMap: ' + view.name} src={mapUrl} style={{ display: 'block', width: '100%', height: 'clamp(500px, 74vh, 880px)', minHeight: 500, border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div style={{ padding: '14px 20px 16px', background: '#fff' }}>
              <p style={{ color: '#65727e', fontSize: 11, lineHeight: 1.7, margin: '0 auto', textAlign: 'center', maxWidth: 900 }}>
                {selected === 4 ? 'Coordinates: 33.7017503, 72.8031296. The specific area or property name has not yet been confirmed.' : 'Map views are indicative only; they do not show verified property pins or confirm boundaries, access, availability or approvals.'}
                {' '}© OpenStreetMap contributors.
              </p>
            </div>
          </div>
        </div>

        <div className="container" style={{ paddingTop: 42, paddingBottom: 76 }}>
          <div className="eyebrow" style={{ textAlign: 'center' }}>EXPLORE AREA GUIDES</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, marginTop: 16 }}>
            {areas.map(([name, href, description]) => (
              <Link key={href} href={href} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10, minWidth: 0, minHeight: 126, boxSizing: 'border-box', background: '#fff', border: '1px solid #e5e2dc', padding: '22px 24px', color: '#26394f', textDecoration: 'none', overflowWrap: 'anywhere' }}>
                <strong style={{ display: 'block', fontSize: 15, lineHeight: 1.45 }}>{name}</strong>
                <span style={{ fontSize: 12, color: '#65727e', lineHeight: 1.6 }}>{description}</span>
                <span style={{ fontSize: 12, color: '#6885a0', fontWeight: 700, marginTop: 'auto' }}>View area guide ↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
