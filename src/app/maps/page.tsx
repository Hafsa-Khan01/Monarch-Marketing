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
  return (
    <main style={{ background: '#f5f3ee', minHeight: '80vh' }}>
      <section style={{ background: 'linear-gradient(110deg,rgba(18,34,49,.95),rgba(38,57,79,.78))', color: '#fff', padding: '76px 0 58px' }}>
        <div className="container">
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING · LOCATION MAPS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(40px,6vw,66px)', lineHeight: 1.08, fontWeight: 500, margin: '16px 0' }}>Explore our locations.</h1>
          <p style={{ maxWidth: 650, color: '#edf0f2', fontSize: 14, lineHeight: 1.85, margin: 0 }}>Find the areas Monarch focuses on in one central place. Choose a community to move the map view.</p>
        </div>
      </section>
      <section className="container" style={{ paddingTop: 34, paddingBottom: 80 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }} aria-label="Choose map area">
          {views.map((item, index) => (
            <button key={item.name} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}
              style={{ border: selected === index ? '1px solid #26394f' : '1px solid #d8d8d2', background: selected === index ? '#26394f' : '#fff', color: selected === index ? '#fff' : '#26394f', padding: '11px 16px', borderRadius: 2, fontSize: 12, cursor: 'pointer' }}>
              {item.name}
            </button>
          ))}
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e1db', padding: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '8px 7px 14px' }}>
            <div><div className="eyebrow">CENTRAL MAP</div><h2 className="serif" style={{ color: '#26394f', fontSize: 27, fontWeight: 500, margin: '5px 0 0' }}>{view.name}</h2></div>
            <a href={largerMapUrl} target="_blank" rel="noreferrer" style={{ color: '#26394f', fontSize: 12, fontWeight: 700 }}>Open larger map ↗</a>
          </div>
          <iframe key={selected} title={'OpenStreetMap: ' + view.name} src={mapUrl} style={{ display: 'block', width: '100%', height: 'min(68vh,680px)', minHeight: 380, border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <p style={{ color: '#65727e', fontSize: 11, lineHeight: 1.7, margin: '12px 7px 5px' }}>{view.note} {selected === 4 ? 'Coordinates: 33.7017503, 72.8031296.' : 'Map views are indicative only; they do not show verified property pins or confirm boundaries, access, availability or approvals.'} OpenStreetMap contributors.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14, marginTop: 24 }}>
          {[
            ['Faisal Hills', '/locations/faisal-hills'],
            ['Multi Gardens (including B-17)', '/locations/multi-gardens'],
            ['Faisal Margalla City', '/locations/faisal-margalla-city'],
          ].map(([name, href]) => <Link key={href} href={href} style={{ background: '#fff', border: '1px solid #e5e2dc', padding: 19, color: '#26394f', textDecoration: 'none' }}><strong style={{ display: 'block', fontSize: 14, marginBottom: 7 }}>{name}</strong><span style={{ fontSize: 11, color: '#6885a0' }}>View area guide ↗</span></Link>)}
        </div>
      </section>
    </main>
  );
}
