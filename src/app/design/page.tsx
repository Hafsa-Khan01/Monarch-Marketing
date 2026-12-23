import Link from 'next/link';

export const metadata = {
  title: 'Interior Design & Home Concepts | Monarch Marketing',
  description: 'Explore interior design ideas, exterior concepts, 3D home visualisation and preliminary space planning with Monarch Marketing.',
};

const image = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

const services = [
  { n: '01', title: 'Interior Design', desc: 'Explore colours, materials, lighting, furniture and finishes to develop a cohesive direction for your rooms.', photo: 'photo-1600566753086-00f18fb6b3ea' },
  { n: '02', title: 'Exterior Concepts', desc: 'Consider façade styles, exterior finishes, architectural details and the look of outdoor spaces.', photo: 'photo-1486406146926-c627a92ad1ab' },
  { n: '03', title: '3D Home Visualisation', desc: 'Use preliminary visual concepts to communicate a design direction and explore how spaces may come together.', photo: 'photo-1600585154526-990dced4db0d' },
  { n: '04', title: 'Space & Layout Planning', desc: 'Explore room placement, circulation and practical ways to use the available space.', photo: 'photo-1497366216548-37526070297c' },
];

export default function DesignPage() {
  return (
    <main className="design-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: '82vh', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(90deg,rgba(17,31,44,.82),rgba(17,31,44,.3) 70%),url(/Monarch-Marketing/videos/design-architecture-studio.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 90, paddingBottom: 90, position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>INTERIORS · EXTERIORS · HOME CONCEPTS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(46px,7vw,82px)', fontWeight: 500, lineHeight: 1.04, maxWidth: 820, margin: '20px 0' }}>Make space<br/><em>for your style.</em></h1>
          <p style={{ color: 'rgba(255,255,255,.9)', lineHeight: 1.9, maxWidth: 570, fontSize: 15 }}>Explore interior ideas, exterior details and preliminary layouts to help shape a home that reflects your taste and everyday needs.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <Link href="/imagine" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Imagine Your Home ↗</Link>
            <Link href="/contact" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.7)' }}>Discuss your design</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: '88px 0', background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">DESIGN POSSIBILITIES</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4.5vw,54px)', fontWeight: 500, maxWidth: 720, lineHeight: 1.15, margin: '15px 0 38px' }}>Consider the details. Shape the space.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 18 }}>
            {services.map((service) => <article key={service.n} style={{ background: '#f7f6f2', overflow: 'hidden' }}>
              <div role="img" aria-label={service.title} style={{ height: 245, backgroundImage: `url(${image(service.photo,900)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
              <div style={{ padding: '23px 23px 27px' }}>
                <div style={{ color: 'var(--gold)', fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>{service.n} / DESIGN</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '12px 0 8px' }}>{service.title}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.85, margin: 0 }}>{service.desc}</p>
              </div>
            </article>)}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 22 }}>Visuals and preliminary layouts are for inspiration and discussion. Technical drawings, structural design, construction specifications and approvals require review by qualified professionals.</p>
        </div>
      </section>

      <section className="section" style={{ padding: '88px 0', background: '#eae7df' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 48, alignItems: 'center' }}>
          <div role="img" aria-label="Interior design inspiration" style={{ minHeight: 500, backgroundImage: 'url(/Monarch-Marketing/videos/interiors-luxury-living-room.webp)', backgroundPosition: 'center', backgroundSize: 'cover' }} />
          <div>
            <div className="eyebrow">IMAGINE YOUR HOME</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(35px,4.5vw,52px)', fontWeight: 500, lineHeight: 1.14, margin: '15px 0' }}>Bring your ideas into focus.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Explore a style, choose a plot size and arrange preliminary rooms in the Imagine Your Home studio. Use the result as a starting point for a design discussion.</p>
            <Link href="/imagine" className="btn btn-primary" style={{ marginTop: 12 }}>Open the design studio ↗</Link>
          </div>
        </div>
      </section>

      <section style={{ minHeight: 390, display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(110deg,#26394f,#506880)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="eyebrow" style={{ color: '#e4d4b0' }}>YOUR SPACE · YOUR STYLE</div>
          <h2 className="serif" style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 500, maxWidth: 690, lineHeight: 1.15, margin: '15px 0 24px' }}>Start with the details that matter to you.</h2>
          <Link href="/contact" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Discuss your design ↗</Link>
        </div>
      </section>
    </main>
  );
}
