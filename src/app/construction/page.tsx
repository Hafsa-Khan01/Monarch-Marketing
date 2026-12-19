import Link from 'next/link';

export const metadata = {
  title: 'Custom Home Construction | Monarch Marketing',
  description: 'Explore the custom home planning journey and begin a conversation about your plot, lifestyle and design requirements.',
};

const stages = [
  ['01', 'The first conversation', 'Talk through your vision, priorities, preferred style and the people who will call this place home.'],
  ['02', 'Plot & requirements', 'Share your plot information, approximate space needs, floor preferences and practical requirements.'],
  ['03', 'Concept direction', 'Explore an initial design direction and prepare a clear brief for discussion with the relevant professionals.'],
  ['04', 'Scope & estimate', 'Review the proposed scope, specifications, responsibilities and project-specific estimate before proceeding.'],
  ['05', 'Planning & execution', 'Agree on the professional team, approvals, schedule, quality checks and construction process.'],
  ['06', 'Review & handover', 'Review the agreed work, documentation and handover requirements for the completed project.'],
];

export default function Construction() {
  return (
    <main className="construction-page">
      <section style={{ minHeight: 490, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.3)),url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=90) center/cover' }}>
        <div className="container" style={{ paddingTop: 90, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#C7D9E7' }}>CUSTOM HOME CONSTRUCTION</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,68px)', fontWeight: 500, lineHeight: 1.08, maxWidth: 760, margin: '18px 0' }}>A home shaped<br /><em>around your life.</em></h1>
          <p style={{ color: '#edf0f2', lineHeight: 1.85, maxWidth: 590, fontSize: 15 }}>Every home begins with a conversation. Bring your plot, your ideas and your priorities — and start shaping a clear direction for what comes next.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <Link href="/imagine" className="btn home-light-btn">Imagine your home <span>↗</span></Link>
            <Link href="/contact" className="btn home-ghost-btn">Talk to Monarch</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">A CLEARER WAY TO BEGIN</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 500, maxWidth: 700, lineHeight: 1.2 }}>From the first idea to a considered plan.</h2>
          <p className="muted" style={{ maxWidth: 660, lineHeight: 1.85, fontSize: 14 }}>A thoughtful process helps bring the important decisions into view. The stages below provide a general planning overview; actual services, responsibilities and timelines depend on the agreed project.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 1, background: '#ded9cf', marginTop: 36, border: '1px solid #ded9cf' }}>
            {stages.map(([number, title, description]) => (
              <article key={number} style={{ background: '#fff', padding: '28px 26px', minHeight: 190 }}>
                <div style={{ color: '#a58b5d', fontSize: 11, letterSpacing: '.16em', fontWeight: 700 }}>{number} / THE PROCESS</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 24, fontWeight: 500, margin: '15px 0 9px' }}>{title}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: 0 }}>{description}</p>
              </article>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 20 }}>This is a general journey overview, not a construction contract or guarantee of services. Structural design, drawings, approvals, estimates, warranties and timelines require project-specific professional confirmation.</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div style={{ minHeight: 360, background: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85) center/cover' }} />
          <div>
            <div className="eyebrow">MAKE YOUR IDEAS VISIBLE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Start with the home you imagine.</h2>
            <p className="muted" style={{ lineHeight: 1.85, fontSize: 14 }}>Use the Imagine Your Home studio to explore a style, arrange a preliminary room layout and prepare a brief for your first design conversation.</p>
            <Link href="/imagine" className="btn btn-primary">Open the design studio <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--navy)', color: '#fff', padding: '66px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap' }}>
          <div><div className="eyebrow" style={{ color: '#C7D9E7' }}>YOUR PLOT. YOUR PRIORITIES. YOUR HOME.</div><h2 className="serif" style={{ fontSize: 34, fontWeight: 500, margin: '12px 0 0' }}>Let's talk about what you're planning.</h2></div>
          <Link href="/contact" className="btn home-light-btn">Start a conversation <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
