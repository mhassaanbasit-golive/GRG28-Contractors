import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getImage } from '@/data/images';
import { aboutPageSchema, breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import SiteImage from '@/components/SiteImage';

const heroImg = getImage('crew-erection');

export const metadata = pageMetadata({
  title: 'About GRG 28 Contractors | Colorado Springs, CO',
  description:
    'Family-run contractor led by Victor Garcia in Colorado Springs, CO. Over 10 years of trade experience across steel erection, remodeling, siding, and outdoor structures.',
  path: '/about/',
  ogImagePath: heroImg?.path,
});

const ABOUT_STATEMENT_WORDS = [
  { word: 'Our', accent: false },
  { word: 'family', accent: true },
  { word: 'has', accent: false },
  { word: 'worked', accent: false },
  { word: 'all', accent: false },
  { word: 'over', accent: false },
  { word: 'the', accent: false },
  { word: 'country', accent: false },
  { word: 'for', accent: false },
  { word: 'more', accent: false },
  { word: 'than', accent: false },
  { word: '10', accent: true },
  { word: 'years.', accent: true },
  { word: 'Every', accent: false },
  { word: 'trade,', accent: false },
  { word: 'one', accent: false },
  { word: 'crew,', accent: false },
  { word: 'one', accent: false },
  { word: 'name', accent: true },
  { word: 'on', accent: false },
  { word: 'the', accent: false },
  { word: 'job.', accent: false },
];

export default function AboutPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
  ]);
  const abtSchema = aboutPageSchema();

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, abtSchema]) }}
      />

      {/* Hero */}
      <section className="inner-hero" aria-labelledby="about-h1">
        <div className="hero-bg">
          <SiteImage imageKey="crew-erection" sizes="100vw" eager />
        </div>
        <div className="container inner-hero-body">
          <div style={{ display: 'grid', gap: '14px', maxWidth: '720px' }}>
            <h1 id="about-h1" data-hero-split="" suppressHydrationWarning>
              A family trade, built on steel and finish work.
            </h1>
            <p className="hero-copy" style={{ color: 'rgba(255,255,255,0.9)' }} data-hero="">
              Based in Colorado Springs, CO, with projects in more than 30 states.
            </p>
          </div>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>About</span>
          </nav>
        </div>
      </div>

      {/* Navy text-fill statement */}
      <section className="section bg-navy is-dark" data-section="" aria-labelledby="about-statement-heading">
        <div className="container" style={{ textAlign: 'center', display: 'grid', justifyItems: 'center' }}>
          <h2
            id="about-statement-heading"
            data-text-fill=""
            aria-label="Our family has worked all over the country for more than 10 years. Every trade, one crew, one name on the job."
            style={{
              fontSize: 'clamp(1.625rem, 4.2vw, 3.5rem)',
              maxWidth: '24ch',
              lineHeight: 1.02,
            }}
          >
            <span aria-hidden="true">
              {ABOUT_STATEMENT_WORDS.map((item, idx) => (
                <span key={idx}>
                  <span
                    className={`tf-word ${item.accent ? 'is-accent' : ''}`}
                    data-word={item.word}
                  >
                    {item.word}
                  </span>
                  {idx < ABOUT_STATEMENT_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          </h2>
        </div>
      </section>

      {/* Who we are (white notched) */}
      <section className="section bg-white has-notch" data-section="" aria-labelledby="who-we-are-heading">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(28px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'grid', gap: '16px' }}>
            <h2 id="who-we-are-heading" data-split="" suppressHydrationWarning>
              Who we are
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '18px' }} data-reveal="">
            <p className="lead-copy" style={{ color: 'var(--ink)' }}>
              {COMPANY.familyDescription}
            </p>
            <p className="lead-copy" style={{ color: 'var(--slate)' }}>
              {COMPANY.legalName} was formed in {COMPANY.formedDisplay} and is owned by {COMPANY.owner}. The company has a team of {COMPANY.employees} and works out of {COMPANY.location}.
            </p>
          </div>
        </div>
      </section>

      {/* The crew */}
      <section className="section bg-mist" data-section="" aria-labelledby="the-crew-heading">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(28px, 5vw, 64px)',
            alignItems: 'center',
          }}
        >
          <div>
            <SiteImage
              imageKey="mezzanine-warehouse"
              aspectRatio="16 / 10"
              sizes="(max-width: 900px) 100vw, 48vw"
              parallax={10}
              imageReveal
            />
          </div>

          <div style={{ display: 'grid', gap: '16px' }} data-reveal="">
            <h2 id="the-crew-heading" data-split="" suppressHydrationWarning>
              The crew
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }}>
              Every person on the crew knows their trade, from structural steel bolting and insulation to siding, trim, cabinets, and tile.
            </p>
            <p className="lead-copy" style={{ color: 'var(--slate)' }}>
              When a commercial steel building or multi-trade remodel needs extra hands, our associations with trusted trade crews let us scale up cleanly without losing accountability.
            </p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section bg-ink is-dark" data-section="" aria-labelledby="about-values-heading">
        <div className="container" style={{ display: 'grid', gap: '40px' }}>
          <h2 id="about-values-heading" data-split="" suppressHydrationWarning>
            How we work
          </h2>
          <div className="values-grid-4" data-stagger="">
            {COMPANY.customerValues.map((val) => (
              <div key={val.title} className="values-col">
                <span className="values-col-rule" aria-hidden="true" />
                <h3 style={{ color: 'var(--white)' }}>{val.title}</h3>
                <p style={{ color: 'var(--ash)' }}>{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talk to Victor */}
      <section className="section bg-white" data-section="" aria-labelledby="talk-to-victor-heading">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(28px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'grid', gap: '16px' }}>
            <h2 id="talk-to-victor-heading" data-split="" suppressHydrationWarning>
              Talk to Victor
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
              {COMPANY.owner} is the owner and your main contact from the first walkthrough to the final clean-up.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '6px' }} data-reveal="">
              <a href={COMPANY.phones.primary.href} className="btn btn-primary">
                <Phone size={15} aria-hidden="true" />
                <span>Call now</span>
              </a>
              <a href="/contact/#quote" className="btn btn-outline">
                <span>Send a message</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gap: '20px',
              borderTop: '1px solid var(--line)',
              paddingTop: '24px',
            }}
            data-reveal=""
          >
            <div style={{ display: 'grid', gap: '6px' }}>
              <h3>Phone</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}>
                <a href={COMPANY.phones.primary.href} className="inline-link">
                  {COMPANY.phones.primary.display}
                </a>
                {COMPANY.phones.secondary.map((ph) => (
                  <a key={ph.display} href={ph.href} className="inline-link">
                    {ph.display}
                  </a>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '6px' }}>
              <h3>Email</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}>
                <a href={COMPANY.emails.primary.href} className="inline-link">
                  {COMPANY.emails.primary.display}
                </a>
                <a href={COMPANY.emails.secondary.href} className="inline-link">
                  {COMPANY.emails.secondary.display}
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '6px' }}>
              <h3>Based in</h3>
              <p style={{ color: 'var(--slate)' }}>{COMPANY.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership and records */}
      <section className="section bg-mist" data-section="" aria-labelledby="records-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="records-heading" data-split="" suppressHydrationWarning>
            Membership and records
          </h2>

          <div style={{ borderTop: '1px solid var(--line)' }} data-stagger="">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px 32px',
                padding: '22px 0',
                borderBottom: '1px solid var(--line)',
                alignItems: 'center',
              }}
            >
              <h3>MBCEA Membership</h3>
              <p style={{ color: 'var(--slate)' }}>{COMPANY.mbceaSummary}</p>
              <div style={{ justifySelf: 'start' }}>
                <a
                  href={COMPANY.links.mbceaMember}
                  target="_blank"
                  rel="noopener"
                  className="btn-link"
                >
                  <span>See MBCEA listing</span>
                  <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px 32px',
                padding: '22px 0',
                borderBottom: '1px solid var(--line)',
                alignItems: 'center',
              }}
            >
              <h3>Thumbtack Record</h3>
              <p style={{ color: 'var(--slate)' }}>
                {COMPANY.thumbtackStats.rating} out of 5 across {COMPANY.thumbtackStats.reviewsCount} reviews, {COMPANY.thumbtackStats.hiresCount} hires, {COMPANY.thumbtackStats.badgeText.toLowerCase()}.
              </p>
              <div style={{ justifySelf: 'start' }}>
                <a
                  href={COMPANY.links.thumbtack}
                  target="_blank"
                  rel="noopener"
                  className="btn-link"
                >
                  <span>See Thumbtack profile</span>
                  <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px 32px',
                padding: '22px 0',
                borderBottom: '1px solid var(--line)',
                alignItems: 'center',
              }}
            >
              <h3>Company Record</h3>
              <p style={{ color: 'var(--slate)' }}>
                {COMPANY.legalName}, formed {COMPANY.formedDisplay}, {COMPANY.location}. Team of {COMPANY.employees}.
              </p>
              <p className="text-small" style={{ color: 'var(--slate)' }}>
                Payments accepted: {COMPANY.paymentMethods}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
