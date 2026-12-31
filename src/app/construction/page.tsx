import Link from 'next/link';

export const metadata = {
  title: 'Custom Home Construction in Islamabad',
  description: 'Planning a home in Islamabad? Discuss your plot, construction requirements, project scope and next steps with Monarch Marketing.',
};

const stages = [
  ['01', 'Understand your vision', 'Discuss your priorities, preferred style, practical needs and how you want your home to work for everyday life.'],
  ['02', 'Review the plot', 'Share the plot location and available details, along with your space requirements and initial ideas.'],
  ['03', 'Develop a direction', 'Bring the initial requirements together into a design brief for discussion with the relevant professionals.'],
  ['04', 'Define the scope', 'Clarify proposed work, specifications, responsibilities and a project-specific estimate before any commitment.'],
  ['05', 'Plan the work', 'Discuss the professional team, approvals, schedule, site coordination and quality review arrangements.'],
  ['06', 'Review the outcome', 'Agree how completed work, documentation and handover requirements will be reviewed.'],
];

export default function Construction() {
  return (
    <main className="construction-page">
      <section style={{ minHeight: 490, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.3)),url(/Monarch-Marketing/videos/construction-building-progress.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 90, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>CUSTOM HOME CONSTRUCTION</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,68px)', fontWeight: 500, lineHeight: 1.08, maxWidth: 760, margin: '18px 0' }}>Custom Home Construction<br /><em>in Islamabad.</em></h1>
          <p style={{ color: '#edf0f2', lineHeight: 1.85, maxWidth: 590, fontSize: 15 }}>Bring your plot, ideas and priorities. Start a conversation about the decisions, people and planning involved in shaping a home that works for you.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <Link href="/imagine" className="btn home-light-btn">Imagine your home <span>↗</span></Link>
            <Link href="/contact" className="btn home-ghost-btn">Discuss construction</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">THE PLANNING JOURNEY</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 500, maxWidth: 700, lineHeight: 1.2 }}>A clear brief comes before the build.</h2>
          <p className="muted" style={{ maxWidth: 660, lineHeight: 1.85, fontSize: 14 }}>Every project is different. These stages outline the conversations and decisions that may form part of a construction project; the actual scope and responsibilities must be agreed for each project.</p>
          <div className="construction-stage-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 18, background: 'transparent', marginTop: 36, border: 0 }}>
            {stages.map(([number, title, description]) => (
              <article key={number} style={{ background: '#fff', padding: '28px 26px', minHeight: 190, border: 0, borderRadius: 18, boxShadow: '0 10px 30px rgba(38,57,79,.07)' }}>
                <div style={{ color: '#a58b5d', fontSize: 11, letterSpacing: '.16em', fontWeight: 700 }}>{number} / PROJECT STAGE</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 24, fontWeight: 500, margin: '15px 0 9px' }}>{title}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, margin: 0 }}>{description}</p>
              </article>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, marginTop: 20 }}>This overview is not a construction contract or guarantee of services. Structural design, technical drawings, approvals, estimates, warranties, schedules and professional appointments require project-specific confirmation.</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 42, alignItems: 'center' }}>
          <div role="img" aria-label="Contemporary home exterior inspiration" style={{ minHeight: 360, backgroundImage: 'url(/Monarch-Marketing/videos/home-signature-villa.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div>
            <div className="eyebrow">PLAN YOUR IDEAS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Begin with the home you imagine.</h2>
            <p className="muted" style={{ lineHeight: 1.85, fontSize: 14 }}>Explore styles and preliminary room arrangements in the Imagine Your Home studio. Use your ideas to prepare a starting brief for a design conversation.</p>
            <Link href="/imagine" className="btn btn-primary">Explore the design studio <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--navy)', color: '#fff', padding: '66px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap' }}>
          <div><div className="eyebrow" style={{ color: '#e4d4b0' }}>HAVE A PLOT OR A PLAN?</div><h2 className="serif" style={{ fontSize: 34, fontWeight: 500, margin: '12px 0 0' }}>Let's discuss your project.</h2></div>
          <Link href="/contact" className="btn home-light-btn">Talk to Monarch <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
