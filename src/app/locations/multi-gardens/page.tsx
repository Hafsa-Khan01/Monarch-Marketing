import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Multi Gardens | Monarch Marketing',
  description: 'Explore the Multi Gardens location guide and enquire about verified property opportunities with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(https://primarcstudio.com/wp-content/uploads/2026/03/10-Marla-Designer-House-Entrance-View.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / LOCATION 03</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Multi Gardens</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Tell us what you are looking for in Multi Gardens, including B-17, and request details about specific opportunities.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Ask about this location <span>↗</span></Link>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">LOCATION GUIDE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Explore Multi Gardens, including B-17.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>When exploring Multi Gardens, including B-17, compare the exact sector or block, plot setting and access rather than relying on a broad location label. Think about the way you plan to use the property, visit the surrounding streets and request current documents and development information for the specific option you are considering.</p>
            <Link href="/contact" className="btn btn-primary">Request location details <span>↗</span></Link>
          </div>
          <div style={{ minHeight: 340, background: 'linear-gradient(135deg,#dfe6eb,#aebdca)' }} />
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">PLAN YOUR PROPERTY SEARCH</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 36, fontWeight: 500 }}>Four checks for a considered Multi Gardens search</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 25 }}>
            {[
              ['Block & surroundings', 'Confirm the exact block and look carefully at the immediate surroundings.'],
              ['Plot orientation', 'Check dimensions, position, access and the way the plot meets the street.'],
              ['Services & access', 'Ask for current information about access and relevant services.'],
              ['Independent verification', 'Have ownership, approvals and transfer requirements checked independently.'],
            ].map(([title, copy], i) => (
              <article key={title} className="card" style={{ padding: 22 }}>
                <div className="eyebrow">0{i + 1}</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 22, fontWeight: 500 }}>{title}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.75 }}>{copy}</p>
              </article>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 20 }}>Images are illustrative and do not represent specific plots or listings. Prices, inventory, approvals, amenities, development status and documentation must be verified with the relevant parties.</p>
          <p className="muted" style={{ fontSize: 10, lineHeight: 1.6 }}>Hero image credit: <a href="https://primarcstudio.com/projects/10-marla-contemporary-house-design-b17-multigardens-islamabad/" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>Primarc Studio — AM House 03, B-17</a>. This is a project design image, not a Monarch listing.</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginTop: 30 }}>
            <Link href="/properties" style={{ color: 'var(--navy)', fontSize: 13, fontWeight: 700 }}>← Back to properties</Link>
            <Link href="/locations/faisal-hills" style={{ color: 'var(--navy)', fontSize: 13 }}>Faisal Hills</Link>
            <Link href="/locations/b-17" style={{ color: 'var(--navy)', fontSize: 13 }}>B-17 Islamabad</Link>
            <Link href="/locations/multi-gardens" style={{ color: 'var(--navy)', fontSize: 13 }}>Multi Gardens</Link>
          </div>
        </div>
      </section>
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
