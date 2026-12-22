import Link from 'next/link';

export const metadata = {
  title: 'B-17 Islamabad | Monarch Marketing',
  description: 'Explore the B-17 Islamabad location guide and enquire about verified property opportunities with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1900&q=88) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / LOCATION 02</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>B-17 Islamabad</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Start your B-17 property search with a focused conversation about your requirements and the information available.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Ask about this location <span>↗</span></Link>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">LOCATION GUIDE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>A B-17 search is strongest when it is specific.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>B-17 is a broad starting point, not a complete property description. Narrow your search to the relevant sector and street, then compare access, plot orientation, neighbouring activity and the paperwork for the exact property. A site visit and independent document review help turn a general area search into a more informed decision.</p>
            <Link href="/contact" className="btn btn-primary">Request location details <span>↗</span></Link>
          </div>
          <div style={{ minHeight: 340, background: 'url(https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=85) center/cover' }} />
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">PLAN YOUR PROPERTY SEARCH</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 36, fontWeight: 500 }}>Build a more useful B-17 shortlist</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 25 }}>
            {[
              ['Sector & street', 'Identify the exact sector, street and plot before comparing options.'],
              ['Plot details', 'Confirm dimensions, orientation, access and any site-specific considerations.'],
              ['Daily access', 'Check the routes and services that matter to your household.'],
              ['Records & transfer', 'Review ownership, transfer steps and outstanding dues with qualified help.'],
            ].map(([title, copy], i) => (
              <article key={title} className="card" style={{ padding: 22 }}>
                <div className="eyebrow">0{i + 1}</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 22, fontWeight: 500 }}>{title}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.75 }}>{copy}</p>
              </article>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 20 }}>Images are illustrative and do not represent specific plots or listings. Prices, inventory, approvals, amenities, development status and documentation must be verified with the relevant parties.</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginTop: 30 }}>
            <Link href="/properties" style={{ color: 'var(--navy)', fontSize: 13, fontWeight: 700 }}>← Back to properties</Link>
            <Link href="/locations/faisal-hills" style={{ color: 'var(--navy)', fontSize: 13 }}>Faisal Hills</Link>
            <Link href="/locations/b-17" style={{ color: 'var(--navy)', fontSize: 13 }}>B-17 Islamabad</Link>
            <Link href="/locations/multi-gardens" style={{ color: 'var(--navy)', fontSize: 13 }}>Multi Gardens</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
