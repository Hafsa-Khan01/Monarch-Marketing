import Link from 'next/link';

export const metadata = {
  title: 'Explore Properties | Monarch Marketing',
  description: 'Explore Monarch Marketing focus locations in Islamabad and request details about verified property opportunities.',
};

const areas = [
  { name: 'Faisal Hills', label: '01 / LOCATION', href: '/locations/faisal-hills', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=88', copy: 'Explore the area and ask about current, verified property opportunities.' },
  { name: 'B-17 Islamabad', label: '02 / LOCATION', href: '/locations/b-17', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=88', copy: 'Get in touch for location guidance and available property information.' },
  { name: 'Multi Gardens', label: '03 / LOCATION', href: '/locations/multi-gardens', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=88', copy: 'Discuss your requirements and request details for this focus area.' },
];

export default function Properties() {
  return (
    <main className="properties-page">
      <section style={{ position: 'relative', minHeight: 430, display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'linear-gradient(90deg,rgba(22,38,54,.88),rgba(22,38,54,.35)),url(https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=2000&q=90) center/cover', color: '#fff' }}>
        <div className="container" style={{ position: 'relative', paddingTop: 85, paddingBottom: 85 }}>
          <div className="eyebrow" style={{ color: '#e4d4b0' }}>PROPERTY COLLECTION · ISLAMABAD</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,68px)', fontWeight: 500, lineHeight: 1.08, maxWidth: 760, margin: '18px 0' }}>Find a place that<br /><em>feels like yours.</em></h1>
          <p style={{ color: '#edf0f2', lineHeight: 1.85, maxWidth: 590, fontSize: 15 }}>Explore the locations Monarch Marketing focuses on, then speak with the team about your property goals and current verified opportunities.</p>
          <Link href="/contact" className="btn home-light-btn" style={{ marginTop: 18 }}>Discuss your requirements <span>↗</span></Link>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">START WITH THE LOCATION</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap' }}>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 500, margin: '12px 0 0' }}>Explore our focus areas.</h2>
            <p className="muted" style={{ maxWidth: 390, lineHeight: 1.8, fontSize: 13, marginBottom: 4 }}>Choose an area to view its guide and send a focused enquiry. Listings will appear here once verified details are provided.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20, marginTop: 36 }}>
            {areas.map((area) => (
              <Link href={area.href} key={area.name} style={{ display: 'block', color: 'inherit', textDecoration: 'none', background: '#fff', border: '1px solid #e8e4dc', overflow: 'hidden' }}>
                <div style={{ height: 245, backgroundImage: `url("${area.image}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '23px 24px 25px' }}>
                  <div className="eyebrow">{area.label}</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 27, fontWeight: 500, margin: '10px 0' }}>{area.name}</h3>
                  <p className="muted" style={{ fontSize: 13, lineHeight: 1.75, minHeight: 48 }}>{area.copy}</p>
                  <span style={{ display: 'inline-block', marginTop: 12, color: 'var(--navy)', fontSize: 12, fontWeight: 700, borderBottom: '1px solid var(--gold)', paddingBottom: 6 }}>Explore location <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 22 }}>Images are illustrative and do not represent specific plots or listings. Inventory, prices, availability, approvals and development details must be confirmed directly before any decision.</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">A MORE PERSONAL SEARCH</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>The right property starts with the right questions.</h2>
            <p className="muted" style={{ lineHeight: 1.85, fontSize: 14 }}>Share your preferred area, property type, size and budget. Monarch can guide the conversation around your requirements and the information available.</p>
            <Link href="/contact" className="btn btn-primary">Send a property enquiry <span>↗</span></Link>
          </div>
          <div style={{ minHeight: 330, background: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85) center/cover' }} />
        </div>
      </section>
    </main>
  );
}
