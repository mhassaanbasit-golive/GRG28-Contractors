import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/data/company';

export default function NotFound() {
  return (
    <div className="page-main-solid bg-ink is-dark">
      <section
        className="section bg-ink is-dark"
        style={{
          minHeight: 'calc(100svh - var(--header-h))',
          display: 'flex',
          alignItems: 'center',
        }}
        aria-labelledby="not-found-h1"
      >
        <div className="container" style={{ display: 'grid', gap: '20px', maxWidth: '640px' }}>
          <h1 id="not-found-h1">That page is not here.</h1>
          <p className="lead-copy" style={{ color: 'var(--ash)' }}>
            Try the home page or call {COMPANY.phones.primary.display}.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '8px' }}>
            <a href="/" className="btn btn-primary">
              <span>Back to home</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
            <a href="/contact/#quote" className="btn btn-outline">
              <span>Get a Quote</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
