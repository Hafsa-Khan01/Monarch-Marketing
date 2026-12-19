import Link from 'next/link';

const groups = [
  { title:'Explore', links:[['Buy property','/properties'],['Rentals','/rentals'],['Locations','/locations/faisal-hills'],['Journal','/blog']] },
  { title:'Make it yours', links:[['Construction','/construction'],['Interior design','/design'],['Imagine your home','/imagine'],['Our projects','/construction']] },
  { title:'Monarch', links:[['About','/about'],['Client experiences','/reviews'],['Contact','/contact'],['Privacy notice','/privacy']] },
];

export default function Footer(){
 return <footer className="monarch-footer">
  <div className="container">
   <div className="monarch-footer-top">
    <div className="monarch-footer-brand"><div className="serif">MONARCH</div><span>MARKETING</span><p>Find your place. Shape what comes next.</p><Link href="/contact" className="monarch-footer-cta">Start a conversation ↗</Link></div>
    {groups.map(group=><div className="monarch-footer-group" key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div>)}
   </div>
   <div className="monarch-footer-bottom"><span>© {new Date().getFullYear()} Monarch Marketing. All rights reserved.</span><span>Islamabad · Pakistan</span></div>
  </div>
 </footer>;
}
