import Link from 'next/link';
import { notFound } from 'next/navigation';

const articles = {
  'choosing-a-residential-plot': {
    category:'PROPERTY GUIDE', title:'Before you choose a plot: the questions worth asking', intro:'A plot can look right in a photograph and still require careful questions. Before making a commitment, take time to understand the location, the documentation and the practical details that affect how you may use the property.', image:'/Monarch-Marketing/videos/properties-modern-villa.webp', read:'6 MIN READ',
    sections:[
      ['Start with the location, not the brochure','Visit the area at different times if possible. Consider the routes you would use regularly, access to essential services, surrounding development and the environment immediately around the plot. Ask for the exact plot location rather than relying only on a society name or a broad map.'],
      ['Understand the paperwork','Request the relevant ownership and transfer documents and have them reviewed independently by a qualified property lawyer or the appropriate authority. Confirm plot identification, transfer process, outstanding dues and any restrictions that may apply. Never treat a verbal assurance as a substitute for documentation.'],
      ['Ask what is actually available','Clarify whether the property is on-ground, allocated, file-based or at another stage. Ask for current availability, the seller’s authority to transact, the total costs and any conditions that apply. These details can change and should be verified at the time of enquiry.'],
      ['Look beyond the asking price','Budget for applicable transfer charges, taxes, professional review, utility connections and any development or maintenance charges. Ask for a written breakdown and do not assume that every cost is included in an advertised figure.'],
      ['Make a decision at your own pace','Compare the information you have gathered, keep copies of documents and get independent advice before paying a token or signing an agreement. A responsible property decision should leave room for questions.'],
    ], takeaway:'A useful checklist is simple: exact location, independently reviewed documents, confirmed availability, written costs and time for professional advice.'
  },
  'getting-to-know-islamabad-communities': {
    category:'LOCATION NOTES', title:'Getting to know the communities around Islamabad', intro:'Faisal Hills, B-17 and Multi Gardens may all appear in a property search around Islamabad, but choosing between areas is a personal decision. The best starting point is to compare the things that matter to your daily routine rather than assume that one location suits everyone.', image:'/Monarch-Marketing/videos/community-gateway.webp', read:'5 MIN READ',
    sections:[
      ['Map your everyday routes','Think about work, education, family visits and the places you travel to most often. Check realistic journey times at the hours you would normally travel, and visit the route rather than relying only on estimated distances.'],
      ['Visit the surroundings','A location guide can introduce an area, but it cannot replace a visit. Look at the immediate streets, access roads, nearby services, noise, construction activity and the condition of the route to the specific property.'],
      ['Compare the specific property','Within the same community, street position, plot orientation, access, neighbouring construction and documentation can make a meaningful difference. Compare like with like and ask for exact details.'],
      ['Verify development and approvals','Do not rely on a general statement about a society or sector. Confirm the current status of the particular block, plot and relevant approvals directly with the responsible authority and qualified advisers.'],
      ['Choose for your own priorities','A buyer planning a family home may value different things from someone considering a long-term investment. Write down your priorities before comparing options and revisit them after each site visit.'],
    ], takeaway:'Treat every location page as a starting point. Verify the exact property, current documentation, access and status before making a decision.'
  },
  'planning-a-home-build': {
    category:'CONSTRUCTION', title:'A better first conversation about building your home', intro:'A successful home project begins before the first drawing or construction activity. A clear brief helps everyone understand the plot, the people who will use the home, the desired scope and the decisions that need professional input.', image:'/Monarch-Marketing/videos/construction-building-progress.webp', read:'7 MIN READ',
    sections:[
      ['Bring the plot information','Gather the plot dimensions, location, available survey information and any relevant society or authority requirements. Ask a qualified professional to confirm site conditions and applicable building regulations before design decisions are finalised.'],
      ['Describe the way you live','Think about household size, privacy, guests, accessibility, storage, work-from-home needs and how rooms connect. These details are often more useful at the beginning than choosing finishes or copying a reference photograph.'],
      ['Agree on the project scope','Clarify what is included in design, approvals, structural engineering, procurement, construction supervision and finishing. Identify who is responsible for each part and how changes will be handled.'],
      ['Ask for a transparent estimate','Request a written scope, assumptions, exclusions, payment milestones and the basis of the estimate. Costs and timelines depend on the site, specifications, market conditions and professional review; avoid relying on a generic per-square-foot promise.'],
      ['Put responsibilities in writing','Before work starts, confirm the qualified professionals involved, approvals, contract terms, insurance where applicable, quality checks, site safety and the process for reporting issues.'],
    ], takeaway:'The first brief should explain your plot, lifestyle, priorities, budget range and the professional decisions that still need confirmation.'
  },
  'creating-an-interior-design-brief': {
    category:'INTERIOR DESIGN', title:'A home that works beautifully starts with how you live', intro:'An inviting room is more than a collection of beautiful objects. The most useful interior design brief begins with daily routines, how people move through a space and what the room needs to make possible.', image:'/Monarch-Marketing/videos/interiors-luxury-living-room.webp', read:'5 MIN READ',
    sections:[
      ['Describe the feeling you want','Collect a small number of references and explain what you like about them: natural light, calm colours, warmth, contrast, texture or a sense of openness. A clear reason is more helpful than a folder of unrelated inspiration images.'],
      ['Start with function','List the activities that happen in each room. Consider seating, storage, circulation, lighting needs, privacy and how the space may need to adapt over time.'],
      ['Choose materials with context','Think about maintenance, durability, climate, cleaning and how finishes work together in real light. Request samples and confirm product specifications before making a final selection.'],
      ['Plan lighting in layers','Consider natural light, general illumination, task lighting and softer accent lighting. Switching and control positions are part of the plan, not details to leave until the end.'],
      ['Coordinate before installation','Interior decisions can affect electrical points, plumbing, ceiling details, joinery and other trades. Coordinate the design with qualified professionals and the approved drawings before site work proceeds.'],
    ], takeaway:'A strong design brief combines the mood you want with the practical needs, materials, lighting and professional coordination required to achieve it.'
  }
};

export function generateStaticParams() { return Object.keys(articles).map(slug=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const article=articles[slug as keyof typeof articles];
  return {title:article?article.title+' | The Monarch Journal':'Journal | Monarch Marketing',description:article?.intro||'Monarch Marketing journal'};
}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const post=articles[slug as keyof typeof articles]; if(!post) notFound();
  return <main>
    <section className="monarch-article-hero" style={{backgroundImage:'linear-gradient(90deg,rgba(20,35,50,.84),rgba(20,35,50,.28)),url('+post.image+')'}}>
      <div className="container"><div className="eyebrow" style={{color:'#c5d9e8'}}>THE MONARCH JOURNAL · {post.category}</div><h1 className="serif" style={{fontSize:'clamp(42px,6vw,70px)',lineHeight:1.08,fontWeight:500,maxWidth:900,margin:'18px 0 20px'}}>{post.title}</h1><p style={{maxWidth:720,lineHeight:1.9,color:'rgba(255,255,255,.9)'}}>{post.intro}</p><div className="monarch-article-meta" style={{marginTop:25}}><span>MONARCH EDITORIAL</span><span>{post.read}</span></div></div>
    </section>
    <article className="monarch-article-body">
      <p style={{fontSize:18,lineHeight:1.9,color:'var(--navy)'}}>{post.intro}</p>
      {post.sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <aside style={{marginTop:48,padding:'25px 28px',background:'#edf3f7',borderLeft:'3px solid var(--steel)'}}><div className="eyebrow">IN SHORT</div><p style={{margin:'10px 0 0',color:'var(--navy)',fontSize:15,lineHeight:1.85}}>{post.takeaway}</p></aside>
      <p style={{fontSize:11,color:'#7a8792',marginTop:34}}>This article is general educational information, not legal, financial, architectural or construction advice. Confirm current facts with relevant qualified parties before acting.</p>
      <div style={{display:'flex',justifyContent:'space-between',gap:16,flexWrap:'wrap',borderTop:'1px solid var(--line)',paddingTop:25,marginTop:35}}><Link href="/blog" className="monarch-blog-read">← Back to journal</Link><Link href="/contact" className="monarch-blog-read">Ask Monarch a question ↗</Link></div>
    </article>
  </main>;
}
