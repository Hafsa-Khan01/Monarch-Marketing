import Link from 'next/link';
import HeroSearch from '@/components/HeroSearch';
import ClientReviews from '@/components/ClientReviews';

const locations = [
  { number: '01', name: 'Faisal Hills', href: '/locations/faisal-hills', note: 'Explore the area', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1100&q=85' },
  { number: '02', name: 'B-17 Islamabad', href: '/locations/b-17', note: 'Discover the community', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100&q=85' },
  { number: '03', name: 'Multi Gardens', href: '/locations/multi-gardens', note: 'View location details', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1100&q=85' },
];

export const metadata = {
  title: 'Monarch Marketing | Find Your Property. Build Your Dream Home.',
  description: 'Explore property opportunities in Faisal Hills, B-17 Islamabad and Multi Gardens, or begin planning a custom home with Monarch Marketing.',
};

export default function Home() {
  return (
    <main className="monarch-home">
      <section className="home-hero">
        <video className="home-hero-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2200&q=85" aria-hidden="true">
          <source src="https://videos.pexels.com/video-files/40807486/40807486-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <div className="home-hero-shade" />
        <div className="container home-hero-content">
          <div className="eyebrow">MONARCH MARKETING · ISLAMABAD</div>
          <h1 className="serif">A place to belong.<br /><em>A home to become.</em></h1>
          <p>Discover considered property opportunities and bring your vision for home to life.</p>
          <div className="home-hero-actions">
            <Link href="/properties" className="btn home-light-btn">Explore properties</Link>
            <Link href="/rentals" className="btn home-ghost-btn">Find rentals</Link>
            <Link href="/construction" className="btn home-ghost-btn">Build your home</Link>
          </div>
          <div className="home-hero-search"><HeroSearch /></div>
        </div>
        <div className="hero-video-caption">REAL HOMES · REAL POSSIBILITIES</div>
        <a className="hero-scroll-cue" href="#discover">SCROLL TO DISCOVER <span>↓</span></a>
      </section>

      <section className="home-intro section" id="discover">
        <div className="container home-intro-grid">
          <div className="home-intro-kicker"><span>01</span><div className="eyebrow">THE MONARCH APPROACH</div></div>
          <div className="home-intro-copy">
            <h2 className="serif">More than a property.<br /><em>A place for what comes next.</em></h2>
            <p>Whether you are searching for the right place or planning a home from the ground up, every good decision starts with clarity. Explore your options, understand the next steps and shape a direction that feels right.</p>
            <Link href="/about" className="text-link">Get to know Monarch <span>↗</span></Link>
          </div>
          <div className="home-intro-image" role="img" aria-label="Contemporary home surrounded by landscaped greenery" />
        </div>
      </section>

      <section className="home-locations section">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow">A PLACE TO BEGIN</div><h2 className="serif">Explore the locations.</h2></div>
            <p>Start with the areas you are considering. Ask Monarch for current inventory, pricing and verified project information.</p>
          </div>
          <div className="home-location-grid">
            {locations.map((location, index) => (
              <Link href={location.href} className={`home-location-card home-location-card-${index + 1}`} key={location.name}>
                <div className="home-location-image" style={{ backgroundImage: `url("${location.image}")` }} />
                <div className="home-location-overlay" />
                <div className="home-location-meta"><span>0{index + 1} / LOCATION</span><span>↗</span></div>
                <div className="home-location-title"><h3 className="serif">{location.name}</h3><span>{location.note}</span></div>
              </Link>
            ))}
          </div>
          <p className="home-disclaimer">Images are illustrative. Property inventory, prices, availability, development details and approvals must be confirmed directly with the relevant parties.</p>
        </div>
      </section>

      <section className="home-design section">
        <div className="container home-design-grid">
          <div className="home-design-visual">
            <div className="home-design-photo" />
            <div className="home-design-note"><span>YOUR IDEAS,</span><strong className="serif">Taking shape.</strong></div>
          </div>
          <div className="home-design-copy">
            <div className="eyebrow">A LITTLE SPACE TO DREAM</div>
            <h2 className="serif">Imagine the home<br /><em>you have in mind.</em></h2>
            <p>Explore a style, arrange a preliminary room layout and create a design brief to help communicate your ideas before a professional design discussion.</p>
            <Link href="/imagine" className="btn btn-primary">Enter the design studio <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="home-construction">
        <div className="home-construction-image" />
        <div className="home-construction-panel">
          <div className="eyebrow">FROM FIRST IDEA TO FINISH</div>
          <h2 className="serif">Build a home<br /><em>that feels like yours.</em></h2>
          <p>Talk through your plot, lifestyle and requirements. Start with a thoughtful conversation about the home you want to create.</p>
          <Link href="/construction" className="btn home-light-btn">Explore construction <span>↗</span></Link>
        </div>
      </section>

      <ClientReviews />

      <section className="home-closing section">
        <div className="container">
          <div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h2 className="serif">Let's find the right way<br /><em>to make it home.</em></h2>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}><Link href="/contact" className="btn btn-primary">Start a conversation <span>↗</span></Link><Link href="/blog" className="btn btn-outline">Read the journal <span>↗</span></Link></div>
        </div>
      </section>
    </main>
  );
}
