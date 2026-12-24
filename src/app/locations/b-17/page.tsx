import Link from 'next/link';

export const metadata = {
  title: 'B-17 within Multi Gardens | Monarch Marketing',
  description: 'B-17 is included within the Multi Gardens location guide on Monarch Marketing.',
};

export default function B17LocationPage() {
  return (
    <main className="location-page">
      <section className="section" style={{ background: 'var(--ivory)', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="eyebrow">AREA GUIDE / MULTI GARDENS</div>
          <h1 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(38px,5vw,58px)', fontWeight: 500 }}>B-17 · Multi Gardens</h1>
          <p className="muted" style={{ lineHeight: 1.9, fontSize: 15 }}>B-17 is now covered within the Multi Gardens area guide. Visit the updated guide for location information and practical checks before choosing a property.</p>
          <Link href="/locations/multi-gardens" className="btn btn-primary">Explore Multi Gardens <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
