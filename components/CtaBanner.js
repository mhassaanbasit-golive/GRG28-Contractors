import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';

export default function CtaBanner() {
  return (
    <section
      className="section bg-navy is-dark has-notch"
      data-section=""
      aria-labelledby="cta-banner-heading"
    >
      <svg
        className="edge-line"
        width="180"
        height="120"
        viewBox="0 0 180 120"
        fill="none"
        style={{ right: 0, top: '48px' }}
        aria-hidden="true"
      >
        <path
          d="M180 1 L60 1 L1 60"
          stroke="var(--orange)"
          strokeWidth="1"
          data-line-draw=""
        />
      </svg>

      <div className="container" style={{ display: 'grid', gap: '20px' }}>
        <h2 id="cta-banner-heading" data-split="" suppressHydrationWarning>
          Have a job in mind?
        </h2>
        <p className="lead-copy" style={{ color: 'var(--ash)' }} data-reveal="">
          Call {COMPANY.phones.primary.display} or send us the details. We will get back to you.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '6px' }} data-reveal="">
          <a href="/contact/#quote" className="btn btn-primary">
            <span>Get a Quote</span>
            <ArrowUpRight className="btn-arrow" aria-hidden="true" />
          </a>
          <a href={COMPANY.phones.primary.href} className="btn btn-outline">
            <Phone size={15} aria-hidden="true" />
            <span>Call {COMPANY.phones.primary.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
