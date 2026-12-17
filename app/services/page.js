import { COMPANY } from '@/data/company';
import { GENERAL_SERVICES, STEEL_SERVICES } from '@/data/services';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import ServicesSplit from '@/components/ServicesSplit';
import SiteImage from '@/components/SiteImage';

export const metadata = pageMetadata({
  title: 'Services | Steel Erection and General Contracting | GRG 28 Contractors',
  description:
    'Metal buildings, aircraft hangars, cold storage, structural steel, insulated metal panels, remodeling, siding, and outdoor structures from one family crew in Colorado Springs.',
  path: '/services/',
  ogImagePath: 'v1797465757/grg-28-contractors-commercial-steel-building-erection-crew.png',
});

export default function ServicesPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
  ]);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }}
      />

      {/* Intro band */}
      <section
        className="bg-ink is-dark"
        style={{
          minHeight: '36vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(48px, 6vw, 80px) 0',
        }}
        aria-labelledby="services-h1"
      >
        <div className="container" style={{ display: 'grid', gap: '16px' }}>
          <h1 id="services-h1" data-hero-split="" suppressHydrationWarning>
            Steel erection and general contracting.
          </h1>
          <p className="lead-copy" style={{ color: 'var(--ash)' }} data-hero="">
            Two lines of work from one family crew. Commercial and industrial steel is our main
            trade. We also build and remodel homes and businesses.
          </p>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </nav>
        </div>
      </div>

      {/* Steel section */}
      <section className="section bg-white" data-section="" aria-label="Steel erection services">
        <div className="container">
          <ServicesSplit
            title="Steel erection"
            description="Commercial and industrial steel, listed with the Metal Building Contractors & Erectors Association."
            ctaLabel="See steel erection"
            ctaHref="/steel-erection/"
            services={STEEL_SERVICES}
          />
        </div>
      </section>

      {/* General section */}
      <section
        className="section bg-mist has-notch"
        data-section=""
        aria-label="General contracting services"
      >
        <div className="container">
          <ServicesSplit
            title="General contracting"
            description="Remodels, additions, exteriors, and outdoor structures for homes and businesses."
            ctaLabel="See general contracting"
            ctaHref="/general-contracting/"
            services={GENERAL_SERVICES}
            mirrored
          />
        </div>
      </section>

      {/* Process */}
      <section
        className="section bg-navy is-dark"
        data-section=""
        aria-labelledby="services-process-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '48px' }}>
          <h2 id="services-process-heading" data-split="" suppressHydrationWarning>
            How a job goes
          </h2>

          <div className="process-wrap">
            {COMPANY.processSteps.map((step, idx) => {
              const isEven = idx % 2 === 1;
              const hasNext = idx < COMPANY.processSteps.length - 1;
              return (
                <div
                  key={step.title}
                  className={`process-step ${isEven ? 'is-even' : ''}`}
                  data-reveal=""
                >
                  <div className="process-step-media">
                    <SiteImage
                      imageKey={step.image}
                      aspectRatio="16 / 10"
                      sizes="(max-width: 900px) 100vw, 48vw"
                      parallax
                      imageReveal
                    />
                  </div>
                  <div className="process-step-text">
                    <h3 style={{ color: 'var(--white)' }}>{step.title}</h3>
                    <p className="lead-copy" style={{ color: 'var(--ash)' }}>
                      {step.body}
                    </p>
                  </div>
                  {hasNext && (
                    <svg
                      className="process-connector"
                      viewBox="0 0 240 76"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d={isEven ? 'M190 0 L190 36 L50 36 L50 76' : 'M50 0 L50 36 L190 36 L190 76'}
                        stroke="var(--orange)"
                        strokeWidth="1"
                        data-line-draw=""
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Payment band */}
      <section className="section-tight bg-ink is-dark" data-section="" aria-labelledby="services-pay-heading">
        <div className="container" style={{ display: 'grid', gap: '16px' }}>
          <h2 id="services-pay-heading" data-split="" suppressHydrationWarning>
            How you can pay
          </h2>
          <p className="lead-copy" style={{ color: 'var(--ash)' }} data-reveal="">
            We accept credit card, Zelle, Apple Pay, and cash. For commercial work we also use
            standard commercial invoicing.
          </p>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
