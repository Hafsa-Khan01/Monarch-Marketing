import Link from 'next/link';

export const metadata = {
  title: 'Interior Design Services | Monarch Marketing',
  description: 'Explore room-by-room and whole-home interior design services, material and finish guidance, and consultation-led planning with Monarch Marketing.',
};

const services = [
  { n: '01', title: 'Living spaces', desc: 'Create welcoming lounges and family areas with considered furniture layouts, lighting, textures and finishes.', photo: 'photo-1600210492486-724fe5c67fb0' },
  { n: '02', title: 'Bedrooms & wardrobes', desc: 'Plan restful bedrooms with practical storage, layered lighting, soft furnishings and a cohesive colour direction.', photo: 'photo-1616486338812-3dadae4b4ace' },
  { n: '03', title: 'Kitchens & dining', desc: 'Bring together workflow, cabinetry, surfaces, storage and dining spaces around everyday use.', photo: 'photo-1600607687939-ce8a6c25118c' },
  { n: '04', title: 'Bathrooms & finishes', desc: 'Explore tile combinations, fittings, mirrors, lighting and durable surface choices for a considered finish.', photo: 'photo-1600566753190-17f0baa2a6c3' },
];

const inspiration = [
  { title: 'Warm contemporary', note: 'Natural textures · Soft neutrals · Clean lines', photo: 'photo-1600607687920-4e2a09cf159d' },
  { title: 'Modern minimal', note: 'Calm palettes · Simple forms · Useful storage', photo: 'photo-1600566753086-00f18fb6b3ea' },
  { title: 'Timeless elegance', note: 'Balanced contrast · Layered lighting · Rich detail', photo: 'photo-1600607687939-ce8a6c25118c' },
];

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`;

export default function DesignPage() {
  return (
    <main className="design-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: 'min(650px, 70vh)', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(90deg,rgba(17,31,44,.88),rgba(17,31,44,.56) 58%,rgba(17,31,44,.2)),url(/Monarch-Marketing/videos/interiors-luxury-living-room.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 130, paddingBottom: 92, position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH INTERIORS · DESIGN SERVICES</div>
          <h1 className="serif" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(40px,5.5vw,68px)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.04em', maxWidth: 760, margin: '20px 0' }}>Spaces that feel<br /><em style={{ fontStyle: 'normal', color: '#d5e2eb' }}>like yours.</em></h1>
          <p style={{ color: 'rgba(255,255,255,.92)', lineHeight: 1.9, maxWidth: 570, fontSize: 15, margin: 0 }}>Thoughtful interior design for the way you live. From a single room to a complete home, shape a clear direction for every detail.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 29 }}>
            <Link href="/contact" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Book an interior consultation ↗</Link>
            <a href="#interior-services" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.75)' }}>Explore services ↓</a>
          </div>
        </div>
      </section>

      <section id="interior-services" className="section" style={{ padding: 'clamp(58px,7vw,88px) 0', background: '#fff' }}>
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 36 }}>
            <div className="eyebrow">01 / INTERIOR DESIGN SERVICES</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,49px)', fontWeight: 500, lineHeight: 1.16, margin: '13px 0' }}>Designed around your everyday life.</h2>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, margin: 0 }}>Choose the spaces you want to work on. We can help bring the layout, materials, lighting and finishing details into one considered direction.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,245px),1fr))', gap: 18 }}>
            {services.map((service) => (
              <article key={service.n} style={{ background: '#f7f6f2', border: '1px solid #ebe8e1', overflow: 'hidden' }}>
                <div role="img" aria-label={service.title + ' interior inspiration'} style={{ aspectRatio: '4 / 3', backgroundImage: `url(${image(service.photo)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
                <div style={{ padding: '23px 23px 26px' }}>
                  <div style={{ color: 'var(--gold)', fontSize: 10, letterSpacing: 1.8, fontWeight: 700 }}>{service.n} / SPACE</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 23, fontWeight: 500, lineHeight: 1.2, margin: '10px 0 9px' }}>{service.title}</h3>
                  <p className="muted" style={{ fontSize: 12, lineHeight: 1.85, margin: 0 }}>{service.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(58px,7vw,88px) 0', background: '#f5f3ee' }}>
        <div className="container">
          <div style={{ maxWidth: 730, marginBottom: 34 }}>
            <div className="eyebrow">02 / STYLE DIRECTIONS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,49px)', fontWeight: 500, lineHeight: 1.16, margin: '13px 0' }}>Find a look that feels right.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.85, margin: 0 }}>A few visual directions to help start the conversation. These images are inspiration references, not a claim of completed Monarch projects.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 20 }}>
            {inspiration.map((item) => (
              <article key={item.title} style={{ background: '#fff', border: '1px solid #e9e5dc' }}>
                <div role="img" aria-label={item.title + ' style inspiration'} style={{ aspectRatio: '5 / 4', backgroundImage: `url(${image(item.photo)})`, backgroundPosition: 'center', backgroundSize: 'cover' }} />
                <div style={{ padding: '19px 21px 22px' }}>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 22, fontWeight: 500, margin: '0 0 6px' }}>{item.title}</h3>
                  <p className="muted" style={{ fontSize: 11, lineHeight: 1.7, margin: 0 }}>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(58px,7vw,82px) 0', background: '#eae7df' }}>
        <div className="container">
          <div style={{ maxWidth: 720, marginBottom: 34 }}>
            <div className="eyebrow">03 / HOW WE WORK</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(32px,4.2vw,47px)', fontWeight: 500, lineHeight: 1.16, margin: '13px 0' }}>A clear process, from first brief to final details.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,210px),1fr))', gap: 14 }}>
            {[
              ['01', 'Discover', 'Tell us about your space, priorities, preferred style and budget range.'],
              ['02', 'Develop', 'We discuss layout direction, colours, materials, furniture and lighting choices.'],
              ['03', 'Refine', 'Review the proposed direction and refine the details around your feedback.'],
              ['04', 'Plan next steps', 'Agree the scope, deliverables and any further professional support required.'],
            ].map(([n, title, desc]) => (
              <article key={n} style={{ background: 'rgba(255,255,255,.68)', padding: '25px 22px', borderTop: '2px solid var(--gold)' }}>
                <div style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>{n}</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 23, fontWeight: 500, margin: '13px 0 8px' }}>{title}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(58px,7vw,82px) 0', background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,290px),1fr))', gap: 'clamp(28px,5vw,58px)', alignItems: 'center' }}>
          <div role="img" aria-label="Interior material and finish inspiration" style={{ minHeight: 390, backgroundImage: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88)', backgroundPosition: 'center', backgroundSize: 'cover', boxShadow: '16px 16px 0 #eae7df' }} />
          <div style={{ maxWidth: 520 }}>
            <div className="eyebrow">04 / DESIGN ENGAGEMENT</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '14px 0' }}>One room or the whole home.</h2>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 14 }}>Start with a focused room refresh, bring several spaces together, or discuss a complete home interior. The scope, deliverables and quotation are confirmed after we understand your space and requirements.</p>
            <ul className="muted" style={{ paddingLeft: 19, fontSize: 13, lineHeight: 2 }}>
              <li>Single-room design direction</li>
              <li>Selected spaces and connected areas</li>
              <li>Whole-home interior planning</li>
              <li>Material, colour and finish guidance</li>
            </ul>
            <Link href="/contact" className="btn btn-primary" style={{ marginTop: 10 }}>Request a design consultation ↗</Link>
          </div>
        </div>
      </section>

      <section style={{ background: '#26394f', color: '#fff', padding: 'clamp(48px,6vw,76px) 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 650 }}>
            <div className="eyebrow" style={{ color: '#d5e2eb' }}>LET'S TALK ABOUT YOUR SPACE</div>
            <h2 className="serif" style={{ fontSize: 'clamp(30px,4vw,44px)', fontWeight: 500, lineHeight: 1.16, margin: '12px 0' }}>Good design starts with a conversation.</h2>
            <p style={{ color: '#dce4ea', fontSize: 13, lineHeight: 1.8, margin: 0 }}>Share your room, your ideas and what you want to improve. We will take it from there.</p>
          </div>
          <Link href="/contact" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Arrange a consultation ↗</Link>
        </div>
      </section>
    </main>
  );
}
