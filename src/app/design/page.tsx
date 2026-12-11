import Link from 'next/link';

export const metadata = {
  title: 'Design & Imagine Your Home | Monarch Marketing',
  description: 'Explore interior and exterior design direction, 3D home concepts and preliminary floor-plan ideas with Monarch Marketing.',
};

const services = [
  { n: '01', title: 'Interior Design', desc: 'Explore room styles, colour palettes, materials and practical spaces that reflect the way you want to live.' },
  { n: '02', title: 'Exterior Concepts', desc: 'Consider façade styles, elevations, finishes and the overall architectural character of your home.' },
  { n: '03', title: '3D Home Concepts', desc: 'Visualise an early design direction through an interactive conceptual home preview.' },
  { n: '04', title: 'Preliminary Floor Plans', desc: 'Arrange room zones and communicate your space requirements before a professional design review.' },
];

export default function DesignPage() {
  return (
    <main>
      <section style={{ minHeight: 490, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=90) center/cover' }}>
        <div className="container" style={{ paddingTop: 90, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#e4d4b0' }}>DESIGN · DETAILS · POSSIBILITY</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,68px)', fontWeight: 500, lineHeight: 1.08, maxWidth: 760, margin: '18px 0' }}>Thoughtful spaces.<br /><em>Personal by design.</em></h1>
          <p style={{ color: '#edf0f2', lineHeight: 1.85, maxWidth: 590, fontSize: 15 }}>Explore the look, feel and layout of a home that reflects your ideas. Begin with inspiration, then shape a clearer brief for your design conversation.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <Link href="/imagine" className="btn home-light-btn">Imagine Your Home <span>↗</span></Link>
            <Link href="/contact" className="btn home-ghost-btn">Discuss a design</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">DESIGN SERVICES</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 500, maxWidth: 700, lineHeight: 1.2 }}>A considered starting point for every space.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 1, background: '#ded9cf', border: '1px solid #ded9cf', marginTop: 34 }}>
            {services.map((service) => <article key={service.n} style={{ background: '#fff', padding: '30px 26px', minHeight: 210 }}>
              <div style={{ color: 'var(--blue)', fontSize: 11, letterSpacing: '.16em', fontWeight: 700 }}>{service.n} / DESIGN</div>
              <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '15px 0 9px' }}>{service.title}</h3>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: 0 }}>{service.desc}</p>
            </article>)}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 18 }}>Concept previews and preliminary layouts are for exploration and discussion. Construction-ready drawings, structural design, approvals, specifications and estimates require review by qualified professionals.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 42, alignItems: 'center' }}>
          <div style={{ minHeight: 370, background: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85) center/cover' }} />
          <div>
            <div className="eyebrow">YOUR IDEAS, IN VIEW</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Bring your first vision into focus.</h2>
            <p className="muted" style={{ lineHeight: 1.85, fontSize: 14 }}>Use the Imagine Your Home studio to select a plot size, explore a style, arrange a preliminary room layout and save a design brief.</p>
            <Link href="/imagine" className="btn btn-primary">Open Imagine Your Home <span>↗</span></Link>
          </div>
        </div>
      </section>
      <section style={{ background: 'var(--navy)', color: '#fff', padding: '66px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap' }}>
          <div><div className="eyebrow" style={{ color: '#e4d4b0' }}>READY TO EXPLORE YOUR IDEAS?</div><h2 className="serif" style={{ fontSize: 34, fontWeight: 500, margin: '12px 0 0' }}>Let's start with a conversation.</h2></div>
          <Link href="/contact" className="btn home-light-btn">Contact Monarch <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
