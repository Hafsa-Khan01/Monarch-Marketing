import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Faisal Hills | Monarch Marketing',
  description: 'Explore the Faisal Hills location guide and enquire about verified property opportunities with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/faisal-hills-residential-home.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / LOCATION 01</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Faisal Hills</h1>
          <p style={{ maxWidth: 610, color: '#edf0f2', lineHeight: 1.85, fontSize: 15 }}>Explore your options in Faisal Hills and speak with Monarch about current, verified property opportunities.</p>
          <Link className="btn home-light-btn" href="/contact" style={{ marginTop: 18 }}>Ask about this location <span>↗</span></Link>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">LOCATION GUIDE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Start with the details that make a place feel right.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>A search in Faisal Hills should begin with the exact block and plot—not just the name of the community. Consider the route you would use each day, the position of the property, the surrounding streets and the documents that describe the specific plot. Ask for current details and have them independently checked before making a commitment.</p>
            <Link href="/contact" className="btn btn-primary">Request location details <span>↗</span></Link>
          </div>
          <div role="img" aria-label="Faisal Hills residential community" style={{ minHeight: 340, backgroundImage: 'url(/Monarch-Marketing/videos/faisal-hills-residential-home.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">PLAN YOUR PROPERTY SEARCH</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 36, fontWeight: 500 }}>A closer look at your Faisal Hills shortlist</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 25 }}>
            {[
              ['Block & plot position', 'Ask for the exact block, plot number, dimensions and position.'],
              ['Access & everyday routes', 'Consider the routes you use regularly and visit the specific street.'],
              ['Development information', 'Request current, plot-specific information from the relevant source.'],
              ['Ownership & transfer', 'Have ownership, transfer requirements and dues independently reviewed.'],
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
            <Link href="/locations/multi-gardens" style={{ color: 'var(--navy)', fontSize: 13 }}>Multi Gardens (including B-17) →</Link>
            <Link href="/locations/faisal-margalla-city" style={{ color: 'var(--navy)', fontSize: 13 }}>Faisal Margalla City →</Link>
          </div>
        </div>
      </section>
      <AreaPropertyListings areaGroup="faisal-hills" />
    </main>
  );
}
