import Link from 'next/link';
import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Property in Faisal Hills Islamabad',
  description: 'Explore property options and location information for Faisal Hills, Islamabad with Monarch Marketing. Confirm current availability and details with the team.',
  alternates: { canonical: '/locations/faisal-hills/' },
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/faisal-hills-residential-home.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / FAISAL HILLS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Faisal Hills Islamabad Property Guide</h1>
        </div>
      </section>
      <AreaPropertyListings areaGroup="faisal-hills" />
    </main>
  );
}
