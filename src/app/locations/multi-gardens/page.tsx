import AreaPropertyListings from '@/components/AreaPropertyListings';
import MultiGardensHero from '@/components/MultiGardensHero';

export const metadata = {
  title: 'Multi Gardens Homes | Monarch Marketing',
  description: 'Browse published homes in Multi Gardens, including B-17, with Monarch Marketing.',
};

export default function LocationPage() {
  return (
    <main className="location-page">
      <MultiGardensHero title="Multi Gardens" eyebrow="MONARCH MARKETING / MULTI GARDENS" subtitle="Including B-17 · one connected community" />
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
