import Link from 'next/link';

export const metadata = {
  title: 'Villas | Monarch Marketing',
  description: 'Discover Monarch Villas and explore the published information about its proposed installment plan.',
};

export default function VillasPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 480, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.84),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/home-signature-villa.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 100, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING / VILLAS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Monarch Villas in Islamabad</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Explore Monarch Villas and start a conversation about the home and details you would like to know.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Enquire about Monarch Villas <span>↗</span></Link>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">FEATURED VILLA PROJECT</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 42, fontWeight: 500, lineHeight: 1.15 }}>Explore the Monarch Villas Project</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Discover the Monarch Villas information currently shared by Monarch Marketing. For unit-specific availability, pricing, payment schedules, charges and possession details, request written confirmation before making a decision.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
              <Link href="/contact" className="btn btn-primary">Request details <span>↗</span></Link>
              <Link href="/blog/monarch-villas-easy-installment-plan/" className="btn btn-outline">Read the installment-plan article <span>↗</span></Link>
            </div>
          </div>
          <div role="img" aria-label="Contemporary villa exterior" style={{ minHeight: 330, background: 'linear-gradient(135deg,#dfe6eb,#aebdca),url(/Monarch-Marketing/videos/home-signature-villa.webp) center/cover' }} />
        </div>
      </section>
    </main>
  );
}
