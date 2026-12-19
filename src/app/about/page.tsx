import Link from 'next/link';

const principles = [
  { number: '01', title: 'Understand first', text: 'Every property search and construction conversation starts with your goals, budget and requirements.' },
  { number: '02', title: 'Clear guidance', text: 'We aim to make options, next steps and important details easier to understand before you make a decision.' },
  { number: '03', title: 'A considered process', text: 'From exploring a property to discussing a home concept, each enquiry deserves thoughtful attention.' },
];

export const metadata = {
  title: 'About Monarch Marketing',
  description: 'Learn about Monarch Marketing and its property and custom home construction focus in Islamabad.',
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="monarch-page-hero" style={{backgroundImage:'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=88)'}}><div className="container"><div className="eyebrow" style={{color:'#c5d9e8'}}>ABOUT MONARCH · OUR APPROACH</div><h1 className="serif">Property decisions deserve clarity.<br/><em>Home dreams deserve care.</em></h1><p>Property exploration and custom home conversations, guided by clarity and considered next steps.</p></div></section>\n      <section style={{ background: 'var(--ivory)', padding: '56px 0' }}>
        <div className="container">
          <div className="eyebrow">OUR STORY</div>
          <h1 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(42px, 6vw, 62px)', fontWeight: 500, maxWidth: 760, lineHeight: 1.12, margin: '14px 0' }}>A considered way to find your place and shape what comes next.</h1>
          <p className="muted" style={{ maxWidth: 650, lineHeight: 1.9 }}>Monarch Marketing brings property exploration and custom home construction conversations together, helping people take a more considered next step.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start' }}>
          <div>
            <div className="eyebrow">OUR FOCUS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, lineHeight: 1.2 }}>Find a place to belong. Plan a home to call your own.</h2>
          </div>
          <div>
            <p className="muted" style={{ lineHeight: 1.9 }}>Whether you are exploring residential or commercial property opportunities, comparing locations, or thinking about building a home, the right conversation starts with understanding what matters to you.</p>
            <p className="muted" style={{ lineHeight: 1.9 }}>Our website currently introduces the areas and services Monarch is focused on. Specific listings, pricing, availability, credentials and construction details should always be confirmed directly before a decision is made.</p>
            <Link className="btn btn-primary" href="/contact">Talk to Monarch</Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="eyebrow">HOW WE APPROACH IT</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500, margin: '12px 0 30px' }}>A thoughtful experience, step by step.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {principles.map((item) => <article key={item.number} className="card" style={{ padding: 24 }}><div className="eyebrow">{item.number}</div><h3 className="serif" style={{ color: 'var(--navy)', fontSize: 24 }}>{item.title}</h3><p className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>{item.text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="eyebrow">START A CONVERSATION</div>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 38, fontWeight: 500 }}>Tell us what you are looking for.</h2>
          <p className="muted" style={{ maxWidth: 590, margin: '12px auto 24px', lineHeight: 1.8 }}>Share your property requirements or home construction ideas and confirm the next steps with the Monarch team.</p>
          <Link className="btn btn-primary" href="/contact">Contact us</Link>
        </div>
      </section>
    </main>
  );
}
