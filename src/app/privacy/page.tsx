import Link from 'next/link';

export const metadata = {
  title: 'Privacy Notice | Monarch Marketing',
  description: 'How Monarch Marketing handles website enquiries and customer design information.',
};

export default function PrivacyPage() {
  return (
    <main style={{ background: '#f7f6f2', minHeight: '75vh', padding: '76px 0 90px' }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <div className="eyebrow">MONARCH MARKETING</div>
        <h1 className="serif" style={{ color: 'var(--navy)', fontSize: 'clamp(38px,6vw,58px)', fontWeight: 500, margin: '12px 0 18px' }}>Privacy notice</h1>
        <p style={{ color: '#66727d', lineHeight: 1.8 }}>This notice summarises the information you may provide when contacting Monarch Marketing or using the home-design concept tools on this website.</p>

        <section style={{ marginTop: 32 }}>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 25 }}>Information you provide</h2>
          <p style={{ lineHeight: 1.85, color: '#536170' }}>An enquiry may include your name, email address, WhatsApp number, property or service interest, preferred location and message. If you create a customer account, account authentication is handled by the configured Supabase service. A home-design brief may include your selected layout preferences and saved design information.</p>
        </section>
        <section style={{ marginTop: 26 }}>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 25 }}>How information is used</h2>
          <p style={{ lineHeight: 1.85, color: '#536170' }}>Information is intended to help Monarch Marketing respond to enquiries, discuss property or construction requirements, and provide requested design follow-up. When Supabase is configured, website enquiries may be stored in the Monarch database for authorised follow-up. The enquiry form also prepares a WhatsApp message; you review and choose whether to send it.</p>
        </section>
        <section style={{ marginTop: 26 }}>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 25 }}>Third-party services and local storage</h2>
          <p style={{ lineHeight: 1.85, color: '#536170' }}>WhatsApp is an external service and its own privacy terms apply when you open or use it. Unsigned home-design concepts may be saved in your browser's local storage on that device. Signed-in design records may be stored in the configured Supabase project.</p>
        </section>
        <section style={{ marginTop: 26 }}>
          <h2 className="serif" style={{ color: 'var(--navy)', fontSize: 25 }}>Your choices and questions</h2>
          <p style={{ lineHeight: 1.85, color: '#536170' }}>Do not submit sensitive personal or financial information through the website. For questions about an enquiry or a request concerning your information, contact Monarch Marketing through the official WhatsApp link below.</p>
          <a className="btn btn-primary" href="https://wa.me/923336656665" target="_blank" rel="noreferrer" style={{ marginTop: 12 }}>Contact Monarch Marketing ↗</a>
        </section>
        <p style={{ marginTop: 38, paddingTop: 18, borderTop: '1px solid #deded8', color: '#7a858d', fontSize: 11, lineHeight: 1.8 }}>This privacy notice is a working draft and should be reviewed and approved by Monarch Marketing before unrestricted public customer intake. The business should confirm its data-retention practices, contact route for privacy requests and applicable legal requirements.</p>
        <Link href="/" style={{ display: 'inline-block', marginTop: 22, color: 'var(--navy)', fontSize: 13 }}>← Back to home</Link>
      </div>
    </main>
  );
}
