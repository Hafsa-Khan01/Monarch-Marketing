import Link from 'next/link';
import { journalPosts } from '@/data/journal';

export const metadata = {
  title: 'Property & Home Journal | Monarch Marketing & Builders',
  description: 'Practical property guidance, construction insights, company stories and interior inspiration from Islamabad.',
};

export default function BlogPage() {
  return <main style={{background:'#F4F7FA',minHeight:'75vh'}}>
    <section style={{background:'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.35)),url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=88) center/cover',color:'#fff',padding:'105px 0 90px'}}>
      <div className="container"><div className="eyebrow" style={{color:'#C7D9E7'}}>THE MONARCH JOURNAL</div><h1 className="serif" style={{fontSize:'clamp(44px,7vw,76px)',fontWeight:500,lineHeight:1.08,maxWidth:760,margin:'18px 0'}}>Stories of trust,<br/><em>craft and living.</em></h1><p style={{maxWidth:580,lineHeight:1.9,color:'#edf0f2'}}>Thoughtful reads for buyers, homeowners and anyone planning a property or building project in Islamabad.</p></div>
    </section>
    <section className="section"><div className="container"><div className="eyebrow">COMPANY · CONSTRUCTION · INTERIORS</div><h2 className="serif" style={{fontSize:38,color:'var(--navy)',fontWeight:500,margin:'12px 0 32px'}}>Explore the journal</h2><div className="monarch-blog-grid">{journalPosts.map(post=><article className="monarch-blog-card" key={post.slug}><Link href={`/blog/${post.slug}/`} aria-label={`Read ${post.title}`}><div className="monarch-blog-image" role="img" aria-label={post.imageAlt} style={{backgroundImage:`url(https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=1000&q=85)`}}/></Link><div className="monarch-blog-copy"><div className="eyebrow">{post.category}</div><h3 className="serif"><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link className="blog-read-link" href={`/blog/${post.slug}/`}>Read Blog ↗</Link></div></article>)}</div><p className="monarch-blog-disclaimer">Company milestones and service details in these articles are supplied by Monarch Marketing and Builders. Property, construction and design decisions should be confirmed with the relevant professionals.</p></div></section>
    <section style={{background:'var(--navy)',color:'#fff',padding:'58px 0'}}><div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:22,flexWrap:'wrap'}}><div><div className="eyebrow" style={{color:'#C7D9E7'}}>HAVE A QUESTION?</div><h2 className="serif" style={{fontSize:32,fontWeight:500,margin:'10px 0 0'}}>Let's talk about your next step.</h2></div><Link href="/contact" className="btn home-light-btn">Contact Monarch ↗</Link></div></section>
  </main>;
}
