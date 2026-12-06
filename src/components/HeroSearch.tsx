'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

const destinations = [
  { terms: ['faisal', 'hills'], href: '/locations/faisal-hills' },
  { terms: ['b-17', 'b17', 'multi gardens', 'multi-gardens'], href: '/locations/b-17' },
  { terms: ['multi', 'gardens'], href: '/locations/multi-gardens' },
];

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim().toLowerCase();
    if (!value) {
      router.push('/properties');
      return;
    }
    const destination = destinations.find((item) => item.terms.some((term) => value.includes(term)));
    router.push(destination?.href ?? '/properties');
  }

  return (
    <form onSubmit={search} role="search" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <span aria-hidden="true" style={{ color: 'var(--navy)', padding: '0 8px', fontSize: 19 }}>⌕</span>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search property locations"
        placeholder="Enter a location: Faisal Hills, B-17 or Multi Gardens"
        style={{ flex: '1 1 300px', minWidth: 0, border: 0, outline: 0, padding: '14px 5px', color: 'var(--navy)', background: 'transparent', fontSize: 14 }}
      />
      <button type="submit" className="btn btn-primary" style={{ minWidth: 135, background: 'var(--navy)', borderColor: 'var(--navy)' }}>Search areas</button>
    </form>
  );
}
