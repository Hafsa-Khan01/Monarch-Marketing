import Link from 'next/link';

export const metadata = {
  title: 'Multi Gardens | Monarch Marketing',
  description: 'Explore the Multi Gardens location guide and enquire about verified property opportunities with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1900&q=88) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#C7D9E7' }}>MONARCH MARKETING / LOCATION 03</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Multi Gardens</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Tell us what you are looking for in Multi Gardens and request details about verified opportunities.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Ask about this location <span>↗</span></Link>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">LOCATION GUIDE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Make your next move with clear information.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Use this page to begin a conversation about the area, your preferred property type and the details you need before making a decision. Monarch can share current information once it has been verified and approved for publication.</p>
            <Link href="/contact" className="btn btn-primary">Request location details <span>↗</span></Link>
          </div>
          <div style={{ minHeight: 340, background: 'url(https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85) center/cover' }} />
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 28, alignItems: 'center' }}>
          <div><div className="eyebrow">FIND THE AREA</div><h2 className="serif" style={{ color: 'var(--navy)', fontSize: 34, fontWeight: 500 }}>Explore Multi Gardens B-17 on the map.</h2><p className="muted" style={{ lineHeight: 1.8, fontSize: 13 }}>Open the map to check the area and plan your route. Confirm the exact property pin and directions with our team before travelling.</p><a className="btn btn-primary" href="https://www.google.com/maps/search/?api=1&query=Multi%20Gardens%20B-17%2C%20Islamabad%2C%20Pakistan" target="_blank" rel="noreferrer">Open directions ↗</a></div>
          <div style={{ minHeight: 320, overflow: 'hidden', border: '1px solid #d9e0e6' }}><iframe title="Map of Multi Gardens B-17" src="https://maps.google.com/maps?q=Multi%20Gardens%20B-17%2C%20Islamabad%2C%20Pakistan&z=13&output=embed" width="100%" height="320" style={{ border: 0, display: 'block' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">PLAN YOUR PROPERTY SEARCH</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 36, fontWeight: 500 }}>What would you like to know?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 25 }}>
            {[
              ['Property type', 'Tell us whether you are considering a residential or commercial option.'],
              ['Size & budget', 'Share your preferred size range and approximate budget.'],
              ['Current availability', 'Ask for up-to-date listings and availability confirmation.'],
              ['Documentation', 'Request the relevant documents and details for independent review.'],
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
