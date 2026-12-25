import Link from 'next/link';
import { notFound } from 'next/navigation';
import { journalPosts } from '@/data/journal';

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  return post ? {
    title: `${post.title} | Monarch Journal`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [imageUrl(post.image)] },
  } : {};
}

const imageUrl = (image: string) => {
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
  return images[image] || '/Monarch-Marketing/videos/properties-modern-villa-800.webp';
};

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = journalPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main className="monarch-article-page">
      <div className="article-topline"><div className="container"><Link href="/blog/">← Back to The Journal</Link><span>MONARCH MARKETING &amp; BUILDERS</span></div></div>
      <header className="article-header">
        <div className="container article-header-inner">
          <div className="journal-category">{post.category}</div>
          <h1 className="serif">{post.title}</h1>
          <p className="article-deck">{post.excerpt}</p>
          <div className="article-byline"><span>By <strong>{post.author}</strong></span>{post.publishedAt ? <><i /><span>{post.publishedAt}</span></> : null}<i /><span>{post.readTime}</span></div>
        </div>
      </header>

      <div className="container article-hero-image"><img src={imageUrl(post.image)} alt={post.imageAlt} width="1200" height="750" fetchPriority="high" decoding="async" /></div>

      {post.gallery?.length ? (
        <section className="container article-photo-gallery" aria-label="Monarch Villas photo gallery">
          {post.gallery.map((photo) => (
            <figure key={photo.image}>
              <img src={imageUrl(photo.image)} alt={photo.alt} width="800" height="600" loading="lazy" decoding="async" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      <div className="container article-layout">
        <aside className="article-aside">
          <div className="article-aside-label">IN THIS ARTICLE</div>
          <ol>{post.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading}</a></li>)}</ol>
          <div className="article-aside-note">Thoughtful decisions begin with good questions and reliable information.</div>
        </aside>
        <article className="article-body">
          <p className="article-opening">{post.sections[0].paragraphs[0]}</p>
          {post.sections.map((section, index) => (
            <section className="article-content-section" id={`section-${index + 1}`} key={section.heading}>
              <h2 className="serif">{section.heading}</h2>
              {section.paragraphs.slice(index === 0 ? 1 : 0).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
            </section>
          ))}
          <div className="article-key-points"><div className="eyebrow">A FEW THINGS TO REMEMBER</div><p>{post.focus}</p></div>
          <p className="article-disclaimer">Company milestones, team experience and service details in this article are provided by Monarch Marketing and Builders. This article is general information, not legal, financial or technical advice. Confirm current details with the relevant authorities and qualified professionals before making a decision.</p>
          <div className="article-end-links"><Link href="/blog/">← Explore more stories</Link><Link href="/contact/">Discuss your requirements ↗</Link></div>
        </article>
      </div>

      <section className="article-related">
        <div className="container">
          <div className="journal-section-kicker"><span>+</span> CONTINUE READING</div>
          <h2 className="serif">More from the journal.</h2>
          <div className="article-related-grid">
            {related.map((item) => <article className="article-related-card" key={item.slug}>
              <Link href={`/blog/${item.slug}/`}><img src={imageUrl(item.image)} alt={item.imageAlt} width="800" height="500" loading="lazy" decoding="async" /></Link>
              <div className="journal-category">{item.category}</div>
              <h3 className="serif"><Link href={`/blog/${item.slug}/`}>{item.title}</Link></h3>
              <Link className="journal-read-link" href={`/blog/${item.slug}/`}>Read article <span>↗</span></Link>
            </article>)}
          </div>
        </div>
      </section>
    </main>
  );
}
