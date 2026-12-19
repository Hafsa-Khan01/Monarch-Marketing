import Link from 'next/link';

export default function ClientReviews() {
  return <section className="monarch-reviews section" aria-labelledby="monarch-reviews-title">
    <div className="container">
      <div className="eyebrow">CLIENT EXPERIENCES</div>
      <div className="monarch-reviews-heading"><div><h2 id="monarch-reviews-title" className="serif">Trust begins with a conversation.</h2><p className="muted">We value every client experience. Verified feedback will be published here with permission.</p></div><span className="monarch-review-mark" aria-label="Monarch Marketing">MONARCH</span></div>
      <div className="monarch-review-placeholder"><span>CLIENT REVIEWS</span><h3 className="serif">Your experience matters to us.</h3><p>We are preparing this space for genuine client feedback. No sample or unverified testimonials are displayed.</p><Link href="/contact" className="btn btn-outline">Share your experience ↗</Link></div>
    </div>
  </section>;
}
