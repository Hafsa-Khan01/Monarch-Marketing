'use client';

import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

type Room = { id: number; name: string; x: number; y: number; w: number; h: number };
type DragState = { id: number; pointerX: number; pointerY: number; roomX: number; roomY: number };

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

  function sendDesign() {
    const message = [
      'Monarch home design enquiry',
      `Name: ${name}`,
      `WhatsApp: ${phone}`,
      `Brief: ${notes}`,
      `Design concept: ${JSON.stringify(summary)}`,
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <section style={{ background: 'var(--ivory)', padding: '65px 0' }}>
        <div className="container">
          <div className="eyebrow">MONARCH DESIGN STUDIO</div>
          <h1 className="serif" style={{ fontSize: 52, color: 'var(--navy)', fontWeight: 500, margin: '12px 0' }}>Imagine Your Home</h1>
          <p className="muted" style={{ maxWidth: 680, lineHeight: 1.8 }}>Create a starting concept for your future home. Begin with guided choices, then arrange your own room layout in the editor.</p>
        </div>
      </section>

      <section className="section">
        <div className="container imagine-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 370px) 1fr', gap: 35, alignItems: 'start' }}>
          <aside className="card" style={{ padding: 24 }}>
            <div className="eyebrow">01 / GUIDED BUILDER</div>
            <h2 className="serif" style={{ fontSize: 27, color: 'var(--navy)', margin: '8px 0 20px' }}>Your home brief</h2>
            <label className="muted" style={{ fontSize: 12 }}>Plot size</label>
            <select className="field" value={plot} onChange={(event) => changePlot(event.target.value)} style={{ margin: '7px 0 16px' }}>
              {['5 Marla', '7 Marla', '10 Marla', '1 Kanal', 'Custom'].map((value) => <option key={value}>{value}</option>)}
            </select>
            <label className="muted" style={{ fontSize: 12 }}>Floors</label>
            <select className="field" value={floors} onChange={(event) => setFloors(event.target.value)} style={{ margin: '7px 0 16px' }}>
              {['1', '2', '3', 'Custom'].map((value) => <option key={value}>{value}</option>)}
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

              <div style={{ marginTop: 15, display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <button className="btn btn-outline" onClick={() => { setRooms(plans[plot] || plans['5 Marla']); setSelected(null); setSaved(false); }}>Reset layout</button>
                <button className="btn btn-primary" onClick={() => setSaved(true)}>Save concept</button>
              </div>
              {saved && <p role="status" style={{ color: '#2d6b4d', fontSize: 12, marginTop: 12 }}>Concept saved in this browser session. It is not yet stored in a permanent account.</p>}
            </div>

            <div className="card" style={{ padding: 22, marginTop: 20 }}>
              <div className="eyebrow">03 / SHARE YOUR VISION</div>
              <h3 className="serif" style={{ fontSize: 26, color: 'var(--navy)', margin: '8px 0 16px' }}>Request a design consultation</h3>
              <div className="imagine-contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input className="field" aria-label="Your name" placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} />
                <input className="field" aria-label="WhatsApp number" placeholder="WhatsApp number" value={phone} onChange={(event) => setPhone(event.target.value)} />
              </div>
              <textarea className="field" aria-label="Design requirements" placeholder="Tell us more about your requirements" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} style={{ marginTop: 12 }} />
              <button className="btn btn-primary" style={{ marginTop: 12 }} disabled={!name.trim() || !phone.trim()} onClick={sendDesign}>Prepare design enquiry on WhatsApp</button>
              <p className="muted" style={{ fontSize: 10, lineHeight: 1.6, marginTop: 12 }}>WhatsApp will open with your design brief ready to review. The official Monarch contact number still needs to be configured. Layouts are preliminary concepts only; final dimensions, structural safety, approvals and costs require qualified professional review.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
