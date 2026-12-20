import Link from 'next/link';

export const metadata = {
  title: 'The Monarch Journal | Property, Construction & Design',
  description: 'Clear, practical reading for property decisions, home construction and interior design in Islamabad.',
};

const posts = [
  { slug:'choosing-a-residential-plot', category:'PROPERTY GUIDE', title:'Before you choose a plot: the questions worth asking', excerpt:'A considered property decision starts with location, documentation, access, services and a clear understanding of what is—and is not—being offered.', image:'photo-1486406146926-c627a92ad1ab', read:'6 MIN READ', number:'01' },
  { slug:'getting-to-know-islamabad-communities', category:'LOCATION NOTES', title:'Getting to know the communities around Islamabad', excerpt:'A practical way to compare Faisal Hills, B-17 and Multi Gardens without relying on assumptions or marketing promises.', image:'photo-1484154218962-a197022b5858', read:'5 MIN READ', number:'02' },
  { slug:'planning-a-home-build', category:'CONSTRUCTION', title:'A better first conversation about building your home', excerpt:'Your plot, family routines, room requirements, scope and professional responsibilities all belong in the brief before a project begins.', image:'photo-1497366216548-37526070297c', read:'7 MIN READ', number:'03' },
  { slug:'creating-an-interior-design-brief', category:'INTERIOR DESIGN', title:'A home that works beautifully starts with how you live', excerpt:'Translate everyday habits into a useful interior brief: light, storage, circulation, materials and the feeling you want each room to create.', image:'photo-1600566753086-00f18fb6b3ea', read:'5 MIN READ', number:'04' },
];

export default function BlogPage() {
  return <main className="monarch-journal">
    <section className="monarch-page-hero" style={{backgroundImage:"url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=88)"}}>
      <div className="container"><div className="eyebrow" style={{color:'#c5d9e8'}}>THE MONARCH JOURNAL · ISSUE 01</div><h1 className="serif">Good decisions begin<br/><em>with better questions.</em></h1><p>Notes and useful starting points for property, place, construction and the spaces we call home.</p></div>
    </section>
    <section className="section" style={{background:'#f7f9fb'}}>
      <div className="container"><div className="eyebrow">READ, CONSIDER, THEN DECIDE</div><h2 className="serif" style={{fontSize:'clamp(34px,4vw,48px)',fontWeight:500,color:'var(--navy)',margin:'14px 0 34px'}}>Stories for your next step.</h2>
        <div className="monarch-blog-grid">{posts.map(post=><article className="monarch-blog-card" key={post.slug}>
          <Link href={'/blog/'+post.slug} aria-label={'Read '+post.title}><div className="monarch-blog-image" role="img" aria-label={post.category+' editorial photograph'} style={{backgroundImage:'url(https://images.unsplash.com/'+post.image+'?auto=format&fit=crop&w=1200&q=88)'}}/></Link>
          <div className="monarch-blog-copy"><div className="eyebrow">{post.category} · {post.number}</div><h3 className="serif"><Link href={'/blog/'+post.slug}>{post.title}</Link></h3><p>{post.excerpt}</p><div className="monarch-article-meta" style={{color:'#71808d'}}>{post.read}</div><Link className="monarch-blog-read" href={'/blog/'+post.slug}>Read the story <span>↗</span></Link></div>
        </article>)}</div>
        <p className="monarch-blog-disclaimer">Journal articles are general educational information, not legal, financial, architectural or construction advice. Confirm current property, approval, pricing and project details with the relevant qualified parties before making a decision.</p>
      </div>
    </section>
    <section style={{background:'var(--navy)',color:'#fff',padding:'62px 0'}}><div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:24,flexWrap:'wrap'}}><div><div className="eyebrow" style={{color:'#b8d1e3'}}>A QUESTION ON YOUR MIND?</div><h2 className="serif" style={{fontSize:34,fontWeight:500,margin:'10px 0 0'}}>Let’s make the next step clearer.</h2></div><Link href="/contact" className="btn home-light-btn">Talk to Monarch ↗</Link></div></section>
  </main>;
}
