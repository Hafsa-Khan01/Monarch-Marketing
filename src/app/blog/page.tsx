import Link from 'next/link';
import { journalPosts } from '@/data/journal';

export const metadata = {
  title: 'The Journal | Property, Construction & Interiors | Monarch',
  description: 'Explore thoughtful property guides, Islamabad real estate stories, construction insights and interior design ideas from Monarch Marketing and Builders.',
};

const imageUrl = (image: string, _width = 1200) => {
  const images: Record<string, string> = {
    'photo-1600607687920-4e2a09cf159d': '/Monarch-Marketing/videos/b17-residential-street.webp',
    'photo-1600585154340-be6161a56a0c': '/Monarch-Marketing/videos/construction-building-progress.webp',
    'photo-1600210492486-724fe5c67fb0': '/Monarch-Marketing/videos/interiors-luxury-living-room.webp',
    'photo-1600607687939-ce8a6c25118c': '/Monarch-Marketing/videos/reviews-client-consultation.webp',
    'monarch-villas-feature': '/Monarch-Marketing/videos/faisal-hills-residential-home.webp',
    'villa-detail-exterior': '/Monarch-Marketing/videos/home-signature-villa.webp',
    'villa-detail-interior': '/Monarch-Marketing/videos/rentals-luxury-apartment-interior.webp',
    'villa-detail-community': '/Monarch-Marketing/videos/multi-gardens-aerial-community.webp',
  };
  return images[image] || '/Monarch-Marketing/videos/properties-modern-villa.webp';
};

export default function BlogPage() {
  const featured = journalPosts.find((post) => post.featured) ?? journalPosts[0];
  const stories = journalPosts.filter((post) => post.slug !== featured.slug);
  const categories = Array.from(new Set(journalPosts.map((post) => post.category)));

  return (
    <main className="monarch-journal">
      <section className="journal-intro">
        <div className="container journal-intro-inner">
          <div className="eyebrow">THE MONARCH JOURNAL</div>
          <h1 className="serif">Islamabad Property & Home Guides<br /><em>Ideas for living well.</em></h1>
          <p>Ideas and practical guidance for buying, building and creating spaces across Islamabad.</p>
          <a className="journal-scroll-link" href="#journal-stories">Explore the journal <span>↓</span></a>
        </div>
      </section>

      <section className="journal-feature-section container" aria-labelledby="journal-feature-heading">
        <div className="journal-section-kicker"><span>01</span> EDITOR'S FEATURE</div>
        <article className="journal-feature">
          <Link href={`/blog/${featured.slug}/`} className="journal-feature-image" aria-label={`Read ${featured.title}`}>
            <img src={imageUrl(featured.image, 1600)} alt={featured.imageAlt} width="1200" height="750" fetchPriority="high" decoding="async" />
          </Link>
          <div className="journal-feature-copy">
            <div className="journal-category">{featured.category}</div>
            <h2 id="journal-feature-heading" className="serif"><Link href={`/blog/${featured.slug}/`}>{featured.title}</Link></h2>
            <p>{featured.excerpt}</p>
            <div className="journal-meta"><span>{featured.author}</span><i /> <span>{featured.readTime}</span></div>
            <Link className="journal-read-link" href={`/blog/${featured.slug}/`}>Read the story <span>↗</span></Link>
          </div>
        </article>
      </section>

      <section className="journal-list-section" id="journal-stories">
        <div className="container">
          <div className="journal-list-heading">
            <div><div className="journal-section-kicker"><span>02</span> FROM THE JOURNAL</div><h2 className="serif">Ideas worth your time.</h2></div>
            <p>Useful perspectives for the decisions that shape a property, a project and a home.</p>
          </div>
          <div className="journal-category-row" aria-label="Journal categories">
            {categories.map((category) => <span key={category}>{category}</span>)}
          </div>
          <div className="journal-card-grid">
            {stories.map((post, index) => (
              <article className="journal-card" key={post.slug}>
                <Link href={`/blog/${post.slug}/`} className="journal-card-image" aria-label={`Read ${post.title}`}>
                  <img src={imageUrl(post.image, 1000)} alt={post.imageAlt} width="800" height="500" loading="lazy" decoding="async" />
                  <span className="journal-card-number">0{index + 2}</span>
                </Link>
                <div className="journal-card-content">
                  <div className="journal-category">{post.category}</div>
                  <h3 className="serif"><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                  <div className="journal-card-footer"><span>{post.readTime}</span><Link href={`/blog/${post.slug}/`}>Read article <span>↗</span></Link></div>
                </div>
              </article>
            ))}
          </div>
          <p className="journal-disclaimer">Company milestones, team experience and service details are provided by Monarch Marketing and Builders. Property, legal, construction and design decisions should be confirmed with the relevant qualified professionals.</p>
        </div>
      </section>

      <section className="journal-contact">
        <div className="container journal-contact-inner">
          <div><div className="eyebrow">A CONVERSATION STARTS HERE</div><h2 className="serif">Planning your next move?</h2><p>Tell us what you have in mind. We’ll help you take the next step with clarity.</p></div>
          <Link href="/contact/" className="journal-contact-link">Talk to Monarch <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
