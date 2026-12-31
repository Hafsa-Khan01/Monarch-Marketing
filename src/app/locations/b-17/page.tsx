import AreaPropertyListings from '@/components/AreaPropertyListings';
import MultiGardensHero from '@/components/MultiGardensHero';

export const metadata = {
  title: 'Property in B-17 Islamabad',
  description: 'Explore B-17 Islamabad and Multi Gardens property information with Monarch Marketing. Ask our team about current options and verify details independently.',
  alternates: { canonical: '/locations/b-17/' },
};

export default function B17LocationPage() {
  return (
    <main className="location-page">
      <MultiGardensHero title="B-17 Islamabad Property Guide" eyebrow="MONARCH MARKETING / B-17" subtitle="Part of the Multi Gardens community" />
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
