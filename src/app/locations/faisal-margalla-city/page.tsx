import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'Property in Faisal Margalla City',
  description: 'Explore Faisal Margalla City property information with Monarch Marketing. Contact the team about your requirements and verify current property details.',
  alternates: { canonical: '/locations/faisal-margalla-city/' },
};

export default function FaisalMargallaCityPage() {
  return (
    <main className="location-page">
      <section style={{ minHeight: 480, display: 'flex', alignItems: 'center', color: '#fff', background: 'linear-gradient(90deg,rgba(20,35,50,.82),rgba(20,35,50,.18)),url(https://img.magnific.com/free-photo/city-grass-with-blue-sky_1127-3488.jpg?semt=ais_hybrid&w=740&q=80) center 48%/cover' }}>
        <div className="container" style={{ paddingTop: 100, paddingBottom: 90 }}>
          <div className="eyebrow" style={{ color: '#d5e2eb' }}>MONARCH MARKETING / LOCATION 03</div>
          <h1 className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>Faisal Margalla City Islamabad Property Guide</h1>
        </div>
      </section>
      <AreaPropertyListings areaGroup="faisal-margalla-city" />
    </main>
  );
}
