import CustomerAccount from '@/components/CustomerAccount';

export const metadata = {
  title: 'Your Account | Monarch Marketing',
  description: 'Sign in or create your Monarch Marketing customer account.',
};

export default function AccountPage() {
  return (
    <main style={{ minHeight: '65vh', background: '#f5f3ee', display: 'grid', placeItems: 'center', padding: 'clamp(56px, 8vw, 100px) 20px' }}>
      <section style={{ width: 'min(100%, 620px)', background: '#fff', border: '1px solid #e7e3dc', padding: 'clamp(28px, 5vw, 54px)', textAlign: 'center', boxShadow: '0 18px 50px rgba(38,57,79,.06)' }}>
        <div className="eyebrow">CUSTOMER ACCOUNT</div>
        <h1 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(34px, 5vw, 48px)', fontWeight: 500, lineHeight: 1.15, margin: '14px 0' }}>Your Monarch account.</h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.85, maxWidth: 440, margin: '0 auto 26px' }}>Sign in to your account or create one to stay connected with your property enquiries and home plans.</p>
        <CustomerAccount />
      </section>
    </main>
  );
}
