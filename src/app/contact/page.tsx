import Link from 'next/link';
import ContactRequestForms from '@/components/ContactRequestForms';

export const metadata = {
  title: 'Contact Monarch Marketing | Islamabad Property Enquiries',
  description: 'Contact Monarch Marketing in Islamabad about property sales, rentals, construction or interior design. Send an enquiry and discuss your next step.',
  alternates: { canonical: '/contact/' },
};

export default function Contact() {
  return (
    <main className="contact-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: 'min(760px, 76vh)', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(90deg,rgba(15,29,43,.88),rgba(15,29,43,.58) 55%,rgba(15,29,43,.16)),url(/Monarch-Marketing/videos/contact-welcoming-villa.webp)', backgroundPosition: 'center', backgroundSize: 'cover' }}>
        <div className="container" style={{ width: '100%', paddingTop: 130, paddingBottom: 100, position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ maxWidth: 690, margin: '0 auto' }}>
            <div className="eyebrow" style={{ color: '#d5e2eb' }}>CONTACT MONARCH · YOUR NEXT CHAPTER</div>
            <h1 className="serif" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(38px,5.2vw,64px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.035em', margin: '20px 0' }}>Contact Monarch Marketing<br /><em style={{ fontStyle: 'normal', color: '#d5e2eb' }}>in Islamabad.</em></h1>
            <p style={{ maxWidth: 550, color: 'rgba(255,255,255,.9)', fontSize: 15, lineHeight: 1.9, marginLeft: 'auto', marginRight: 'auto' }}>From finding the right property to planning a home from the ground up, tell us what you’re imagining. We’ll help you take the next step.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginTop: 28 }}>
              <a href="#contact-details" className="btn" style={{ background: '#fff', color: '#26394f', borderColor: '#fff' }}>Start a conversation ↓</a>
              <Link href="/properties" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.72)' }}>Explore properties</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-details" className="section" style={{ background: '#f5f3ee', padding: 'clamp(58px,8vw,96px) 0', scrollMarginTop: 30 }}>
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 38 }}>
            <div className="eyebrow">LET’S TALK ABOUT YOUR PLANS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,49px)', fontWeight: 500, lineHeight: 1.16, margin: '14px 0' }}>Property, Rental, Construction & Interior Design Enquiries</h2>
            <p className="muted" style={{ lineHeight: 1.85, fontSize: 14, maxWidth: 620 }}>Tell us where you want to live, what kind of space you need, or what you have in mind for your plot.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,310px),1fr))', gap: 26, alignItems: 'stretch' }}>
            <div style={{ background: '#fff', padding: 'clamp(24px,4vw,38px)', border: '1px solid #e7e3dc' }}>
              <div className="eyebrow">HOW WE CAN HELP</div>
              <div style={{ display: 'grid', gap: 0, marginTop: 18 }}>
                {[
                  ['01', 'Property enquiries', 'Share your preferred location, property type, size and budget.'],
                  ['02', 'Construction & design', 'Tell us about your plot, desired floors, style and requirements.'],
                  ['03', 'Personal consultation', 'Arrange a conversation about the options and next steps.'],
                ].map(([n, title, desc]) => (
                  <div key={n} style={{ display: 'grid', gridTemplateColumns: '42px 1fr', gap: 14, padding: '19px 0', borderTop: '1px solid #e8e5df' }}>
                    <span style={{ color: 'var(--gold)', fontSize: 12, letterSpacing: 2 }}>{n}</span>
                    <div><h3 style={{ color: 'var(--navy)', fontSize: 15, margin: '0 0 7px' }}>{title}</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.75, margin: 0 }}>{desc}</p></div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20, padding: 22, color: '#fff', background: 'linear-gradient(120deg,#26394f,#506880)' }}>
                <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING</div>
                <p className="serif" style={{ fontSize: 23, margin: '8px 0 0' }}>A place to call home.</p>
                <p style={{ color: '#e0e7ed', fontSize: 12, margin: '8px 0 0' }}>Property, rentals, construction and interior design in Islamabad.</p>
              </div>
            </div>
            <div style={{ background: '#fff', padding: 'clamp(24px,4vw,38px)', border: '1px solid #e7e3dc', boxShadow: '0 18px 50px rgba(38,57,79,.06)' }}>
              <div className="eyebrow">SEND AN ENQUIRY</div>
              <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(27px,3vw,34px)', fontWeight: 500, lineHeight: 1.2, margin: '12px 0' }}>Tell us what you need.</h2>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, marginBottom: 24 }}>Choose a property or service category and submit your details securely to the Monarch team. You can message us on WhatsApp separately if you wish.</p>
              <ContactRequestForms />
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#26394f', color: '#fff', padding: 'clamp(42px,6vw,66px) 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 650 }}><div className="eyebrow" style={{ color: '#d5e2eb' }}>YOUR VISION · YOUR NEXT STEP</div><h2 className="serif" style={{ fontSize: 'clamp(29px,4vw,43px)', fontWeight: 500, lineHeight: 1.16, margin: '12px 0' }}>Every great home begins with an idea.</h2><p style={{ color: '#dce4ea', fontSize: 13, lineHeight: 1.8, margin: 0 }}>Ready to explore a property or create a space of your own?</p></div>
          <Link href="/design" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Explore design services ↗</Link>
        </div>
      </section>
    </main>
  );
}
