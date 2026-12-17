import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { STATE_REGIONS } from '@/data/states';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import TileMap from '@/components/TileMap';

export const metadata = pageMetadata({
  title: 'Service Areas | Colorado Springs, CO and 30+ States | GRG 28 Contractors',
  description:
    'Based in Colorado Springs, CO. GRG 28 Contractors has completed steel erection and construction projects across more than 30 US states.',
  path: '/service-areas/',
});

export default function ServiceAreasPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas/' },
  ]);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }}
      />

      {/* Top band */}
      <section
        className="bg-ink is-dark"
        style={{
          minHeight: '40vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(48px, 6vw, 84px) 0',
        }}
        aria-labelledby="areas-h1"
      >
        <div className="container" style={{ display: 'grid', gap: '14px' }}>
          <h1 id="areas-h1" data-hero-split="" suppressHydrationWarning>
            Based in Colorado Springs. Working in more than 30 states.
          </h1>
          <p className="lead-copy" style={{ color: 'var(--ash)' }} data-hero="">
            Our home base is {COMPANY.location}. Our crews travel nationwide for commercial steel and specialized construction.
          </p>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Service Areas</span>
          </nav>
        </div>
      </div>

      {/* Tile map section */}
      <section className="section bg-white" data-section="" aria-labelledby="states-map-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <div style={{ display: 'grid', gap: '12px' }}>
            <h2 id="states-map-heading" data-split="" suppressHydrationWarning>
              States we have worked in
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
              From Hawaii to Pennsylvania, our crews have completed commercial steel and building work across 31 states.
            </p>
          </div>

          <div style={{ overflowX: 'auto' }} data-reveal="">
            <TileMap large />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{ width: '14px', height: '14px', background: 'var(--orange)', display: 'inline-block' }}
                aria-hidden="true"
              />
              <span className="text-small" style={{ color: 'var(--ink)' }}>
                Home base (Colorado)
              </span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{ width: '14px', height: '14px', background: 'var(--navy)', display: 'inline-block' }}
                aria-hidden="true"
              />
              <span className="text-small" style={{ color: 'var(--ink)' }}>
                States with completed projects
              </span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{ width: '14px', height: '14px', background: 'var(--mist)', border: '1px solid var(--line)', display: 'inline-block' }}
                aria-hidden="true"
              />
              <span className="text-small" style={{ color: 'var(--slate)' }}>
                Other states
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Regions breakdown */}
      <section className="section bg-mist has-notch" data-section="" aria-labelledby="regions-heading">
        <div className="container" style={{ display: 'grid', gap: '40px' }}>
          <h2 id="regions-heading" data-split="" suppressHydrationWarning>
            Where our crews have worked
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '32px',
            }}
            data-stagger=""
          >
            {STATE_REGIONS.map((region) => (
              <div
                key={region.name}
                style={{
                  borderTop: '1px solid var(--line)',
                  paddingTop: '20px',
                  display: 'grid',
                  gap: '12px',
                  alignContent: 'start',
                }}
              >
                <h3>{region.name}</h3>
                <p style={{ color: 'var(--slate)', lineHeight: 1.7 }}>
                  {region.states.join(', ')}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              borderTop: '1px solid var(--line)',
              paddingTop: '28px',
            }}
            data-reveal=""
          >
            <p className="lead-copy" style={{ color: 'var(--slate)' }}>
              Have a project outside these states or in Colorado Springs? Call us to discuss travel and scheduling.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <a href={COMPANY.phones.primary.href} className="btn btn-primary">
                <Phone size={15} aria-hidden="true" />
                <span>Call {COMPANY.phones.primary.display}</span>
              </a>
              <a href="/contact/#quote" className="btn btn-outline">
                <span>Get a Quote</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
