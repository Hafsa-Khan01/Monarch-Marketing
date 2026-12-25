import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'B-17 Homes | Monarch Marketing',
  description: 'Explore homes in B-17, within the Multi Gardens community, with Monarch Marketing.',
};

export default function B17LocationPage() {
  return (
    <main className="location-page">
      <section
        aria-labelledby="b17-hero-title"
        style={{
          minHeight: 430,
          display: 'flex',
          alignItems: 'center',
          color: '#fff',
          background: 'linear-gradient(90deg,rgba(20,35,50,.88),rgba(20,35,50,.28)),url(/Monarch-Marketing/videos/b17-residential-street.webp) center/cover',
        }}
      >
        <div className="container" style={{ paddingTop: 86, paddingBottom: 86 }}>
          <div className="eyebrow" style={{ color: '#c5d9e8' }}>MONARCH MARKETING / B-17</div>
          <h1 id="b17-hero-title" className="serif" style={{ fontSize: 'clamp(42px,6vw,66px)', fontWeight: 500, margin: '16px 0', lineHeight: 1.1 }}>
            Homes in B-17
          </h1>
          <p style={{ maxWidth: 620, color: '#edf0f2', lineHeight: 1.85, fontSize: 15, margin: 0 }}>
            Explore homes in B-17, part of the Multi Gardens community, and discuss your requirements with Monarch Marketing.
          </p>
        </div>
      </section>
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
