import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import { getImage } from '@/data/images';
import { getProjectBySlug } from '@/data/projects';
import { GENERAL_SERVICES } from '@/data/services';
import { breadcrumbSchema, servicesListSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import Accordion from '@/components/Accordion';
import CtaBanner from '@/components/CtaBanner';
import SiteImage from '@/components/SiteImage';
import Tile from '@/components/Tile';

const heroImg = getImage('siding-blue');

export const metadata = pageMetadata({
  title: 'General Contractor and Remodeling in Colorado Springs, CO | GRG 28 Contractors',
  description:
    'Additions, remodeling, siding, windows, decks, pergolas, pavilions, and metal railings in Colorado Springs, CO, from a family crew that explains the work.',
  path: '/general-contracting/',
  ogImagePath: heroImg?.path,
});

const ROW_CONFIGS = [
  {
    id: 'remodel',
    mainImg: 'tile-shower',
    subImg: 'deck-siding',
    catSlug: 'remodel',
    bg: 'bg-white',
    flipped: false,
  },
  {
    id: 'exteriors',
    mainImg: 'siding-blue',
    subImg: 'hardiewrap',
    catSlug: 'remodel',
    bg: 'bg-mist',
    flipped: true,
  },
  {
    id: 'outdoor',
    mainImg: 'pergola-wood',
    subImg: 'pavilion-standing',
    catSlug: 'metals',
    bg: 'bg-white',
    flipped: false,
  },
  {
    id: 'metalwork',
    mainImg: 'juliet',
    subImg: 'pergola-black',
    catSlug: 'metals',
    bg: 'bg-mist',
    flipped: true,
  },
];

export default function GeneralContractingPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: 'General Contracting', path: '/general-contracting/' },
  ]);
  const svcSchemas = servicesListSchema(GENERAL_SERVICES);

  const relatedSlugs = [
    'exterior-siding-trim-remodels',
    'custom-wood-decks-stucco-pillars',
    'standing-seam-pavilions-gazebos',
  ];
  const relatedProjects = relatedSlugs.map((slug) => getProjectBySlug(slug)).filter(Boolean);
  const homeFaqs = [FAQ_ITEMS[2], FAQ_ITEMS[7], FAQ_ITEMS[9], FAQ_ITEMS[10]].filter(Boolean);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, ...svcSchemas]) }}
      />

      {/* Hero centered */}
      <section className="inner-hero" aria-labelledby="general-h1">
        <div className="hero-bg">
          <SiteImage imageKey="siding-blue" sizes="100vw" eager />
        </div>
        <div className="container inner-hero-body is-centered">
          <div style={{ display: 'grid', gap: '14px' }}>
            <h1 id="general-h1" data-hero-split="" suppressHydrationWarning>
              General contracting and remodeling.
            </h1>
            <p className="hero-copy" style={{ color: 'rgba(255,255,255,0.9)' }} data-hero="">
              Additions, siding, decks, pergolas, pavilions, railings, and remodels for homes and
              businesses in Colorado Springs and beyond.
            </p>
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
            <span>General Contracting</span>
          </nav>
        </div>
      </div>

      {/* Four editorial rows */}
      <section
        className="section bg-white"
        style={{ paddingBottom: 0 }}
        data-section=""
        aria-labelledby="what-we-build-heading"
      >
        <div className="container" style={{ paddingBottom: 'clamp(32px, 5vw, 56px)' }}>
          <h2 id="what-we-build-heading" data-split="" suppressHydrationWarning>
            What we build and remodel
          </h2>
        </div>

        {ROW_CONFIGS.map((cfg) => {
          const svc = GENERAL_SERVICES.find((s) => s.id === cfg.id);
          if (!svc) return null;
          return (
            <div
              key={cfg.id}
              id={cfg.id}
              className={`section-tight ${cfg.bg}`}
              style={{ scrollMarginTop: '88px' }}
            >
              <div className="container">
                <div className={`overlap-row ${cfg.flipped ? 'is-flipped' : ''}`}>
                  <div className="overlap-media">
                    <div className="overlap-media-main">
                      <SiteImage
                        imageKey={cfg.mainImg}
                        aspectRatio="16 / 10"
                        sizes="(max-width: 900px) 100vw, 50vw"
                        parallax={8}
                        imageReveal
                      />
                    </div>
                    <div className="overlap-media-sub">
                      <SiteImage
                        imageKey={cfg.subImg}
                        aspectRatio="4 / 5"
                        sizes="(max-width: 900px) 45vw, 24vw"
                        parallax={14}
                        imageReveal
                      />
                    </div>
                  </div>

                  <div className="overlap-text" data-reveal="">
                    <h3>{svc.title}</h3>
                    <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                      {svc.body}
                    </p>
                    <div>
                      <a href={`/projects/?category=${cfg.catSlug}`} className="btn-link">
                        <span>See related projects</span>
                        <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* How we work */}
      <section className="section bg-ink is-dark" data-section="" aria-labelledby="how-we-work-heading">
        <div className="container" style={{ display: 'grid', gap: '40px' }}>
          <h2 id="how-we-work-heading" data-split="" suppressHydrationWarning>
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

      {/* Pull quote */}
      <section className="section bg-white" data-section="" aria-label="Customer quote">
        <div className="container">
          <div
            style={{
              maxWidth: '48ch',
              borderLeft: '3px solid var(--orange)',
              paddingLeft: 'clamp(18px, 3vw, 32px)',
              display: 'grid',
              gap: '16px',
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontWeight: 500,
                fontSize: 'clamp(1.25rem, 2.6vw, 2.25rem)',
                lineHeight: 1.35,
              }}
              data-split=""
              suppressHydrationWarning
            >
              &ldquo;Mr. Garcia and his crew worked on an addition to my house from concrete all
              the way to detailing, he explained the process and saved me some dollars too.&rdquo;
            </blockquote>
            <p style={{ fontWeight: 700, color: 'var(--slate)' }} data-reveal="">
              Manuel G., on Thumbtack
            </p>
          </div>
        </div>
      </section>

      {/* Related projects */}
      <section className="section bg-mist" data-section="" aria-labelledby="related-remodel-heading">
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="related-remodel-heading" data-split="" suppressHydrationWarning>
            Recent remodeling and metalwork
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}
            data-stagger=""
          >
            {relatedProjects.map((proj) => (
              <Tile
                key={proj.slug}
                href={`/projects/${proj.slug}/`}
                image={proj.images[0]}
                title={proj.title}
                aspect="4 / 5"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="section bg-white" data-section="" aria-labelledby="general-faq-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="general-faq-heading" data-split="" suppressHydrationWarning>
            Questions about home projects
          </h2>
          <Accordion items={homeFaqs} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
