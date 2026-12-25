import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Multi Gardens Homes | Monarch Marketing',
  description: 'Browse published homes in Multi Gardens, including B-17, with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 430, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/multi-gardens-aerial-community-800.webp) center/cover' }}>
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / MULTI GARDENS</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Multi Gardens <span style={{ fontSize: '.55em' }}>· including B-17</span></h1>
        </div>
      </section>
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
