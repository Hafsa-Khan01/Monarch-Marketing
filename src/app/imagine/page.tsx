'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import CustomerAccount from '@/components/CustomerAccount';
import House3DPreview from '@/components/House3DPreview';
import { getSupabase } from '@/lib/supabase';

type Room = { id: number; name: string; x: number; y: number; w: number; h: number };
type DragState = { id: number; pointerX: number; pointerY: number; roomX: number; roomY: number };
type SavedDesign = { id: string; name: string; savedAt: string; plot: string; floors: string; bedrooms: string; style: string; finish: string; rooms: Room[] };

const styles = ['Modern', 'Minimalist', 'Contemporary', 'Classic'];
const roomNames = ['Bedroom', 'Bathroom', 'Kitchen', 'Living', 'Dining', 'Study', 'Store'];

const plans: Record<string, Room[]> = {
  '5 Marla': [
    { id: 1, name: 'Living', x: 4, y: 4, w: 42, h: 35 },
    { id: 2, name: 'Kitchen', x: 50, y: 4, w: 23, h: 35 },
    { id: 3, name: 'Bedroom 1', x: 4, y: 43, w: 32, h: 48 },
    { id: 4, name: 'Bedroom 2', x: 40, y: 43, w: 33, h: 48 },
    { id: 5, name: 'Bath', x: 77, y: 4, w: 19, h: 35 },
  ],
  '10 Marla': [
    { id: 1, name: 'Living', x: 4, y: 4, w: 40, h: 35 },
    { id: 2, name: 'Dining', x: 48, y: 4, w: 23, h: 35 },
    { id: 3, name: 'Kitchen', x: 75, y: 4, w: 21, h: 35 },
    { id: 4, name: 'Master Bed', x: 4, y: 43, w: 35, h: 48 },
    { id: 5, name: 'Bedroom 2', x: 43, y: 43, w: 25, h: 48 },
    { id: 6, name: 'Bedroom 3', x: 72, y: 43, w: 24, h: 48 },
  ],
};

export default function Imagine() {
  const [plot, setPlot] = useState('5 Marla');
  const [floors, setFloors] = useState('2');
  const [bedrooms, setBedrooms] = useState('3');
  const [style, setStyle] = useState('Modern');
  const [finish, setFinish] = useState('Warm neutral');
  const [rooms, setRooms] = useState<Room[]>(plans['5 Marla']);
  const [selected, setSelected] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [designName, setDesignName] = useState('My Monarch Home');
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('monarch-imagine-designs-v1');
      if (raw) setSavedDesigns(JSON.parse(raw) as SavedDesign[]);
    } catch { setSavedDesigns([]); }
    setStorageReady(true);
  }, []);
  useEffect(() => {
    async function syncAccountDesigns() {
      const supabase = getSupabase();
      if (!supabase) return;
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      setCustomerId(user?.id ?? null);
      if (!user) return;
      const { data } = await supabase.from('home_designs').select('id,name,design,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false });
      if (data) setSavedDesigns(data.map((row) => ({ ...(row.design as SavedDesign), id: row.id, name: row.name, savedAt: row.updated_at })));
    }
    void syncAccountDesigns();
    window.addEventListener('monarch-auth-changed', syncAccountDesigns);
    return () => window.removeEventListener('monarch-auth-changed', syncAccountDesigns);
  }, []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const dragRef = useRef<DragState | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  function changePlot(value: string) {
    setPlot(value);
    setRooms(plans[value] || plans['5 Marla']);
    setSelected(null);
    setSaved(false);
  }

  function addRoom(roomName: string) {
    const id = Math.max(0, ...rooms.map((room) => room.id)) + 1;
    setRooms((current) => [
      ...current,
      { id, name: roomName, x: 10 + (current.length * 9) % 55, y: 12 + (current.length * 11) % 55, w: 25, h: 22 },
    ]);
    setSelected(id);
    setSaved(false);
  }

  function moveRoom(id: number, dx: number, dy: number) {
    setRooms((current) =>
      current.map((room) =>
        room.id === id
          ? { ...room, x: Math.max(0, Math.min(100 - room.w, room.x + dx)), y: Math.max(0, Math.min(100 - room.h, room.y + dy)) }
          : room,
      ),
    );
    setSaved(false);
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, room: Room) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelected(room.id);
    dragRef.current = { id: room.id, pointerX: event.clientX, pointerY: event.clientY, roomX: room.x, roomY: room.y };
  }

  function continueDrag(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    const board = boardRef.current;
    if (!drag || !board) return;
    const bounds = board.getBoundingClientRect();
    const dx = ((event.clientX - drag.pointerX) / bounds.width) * 100;
    const dy = ((event.clientY - drag.pointerY) / bounds.height) * 100;
    setRooms((current) =>
      current.map((room) =>
        room.id === drag.id
          ? { ...room, x: Math.max(0, Math.min(100 - room.w, drag.roomX + dx)), y: Math.max(0, Math.min(100 - room.h, drag.roomY + dy)) }
          : room,
      ),
    );
    setSaved(false);
  }

  function stopDrag() {
    dragRef.current = null;
  }

  const summary = useMemo(
    () => ({ plot, floors, bedrooms, style, finish, rooms: rooms.map((room) => room.name) }),
    [plot, floors, bedrooms, style, finish, rooms],
  );

  function persistDesigns(next: SavedDesign[]) {
    setSavedDesigns(next);
    try { window.localStorage.setItem('monarch-imagine-designs-v1', JSON.stringify(next)); } catch { setSaved(false); }
  }

  async function saveDesign() {
    const item: SavedDesign = { id: crypto.randomUUID(), name: designName.trim() || 'My Monarch Home', savedAt: new Date().toISOString(), plot, floors, bedrooms, style, finish, rooms };
    const supabase = getSupabase();
    if (supabase && customerId) {
      const { error } = await supabase.from('home_designs').insert({ id: item.id, user_id: customerId, name: item.name, design: item, updated_at: item.savedAt });
      if (error) { setSaved(false); setSaveNotice('Your design could not sync to your account. Please try again.'); return; }
      setSavedDesigns([item, ...savedDesigns]);
      setSaved(true);
      setSaveNotice('Your design has been saved to your Monarch account.');
      return;
    }
    persistDesigns([item, ...savedDesigns.filter((design) => design.name !== item.name)]);
    setSaved(true);
    setSaveNotice('Your design has been saved in this browser on this device.');
  }

  async function deleteDesign(item: SavedDesign) {
    const supabase = getSupabase();
    if (supabase && customerId) {
      const { error } = await supabase.from('home_designs').delete().eq('id', item.id).eq('user_id', customerId);
      if (error) return;
      setSavedDesigns(savedDesigns.filter((design) => design.id !== item.id));
      return;
    }
    persistDesigns(savedDesigns.filter((design) => design.id !== item.id));
  }

  function loadDesign(item: SavedDesign) {
    setDesignName(item.name); setPlot(item.plot); setFloors(item.floors); setBedrooms(item.bedrooms); setStyle(item.style); setFinish(item.finish); setRooms(item.rooms); setSelected(null); setSaved(true);
  }

  function sendDesign() {
    const message = [
      'Monarch home design enquiry',
      `Name: ${name}`,
      `WhatsApp: ${phone}`,
      `Brief: ${notes}`,
      `Design concept: ${JSON.stringify(summary)}`,
    ].join('\n');
    window.open(`https://wa.me/923336656665?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="imagine-page">
      <section className="imagine-hero">
        <video className="imagine-hero-video" autoPlay muted loop playsInline preload="auto" poster="/Monarch-Marketing/videos/home-signature-villa-1200.webp" aria-hidden="true"><source src="https://videos.pexels.com/video-files/5348778/5348778-hd_1920_1080_30fps.mp4" type="video/mp4" /></video><img className="imagine-hero-image" src="/Monarch-Marketing/videos/home-signature-villa-1200.webp" srcSet="/Monarch-Marketing/videos/home-signature-villa-480.webp 480w, /Monarch-Marketing/videos/home-signature-villa-800.webp 800w, /Monarch-Marketing/videos/home-signature-villa-1200.webp 1200w" sizes="100vw" alt="" aria-hidden="true" width="1600" height="900" decoding="async" />
        <div className="imagine-hero-shade" />
        <div className="container imagine-hero-content">
          <div className="eyebrow">MONARCH DESIGN STUDIO</div>
          <h1 className="serif">Imagine the home<br /><em>you've always pictured.</em></h1>
          <p>From the first idea to the finishing details, bring your dream home into focus. Choose your style, shape your spaces and start creating a place that feels like yours.</p>
        </div>
        <div className="imagine-hero-foot">YOUR VISION&nbsp;&nbsp; · &nbsp;&nbsp;YOUR SPACE&nbsp;&nbsp; · &nbsp;&nbsp;YOUR HOME</div>
      </section>

      <section className="section" id="home-design-studio">
        <div className="container imagine-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 370px) 1fr', gap: 35, alignItems: 'start' }}>
          <aside className="card" style={{ padding: 24 }}>
            <div className="eyebrow">01 / GUIDED BUILDER</div>
            <h2 className="serif" style={{ fontSize: 27, color: 'var(--navy)', margin: '8px 0 20px' }}>Your home brief</h2>
            <label className="muted" style={{ fontSize: 12 }}>Plot size</label>
            <select className="field" value={plot} onChange={(event) => changePlot(event.target.value)} style={{ margin: '7px 0 16px' }}>
              {['5 Marla', '10 Marla'].map((value) => <option key={value}>{value}</option>)}
            </select>
            <label className="muted" style={{ fontSize: 12 }}>Floors</label>
            <select className="field" value={floors} onChange={(event) => setFloors(event.target.value)} style={{ margin: '7px 0 16px' }}>
              {['1', '2', '3'].map((value) => <option key={value}>{value}</option>)}
            </select>
            <label className="muted" style={{ fontSize: 12 }}>Bedrooms</label>
            <select className="field" value={bedrooms} onChange={(event) => setBedrooms(event.target.value)} style={{ margin: '7px 0 16px' }}>
              {['2', '3', '4', '5', '6+'].map((value) => <option key={value}>{value}</option>)}
            </select>
            <label className="muted" style={{ fontSize: 12 }}>Architectural style</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '7px 0 16px' }}>
              {styles.map((value) => (
                <button key={value} onClick={() => setStyle(value)} className="btn" style={{ padding: 10, borderColor: style === value ? 'var(--gold)' : '#d9dce0', background: style === value ? 'var(--ivory)' : 'white' }}>{value}</button>
              ))}
            </div>
            <label className="muted" style={{ fontSize: 12 }}>Interior palette</label>
            <select className="field" value={finish} onChange={(event) => setFinish(event.target.value)} style={{ margin: '7px 0 18px' }}>
              {['Warm neutral', 'Natural wood', 'Cool minimal', 'Classic ivory', 'Dark contemporary'].map((value) => <option key={value}>{value}</option>)}
            </select>
            <p className="muted" style={{ fontSize: 11, lineHeight: 1.6 }}>These choices create an early design brief. They are not a construction estimate or approved architectural plan.</p>
          </aside>

          <div>
            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 15, alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <div className="eyebrow">02 / INTERACTIVE ROOM EDITOR</div>
                  <h2 className="serif" style={{ fontSize: 28, color: 'var(--navy)', margin: '7px 0' }}>Shape your floor plan</h2>
                </div>
                <span className="muted" style={{ fontSize: 11 }}>Concept layout • Not to scale</span>
              </div>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.7 }}>Drag rooms directly with your mouse or finger. Select a room to move it with the arrow controls, or add rooms from the palette.</p>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', margin: '14px 0' }}>
                {roomNames.map((roomName) => <button key={roomName} className="btn btn-outline" style={{ padding: '8px 10px', fontSize: 10 }} onClick={() => addRoom(roomName)}>+ {roomName}</button>)}
              </div>

              <div ref={boardRef} style={{ position: 'relative', width: '100%', aspectRatio: '1.3', background: 'linear-gradient(90deg,#e9e5dc 1px,transparent 1px),linear-gradient(#e9e5dc 1px,transparent 1px),#f5f3ee', backgroundSize: '20px 20px', border: '2px solid var(--navy)', overflow: 'hidden', touchAction: 'none' }}>
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    aria-label={`Move ${room.name} room`}
                    onPointerDown={(event) => startDrag(event, room)}
                    onPointerMove={continueDrag}
                    onPointerUp={stopDrag}
                    onPointerCancel={stopDrag}
                    onClick={() => setSelected(room.id)}
                    style={{ position: 'absolute', left: `${room.x}%`, top: `${room.y}%`, width: `${room.w}%`, height: `${room.h}%`, background: selected === room.id ? '#d9e6ed' : '#fff', border: `2px solid ${selected === room.id ? 'var(--gold)' : '#8b9aa6'}`, color: 'var(--navy)', fontSize: 11, fontWeight: 700, padding: 3, display: 'grid', placeItems: 'center', cursor: 'grab', touchAction: 'none', userSelect: 'none' }}
                  >
                    {room.name}
                  </button>
                ))}
              </div>

              {selected !== null && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                  <b style={{ fontSize: 12, marginRight: 8 }}>Fine-tune selected room:</b>
                  <button className="btn btn-outline" aria-label="Move room up" onClick={() => moveRoom(selected, 0, -3)}>↑</button>
                  <button className="btn btn-outline" aria-label="Move room left" onClick={() => moveRoom(selected, -3, 0)}>←</button>
                  <button className="btn btn-outline" aria-label="Move room right" onClick={() => moveRoom(selected, 3, 0)}>→</button>
                  <button className="btn btn-outline" aria-label="Move room down" onClick={() => moveRoom(selected, 0, 3)}>↓</button>
                  <button className="btn btn-outline" onClick={() => { setRooms((current) => current.filter((room) => room.id !== selected)); setSelected(null); setSaved(false); }}>Remove room</button>
                </div>
              )}

              <div style={{ marginTop: 15, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input className="field" aria-label="Design name" value={designName} onChange={(event) => setDesignName(event.target.value)} placeholder="Name this design" style={{ flex: '1 1 190px' }} />
                <button className="btn btn-outline" onClick={() => { setRooms(plans[plot] || plans['5 Marla']); setSelected(null); setSaved(false); }}>Reset layout</button>
                <button className="btn btn-primary" onClick={saveDesign} disabled={!storageReady}>Save design</button>
                <button className="btn btn-outline" onClick={() => window.print()}>Print concept plan</button>
              </div>
              {(saved || saveNotice) && <p role="status" style={{ color: saveNotice.includes('could not') ? '#9b3b3b' : '#2d6b4d', fontSize: 12, marginTop: 12 }}>{saveNotice}</p>}
            </div>

            <div className="card home-3d-card" style={{ padding: 22, marginTop: 20 }}>
              <div className="eyebrow">03 / 3D CONCEPT VIEW</div>
              <h3 className="serif" style={{ fontSize: 26, color: 'var(--navy)', margin: '8px 0' }}>See the shape of your home</h3>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.7 }}>A live isometric massing preview based on your selected rooms and floor count. This is a visual concept, not a photorealistic render or construction model.</p>
              <House3DPreview rooms={rooms} floors={floors} style={style} finish={finish} />
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
                <span className="muted" style={{ fontSize: 11 }}>{plot} · {bedrooms} bedrooms · {style}</span>
                <span className="muted" style={{ fontSize: 11 }}>{rooms.length} room zones</span>
              </div>
            </div>

            <div className="card" style={{ padding: 22, marginTop: 20 }}>
              <div className="eyebrow">04 / YOUR SAVED DESIGNS</div>
              <h3 className="serif" style={{ fontSize: 26, color: 'var(--navy)', margin: '8px 0 14px' }}>Your design library</h3>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.7 }}>{customerId ? 'Your saved designs are synced to your signed-in Monarch account.' : 'Saved designs stay in this browser on this device until you sign in to a connected Monarch account.'}</p>
              {savedDesigns.length === 0 ? <p className="muted" style={{ fontSize: 12 }}>No saved designs yet. Name your concept and choose Save design.</p> : savedDesigns.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', borderTop: '1px solid #e8e7e2', padding: '13px 0', flexWrap: 'wrap' }}>
                  <div><strong style={{ color: 'var(--navy)', fontSize: 13 }}>{item.name}</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>{item.plot} · {item.floors} floors · {new Date(item.savedAt).toLocaleString()}</div></div>
                  <div style={{ display: 'flex', gap: 7 }}><button className="btn btn-outline" onClick={() => loadDesign(item)}>Open</button><button className="btn btn-outline" onClick={() => void deleteDesign(item)}>Delete</button></div>
                </div>
              ))}
            </div>

            <CustomerAccount />

            <div className="card" style={{ padding: 22, marginTop: 20 }}>
              <div className="eyebrow">05 / SHARE YOUR VISION</div>
              <h3 className="serif" style={{ fontSize: 26, color: 'var(--navy)', margin: '8px 0 16px' }}>Request a design consultation</h3>
              <div className="imagine-contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input className="field" aria-label="Your name" placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} />
                <input className="field" aria-label="WhatsApp number" placeholder="WhatsApp number" value={phone} onChange={(event) => setPhone(event.target.value)} />
              </div>
              <textarea className="field" aria-label="Design requirements" placeholder="Tell us more about your requirements" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} style={{ marginTop: 12 }} />
              <button className="btn btn-primary" style={{ marginTop: 12 }} disabled={!name.trim() || !phone.trim()} onClick={sendDesign}>Prepare design enquiry on WhatsApp</button>
              <p className="muted" style={{ fontSize: 10, lineHeight: 1.6, marginTop: 12 }}>WhatsApp will open with your design brief ready to review. Your WhatsApp message will open for Monarch Marketing at the official contact number. Layouts are preliminary concepts only; final dimensions, structural safety, approvals and costs require qualified professional review.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
