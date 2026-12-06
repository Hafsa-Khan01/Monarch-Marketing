import Link from 'next/link';
import HeroSearch from '@/components/HeroSearch';

const locations = [
  { number: '01', name: 'Faisal Hills', href: '/locations/faisal-hills', description: 'Explore the area guide and ask about verified property opportunities.' },
  { number: '02', name: 'B-17 Islamabad', href: '/locations/b-17', description: 'Review location information and share your property requirements.' },
  { number: '03', name: 'Multi Gardens', href: '/locations/multi-gardens', description: 'Discover the location and request current listing details.' },
];
const pathways = [
  { label: 'Property discovery', title: 'Find the right property', description: 'Share your preferred location, property type, size and budget to begin a focused search.', href: '/properties', action: 'Explore properties' },
  { label: 'Custom construction', title: 'Build around your lifestyle', description: 'Start with your plot, requirements and ideas, then discuss a home concept and next steps.', href: '/construction', action: 'Explore construction' },
  { label: 'Design studio', title: 'Imagine your future home', description: 'Create an early design brief and experiment with a preliminary room arrangement.', href: '/imagine', action: 'Open design studio' },
];
export const metadata = {
 title: 'Monarch Marketing | Find Your Property. Build Your Dream Home.',
 description: 'Explore property opportunities in Faisal Hills, B-17 Islamabad and Multi Gardens, or begin planning a custom home with Monarch Marketing.',
};
export default function Home() {
 return <main>
  <section className="home-hero">
   <iframe className="home-hero-video" src="https://www.youtube.com/embed/o1FQc5beLN4?autoplay=1&mute=1&loop=1&playlist=o1FQc5beLN4&controls=0&modestbranding=1&rel=0&playsinline=1" title="House construction timelapse" allow="autoplay; encrypted-media; picture-in-picture" />
   <div className="home-hero-shade"/>
   <div className="container home-hero-content">
    <div className="eyebrow">MONARCH MARKETING · ISLAMABAD</div>
    <h1 className="serif">Find a place to call home.</h1>
    <p>Explore exceptional property opportunities. Build a home that reflects the way you want to live.</p>
    <div className="home-hero-actions"><Link href="/properties" className="btn home-light-btn">Explore properties</Link><Link href="/construction" className="btn home-ghost-btn">Build your home</Link></div>
    <div className="home-hero-search"><HeroSearch/></div>
   </div>
   <div className="hero-video-caption">FROM FOUNDATION TO FINISH · YOUR HOME, YOUR VISION</div>
  </section>
  <section className="section"><div className="container"><div className="eyebrow">A CLEARER WAY FORWARD</div><h2 className="serif" style={{fontSize:'clamp(34px,4vw,46px)',color:'var(--navy)',fontWeight:500,maxWidth:680,lineHeight:1.2,margin:'13px 0 38px'}}>One place to explore property, plan a home and take your next step.</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:16}}>{pathways.map((item,index)=><article className="card" key={item.label} style={{padding:25,display:'flex',flexDirection:'column',minHeight:260}}><div className="eyebrow">0{index+1} / {item.label}</div><h3 className="serif" style={{fontSize:25,color:'var(--navy)',fontWeight:500,margin:'18px 0 8px'}}>{item.title}</h3><p className="muted" style={{fontSize:13,lineHeight:1.8,flex:1}}>{item.description}</p><Link href={item.href} style={{color:'var(--navy)',fontSize:11,fontWeight:700,letterSpacing:'.06em',textTransform:'uppercase'}}>{item.action} →</Link></article>)}</div></div></section>
  <section className="section" style={{background:'var(--ivory)'}}><div className="container"><div style={{display:'flex',justifyContent:'space-between',gap:20,alignItems:'end',flexWrap:'wrap'}}><div><div className="eyebrow">EXPLORE OUR FOCUS AREAS</div><h2 className="serif" style={{fontSize:40,color:'var(--navy)',fontWeight:500,margin:'12px 0 0'}}>Find your place in Islamabad.</h2></div><Link href="/properties" className="btn btn-outline">View property areas</Link></div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginTop:34}}>{locations.map(location=><article className="card" key={location.name} style={{padding:25,background:'#fff'}}><div className="eyebrow">LOCATION {location.number}</div><h3 className="serif" style={{fontSize:26,color:'var(--navy)',fontWeight:500}}>{location.name}</h3><p className="muted" style={{fontSize:13,lineHeight:1.8,minHeight:70}}>{location.description}</p><Link href={location.href} style={{color:'var(--navy)',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.06em'}}>Explore area →</Link></article>)}</div><p className="muted" style={{fontSize:11,lineHeight:1.7,marginTop:22}}>Property inventory, prices, availability, development details and approvals are confirmed directly and should be verified before making a decision.</p></div></section>
  <section className="section"><div className="container" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:55,alignItems:'center'}}><div style={{minHeight:360,background:'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000) center/cover'}}/><div><div className="eyebrow">YOUR VISION, YOUR HOME</div><h2 className="serif" style={{fontSize:44,color:'var(--navy)',fontWeight:500,lineHeight:1.15}}>Imagine it.<br/>Shape every detail.</h2><p className="muted" style={{lineHeight:1.9}}>Choose a starting brief, explore a style and arrange rooms in a preliminary concept editor. It is a simple way to communicate ideas before a professional design discussion.</p><Link href="/imagine" className="btn btn-primary">Start designing</Link></div></div></section>
  <section className="section" style={{background:'var(--navy)',color:'#fff'}}><div className="container" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:35,alignItems:'center'}}><div><div className="eyebrow">FROM FIRST IDEA TO A PLAN</div><h2 className="serif" style={{fontSize:42,fontWeight:500,lineHeight:1.15,margin:'13px 0'}}>A home should begin with a thoughtful conversation.</h2><p style={{color:'#d3dbe2',lineHeight:1.9,fontSize:13}}>Discuss your plot, lifestyle, requirements and preferred home style with the Monarch team.</p></div><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Link href="/construction" className="btn" style={{background:'var(--gold)',borderColor:'var(--gold)',color:'var(--navy)'}}>Explore construction</Link><Link href="/contact" className="btn" style={{color:'#fff',borderColor:'#fff'}}>Start a conversation</Link></div></div></section>
 </main>;
}
