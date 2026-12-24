import Link from 'next/link';

export const metadata = {
  title: 'Interior Design & Home Concepts | Monarch Marketing',
  description: 'Explore interior design ideas, exterior concepts, 3D home visualisation and preliminary space planning with Monarch Marketing.',
};

const services = [
  { n: '01', title: 'Interior Design', desc: 'Explore colours, materials, lighting, furniture and finishes to develop a cohesive direction for your rooms.', photo: 'photo-1600566753086-00f18fb6b3ea' },
  { n: '02', title: 'Exterior Concepts', desc: 'Consider façade styles, exterior finishes, architectural details and the look of outdoor spaces.', photo: 'photo-1486406146926-c627a92ad1ab' },
  { n: '03', title: '3D Home Visualisation', desc: 'Use preliminary visual concepts to communicate a design direction and explore how spaces may come together.', photo: 'photo-1600585154526-990dced4db0d' },
  { n: '04', title: 'Space & Layout Planning', desc: 'Explore room placement, circulation and practical ways to use the available space.', photo: 'photo-1497366216548-37526070297c' },
];

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=88`;

export default function DesignPage() {
  return (
    <main className="design-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: 'min(720px, 72vh)', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(90deg,rgba(17,31,44,.86),rgba(17,31,44,.5) 60%,rgba(17,31,44,.16)),url(/Monarch-Marketing/videos/design-architecture-studio.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 130, paddingBottom: 92, position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>INTERIORS · EXTERIORS · HOME CONCEPTS</div>
          <h1 className="serif" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(38px,5.2vw,64px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.035em', maxWidth: 760, margin: '20px auto' }}>Make space<br /><em style={{ fontStyle: 'normal', color: '#d5e2eb' }}>for your style.</em></h1>
          <p style={{ color: 'rgba(255,255,255,.92)', lineHeight: 1.9, maxWidth: 570, fontSize: 15, marginLeft: 'auto', marginRight: 'auto' }}>Explore interior ideas, exterior details and preliminary layouts to help shape a home that reflects your taste and everyday needs.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 27 }}>
            <Link href="/imagine" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Imagine Your Home ↗</Link>
            <Link href="/contact" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.75)' }}>Discuss your design</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(58px,7vw,88px) 0', background: '#fff' }}>
        <div className="container">
          <div style={{ maxWidth: 730, marginBottom: 34 }}>
            <div className="eyebrow">DESIGN POSSIBILITIES</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,49px)', fontWeight: 500, maxWidth: 700, lineHeight: 1.16, margin: '13px 0' }}>Consider the details. Shape the space.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.85, margin: 0 }}>Explore the parts of a home design that bring comfort, character and function together.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 20 }}>
            {services.map((service) => (
              <article key={service.n} style={{ display: 'grid', gridTemplateColumns: 'minmax(115px, .82fr) 1.18fr', minHeight: 210, background: '#f7f6f2', border: '1px solid #ebe8e1', overflow: 'hidden' }}>
                <div role="img" aria-label={service.title} style={{ minHeight: 210, backgroundImage: `url(${image(service.photo)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
                <div style={{ padding: 'clamp(17px,2.5vw,25px)', alignSelf: 'center' }}>
                  <div style={{ color: 'var(--gold)', fontSize: 10, letterSpacing: 1.8, fontWeight: 700 }}>{service.n} / DESIGN</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 22, fontWeight: 500, lineHeight: 1.2, margin: '10px 0 8px' }}>{service.title}</h3>
                  <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{service.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.75, marginTop: 23, maxWidth: 900 }}>Visuals and preliminary layouts are for inspiration and discussion. Technical drawings, structural design, construction specifications and approvals require review by qualified professionals.</p>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(55px,7vw,86px) 0', background: '#eae7df' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,310px),1fr))', gap: 'clamp(28px,5vw,58px)', alignItems: 'center' }}>
          <div role="img" aria-label="Interior design inspiration" style={{ minHeight: 420, backgroundImage: 'url(/Monarch-Marketing/videos/interiors-luxury-living-room.webp)', backgroundPosition: 'center', backgroundSize: 'cover', boxShadow: '18px 18px 0 rgba(255,255,255,.55)' }} />
          <div style={{ maxWidth: 520 }}>
            <div className="eyebrow">IMAGINE YOUR HOME</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '14px 0' }}>Bring your ideas into focus.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Explore a style, choose a plot size and arrange preliminary rooms in the Imagine Your Home studio. Use the result as a starting point for a design discussion.</p>
            <Link href="/imagine" className="btn btn-primary" style={{ marginTop: 14 }}>Open the design studio ↗</Link>
          </div>
        </div>
      </section>

      <section style={{ background: '#26394f', color: '#fff', padding: 'clamp(46px,6vw,72px) 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 650 }}><div className="eyebrow" style={{ color: '#d5e2eb' }}>YOUR SPACE · YOUR STYLE</div><h2 className="serif" style={{ fontSize: 'clamp(30px,4vw,44px)', fontWeight: 500, lineHeight: 1.16, margin: '12px 0' }}>Start with the details that matter to you.</h2><p style={{ color: '#dce4ea', fontSize: 13, lineHeight: 1.8, margin: 0 }}>Share your ideas and the kind of space you want to create.</p></div>
          <Link href="/contact" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Discuss your design ↗</Link>
        </div>
      </section>
    </main>
  );
}
