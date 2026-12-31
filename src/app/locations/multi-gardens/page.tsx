import AreaPropertyListings from '@/components/AreaPropertyListings';
import MultiGardensHero from '@/components/MultiGardensHero';

export const metadata = {
  title: 'Multi Gardens B-17 Property Guide',
  description: 'Explore Multi Gardens, including B-17 Islamabad, with Monarch Marketing. Discuss property requirements and independently verify approvals and availability.',
  alternates: { canonical: '/locations/multi-gardens/' },
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <MultiGardensHero title="Multi Gardens B-17 Property Guide" eyebrow="MONARCH MARKETING / MULTI GARDENS" subtitle="Including B-17 · one connected community" />
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
