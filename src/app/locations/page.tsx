import Link from 'next/link';

export const metadata = {
  title: 'Islamabad Locations | Monarch Marketing',
  description: 'Explore Monarch Marketing location guides for Faisal Hills, B-17 and Multi Gardens, with practical questions to ask before choosing a property.',
};

const locations = [
  {
    name: 'Faisal Hills',
    line: 'A community-led property search',
    image: 'photo-1511818966892-d7d671e672a2',
    href: '/locations/faisal-hills',
    copy: 'Look beyond a society name. Compare the exact block, plot position, access routes, current development information and the documents attached to the property.',
    prompts: ['Which block and plot are being offered?', 'What is the current access and development position?', 'Which ownership and transfer documents can be independently checked?'],
  },
  {
    name: 'B-17',
    line: 'A closer look at sector and street',
    image: 'photo-1600047509807-ba8f99d2cdde',
    href: '/locations/b-17',
    copy: 'A useful search starts at street level: understand the sector, nearby access, plot dimensions, surroundings and the records that support the transaction.',
    prompts: ['Which sector, street and plot number?', 'What is nearby today, not only on a future plan?', 'Have the title and transfer records been verified?'],
  },
  {
    name: 'Multi Gardens',
    line: 'Compare the details that shape daily life',
    image: 'photo-1500382017468-9049fed747ef',
    href: '/locations/multi-gardens',
    copy: 'Compare the specific block and surroundings, plot orientation, services and everyday access. Treat each listing on its own evidence rather than relying on broad area claims.',
    prompts: ['Which block and plot orientation?', 'What services and access are available at the exact location?', 'What independent checks are needed before a decision?'],
  },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`;

export default function Locations() {
  return (
    <main className="locations-index-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: '76vh', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(15,29,43,.86),rgba(15,29,43,.48) 58%,rgba(15,29,43,.14)),url(${photo('photo-1449158743715-0a90ebb6d2d8')})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 100, paddingBottom: 90, position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH LOCATION GUIDES · ISLAMABAD</div>
          <h1 className="serif" style={{ fontSize: 'clamp(44px,7vw,82px)', fontWeight: 500, lineHeight: 1.04, maxWidth: 800, margin: '22px 0' }}>The right place is<br /><em>in the details.</em></h1>
          <p style={{ maxWidth: 600, color: 'rgba(255,255,255,.9)', fontSize: 15, lineHeight: 1.9 }}>Explore the communities we focus on around Islamabad. Start with the area, then narrow your search to the exact block, street and property records before making a decision.</p>
          <Link href="/contact" className="btn" style={{ marginTop: 28, background: '#fff', color: '#26394f', borderColor: '#fff' }}>Discuss your preferred area ↗</Link>
        </div>
      </section>
      <section className="section" style={{ padding: '76px 0 90px', background: '#f5f3ee' }}>
        <div className="container">
          <div className="eyebrow">THREE STARTING POINTS</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4vw,52px)', fontWeight: 500, maxWidth: 720, lineHeight: 1.14, margin: '14px 0 18px' }}>Choose a community. Ask better questions.</h2>
          <p className="muted" style={{ maxWidth: 680, fontSize: 14, lineHeight: 1.9, marginBottom: 34 }}>These guides are starting points for research, not claims about current inventory, approvals, facilities or future value. Verify the exact property and its documents independently.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 22 }}>
            {locations.map((location, index) => (
              <article key={location.name} style={{ background: '#fff', border: '1px solid #e5e2dc', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 230, backgroundImage: `url(${photo(location.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: 25, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div className="eyebrow">0{index + 1} / LOCATION GUIDE</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 29, fontWeight: 500, margin: '9px 0 3px' }}>{location.name}</h3>
                  <p style={{ color: '#6885a0', fontSize: 11, letterSpacing: 1 }}>{location.line}</p>
                  <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: '14px 0' }}>{location.copy}</p>
                  <div style={{ borderTop: '1px solid #e8e5df', paddingTop: 14, marginTop: 'auto' }}>
                    <p style={{ color: 'var(--navy)', fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>BEFORE YOU VISIT</p>
                    <ul style={{ paddingLeft: 18, color: '#65727e', fontSize: 11, lineHeight: 1.9 }}>
                      {location.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                    </ul>
                    <Link href={location.href} className="btn btn-outline" style={{ marginTop: 14 }}>Explore {location.name} ↗</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#26394f', color: '#fff', padding: '64px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div><div className="eyebrow" style={{ color: '#c5d9e8' }}>MAKE YOUR SEARCH MORE SPECIFIC</div><h2 className="serif" style={{ fontSize: 'clamp(30px,4vw,44px)', fontWeight: 500, margin: '12px 0' }}>Tell us what matters most.</h2><p style={{ color: '#d8e0e6', fontSize: 13, lineHeight: 1.8, maxWidth: 560 }}>Share your preferred community, property type and requirements. We can help you frame the next questions to ask.</p></div>
          <Link href="/contact" className="btn" style={{ background: '#fff', color: '#26394f', borderColor: '#fff' }}>Start an enquiry ↗</Link>
        </div>
      </section>
    </main>
  );
}
