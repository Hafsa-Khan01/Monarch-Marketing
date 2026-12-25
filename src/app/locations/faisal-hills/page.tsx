import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Faisal Hills Homes | Monarch Marketing',
  description: 'Browse published homes in Faisal Hills with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/faisal-hills-residential-home-800.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / FAISAL HILLS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Faisal Hills</h1>
        </div>
      </section>
      <AreaPropertyListings areaGroup="faisal-hills" />
    </main>
  );
}
