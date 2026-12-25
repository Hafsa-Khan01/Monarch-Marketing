import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Faisal Margalla City | Monarch Marketing',
  description: 'Explore the Faisal Margalla City location guide with Monarch Marketing.',
};

export default function FaisalMargallaCityPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 480, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.82),rgba(20,35,50,.18)),url(https://img.magnific.com/free-photo/city-grass-with-blue-sky_1127-3488.jpg?semt=ais_hybrid&w=740&q=80) center 48%/cover' }}>
        <div className="container" style={{ paddingTop: 100, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING / LOCATION 03</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Faisal Margalla City</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Explore Faisal Margalla City and discuss the specific property details you would like to verify.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Ask about this location <span>↗</span></Link>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="eyebrow">LOCATION GUIDE</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Start with the exact property.</h2>
          <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Use the location as a starting point for your research. Before making a decision, confirm the exact block, street, plot or unit, current access, ownership records and any relevant approvals directly with the appropriate authorities and qualified professionals.</p>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7 }}>The photograph is a location reference, not a property listing or a representation of availability, approvals, amenities or development status. All details must be independently verified.</p>
          <Link href="/contact" className="btn btn-primary">Discuss Faisal Margalla City <span>↗</span></Link>
        </div>
      </section>
      <section className="section" style={{ background: "#fff" }}><div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}><Link href="/properties" style={{ color: "var(--navy)", fontSize: 13 }}>← Back to properties</Link><Link href="/locations/faisal-hills" style={{ color: "var(--navy)", fontSize: 13 }}>← Faisal Hills</Link><Link href="/locations/multi-gardens" style={{ color: "var(--navy)", fontSize: 13 }}>Multi Gardens (including B-17) →</Link></div></section>
      <AreaPropertyListings areaGroup="faisal-margalla-city" />
    </main>
  );
}
