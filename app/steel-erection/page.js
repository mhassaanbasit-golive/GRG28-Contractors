import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import { getImage } from '@/data/images';
import { PROJECTS } from '@/data/projects';
import { STEEL_CREW_CHECKLIST, STEEL_SERVICES } from '@/data/services';
import { breadcrumbSchema, servicesListSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import Accordion from '@/components/Accordion';
import CtaBanner from '@/components/CtaBanner';
import SiteImage from '@/components/SiteImage';
import Tile from '@/components/Tile';

const heroImg = getImage('hangar-clearspan');

export const metadata = pageMetadata({
  title: 'Commercial Steel Erection in Colorado Springs, CO | GRG 28 Contractors',
  description:
    'Pre-engineered metal buildings, aircraft hangars, cold storage, self-storage, structural steel, insulated metal panels, and reroofing. MBCEA member with projects in 30+ states.',
  path: '/steel-erection/',
  ogImagePath: heroImg?.path,
});

export default function SteelErectionPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: 'Steel Erection', path: '/steel-erection/' },
  ]);
  const svcSchemas = servicesListSchema(STEEL_SERVICES);

  const steelProjects = PROJECTS.filter(
    (p) => p.category === 'steel' || p.category === 'specialized'
  );
  const steelFaqs = [FAQ_ITEMS[4], FAQ_ITEMS[5], FAQ_ITEMS[6]].filter(Boolean);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, ...svcSchemas]) }}
      />

      {/* Hero */}
      <section className="inner-hero" aria-labelledby="steel-h1">
        <div className="hero-bg">
          <SiteImage imageKey="hangar-clearspan" sizes="100vw" eager />
        </div>
        <div className="container inner-hero-body">
          <div style={{ display: 'grid', gap: '16px', maxWidth: '720px' }}>
            <h1 id="steel-h1" data-hero-split="" suppressHydrationWarning>
              Commercial and industrial steel erection.
            </h1>
            <p className="hero-copy" style={{ color: 'rgba(255,255,255,0.9)' }} data-hero="">
              Pre-engineered metal buildings, hangars, cold storage, self-storage, and structural
              steel. We erect it, enclose it, and insulate it.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '4px' }} data-hero="">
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
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/services/">Services</a>
            <span aria-hidden="true">/</span>
            <span>Steel Erection</span>
          </nav>
        </div>
      </div>

      {/* Steel we erect */}
      <section className="section bg-white" data-section="" aria-labelledby="steel-we-erect">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(32px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div className="sticky-col" style={{ display: 'grid', gap: '16px' }}>
            <h2 id="steel-we-erect" data-split="" suppressHydrationWarning>
              Steel we erect
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
              Our steel work is listed with the Metal Building Contractors &amp; Erectors
              Association. Here is what we take on.
            </p>
            <div data-reveal="">
              <a
                href={COMPANY.links.mbceaMember}
                target="_blank"
                rel="noopener"
                className="btn-link"
              >
                <span>See our MBCEA profile</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '56px' }}>
            {STEEL_SERVICES.map((svc) => {
              const catSlug =
                svc.id === 'storage' || svc.id === 'imp' || svc.id === 'metals'
                  ? 'specialized'
                  : 'steel';
              return (
                <article
                  key={svc.id}
                  id={svc.id}
                  style={{
                    borderTop: '1px solid var(--line)',
                    paddingTop: '28px',
                    display: 'grid',
                    gap: '18px',
                    scrollMarginTop: '96px',
                  }}
                  data-reveal=""
                >
                  <SiteImage
                    imageKey={svc.image}
                    aspectRatio="16 / 10"
                    sizes="(max-width: 900px) 100vw, 48vw"
                    imageReveal
                  />
                  <h3>{svc.title}</h3>
                  <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                    {svc.body}
                  </p>
                  <div>
                    <a href={`/projects/?category=${catSlug}`} className="btn-link">
                      <span>See related projects</span>
                      <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* What our crews handle */}
      <section
        className="section bg-navy is-dark has-notch"
        data-section=""
        aria-labelledby="crews-handle-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="crews-handle-heading" data-split="" suppressHydrationWarning>
            What our crews handle
          </h2>

          <div
            data-check-list=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '0 40px',
              borderTop: '1px solid var(--line-dark)',
            }}
          >
            {STEEL_CREW_CHECKLIST.map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '20px 0',
                  borderBottom: '1px solid var(--line-dark)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  style={{ flexShrink: 0, marginTop: '4px' }}
                  aria-hidden="true"
                >
                  <path
                    d="M3 9.5L7.2 13.5L15 5"
                    stroke="var(--orange)"
                    strokeWidth="2"
                    strokeLinecap="square"
                    data-check-tick=""
                  />
                </svg>
                <span style={{ color: 'var(--white)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steel projects swipe strip */}
      <section className="section bg-white" data-section="" aria-labelledby="steel-projects-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="steel-projects-heading" data-split="" suppressHydrationWarning>
            Steel projects
          </h2>

          <div className="swipe-row" data-stagger="">
            {steelProjects.map((proj) => (
              <Tile
                key={proj.slug}
                href={`/projects/${proj.slug}/`}
                image={proj.images[0]}
                title={proj.title}
                description={proj.description.split('.')[0] + '.'}
                className="swipe-card"
                sizes="(max-width: 640px) 78vw, 340px"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="section bg-mist" data-section="" aria-labelledby="steel-faq-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="steel-faq-heading" data-split="" suppressHydrationWarning>
            Questions about steel work
          </h2>
          <Accordion items={steelFaqs} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
