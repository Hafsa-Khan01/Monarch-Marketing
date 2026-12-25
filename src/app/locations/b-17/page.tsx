import AreaPropertyListings from '@/components/AreaPropertyListings';
import MultiGardensHero from '@/components/MultiGardensHero';

export const metadata = {
  title: 'B-17 Homes | Monarch Marketing',
  description: 'Browse published homes in B-17, within the Multi Gardens area, with Monarch Marketing.',
};

export default function B17LocationPage() {
  return (
    <main className="location-page">
      <MultiGardensHero title="B-17" eyebrow="MONARCH MARKETING / B-17" subtitle="Part of the Multi Gardens community" />
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
