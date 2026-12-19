"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { getSupabase } from '@/lib/supabase';

type Rental = { id: number | string; title: string; area: string; type: string; price: number | null; beds: number | null; baths: number | null; size: string; image: string; tag: string };

const rentals: Rental[] = [
  { id: 1, title: 'Contemporary family residence', area: 'B-17 Islamabad', type: 'House', price: 125000, beds: 5, baths: 5, size: '10 Marla', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=85', tag: 'Featured' },
  { id: 2, title: 'Bright, spacious modern home', area: 'Faisal Hills', type: 'House', price: 85000, beds: 4, baths: 4, size: '8 Marla', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85', tag: 'Family living' },
  { id: 3, title: 'Elegant apartment-style living', area: 'B-17 Islamabad', type: 'Apartment', price: 55000, beds: 2, baths: 2, size: '1,200 sq ft', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85', tag: 'Apartment' },
  { id: 4, title: 'Calm and welcoming residence', area: 'Multi Gardens', type: 'House', price: 95000, beds: 3, baths: 3, size: '5 Marla', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85', tag: 'New to explore' },
];

const money = (n: number | null) => n === null ? 'Rent on request' : 'PKR ' + n.toLocaleString('en-PK') + '/mo';

export default function RentalsPage() {
  const [rentalData, setRentalData] = useState<Rental[]>(rentals);
  const [liveInventory, setLiveInventory] = useState(false);
  const [area, setArea] = useState('All areas');
  const [type, setType] = useState('Any property type');
  const [beds, setBeds] = useState('Any');
  const [maxPrice, setMaxPrice] = useState('Any');
  const [view, setView] = useState<'list' | 'map'>('list');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<(number | string)[]>([]);
  useEffect(() => {
    let active = true;
    const supabase = getSupabase();
    if (!supabase) return;
    void supabase.from('properties')
      .select('id,title,property_type,price,bedrooms,bathrooms,area_value,area_unit,location,cover_image')
      .eq('status', 'published')
      .eq('listing_type', 'rent')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data && data.length) {
          setRentalData(data.map((p: any) => ({
            id: p.id,
            title: p.title,
            area: p.location,
            type: (p.property_type || 'House').replace(/^./, (v: string) => v.toUpperCase()),
            price: p.price === null ? null : Number(p.price),
            beds: p.bedrooms === null ? null : Number(p.bedrooms),
            baths: p.bathrooms === null ? null : Number(p.bathrooms),
            size: p.area_value ? String(p.area_value) + ' ' + (p.area_unit || '') : 'Area on request',
            image: p.cover_image || rentals[0].image,
            tag: 'Published listing',
          })));
          setLiveInventory(true);
        }
      });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => rentalData.filter((r) =>
    (area === 'All areas' || r.area === area) &&
    (type === 'Any property type' || r.type === type) &&
    (beds === 'Any' || (r.beds !== null && r.beds >= Number(beds))) &&
    (maxPrice === 'Any' || r.price === null || r.price <= Number(maxPrice)) &&
    (query.trim() === '' || (r.title + ' ' + r.area).toLowerCase().includes(query.toLowerCase()))
  ), [rentalData, area, type, beds, maxPrice, query]);

  return <main className="rentals-page" style={{ background: '#f7f7f5', minHeight: '80vh' }}>
    <section style={{ background: 'linear-gradient(115deg,rgba(20,38,55,.94),rgba(38,57,79,.78)),url(https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1800&q=85) center/cover', color: '#fff', padding: '76px 0 58px' }}>
      <div className="container">
        <div className="eyebrow" style={{ color: '#e4d4b0' }}>MONARCH RENTALS</div>
        <h1 className="serif" style={{ fontSize: 'clamp(38px,6vw,66px)', lineHeight: 1.08, fontWeight: 500, maxWidth: 760, margin: '15px 0' }}>Find a rental that<br /><em style={{ color: '#d9c49c' }}>feels like home.</em></h1>
        <p style={{ color: '#edf0f2', maxWidth: 580, lineHeight: 1.8, fontSize: 14 }}>Explore rental options across our focus locations. Filter by area, property type, bedrooms and monthly budget.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26, maxWidth: 820 }}>
          <input aria-label="Search area or keyword" value={query} onChange={e => setQuery(e.target.value)} placeholder="Enter an area, community or keyword" style={{ flex: '1 1 260px', minHeight: 48, padding: '0 16px', border: 0, borderRadius: 3, color: '#202a35' }} />
          <button onClick={() => { setArea('All areas'); setType('Any property type'); setBeds('Any'); setMaxPrice('Any'); setQuery(''); }} className="btn home-light-btn">Clear filters</button>
        </div>
      </div>
    </section>

    <section className="container" style={{ paddingTop: 32, paddingBottom: 80 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 12, background: '#fff', padding: 18, border: '1px solid #e7e7e3', boxShadow: '0 8px 28px rgba(25,40,55,.04)' }}>
        <label style={{ fontSize: 11, color: '#536170', fontWeight: 700 }}>LOCATION<select value={area} onChange={e => setArea(e.target.value)} className="field" style={{ display: 'block', marginTop: 7 }}><option>All areas</option><option>Faisal Hills</option><option>B-17 Islamabad</option><option>Multi Gardens</option></select></label>
        <label style={{ fontSize: 11, color: '#536170', fontWeight: 700 }}>PROPERTY TYPE<select value={type} onChange={e => setType(e.target.value)} className="field" style={{ display: 'block', marginTop: 7 }}><option>Any property type</option><option>House</option><option>Apartment</option></select></label>
        <label style={{ fontSize: 11, color: '#536170', fontWeight: 700 }}>BEDROOMS<select value={beds} onChange={e => setBeds(e.target.value)} className="field" style={{ display: 'block', marginTop: 7 }}><option value="Any">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option><option value="5">5+</option></select></label>
        <label style={{ fontSize: 11, color: '#536170', fontWeight: 700 }}>MAX MONTHLY RENT<select value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="field" style={{ display: 'block', marginTop: 7 }}><option value="Any">Any budget</option><option value="60000">PKR 60,000</option><option value="90000">PKR 90,000</option><option value="120000">PKR 120,000</option><option value="150000">PKR 150,000</option></select></label>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 15, flexWrap: 'wrap', margin: '30px 0 20px' }}>
        <div><div className="eyebrow">{liveInventory ? 'PUBLISHED RENTAL INVENTORY' : 'DEMO RENTAL COLLECTION'}</div><h2 className="serif" style={{ color: 'var(--navy)', fontWeight: 500, fontSize: 30, margin: '8px 0 0' }}>{filtered.length} rental matches</h2></div>
        <div style={{ display: 'none', gap: 6, background: '#fff', padding: 4, border: '1px solid #e2e3e0' }}>
          <button onClick={() => setView('list')} aria-pressed={view === 'list'} style={{ border: 0, padding: '10px 15px', background: view === 'list' ? 'var(--navy)' : '#fff', color: view === 'list' ? '#fff' : 'var(--navy)', cursor: 'pointer', fontSize: 12 }}>☷ List</button>
          <button onClick={() => setView('map')} aria-pressed={view === 'map'} style={{ border: 0, padding: '10px 15px', background: view === 'map' ? 'var(--navy)' : '#fff', color: view === 'map' ? '#fff' : 'var(--navy)', cursor: 'pointer', fontSize: 12 }}>⌖ Map</button>
        </div>
      </div>

      <div className="listing-map-layout" style={{ display:'grid',gridTemplateColumns:'minmax(0,1.65fr) minmax(250px,.85fr)',gap:20,alignItems:'start' }}>
        <div>{filtered.length ? <div style={{ display:'grid',gap:14 }}>
          {filtered.map(r => <article key={r.id} style={{ display:'grid',gridTemplateColumns:'minmax(190px,42%) 1fr',background:'#fff',border:'1px solid #e6e6e2',overflow:'hidden',minHeight:220 }}>
            <div style={{ minHeight:220,position:'relative',background:`url("${r.image}") center/cover` }}>
              <span style={{ position:'absolute',left:14,top:14,background:'#fff',color:'var(--navy)',padding:'7px 10px',fontSize:10,fontWeight:700 }}>{r.tag}</span>
              <button onClick={() => setSaved(s => s.includes(r.id) ? s.filter(id => id !== r.id) : [...s,r.id])} aria-label={saved.includes(r.id) ? 'Remove saved rental' : 'Save rental'} style={{ position:'absolute',right:14,top:12,width:36,height:36,border:0,borderRadius:'50%',background:'#fff',color:saved.includes(r.id)?'#b24d55':'var(--navy)',fontSize:19,cursor:'pointer' }}>{saved.includes(r.id)?'♥':'♡'}</button>
            </div>
            <div style={{ padding:'20px 22px',display:'flex',flexDirection:'column',justifyContent:'center' }}>
              <div style={{ color:'#71808c',fontSize:11 }}>{r.area} · FOR RENT</div>
              <h3 className="serif" style={{ color:'var(--navy)',fontSize:23,fontWeight:500,margin:'8px 0' }}>{r.title}</h3>
              <div style={{ color:'var(--navy)',fontSize:20,fontWeight:700 }}>{money(r.price)}</div>
              <div style={{ display:'flex',gap:16,flexWrap:'wrap',borderTop:'1px solid #ecece8',paddingTop:14,marginTop:15,color:'#65727e',fontSize:11 }}><span>▣ {r.beds === null ? 'Beds on request' : r.beds + ' beds'}</span><span>▤ {r.baths === null ? 'Baths on request' : r.baths + ' baths'}</span><span>⌂ {r.size}</span></div>
              <Link href="/contact" className="btn btn-outline" style={{ alignSelf:'flex-start',marginTop:16 }}>Ask about this property ↗</Link>
            </div>
          </article>)}
        </div> : <div style={{ background:'#fff',padding:45,textAlign:'center',border:'1px solid #e6e6e2' }}><h3 className="serif" style={{ color:'var(--navy)',fontSize:25 }}>No rentals match those filters.</h3><p className="muted" style={{ fontSize:13 }}>Try a wider budget or choose another area.</p></div>}</div>
        <aside style={{ position:'sticky',top:18,minHeight:560,height:'min(72vh,760px)',border:'1px solid #d5ddd9',background:'#e8eee9',overflow:'hidden' }}>
          <div style={{ position:'absolute',inset:0,opacity:.8,backgroundImage:'linear-gradient(28deg,transparent 47%,#fff 48%,#fff 50%,transparent 51%),linear-gradient(115deg,transparent 46%,#fff 47%,#fff 49%,transparent 50%)',backgroundSize:'125px 100px,175px 135px' }} />
          <div style={{ position:'relative',padding:18 }}>
            <div style={{ background:'#fff',padding:'11px 13px',fontSize:11,fontWeight:700,color:'var(--navy)' }}>Map view · Islamabad region</div>
            <div style={{ display:'grid',gap:12,marginTop:28 }}>{['Faisal Hills','B-17 Islamabad','Multi Gardens'].map((name,i)=><button key={name} onClick={()=>setArea(name)} style={{ justifySelf:i===1?'end':'start',border:'1px solid #d5ddd8',background:'#fff',padding:'12px 14px',fontSize:11,color:'var(--navy)',boxShadow:'0 4px 14px #26394f18',cursor:'pointer' }}>⌖ {name}</button>)}</div>
            <p style={{ position:'absolute',top:470,left:18,right:18,fontSize:10,lineHeight:1.7,color:'#5d6c68' }}>Interactive area filters · Live map tiles and property pins can be connected when verified coordinates are available.</p>
          </div>
        </aside>
      </div>

      <p style={{ fontSize: 11, lineHeight: 1.8, color: '#78838b', marginTop: 28 }}>{liveInventory ? 'Showing published rental records supplied by Monarch Marketing. Confirm current availability, terms and property details directly before making a decision.' : 'Demo preview: these rental cards, prices and images are illustrative sample content, not confirmed live listings. Connect Supabase and publish verified rental records to replace this collection.'}</p>
      <div style={{ marginTop: 38, padding: 28, background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}><div><div className="eyebrow">CAN'T FIND THE RIGHT FIT?</div><h3 className="serif" style={{ fontSize: 27, fontWeight: 500, margin: '8px 0' }}>Tell us what you are looking for.</h3></div><Link href="/contact" className="btn home-light-btn">Request rental assistance ↗</Link></div>
    </section>
  <style jsx>{`@media(max-width:760px){.container{width:calc(100% - 30px)}.listing-map-layout{grid-template-columns:1fr!important}article{grid-template-columns:1fr!important}article>div:first-child{min-height:220px!important}aside{position:relative!important;top:auto!important;height:300px!important;min-height:300px!important;margin-top:20px}}`}</style>
  </main>;
}
