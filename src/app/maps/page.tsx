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
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: "linear-gradient(90deg, rgba(13,27,40,.88) 0%, rgba(20,37,53,.66) 54%, rgba(20,37,53,.22) 100%), url('/Monarch-Marketing/videos/faisal-margalla-city.jpg')", backgroundSize: 'cover', backgroundPosition: 'center 48%', padding: '76px 0 70px' }}>
        <div className="container" style={{ width: '100%' }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING · LOCATION MAPS</div>
          <h1 className="serif" style={{ maxWidth: 760, fontSize: 'clamp(42px,6vw,68px)', lineHeight: 1.08, fontWeight: 500, margin: '16px 0' }}>Explore our locations.</h1>
          <p style={{ maxWidth: 610, color: '#f0f3f5', fontSize: 15, lineHeight: 1.9, margin: 0 }}>Discover the communities Monarch focuses on across Islamabad. Select an area below to explore its map view.</p>
        </div>
      </section>

      <section style={{ paddingTop: 38, paddingBottom: 76 }}>
        <div className="container" style={{ width: '100%' }}>
          <div className="eyebrow">CHOOSE AN AREA</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14, marginBottom: 24 }} aria-label="Choose map area">
            {views.map((item, index) => (
              <button key={item.name} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}
                style={{ border: selected === index ? '1px solid #26394f' : '1px solid #d8d8d2', background: selected === index ? '#26394f' : '#fff', color: selected === index ? '#fff' : '#26394f', padding: '12px 18px', borderRadius: 3, fontSize: 12, lineHeight: 1.4, cursor: 'pointer', whiteSpace: 'normal', textAlign: 'center' }}>
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ width: '100%', background: '#fff', borderTop: '1px solid #e2e1db', borderBottom: '1px solid #e2e1db' }}>
          <div className="container" style={{ paddingTop: 22, paddingBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div className="eyebrow">CENTRAL MAP</div>
              <h2 className="serif" style={{ color: '#26394f', fontSize: 'clamp(25px,3vw,34px)', fontWeight: 500, margin: '6px 0 0' }}>{view.name}</h2>
              <p style={{ color: '#65727e', fontSize: 13, lineHeight: 1.7, margin: '7px 0 0' }}>{view.note}</p>
            </div>
            <a href={largerMapUrl} target="_blank" rel="noreferrer" style={{ color: '#26394f', fontSize: 13, fontWeight: 700, textDecoration: 'none', paddingBottom: 4 }}>Open larger map ↗</a>
          </div>
          <iframe key={selected} title={'OpenStreetMap: ' + view.name} src={mapUrl} style={{ display: 'block', width: '100%', height: 'clamp(560px, 78vh, 900px)', minHeight: 560, border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="container" style={{ paddingTop: 12, paddingBottom: 18 }}>
            <p style={{ color: '#65727e', fontSize: 11, lineHeight: 1.7, margin: 0 }}>
              {selected === 4 ? 'Coordinates: 33.7017503, 72.8031296. The specific area or property name has not yet been confirmed.' : 'Map views are indicative only; they do not show verified property pins or confirm boundaries, access, availability or approvals.'}
              {' '}© OpenStreetMap contributors.
            </p>
          </div>
        </div>

        <div className="container" style={{ paddingTop: 34 }}>
          <div className="eyebrow">EXPLORE AREA GUIDES</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, marginTop: 16 }}>
            {areas.map(([name, href, description]) => (
              <Link key={href} href={href} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10, minWidth: 0, minHeight: 126, boxSizing: 'border-box', background: '#fff', border: '1px solid #e5e2dc', padding: '22px 24px', color: '#26394f', textDecoration: 'none', overflowWrap: 'anywhere' }}>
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
