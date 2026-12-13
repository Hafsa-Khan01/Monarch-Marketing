import Link from 'next/link';

export const metadata = {
  title: 'Property & Home Journal | Monarch Marketing',
  description: 'Guides and insights about property decisions, construction planning and interior design in Islamabad.',
};

const posts = [
  { category:'PROPERTY GUIDE', title:'A practical checklist before choosing a residential plot', excerpt:'The location, documentation, access and development details worth reviewing before making a property decision.', date:'PROPERTY KNOWLEDGE', image:'photo-1500382017468-9049fed747ef' },
  { category:'LOCATION GUIDE', title:'Getting to know B-17, Faisal Hills and Multi Gardens', excerpt:'A starting point for comparing communities, access and the lifestyle considerations that matter to your search.', date:'LOCATION INSIGHTS', image:'photo-1600607687939-ce8a6c25118c' },
  { category:'CONSTRUCTION', title:'What to discuss before starting a home construction project', excerpt:'Plot information, space requirements, professional responsibilities and project scope are useful first conversations.', date:'PLANNING A HOME', image:'photo-1600210492486-724fe5c67fb0' },
  { category:'INTERIOR DESIGN', title:'Build an interior design brief around everyday living', excerpt:'Think about how each room is used, storage, lighting, materials and the feeling you want your home to have.', date:'DESIGN NOTES', image:'photo-1600566753086-00f18fb6b3ea' },
];

export default function BlogPage() {
  return <main style={{background:'#f7f6f2',minHeight:'75vh'}}>
    <section style={{background:'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.35)),url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=88) center/cover',color:'#fff',padding:'105px 0 90px'}}>
      <div className="container"><div className="eyebrow" style={{color:'#e4d4b0'}}>THE MONARCH JOURNAL</div><h1 className="serif" style={{fontSize:'clamp(44px,7vw,76px)',fontWeight:500,lineHeight:1.08,maxWidth:760,margin:'18px 0'}}>Ideas for property,<br/><em>design and home.</em></h1><p style={{maxWidth:580,lineHeight:1.9,color:'#edf0f2'}}>Practical starting points and inspiration for your next property decision or home project.</p></div>
    </section>
    <section className="section"><div className="container"><div className="eyebrow">PROPERTY · CONSTRUCTION · DESIGN</div><h2 className="serif" style={{fontSize:38,color:'var(--navy)',fontWeight:500,margin:'12px 0 32px'}}>Explore the journal</h2><div className="monarch-blog-grid">{posts.map((post,i)=><article className="monarch-blog-card" key={post.title}><div className="monarch-blog-image" style={{backgroundImage:'url(https://images.unsplash.com/'+post.image+'?auto=format&fit=crop&w=1000&q=85)'}}/><div className="monarch-blog-copy"><div className="eyebrow">{post.category}</div><h3 className="serif">{post.title}</h3><p>{post.excerpt}</p><span>{post.date}</span></div></article>)}</div><p className="monarch-blog-disclaimer">These introductory articles are general information, not legal, financial, architectural or construction advice. Verify property and project details independently before making decisions.</p></div></section>
    <section style={{background:'var(--navy)',color:'#fff',padding:'58px 0'}}><div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:22,flexWrap:'wrap'}}><div><div className="eyebrow" style={{color:'#e4d4b0'}}>HAVE A QUESTION?</div><h2 className="serif" style={{fontSize:32,fontWeight:500,margin:'10px 0 0'}}>Let's talk about your next step.</h2></div><Link href="/contact" className="btn home-light-btn">Contact Monarch ↗</Link></div></section>
  </main>;
}
