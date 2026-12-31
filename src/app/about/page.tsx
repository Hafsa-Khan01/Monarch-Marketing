import Link from 'next/link';

const principles = [
  { number: '01', title: 'Start by listening', text: 'Understand the person, the property or the home project before discussing possible next steps.' },
  { number: '02', title: 'Make details clear', text: 'Bring requirements, options and important considerations into focus so decisions are better informed.' },
  { number: '03', title: 'Keep the process considered', text: 'Give each property enquiry and home-planning conversation the attention it deserves.' },
];

const services = [
  { title: 'Property Sales', text: 'Explore residential and commercial property opportunities.', href: '/properties' },
  { title: 'Rentals', text: 'Discuss rental requirements and suitable options.', href: '/rentals' },
  { title: 'Construction', text: 'Start a conversation about your plot and home project.', href: '/construction' },
  { title: 'Interior Design', text: 'Explore design ideas, finishes and preliminary layouts.', href: '/design' },
];

export const metadata = {
  title: 'About Monarch Marketing | Islamabad Property & Home Services',
  description: 'Get to know Monarch Marketing in Islamabad. Explore our approach to property sales, rentals, home construction and interior design across nearby communities.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="monarch-page-hero" style={{backgroundImage:'url(/Monarch-Marketing/videos/about-architect-at-work.webp)'}}><div className="container"><div className="eyebrow" style={{color:'#c5d9e8'}}>ABOUT MONARCH MARKETING</div><h1 className="serif">About Monarch Marketing<br/><em>Property and home services in Islamabad.</em></h1><p>Property sales, rentals and home-planning conversations, approached with care and clarity.</p></div></section>
      <section style={{ background: 'var(--ivory)', padding: '64px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 42, alignItems: 'start' }}>
          <div>
            <div className="eyebrow">WHO WE ARE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(36px,5vw,54px)', fontWeight: 500, maxWidth: 760, lineHeight: 1.12, margin: '14px 0' }}>A place to explore property and plan what comes next.</h2>
          </div>
          <div style={{ paddingTop: 8 }}>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Monarch Marketing brings property exploration and home-planning conversations together. Whether you are looking to buy, rent, build or shape the interiors of a home, the first step is understanding what matters to you.</p>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>We focus on clear conversations and practical next steps. Property availability, pricing, credentials, project scope and professional responsibilities should always be confirmed directly before a decision or commitment.</p>
            <Link className="btn btn-primary" href="/contact">Talk to Monarch ↗</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="eyebrow">WHAT WE DO</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4.5vw,50px)', fontWeight: 500, maxWidth: 700, lineHeight: 1.15, margin: '12px 0 32px' }}>Four ways we can help you move forward.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {services.map((service, index) => <article key={service.title} className="card" style={{ padding: 24 }}>
              <div className="eyebrow">0{index + 1} / MONARCH SERVICE</div>
              <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '13px 0 8px' }}>{service.title}</h3>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, minHeight: 48 }}>{service.text}</p>
              <Link href={service.href} className="btn btn-outline" style={{ marginTop: 12 }}>Explore service ↗</Link>
            </article>)}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">OUR APPROACH</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, margin: '12px 0 30px' }}>Clarity at every step.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {principles.map((item) => <article key={item.number} className="card" style={{ padding: 24 }}><div className="eyebrow">{item.number}</div><h3 className="serif" style={{ color: 'var(--navy)', fontSize: 24 }}>{item.title}</h3><p className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>{item.text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="eyebrow">ISLAMABAD · OUR FOCUS AREAS</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500 }}>B-17, Faisal Hills and Multi Gardens.</h2>
          <p className="muted" style={{ maxWidth: 590, margin: '12px auto 24px', lineHeight: 1.8 }}>Explore our location guides for a closer look at the communities and the questions worth asking about each property.</p>
          <Link className="btn btn-primary" href="/locations">Explore locations ↗</Link>
        </div>
      </section>
    </main>
  );
}
