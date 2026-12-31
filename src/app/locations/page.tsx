import Link from 'next/link';

export const metadata = {
  title: 'Islamabad Property Locations | Monarch Marketing',
  description: 'Explore property location guides for Faisal Hills, Multi Gardens (including B-17) and Faisal Margalla City.',
};

const locations = [
  { name: 'Faisal Hills', line: 'Explore the community, block by block', image: 'photo-1511818966892-d7d671e672a2', href: '/locations/faisal-hills', copy: 'Understand the specific block, plot position, access routes and surrounding development. Look at the individual property and its documents rather than relying on the society name alone.', prompts: ['Confirm the exact block, street and plot number.', 'Check current access and development at the property.', 'Independently verify ownership and transfer documents.'] },
  { name: 'Multi Gardens', line: 'Including B-17', image: 'photo-1500382017468-9049fed747ef', href: '/locations/multi-gardens', copy: 'Explore Multi Gardens, including B-17, by comparing the exact sector or block, plot orientation, surrounding development and everyday accessibility. Assess each property on its own information and documentation.', prompts: ['Confirm the exact sector, block, street and plot details.', 'Check services and access at the exact location.', 'Identify the independent checks needed before purchase.'] },
  { name: 'Faisal Margalla City', line: 'Explore the community and exact property', image: 'photo-1511818966892-d7d671e672a2', href: '/locations/faisal-margalla-city', copy: 'Use the location as a starting point, then verify the exact block, street, plot or unit, current access and documentation for the property you are considering.', prompts: ['Confirm the exact block, street and plot or unit.', 'Check current access and the immediate surroundings.', 'Independently verify ownership and relevant approvals.'] },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`;

export default function Locations() {
  return (
    <main className="locations-index-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: 'min(680px, 68vh)', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(15,29,43,.88),rgba(15,29,43,.55) 58%,rgba(15,29,43,.18)),url(${photo('photo-1449158743715-0a90ebb6d2d8')})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 130, paddingBottom: 90, position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>ISLAMABAD · LOCATION GUIDES</div>
          <h1 className="serif" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(38px,5.2vw,64px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.035em', maxWidth: 760, margin: '20px auto' }}>Explore Property Locations<br /><em style={{ fontStyle: 'normal', color: '#d5e2eb' }}>Across Islamabad.</em></h1>
          <p style={{ maxWidth: 590, color: 'rgba(255,255,255,.92)', fontSize: 15, lineHeight: 1.9, marginLeft: 'auto', marginRight: 'auto' }}>Explore the Islamabad communities Monarch focuses on. Compare the area, then look closely at the exact block, street and property before making a decision.</p>
          <Link href="/contact" className="btn" style={{ marginTop: 26, background: '#fff', color: '#26394f', borderColor: '#fff' }}>Discuss a location ↗</Link>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(58px,7vw,86px) 0 94px', background: '#f5f3ee' }}>
        <div className="container">
          <div style={{ maxWidth: 730, marginBottom: 34 }}>
            <div className="eyebrow">OUR FOCUS AREAS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,49px)', fontWeight: 500, lineHeight: 1.16, margin: '13px 0' }}>Start with the area. Then look closer.</h2>
            <p className="muted" style={{ maxWidth: 690, fontSize: 13, lineHeight: 1.85, margin: 0 }}>These guides help you frame your research. They do not represent confirmed property inventory, approvals, facilities or future value. Verify the exact property and its documents independently.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,290px),1fr))', gap: 22, alignItems: 'stretch' }}>
            {locations.map((location, index) => (
              <article key={location.name} style={{ background: '#fff', border: '1px solid #e5e2dc', display: 'flex', flexDirection: 'column', minWidth: 0, boxShadow: '0 12px 34px rgba(38,57,79,.045)' }}>
                <div role="img" aria-label={`${location.name} area guide`} style={{ height: 225, backgroundImage: `url(${photo(location.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '25px 25px 27px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ color: 'var(--gold)', fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>0{index + 1} / LOCATION GUIDE</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 27, fontWeight: 500, margin: '11px 0 4px' }}>{location.name}</h3>
                  <p style={{ color: '#6885a0', fontSize: 11, letterSpacing: '.04em', margin: '0 0 12px' }}>{location.line}</p>
                  <p className="muted" style={{ fontSize: 12, lineHeight: 1.85, margin: '0 0 20px' }}>{location.copy}</p>
                  <div style={{ borderTop: '1px solid #e8e5df', paddingTop: 16, marginTop: 'auto' }}>
                    <p style={{ color: 'var(--navy)', fontSize: 10, fontWeight: 700, letterSpacing: 1.2, margin: '0 0 9px' }}>BEFORE YOU DECIDE</p>
                    <ul style={{ paddingLeft: 17, color: '#65727e', fontSize: 11, lineHeight: 1.9, margin: 0 }}>
                      {location.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                    </ul>
                    <Link href={location.href} className="btn btn-outline" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}>Explore area guide ↗</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#26394f', color: '#fff', padding: 'clamp(42px,6vw,66px) 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 620 }}><div className="eyebrow" style={{ color: '#d5e2eb' }}>YOUR PROPERTY SEARCH</div><h2 className="serif" style={{ fontSize: 'clamp(29px,4vw,43px)', fontWeight: 500, lineHeight: 1.16, margin: '12px 0' }}>What matters most to you?</h2><p style={{ color: '#dce4ea', fontSize: 13, lineHeight: 1.8, margin: 0 }}>Tell us your preferred community, property type and priorities to start a focused conversation.</p></div>
          <Link href="/contact" className="btn" style={{ background: '#fff', color: '#26394f', borderColor: '#fff' }}>Discuss your requirements ↗</Link>
        </div>
      </section>
    </main>
  );
}
