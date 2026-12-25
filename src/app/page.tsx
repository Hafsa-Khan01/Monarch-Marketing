import Link from 'next/link';
import { journalPosts } from '@/data/journal';

const services = [
  {
    number: '01',
    title: 'Property Sales',
    description: 'Find and buy a property with clear information and guidance from our team.',
    action: 'View properties for sale',
    href: '/properties',
    image: '/Monarch-Marketing/videos/properties-modern-villa-800.webp',
    alt: 'Contemporary residential property exterior',
  },
  {
    number: '02',
    title: 'Rentals',
    description: 'Explore rental options and tell us what you need in your next home.',
    action: 'Explore rentals',
    href: '/rentals',
    image: '/Monarch-Marketing/videos/rentals-luxury-apartment-interior-800.webp',
    alt: 'Bright modern rental apartment interior',
  },
  {
    number: '03',
    title: 'Construction',
    description: 'Discuss your plot, requirements and the process of planning a home.',
    action: 'Discuss construction',
    href: '/construction',
    image: '/Monarch-Marketing/videos/construction-building-progress-800.webp',
    alt: 'Residential home construction in progress',
  },
  {
    number: '04',
    title: 'Interior Design',
    description: 'Explore interior ideas, home concepts and a direction for your space.',
    action: 'Explore interiors',
    href: '/design',
    image: '/Monarch-Marketing/videos/interiors-luxury-living-room-800.webp',
    alt: 'Calm contemporary living room interior',
  },
];

const locations = [
  { number: '01', name: 'Faisal Hills', href: '/locations/faisal-hills', note: 'Explore the area', image: '/Monarch-Marketing/videos/community-gateway-800.webp' },
  { number: '02', name: 'Multi Gardens', href: '/locations/multi-gardens', note: 'Including B-17', image: '/Monarch-Marketing/videos/multi-gardens-entrance-sign-800.webp' },
  { number: '03', name: 'Faisal Margalla City', href: '/locations/faisal-margalla-city', note: 'Explore the area', image: '/Monarch-Marketing/videos/faisal-margalla-city-800.webp' },
];

const journalImages: Record<string, string> = {
  'photo-1600607687920-4e2a09cf159d': '/Monarch-Marketing/videos/properties-modern-villa-800.webp',
  'photo-1600585154340-be6161a56a0c': '/Monarch-Marketing/videos/home-signature-villa-800.webp',
  'photo-1600210492486-724fe5c67fb0': '/Monarch-Marketing/videos/interiors-luxury-living-room-800.webp',
  'photo-1600607687939-ce8a6c25118c': '/Monarch-Marketing/videos/community-gateway-800.webp',
};
const imageUrl = (image: string) => journalImages[image] || '/Monarch-Marketing/videos/properties-modern-villa-800.webp';
const latestArticles = journalPosts.filter((post) => post.slug !== 'building-trust-across-islamabad').slice(0, 3);

export const metadata = {
  title: 'Monarch Marketing | Property, Rentals, Construction & Interiors',
  description: 'Explore property sales, rentals, construction and interior design with Monarch Marketing in Islamabad, serving Faisal Hills, Multi Gardens (including B-17) and Faisal Margalla City.',
};

export default function Home() {
  return (
    <main className="monarch-home">
      <section className="home-hero">
        <img className="home-hero-image" src="/Monarch-Marketing/videos/home-signature-villa-1200.webp" srcSet="/Monarch-Marketing/videos/home-signature-villa-480.webp 480w, /Monarch-Marketing/videos/home-signature-villa-800.webp 800w, /Monarch-Marketing/videos/home-signature-villa-1200.webp 1200w" sizes="100vw" alt="" aria-hidden="true" width="1600" height="900" fetchPriority="high" decoding="async" />
        <div className="home-hero-shade" />
        <div className="container home-hero-content">
          <div className="eyebrow">MONARCH MARKETING · ISLAMABAD</div>
          <h1 className="serif">Property, rentals,<br /><em>construction and interiors.</em></h1>
          <p>Explore property opportunities, find a rental, plan construction or shape the interior of your home in Islamabad.</p>
          <p className="home-hero-service-area">Serving Faisal Hills, Multi Gardens (including B-17) and Faisal Margalla City.</p>
          <div className="home-hero-actions">
            <Link href="#services" className="btn home-light-btn">Explore our services <span>↓</span></Link>
            <Link href="/contact" className="btn home-ghost-btn">Talk to Monarch <span>↗</span></Link>
          </div>
        </div>
        <div className="hero-video-caption">PROPERTY · HOME · POSSIBILITY</div>
        <a className="hero-scroll-cue" href="#services">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="home-services section" id="services">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow">WHAT WE DO</div><h2 className="serif">Four ways to move forward.</h2></div>
            <p>Choose the service that matches what you are planning. Each has its own page and a clear next step.</p>
          </div>
          <div className="home-service-grid">
            {services.map((service) => (
              <article className="home-service-card" key={service.href}>
                <Link href={service.href} className="home-service-image" aria-label={service.action}>
                  <img
                    src={service.image}
                    srcSet={service.image.replace('-800.webp', '-480.webp') + ' 480w, ' + service.image + ' 800w, ' + service.image.replace('-800.webp', '-1200.webp') + ' 1200w'}
                    sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 25vw"
                    alt={service.alt}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="home-service-number">{service.number}</span>
                </Link>
                <div className="home-service-copy">
                  <h3 className="serif">{service.title}</h3>
                  <p>{service.description}</p>
                  <Link href={service.href} className="home-service-link">{service.action} <span>↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-intro section">
        <div className="container home-intro-grid">
          <div className="home-intro-kicker"><span>01</span><div className="eyebrow">THE MONARCH APPROACH</div></div>
          <div className="home-intro-copy">
            <h2 className="serif">A clearer way to make<br /><em>your next move.</em></h2>
            <p>Whether you are exploring a property, looking for a rental or planning a home, start with the details that matter to you. Share your requirements and discuss the options and next steps with Monarch.</p>
            <Link href="/about" className="text-link">Get to know Monarch <span>↗</span></Link>
          </div>
          <div className="home-intro-image" role="img" aria-label="Contemporary home surrounded by landscaped greenery" />
        </div>
      </section>

      <section className="home-locations section">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow">WHERE WE FOCUS</div><h2 className="serif">Explore the areas.</h2></div>
            <p>Start with the communities you are considering. Ask Monarch about current inventory and confirm property details independently.</p>
          </div>
          <div className="home-location-grid">
            {locations.map((location, index) => (
              <Link href={location.href} className={`home-location-card home-location-card-${index + 1}`} key={location.name}>
                <div className="home-location-image"><img src={location.image} alt="" width="800" height="500" loading="lazy" decoding="async" /></div>
                <div className="home-location-overlay" />
                <div className="home-location-meta"><span>0{index + 1} / AREA</span><span>↗</span></div>
                <div className="home-location-title"><h3 className="serif">{location.name}</h3><span>{location.note}</span></div>
              </Link>
            ))}
          </div>
          <p className="home-disclaimer">Images are illustrative. Property inventory, prices, availability, development details and approvals must be confirmed directly with the relevant parties.</p>
          <div className="home-area-more"><Link href="/locations" className="text-link">View all area guides <span>↗</span></Link></div>
        </div>
      </section>

      <section className="home-design section">
        <div className="container home-design-grid">
          <div className="home-design-visual">
            <div className="home-design-photo" />
            <div className="home-design-note"><span>YOUR IDEAS,</span><strong className="serif">Taking shape.</strong></div>
          </div>
          <div className="home-design-copy">
            <div className="eyebrow">IMAGINE YOUR HOME</div>
            <h2 className="serif">Start with the home<br /><em>you have in mind.</em></h2>
            <p>Explore a style, arrange a preliminary room layout and create a design brief to help communicate your ideas before a professional design discussion.</p>
            <div className="home-design-actions">
              <Link href="/imagine" className="btn btn-primary">Open the design studio <span>↗</span></Link>
              <Link href="/construction" className="text-link">Construction <span>↗</span></Link>
              <Link href="/design" className="text-link">Interior design <span>↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-journal section">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow">THE MONARCH JOURNAL</div><h2 className="serif">Ideas for your next move.</h2></div>
            <Link href="/blog" className="text-link">Visit the journal <span>↗</span></Link>
          </div>
          <div className="home-journal-grid">
            {latestArticles.map((post) => (
              <article className="home-journal-card" key={post.slug}>
                <Link href={`/blog/${post.slug}/`} className="home-journal-image">
                  <img src={imageUrl(post.image)} alt={post.imageAlt} loading="lazy" />
                </Link>
                <div className="home-journal-copy">
                  <div className="eyebrow">{post.category}</div>
                  <h3 className="serif"><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}/`} className="home-service-link">Read article <span>↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-closing section">
        <div className="container">
          <div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h2 className="serif">Tell us what you are<br /><em>planning next.</em></h2>
          <p>Share your property requirements, rental needs or home ideas with Monarch.</p>
          <div className="home-closing-actions"><Link href="/contact" className="btn btn-primary">Start an enquiry <span>↗</span></Link><Link href="/about" className="btn btn-outline">About Monarch</Link></div>
        </div>
      </section>
    </main>
  );
}
