import Link from 'next/link';

export const metadata = {
  title: 'Islamabad Property Locations | Monarch Marketing',
  description: 'Explore property location guides for Faisal Hills, B-17 and Multi Gardens, with practical checks to make before choosing a property.',
};

const locations = [
  {
    name: 'Faisal Hills',
    line: 'Explore the community, block by block',
    image: 'photo-1511818966892-d7d671e672a2',
    href: '/locations/faisal-hills',
    copy: 'Understand the specific block, plot position, access routes and surrounding development. Look at the individual property and its documents rather than relying on the society name alone.',
    prompts: ['Confirm the exact block, street and plot number.', 'Check current access and development at the property.', 'Independently verify ownership and transfer documents.'],
  },
  {
    name: 'B-17 Islamabad',
    line: 'Start with the sector and street',
    image: 'photo-1600047509807-ba8f99d2cdde',
    href: '/locations/b-17',
    copy: 'A useful search starts at street level. Compare the sector, plot dimensions, surroundings and present-day access before deciding whether a property meets your needs.',
    prompts: ['Confirm the sector, street and plot details.', 'Assess nearby facilities and access as they are today.', 'Verify title, ownership and transfer records.'],
  },
  {
    name: 'Multi Gardens',
    line: 'Compare the details that matter day to day',
    image: 'photo-1500382017468-9049fed747ef',
    href: '/locations/multi-gardens',
    copy: 'Explore the exact block, plot orientation, surrounding development and everyday accessibility. Assess each property on its own information and documentation.',
    prompts: ['Confirm the block and plot orientation.', 'Check services and access at the exact location.', 'Identify the independent checks needed before purchase.'],
  },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`;

export default function Locations() {
  return (
    <main className="locations-index-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: '76vh', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(15,29,43,.86),rgba(15,29,43,.48) 58%,rgba(15,29,43,.14)),url(${photo('photo-1449158743715-0a90ebb6d2d8')})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 100, paddingBottom: 90, position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>ISLAMABAD · LOCATION GUIDES</div>
          <h1 className="serif" style={{ fontSize: 'clamp(44px,7vw,82px)', fontWeight: 500, lineHeight: 1.04, maxWidth: 800, margin: '22px 0' }}>Find your place.<br /><em>Know the details.</em></h1>
          <p style={{ maxWidth: 600, color: 'rgba(255,255,255,.9)', fontSize: 15, lineHeight: 1.9 }}>Explore the Islamabad communities Monarch focuses on. Compare the area, then look closely at the exact block, street and property before making a decision.</p>
          <Link href="/contact" className="btn" style={{ marginTop: 28, background: '#fff', color: '#26394f', borderColor: '#fff' }}>Discuss a location ↗</Link>
        </div>
      </section>
      <section className="section" style={{ padding: '76px 0 90px', background: '#f5f3ee' }}>
        <div className="container">
          <div className="eyebrow">OUR FOCUS AREAS</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4vw,52px)', fontWeight: 500, maxWidth: 720, lineHeight: 1.14, margin: '14px 0 18px' }}>Start with the area. Then look closer.</h2>
          <p className="muted" style={{ maxWidth: 680, fontSize: 14, lineHeight: 1.9, marginBottom: 34 }}>These guides help you frame your research. They do not represent confirmed property inventory, approvals, facilities or future value. Verify the exact property and its documents independently.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 22 }}>
            {locations.map((location, index) => (
              <article key={location.name} style={{ background: '#fff', border: '1px solid #e5e2dc', display: 'flex', flexDirection: 'column' }}>
                <div role="img" aria-label={`${location.name} area guide`} style={{ height: 230, backgroundImage: `url(${photo(location.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: 25, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div className="eyebrow">0{index + 1} / LOCATION GUIDE</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 29, fontWeight: 500, margin: '9px 0 3px' }}>{location.name}</h3>
                  <p style={{ color: '#6885a0', fontSize: 11, letterSpacing: 1 }}>{location.line}</p>
                  <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: '14px 0' }}>{location.copy}</p>
                  <div style={{ borderTop: '1px solid #e8e5df', paddingTop: 14, marginTop: 'auto' }}>
                    <p style={{ color: 'var(--navy)', fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>KEY CHECKS</p>
                    <ul style={{ paddingLeft: 18, color: '#65727e', fontSize: 11, lineHeight: 1.9 }}>
                      {location.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                    </ul>
                    <Link href={location.href} className="btn btn-outline" style={{ marginTop: 14 }}>View {location.name} guide ↗</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#26394f', color: '#fff', padding: '64px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div><div className="eyebrow" style={{ color: '#c5d9e8' }}>YOUR PROPERTY SEARCH</div><h2 className="serif" style={{ fontSize: 'clamp(30px,4vw,44px)', fontWeight: 500, margin: '12px 0' }}>What matters most to you?</h2><p style={{ color: '#d8e0e6', fontSize: 13, lineHeight: 1.8, maxWidth: 560 }}>Tell us your preferred community, property type and priorities to start a focused conversation.</p></div>
          <Link href="/contact" className="btn" style={{ background: '#fff', color: '#26394f', borderColor: '#fff' }}>Discuss your requirements ↗</Link>
        </div>
      </section>
    </main>
  );
}
