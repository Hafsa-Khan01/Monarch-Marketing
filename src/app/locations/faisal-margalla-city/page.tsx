import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Faisal Margalla City | Monarch Marketing',
  description: 'Explore the Faisal Margalla City location guide with Monarch Marketing.',
};

export default function FaisalMargallaCityPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 480, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.82),rgba(20,35,50,.18)),url(https://primarcstudio.com/wp-content/uploads/2025/05/Contemporary-5-Marla-House-Exterior-with-Stone-Finish-in-Rawalpindi.webp) center 48%/cover' }}>
        <div className="container" style={{ paddingTop: 100, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING / LOCATION GUIDE</div>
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
          <p className="muted" style={{ fontSize: 10, lineHeight: 1.6 }}>Image credit: <a href="https://primarcstudio.com/projects/5-marla-modern-facade-house-886-faisal-margalla-city-rawalpindi/" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>Primarc Studio — House 886, Faisal Margalla City</a>.</p>
          <Link href="/contact" className="btn btn-primary">Discuss Faisal Margalla City <span>↗</span></Link>
        </div>
      </section>
      <AreaPropertyListings areaGroup="faisal-margalla-city" />
    </main>
  );
}
