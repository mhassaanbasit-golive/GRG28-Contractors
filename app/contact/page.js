import { COMPANY } from '@/data/company';
import { getImage } from '@/data/images';
import { breadcrumbSchema, contactPageSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import QuoteForm from '@/components/QuoteForm';
import SiteImage from '@/components/SiteImage';

const heroImg = getImage('crew-erection');

export const metadata = pageMetadata({
  title: 'Contact and Get a Quote | GRG 28 Contractors',
  description:
    'Contact Victor Garcia at GRG 28 Contractors in Colorado Springs, CO. Call (915) 274-1731 or send details about your steel erection or contracting job.',
  path: '/contact/',
  ogImagePath: heroImg?.path,
});

function BulletItem({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
      <span
        style={{
          width: '8px',
          height: '8px',
          background: 'var(--orange)',
          marginTop: '8px',
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      <div style={{ display: 'grid', gap: '4px' }}>
        <span className="text-small" style={{ color: 'var(--slate)', fontWeight: 700 }}>
          {label}
        </span>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ]);
  const cSchema = contactPageSchema();

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, cSchema]) }}
      />

      {/* Hero */}
      <section className="inner-hero is-contact" aria-labelledby="contact-h1">
        <div className="hero-bg">
          <SiteImage imageKey="crew-erection" sizes="100vw" eager />
        </div>
        <div className="container inner-hero-body" style={{ paddingBottom: 'clamp(72px, 10vw, 150px)' }}>
          <div style={{ display: 'grid', gap: '12px', maxWidth: '640px' }}>
            <h1 id="contact-h1" data-hero="" suppressHydrationWarning>
              Have a job?{' '}
              <span style={{ color: 'var(--orange)' }}>Let&apos;s talk.</span>
            </h1>
            <p className="hero-copy" style={{ color: 'rgba(255,255,255,0.9)' }} data-hero="">
              Tell us what you want built, how big it is, and where.
            </p>
          </div>
        </div>
      </section>

      {/* Overlapping white card */}
      <section
        id="quote"
        className="bg-white"
        style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}
        aria-labelledby="quote-form-heading"
      >
        <div className="container">
          <div className="contact-card-overlap">
            <div
              style={{
                paddingBottom: '20px',
                marginBottom: '28px',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                fontSize: '0.8125rem',
                color: 'var(--slate)',
              }}
            >
              <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a href="/" style={{ color: 'var(--ink)', borderBottom: '1px solid var(--orange)' }}>
                  Home
                </a>
                <span aria-hidden="true">/</span>
                <span>Contact</span>
              </nav>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(32px, 5vw, 56px)',
                alignItems: 'start',
              }}
            >
              <div style={{ display: 'grid', gap: '20px' }}>
                <h2 id="quote-form-heading">Send job details</h2>
                <QuoteForm />
              </div>

              <div style={{ display: 'grid', gap: '20px' }}>
                <h3>Direct contact</h3>

                <BulletItem label="Contact">
                  <span style={{ fontWeight: 700, color: 'var(--ink)' }}>
                    {COMPANY.owner}, Owner
                  </span>
                </BulletItem>

                <BulletItem label="Phone">
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <a href={COMPANY.phones.primary.href} className="inline-link" style={{ width: 'fit-content' }}>
                      {COMPANY.phones.primary.display}
                    </a>
                    {COMPANY.phones.secondary.map((ph) => (
                      <a key={ph.display} href={ph.href} className="inline-link" style={{ width: 'fit-content' }}>
                        {ph.display}
                      </a>
                    ))}
                  </div>
                </BulletItem>

                <BulletItem label="Email">
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <a href={COMPANY.emails.primary.href} className="inline-link" style={{ width: 'fit-content', wordBreak: 'break-word' }}>
                      {COMPANY.emails.primary.display}
                    </a>
                    <a href={COMPANY.emails.secondary.href} className="inline-link" style={{ width: 'fit-content', wordBreak: 'break-word' }}>
                      {COMPANY.emails.secondary.display}
                    </a>
                  </div>
                </BulletItem>

                <BulletItem label="Based in">
                  <span style={{ color: 'var(--ink)' }}>{COMPANY.location}</span>
                </BulletItem>

                <BulletItem label="Profiles">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 20px' }}>
                    <a
                      href={COMPANY.links.thumbtack}
                      target="_blank"
                      rel="noopener"
                      className="inline-link"
                    >
                      Thumbtack profile
                    </a>
                    <a
                      href={COMPANY.links.mbceaMember}
                      target="_blank"
                      rel="noopener"
                      className="inline-link"
                    >
                      MBCEA member directory
                    </a>
                  </div>
                </BulletItem>

                <p className="text-small" style={{ color: 'var(--slate)', borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                  We accept {COMPANY.paymentMethods}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* City-level Google Maps section */}
      <section
        className="section bg-white"
        style={{ paddingTop: 0 }}
        data-section=""
        aria-labelledby="contact-map-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '20px' }}>
          <h2 id="contact-map-heading" data-split="" suppressHydrationWarning>
            {COMPANY.location}
          </h2>

          <div style={{ width: '100%', overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--mist)' }}>
            <iframe
              src="https://www.google.com/maps?q=Colorado+Springs,+CO&output=embed"
              title="Map of Colorado Springs, CO"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="contact-map-iframe"
              style={{
                width: '100%',
                border: 0,
                display: 'block',
              }}
            />
          </div>

          <p className="lead-copy" style={{ color: 'var(--slate)' }}>
            Based in Colorado Springs. Projects in more than 30 states.
          </p>
        </div>
      </section>
    </div>
  );
}
