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
    openGraph: { title: post.title, description: post.excerpt, images: [`https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=1200&q=88`] },
  } : {};
}

const imageUrl = (image: string) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1800&q=90`;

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

      <div className="container article-hero-image"><img src={imageUrl(post.image)} alt={post.imageAlt} /></div>

      {post.gallery?.length ? (
        <section className="container article-photo-gallery" aria-label="Monarch Villas photo gallery">
          {post.gallery.map((photo) => (
            <figure key={photo.image}>
              <img src={imageUrl(photo.image)} alt={photo.alt} loading="lazy" />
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
              <Link href={`/blog/${item.slug}/`}><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85`} alt={item.imageAlt} loading="lazy" /></Link>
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
