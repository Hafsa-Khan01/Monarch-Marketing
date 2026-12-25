import AreaPropertyListings from '@/components/AreaPropertyListings';

export const metadata = {
  title: 'B-17 Homes | Monarch Marketing',
  description: 'Browse published homes in B-17, within the Multi Gardens area, with Monarch Marketing.',
};

export default function B17LocationPage() {
  return (
    <main className="location-page">
      <AreaPropertyListings areaGroup="multi-gardens" />
    </main>
  );
}
