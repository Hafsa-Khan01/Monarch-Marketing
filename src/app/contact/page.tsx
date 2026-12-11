import Link from 'next/link';

export const metadata = {
  title: 'Contact | Monarch Marketing',
  description: 'Talk with Monarch Marketing about property enquiries, construction and your next home.',
};

const photo = (id: string, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

export default function Contact() {
  return (
    <main className="contact-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: '88vh', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: `linear-gradient(90deg,rgba(15,29,43,.82),rgba(15,29,43,.42) 58%,rgba(15,29,43,.08)),url(${photo('photo-1600607687939-ce8a6c25118c',2200)})`, backgroundPosition: 'center', backgroundSize: 'cover' }}>
        <div className="container" style={{ width: '100%', paddingTop: 90, paddingBottom: 90, position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 690 }}>
            <div className="eyebrow" style={{ color: '#e4d4b0' }}>CONTACT MONARCH · YOUR NEXT CHAPTER</div>
            <h1 className="serif" style={{ fontSize: 'clamp(46px,7vw,84px)', fontWeight: 500, lineHeight: 1.04, margin: '22px 0' }}>Let’s find the place<br/><em>that feels like yours.</em></h1>
            <p style={{ maxWidth: 560, color: 'rgba(255,255,255,.9)', fontSize: 16, lineHeight: 1.9 }}>From finding the right property to planning a home from the ground up, tell us what you’re imagining. We’ll help you take the next step.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
              <a href="#contact-details" className="btn" style={{ background: '#fff', color: '#26394f', borderColor: '#fff' }}>Start a conversation ↘</a>
              <Link href="/properties" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.7)' }}>Explore properties</Link>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg,rgba(15,29,43,.28),transparent 35%)' }} />
      </section>

      <section id="contact-details" className="section" style={{ background: '#f5f3ee', padding: '88px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 48, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">LET’S TALK ABOUT YOUR PLANS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '16px 0' }}>A thoughtful conversation makes all the difference.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Tell us where you want to live, what kind of space you need, or what you have in mind for your plot. We can help you explore the possibilities.</p>
            <div style={{ display: 'grid', gap: 18, marginTop: 30 }}>
              {[
                ['01', 'Property enquiries', 'Share your preferred location, property type, size and budget.'],
                ['02', 'Construction & design', 'Tell us about your plot, desired floors, style and requirements.'],
                ['03', 'Personal consultation', 'Arrange a conversation about the options and next steps.'],
              ].map(([n,t,d]) => <div key={n} style={{ display: 'grid', gridTemplateColumns: '42px 1fr', gap: 14, paddingBottom: 17, borderBottom: '1px solid #dedbd3' }}><span style={{ color: 'var(--gold)', fontSize: 12, letterSpacing: 2 }}>{n}</span><div><h3 style={{ color: 'var(--navy)', fontSize: 15, margin: '0 0 5px' }}>{t}</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, margin: 0 }}>{d}</p></div></div>)}
            </div>
          </div>
          <div style={{ position: 'relative', minHeight: 570 }}>
            <div style={{ position: 'absolute', inset: '0 42px 55px 0', backgroundImage: `url(${photo('photo-1600210492486-724fe5c67fb0',1300)})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 4 }} />
            <div style={{ position: 'absolute', right: 0, bottom: 0, width: '47%', height: 235, border: '9px solid #f5f3ee', backgroundImage: `url(${photo('photo-1600607687920-4e2a09cf159d',800)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ position: 'absolute', left: 22, bottom: 18, background: '#fff', padding: '17px 22px', boxShadow: '0 10px 35px #26394f18' }}><span className="eyebrow">MONARCH MARKETING</span><div className="serif" style={{ color: 'var(--navy)', fontSize: 20, marginTop: 5 }}>A place to call home.</div></div>
          </div>
        </div>
      </section>

      <section style={{ position: 'relative', minHeight: 390, display: 'flex', alignItems: 'center', backgroundImage: `linear-gradient(90deg,rgba(20,35,50,.82),rgba(20,35,50,.2)),url(${photo('photo-1600566753086-00f18fb6b3ea',2000)})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ paddingTop: 85, paddingBottom: 85, color: '#fff' }}>
          <div className="eyebrow" style={{ color: '#e4d4b0' }}>YOUR VISION, OUR NEXT CONVERSATION</div>
          <h2 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', fontWeight: 500, maxWidth: 650, lineHeight: 1.15, margin: '15px 0' }}>Every great home begins with an idea.</h2>
          <p style={{ maxWidth: 500, lineHeight: 1.8, color: 'rgba(255,255,255,.88)', fontSize: 14 }}>Ready to explore a property or create a space of your own?</p>
          <Link href="/design" className="btn" style={{ marginTop: 12, color: '#26394f', background: '#fff', borderColor: '#fff' }}>Explore design services ↗</Link>
        </div>
      </section>

      <section className="section" style={{ background: '#fff', padding: '78px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 34, alignItems: 'center' }}>
          <div><div className="eyebrow">SEND AN ENQUIRY</div><h2 className="serif" style={{ color: 'var(--navy)', fontSize: 36, fontWeight: 500, margin: '12px 0' }}>Tell us what you need.</h2><p className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>Our enquiry form will be available once secure submission handling and the official contact workflow are configured.</p></div>
          <div className="card" style={{ padding: 26, background: '#faf9f6' }}>
            <div className="eyebrow">PLAN YOUR NEXT MOVE</div><h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500 }}>Book a consultation</h3>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>Meeting calendar, available time slots and confirmations will be connected after the client selects the booking provider and team availability.</p>
            <span style={{ color: '#9b8052', fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>BOOKING INTEGRATION TO BE CONFIGURED</span>
            <div style={{ marginTop: 20 }}><Link href="/properties" className="btn btn-primary">Browse properties ↗</Link></div>
          </div>
        </div>
      </section>
    </main>
  );
}
