import Link from 'next/link';
import ContactRequestForms from '@/components/ContactRequestForms';
import DesignYourRoomStudio from '@/components/DesignYourRoomStudio';

export const metadata = {
  title: 'Interior Design Studio | Monarch Marketing',
  description: 'Explore room-by-room interior design directions, material palettes and consultation options with Monarch Marketing in Islamabad.',
};

const rooms = [
  { number: '01', name: 'Living rooms', detail: 'Comfortable layouts, considered lighting, layered textures and welcoming spaces.', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85' },
  { number: '02', name: 'Bedrooms', detail: 'Calm colour palettes, practical storage, soft finishes and restful lighting.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85' },
  { number: '03', name: 'Kitchens', detail: 'Thoughtful work zones, cabinetry ideas, durable surfaces and useful details.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85' },
  { number: '04', name: 'Bathrooms', detail: 'Clean finishes, practical fittings, storage and a balanced lighting scheme.', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=85' },
];

const styles = [
  { name: 'Modern', note: 'Clean lines, balanced contrast and uncluttered forms.', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85' },
  { name: 'Warm minimal', note: 'Soft neutrals, natural textures and purposeful simplicity.', image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=85' },
  { name: 'Contemporary', note: 'Current materials, sculptural details and layered lighting.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85' },
];

const packages = [
  { number: '01', name: 'Room refresh', summary: 'A focused direction for one room.', includes: ['Style and colour direction', 'Furniture and layout suggestions', 'Lighting and finish recommendations'] },
  { number: '02', name: 'Complete room design', summary: 'A more detailed plan for a selected space.', includes: ['Room concept and mood direction', 'Material and furniture selections', 'A coordinated design discussion'] },
  { number: '03', name: 'Whole-home interiors', summary: 'A connected design direction across multiple rooms.', includes: ['Room-by-room design brief', 'Consistent palette and finish direction', 'Phased consultation and scope planning'] },
];

export default function DesignPage() {
  return (
    <main className="interiors-page" style={{ background: '#f5f3ee' }}>
      <section style={{ minHeight: 'min(720px, 76vh)', position: 'relative', display: 'flex', alignItems: 'center', color: '#fff', backgroundImage: 'linear-gradient(90deg,rgba(17,31,44,.82),rgba(17,31,44,.48) 62%,rgba(17,31,44,.18)),url(/Monarch-Marketing/videos/interiors-luxury-living-room.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container" style={{ width: '100%', paddingTop: 130, paddingBottom: 92, position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div className="eyebrow" style={{ color: '#e5d8bd' }}>MONARCH INTERIORS · ISLAMABAD</div>
            <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,72px)', fontWeight: 500, lineHeight: 1.08, letterSpacing: '-.035em', margin: '20px 0' }}>Spaces that feel<br /><em style={{ color: '#e5d8bd', fontStyle: 'normal' }}>like your own.</em></h1>
            <p style={{ maxWidth: 570, margin: '0 auto', color: 'rgba(255,255,255,.91)', fontSize: 15, lineHeight: 1.9 }}>Interior design for the way you live — from a single room refresh to a considered look across your whole home.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 28 }}>
              <a href="#interior-consultation" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Discuss your space ↓</a>
              <a href="#room-design" className="btn" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.75)' }}>Explore room designs</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff', padding: 'clamp(62px,8vw,100px) 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 'clamp(28px,6vw,76px)', alignItems: 'center' }}>
          <div>
            <div className="eyebrow">DESIGN THAT STARTS WITH YOU</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4.5vw,52px)', fontWeight: 500, lineHeight: 1.14, margin: '15px 0 18px' }}>A beautiful room should work beautifully, too.</h2>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.95 }}>We begin with your space, your routine and the feeling you want to create. From there, we can shape a clear interior direction around layout, furniture, lighting, materials and colour.</p>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.9 }}>Whether you are updating an existing home or finishing a newly built one, the conversation starts with what matters to you.</p>
            <Link href="/contact" className="btn btn-outline" style={{ marginTop: 12 }}>Meet the Monarch team ↗</Link>
          </div>
          <div style={{ minHeight: 430, backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=88)', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '18px 18px 0 #eae7df' }} role="img" aria-label="Warm contemporary home interior" />
        </div>
      </section>

      <section id="room-design" className="section" style={{ padding: 'clamp(60px,8vw,96px) 0', scrollMarginTop: 25 }}>
        <div className="container">
          <div style={{ maxWidth: 690, marginBottom: 36 }}>
            <div className="eyebrow">ROOM-BY-ROOM DESIGN</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '13px 0' }}>Every room has its own character.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.85 }}>Explore the spaces we can help you plan. Images are design inspiration, not completed Monarch client projects.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,245px),1fr))', gap: 18 }}>
            {rooms.map((room) => (
              <article key={room.number} style={{ background: '#fff', border: '1px solid #e9e5de' }}>
                <div role="img" aria-label={room.name + ' interior inspiration'} style={{ height: 245, backgroundImage: `url(${room.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '23px 22px 25px' }}>
                  <div className="eyebrow">{room.number} / SPACE</div>
                  <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '10px 0 8px' }}>{room.name}</h3>
                  <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{room.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DesignYourRoomStudio />

      <section className="section" style={{ background: '#fff', padding: 'clamp(60px,8vw,96px) 0' }}>
        <div className="container">
          <div style={{ maxWidth: 690, marginBottom: 34 }}>
            <div className="eyebrow">FIND YOUR DESIGN LANGUAGE</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '13px 0' }}>A style that feels natural to you.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.85 }}>A starting point for the conversation. Your final direction can combine elements from different styles.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 20 }}>
            {styles.map((style) => (
              <article key={style.name}>
                <div role="img" aria-label={style.name + ' interior inspiration'} style={{ height: 290, backgroundImage: `url(${style.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 25, fontWeight: 500, margin: '17px 0 6px' }}>{style.name}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{style.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(60px,8vw,96px) 0', background: '#eae7df' }}>
        <div className="container">
          <div style={{ maxWidth: 690, marginBottom: 34 }}>
            <div className="eyebrow">WAYS TO WORK WITH US</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,50px)', fontWeight: 500, lineHeight: 1.15, margin: '13px 0' }}>The right level of support for your space.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.85 }}>Choose a starting point. Final scope, deliverables and pricing are discussed after we understand your rooms and requirements.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 18 }}>
            {packages.map((item) => (
              <article key={item.number} style={{ background: '#fff', padding: 'clamp(23px,3vw,31px)', border: '1px solid #e3ded5', display: 'flex', flexDirection: 'column' }}>
                <div className="eyebrow">{item.number} / SERVICE</div>
                <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 27, fontWeight: 500, margin: '13px 0 8px' }}>{item.name}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.8 }}>{item.summary}</p>
                <ul style={{ paddingLeft: 18, margin: '10px 0 24px', color: 'var(--muted)', fontSize: 12, lineHeight: 2.1 }}>
                  {item.includes.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <a href="#interior-consultation" className="btn btn-outline" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Discuss this service ↓</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff', padding: 'clamp(60px,8vw,96px) 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 34, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">HOW THE PROCESS WORKS</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(33px,4.3vw,48px)', fontWeight: 500, lineHeight: 1.15, margin: '13px 0' }}>A clear path from idea to direction.</h2>
          </div>
          <div style={{ display: 'grid', gap: 0 }}>
            {[
              ['01', 'Tell us about your space', 'Share room types, approximate sizes, location and what you want to improve.'],
              ['02', 'Explore the direction', 'Discuss your preferred style, colours, materials and practical needs.'],
              ['03', 'Confirm the scope', 'We will discuss the appropriate service, deliverables, timeline and quotation.'],
            ].map(([number, title, description]) => (
              <div key={number} style={{ display: 'grid', gridTemplateColumns: '42px 1fr', gap: 14, padding: '19px 0', borderTop: '1px solid #e8e5df' }}>
                <span style={{ color: 'var(--gold)', fontSize: 12, letterSpacing: 2 }}>{number}</span>
                <div><h3 style={{ color: 'var(--navy)', fontSize: 15, margin: '0 0 7px' }}>{title}</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="interior-consultation" className="section" style={{ background: '#f5f3ee', padding: 'clamp(60px,8vw,96px) 0', scrollMarginTop: 25 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 28, alignItems: 'start' }}>
          <div style={{ paddingTop: 12 }}>
            <div className="eyebrow">BOOK A DESIGN CONVERSATION</div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px,4.5vw,52px)', fontWeight: 500, lineHeight: 1.14, margin: '14px 0' }}>Let’s talk about the space you want to create.</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.9 }}>Share a few details and your enquiry will be saved to the existing Monarch Admin Dashboard. You can choose to continue on WhatsApp after submitting.</p>
            <p className="muted" style={{ fontSize: 11, lineHeight: 1.8 }}>A consultation request is not a confirmed appointment. The team will follow up to discuss availability and next steps.</p>
          </div>
          <ContactRequestForms initialCategory="Interior Design" />
        </div>
      </section>

      <section style={{ background: '#26394f', color: '#fff', padding: 'clamp(44px,6vw,70px) 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 650 }}>
            <div className="eyebrow" style={{ color: '#e5d8bd' }}>PLAN THE HOME · THEN STYLE THE ROOMS</div>
            <h2 className="serif" style={{ fontSize: 'clamp(29px,4vw,43px)', fontWeight: 500, lineHeight: 1.16, margin: '12px 0' }}>Already imagining your home?</h2>
            <p style={{ color: '#dce4ea', fontSize: 13, lineHeight: 1.8, margin: 0 }}>Use Imagine Your Home for an early layout concept, then bring your interior ideas to the Monarch design conversation.</p>
          </div>
          <Link href="/imagine" className="btn" style={{ color: '#26394f', background: '#fff', borderColor: '#fff' }}>Open Imagine Your Home ↗</Link>
        </div>
      </section>
      <p className="container muted" style={{ padding: '22px 0', fontSize: 10, lineHeight: 1.8, margin: 0 }}>Interior imagery is illustrative inspiration. Final design drawings, material specifications, site measurements, structural changes and construction work require separate professional review and confirmation.</p>
    </main>
  );
}
