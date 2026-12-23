import Link from 'next/link';

export const metadata = {
  title: 'Design | Monarch Marketing',
  description: 'Discover interior design, exterior concepts, 3D home visualisation and preliminary floor-plan ideas with Monarch Marketing.',
};

const image = (id: string, _width = 1400) => ({'photo-1600607687920-4e2a09cf159d':'/Monarch-Marketing/videos/interiors-luxury-living-room.webp','photo-1600566753190-17f0baa2a6c3':'/Monarch-Marketing/videos/design-architecture-studio.webp','photo-1486406146926-c627a92ad1ab':'/Monarch-Marketing/videos/about-architect-at-work.webp','photo-1600585154526-990dced4db0d':'/Monarch-Marketing/videos/community-gateway.webp','photo-1600210492486-724fe5c67fb0':'/Monarch-Marketing/videos/interiors-luxury-living-room.webp','photo-1600596542815-ffad4c1539a9':'/Monarch-Marketing/videos/faisal-hills-residential-home.webp','photo-1600566753086-00f18fb6b3ea':'/Monarch-Marketing/videos/design-architecture-studio.webp'} as Record<string,string>)[id] || '/Monarch-Marketing/videos/design-architecture-studio.webp';

const services = [
  { n: '01', title: 'Interior Design', desc: 'Explore materials, lighting, textures and colour palettes that make each room feel considered.', photo: 'photo-1600607687920-4e2a09cf159d' },
  { n: '02', title: 'Exterior Architecture', desc: 'Find a visual direction for your façade, outdoor spaces, finishes and architectural details.', photo: 'photo-1600566753190-17f0baa2a6c3' },
  { n: '03', title: '3D Home Concepts', desc: 'Preview an early vision of your future home and explore how the spaces might come together.', photo: 'photo-1486406146926-c627a92ad1ab' },
  { n: '04', title: 'Space & Floor Planning', desc: 'Think through room placement, circulation and practical use of your available plot area.', photo: 'photo-1600585154526-990dced4db0d' },
];

export default function DesignPage() {
  return (
    <main className="design-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: '82vh', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(17,31,44,.82),rgba(17,31,44,.3) 70%),url(${image('photo-1600210492486-724fe5c67fb0',2200)})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 90, paddingBottom: 90, position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>DESIGN · DETAILS · POSSIBILITY</div>
          <h1 className="serif" style={{ fontSize: 'clamp(46px,7vw,82px)', fontWeight: 500, lineHeight: 1.04, maxWidth: 820, margin: '20px 0' }}>Spaces shaped<br/><em>around you.</em></h1>
          <p style={{ color: 'rgba(255,255,255,.9)', lineHeight: 1.9, maxWidth: 570, fontSize: 15 }}>A home should feel like your own from the very first idea. Explore inspiring interiors, architectural details and thoughtful layouts before shaping your design brief.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <Link href="/imagine" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Imagine Your Home ↗</Link>
            <Link href="/contact" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.7)' }}>Talk to our team</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: '88px 0', background: '#fff' }}>
        <div className="container">
          <div className="eyebrow">DESIGN SERVICES</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4.5vw,54px)', fontWeight: 500, maxWidth: 720, lineHeight: 1.15, margin: '15px 0 38px' }}>From the first sketch to the feeling of home.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 18 }}>
            {services.map((service) => <article key={service.n} style={{ background: '#f7f6f2', overflow: 'hidden' }}>
              <div role="img" aria-label={service.title} style={{ height: 245, backgroundImage: `url(${image(service.photo,900)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
              <div style={{ padding: '23px 23px 27px' }}>
                <div style={{ color: 'var(--gold)', fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>{service.n} / MONARCH DESIGN</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '12px 0 8px' }}>{service.title}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.85, margin: 0 }}>{service.desc}</p>
              </div>
            </article>)}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 22 }}>Visuals and preliminary layouts are for inspiration and discussion. Construction-ready drawings, structural design, approvals, specifications and estimates require review by qualified professionals.</p>
        </div>
      </section>

      <section className="section" style={{ padding: '88px 0', background: '#eae7df' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 48, alignItems: 'center' }}>
          <div style={{ minHeight: 500, backgroundImage: `url(${image('photo-1600596542815-ffad4c1539a9',1400)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
          <div>
            <div className="eyebrow">YOUR IDEAS, IN VIEW</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(35px,4.5vw,52px)', fontWeight: 500, lineHeight: 1.14, margin: '15px 0' }}>Make room for what matters.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Use the Imagine Your Home studio to choose a plot size, explore a style, arrange a preliminary room layout and shape a design brief to discuss with the team.</p>
            <Link href="/imagine" className="btn btn-primary" style={{ marginTop: 12 }}>Open Imagine Your Home ↗</Link>
          </div>
        </div>
      </section>

      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(17,31,44,.82),rgba(17,31,44,.25)),url(${image('photo-1600566753086-00f18fb6b3ea',2000)})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="eyebrow" style={{ color: '#e4d4b0' }}>LET’S BRING YOUR VISION CLOSER</div>
          <h2 className="serif" style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 500, maxWidth: 690, lineHeight: 1.15, margin: '15px 0 24px' }}>Your home. Your style. A thoughtful beginning.</h2>
          <Link href="/contact" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Start a conversation ↗</Link>
        </div>
      </section>
    </main>
  );
}
