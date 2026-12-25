import Link from 'next/link';
import CustomerAccount from '@/components/CustomerAccount';

const groups = [
  { title:'Property', links:[['Property Sales','/properties'],['Rentals','/rentals'],['Maps','/maps'],['Villas','/villas']] },
  { title:'Home services', links:[['Construction','/construction'],['Interior design','/design'],['Imagine your home','/imagine']] },
  { title:'Discover Monarch', links:[['About','/about'],['Journal / Blogs','/blog'],['Contact','/contact'],['Privacy notice','/privacy']] },
];

export default function Footer(){
 return <footer className="monarch-footer">
  <div className="container">
   <div className="monarch-footer-top">
    <div className="monarch-footer-brand"><img className="monarch-footer-logo" src="/Monarch-Marketing/videos/Logo%20MM.png" alt="Monarch Marketing" /><p>Property, rentals, construction and interior design in Islamabad.</p><Link href="/contact" className="monarch-footer-cta">Start a conversation ↗</Link><div className="monarch-footer-account"><span>Already have an account?</span><CustomerAccount /></div></div>
    {groups.map(group=><div className="monarch-footer-group" key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div>)}
   </div>
   <div className="monarch-footer-bottom"><span>© {new Date().getFullYear()} Monarch Marketing. All rights reserved.</span><span>Islamabad · Pakistan</span></div>
  </div>
 </footer>;
}
