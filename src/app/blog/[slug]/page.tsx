import Link from 'next/link';
import { notFound } from 'next/navigation';
import { journalPosts } from '@/data/journal';

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  return post ? { title: `${post.title} | Monarch Marketing & Builders`, description: post.excerpt } : {};
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return <main style={{background:'#F4F7FA',minHeight:'75vh'}}>
    <section style={{background:'var(--navy)',color:'#fff',padding:'34px 0 70px'}}>
      <div className="container"><Link href="/blog" style={{color:'#C7D9E7'}}>← Back to journal</Link><div className="eyebrow" style={{color:'#C7D9E7',marginTop:42}}>{post.category}</div><h1 className="serif" style={{fontSize:'clamp(36px,6vw,64px)',fontWeight:500,lineHeight:1.12,maxWidth:950,margin:'16px 0 24px'}}>{post.title}</h1><p style={{maxWidth:720,lineHeight:1.8,color:'#e5edf3'}}>{post.excerpt}</p></div>
    </section>
    <article className="container" style={{maxWidth:900,paddingTop:42,paddingBottom:76}}>
      <div role="img" aria-label={post.imageAlt} style={{width:'100%',aspectRatio:'16/8',borderRadius:14,backgroundImage:`url(https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=1600&q=88)`,backgroundPosition:'center',backgroundSize:'cover'}}/>
      <div style={{maxWidth:760,margin:'38px auto 0',color:'#303b46',fontSize:17,lineHeight:1.95}}>{post.body.map((paragraph,index)=><p key={index} style={{margin:'0 0 22px'}}>{paragraph}</p>)}<div style={{background:'#E7EEF4',borderLeft:'4px solid #506880',padding:'18px 22px',marginTop:30,color:'#263448'}}><strong>Key focus</strong><p style={{margin:'8px 0 0'}}>{post.focus}</p></div><p style={{fontSize:13,color:'#687684',marginTop:26}}>The milestones and service information in this article are provided by Monarch Marketing and Builders. Please confirm current availability, project scope and contractual details directly with the company.</p><div style={{display:'flex',gap:18,flexWrap:'wrap',alignItems:'center',marginTop:28}}><Link href="/blog/" style={{display:'inline-block',color:'#506880',fontWeight:600}}>← Read more blogs</Link><Link href="/contact/" style={{display:'inline-block',background:'#263448',color:'#fff',padding:'12px 20px',borderRadius:3,fontWeight:600}}>Discuss your property needs ↗</Link></div></div>
    </article>
  </main>;
}
