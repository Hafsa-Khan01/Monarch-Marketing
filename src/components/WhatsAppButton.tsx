import Link from 'next/link';

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/923336656665?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20know%20more%20about%20Monarch%20Marketing."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Monarch Marketing on WhatsApp"
      title="Chat with us on WhatsApp"
      style={{
        position: 'fixed', right: 22, bottom: 22, zIndex: 900,
        width: 58, height: 58, borderRadius: '50%',
        display: 'grid', placeItems: 'center',
        background: '#25D366', color: '#fff',
        boxShadow: '0 8px 26px rgba(20,40,30,.28)',
        border: '2px solid rgba(255,255,255,.9)',
      }}
    >
      <svg viewBox="0 0 32 32" width="29" height="29" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.9 3 3.1 8.77 3.1 15.88c0 2.27.6 4.49 1.75 6.44L3 29l6.86-1.8a13 13 0 0 0 6.18 1.57h.01c7.13 0 12.94-5.78 12.94-12.89A12.82 12.82 0 0 0 16.04 3Zm0 23.58c-1.92 0-3.8-.51-5.44-1.49l-.39-.23-4.07 1.07 1.09-3.96-.25-.4a10.68 10.68 0 0 1-1.65-5.69c0-5.91 4.82-10.72 10.73-10.72 2.86 0 5.55 1.11 7.57 3.14a10.63 10.63 0 0 1 3.14 7.57c0 5.91-4.81 10.71-10.73 10.71Zm5.89-8.02c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.67s1.16 3.09 1.32 3.3c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z"/>
      </svg>
    </Link>
  );
}
