import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import { HERO_SLIDES } from '@/data/images';
import { FEATURED_PROJECT_SLUGS, getFirstSentence, getProjectBySlug } from '@/data/projects';
import { REVIEWS } from '@/data/reviews';
import { getServiceById, HOME_SERVICE_IDS } from '@/data/services';
import { srcSet } from '@/lib/cloudinary';
import { pageMetadata } from '@/lib/site';
import Accordion from '@/components/Accordion';
import CtaBanner from '@/components/CtaBanner';
import HeroSlider from '@/components/HeroSlider';
import ReviewTabs from '@/components/ReviewTabs';
import SiteImage from '@/components/SiteImage';
import Tile from '@/components/Tile';
import TileMap from '@/components/TileMap';

export const metadata = pageMetadata({
  title: 'GRG 28 Contractors | Steel Erectors in Colorado Springs, CO',
  description:
    'Family-run steel erectors and general contractors in Colorado Springs, CO. Metal buildings, hangars, structural steel, and remodeling in more than 30 states.',
  path: '/',
  ogImagePath: HERO_SLIDES[0].desktop.path,
});

const STATEMENT_WORDS = [
  { word: 'We', accent: false },
  { word: 'erect', accent: false },
  { word: 'the', accent: false },
  { word: 'steel.', accent: true },
  { word: 'We', accent: false },
  { word: 'frame', accent: false },
  { word: 'the', accent: false },
  { word: 'walls.', accent: true },
  { word: 'We', accent: false },
  { word: 'finish', accent: false },
  { word: 'the', accent: false },
  { word: 'job.', accent: true },
];

export default function HomePage() {
  const homeServices = HOME_SERVICE_IDS.map((id) => getServiceById(id)).filter(Boolean);
  const featuredProjects = FEATURED_PROJECT_SLUGS.map((slug) => getProjectBySlug(slug)).filter(Boolean);
  const homeFaqs = [FAQ_ITEMS[0], FAQ_ITEMS[1], FAQ_ITEMS[8], FAQ_ITEMS[10]].filter(Boolean);

  return (
    <>
      <link
        rel="preload"
        as="image"
        imageSrcSet={srcSet(HERO_SLIDES[0].desktop.path)}
        imageSizes="100vw"
        fetchPriority="high"
      />

      {/* 1. Hero */}
      <section className="hero-section" aria-labelledby="home-hero-heading">
        <HeroSlider slides={HERO_SLIDES} />
        <div className="hero-scrim-left" aria-hidden="true" />
        <div className="hero-scrim-bottom" aria-hidden="true" />
        <div className="hero-scrim-top" aria-hidden="true" />
        <div className="hero-scroll-shade" aria-hidden="true" />

        <div className="container hero-content-wrap">
          <div className="hero-text-block">
            <h1 id="home-hero-heading" data-hero-split="" suppressHydrationWarning>
              Steel erectors and general contractors from Colorado Springs.
            </h1>
            <p className="hero-copy" style={{ color: 'rgba(255,255,255,0.9)' }} data-hero="">
              A family trade with more than 10 years of experience. We erect metal buildings,
              hangars, and structural steel, and we remodel and build for homes and businesses in
              more than 30 states.
            </p>
            <div className="hero-actions" data-hero="">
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

      {/* 2. Text-fill statement */}
      <section
        className="section bg-navy is-dark"
        data-section=""
        aria-labelledby="home-statement-heading"
      >
        <svg
          className="edge-line"
          width="160"
          height="110"
          viewBox="0 0 160 110"
          fill="none"
          style={{ left: 0, top: '48px' }}
          aria-hidden="true"
        >
          <path d="M0 1 L110 1 L159 50" stroke="var(--orange)" strokeWidth="1" data-line-draw="" />
        </svg>

        <div className="container" style={{ textAlign: 'center', display: 'grid', gap: '24px', justifyItems: 'center' }}>
          <h2
            id="home-statement-heading"
            data-text-fill=""
            aria-label="We erect the steel. We frame the walls. We finish the job."
            style={{
              fontSize: 'clamp(1.75rem, 5vw, 4.25rem)',
              maxWidth: '22ch',
              lineHeight: 0.98,
            }}
          >
            <span aria-hidden="true">
              {STATEMENT_WORDS.map((item, idx) => (
                <span key={idx}>
                  <span
                    className={`tf-word ${item.accent ? 'is-accent' : ''}`}
                    data-word={item.word}
                  >
                    {item.word}
                  </span>
                  {idx < STATEMENT_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          </h2>

          <p className="lead-copy" style={{ color: 'var(--ash)', maxWidth: '52ch' }} data-reveal="">
            Our family has worked all over the country for more than 10 years. We take on commercial
            steel and general construction, and we explain the work to you before we start.
          </p>

          <div data-reveal="">
            <a href="#process" className="btn-link">
              <span>How a job goes</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. What we do (Mosaic) */}
      <section
        className="section bg-mist has-notch"
        data-section=""
        aria-labelledby="home-services-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '40px' }}>
          <h2 id="home-services-heading" data-split="" suppressHydrationWarning>
            What we do
          </h2>

          <div className="mosaic-grid" data-stagger="">
            {homeServices.map((svc, idx) => (
              <Tile
                key={svc.id}
                href={`${svc.page}#${svc.id}`}
                image={svc.image}
                title={svc.title}
                summary={svc.summary}
                description={svc.body}
                className={`mosaic-item-${idx}`}
                sizes={idx === 0 || idx === 6 ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 35vw'}
              />
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              paddingTop: '12px',
            }}
            data-reveal=""
          >
            <p className="lead-copy" style={{ color: 'var(--slate)' }}>
              Not sure which one fits? Call us and we will talk it through.
            </p>
            <a href={COMPANY.phones.primary.href} className="btn btn-primary">
              <Phone size={15} aria-hidden="true" />
              <span>Call {COMPANY.phones.primary.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Experience */}
      <section
        className="section bg-ink is-dark"
        data-section=""
        aria-labelledby="home-experience-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '40px' }}>
          <h2 id="home-experience-heading" data-split="" suppressHydrationWarning>
            Experience you can check
          </h2>

          <div className="stats-grid" data-stagger="">
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                10+
              </span>
              <span style={{ color: 'var(--ash)' }}>Years of family trade experience</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                30+
              </span>
              <span style={{ color: 'var(--ash)' }}>States with completed projects</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                8
              </span>
              <span style={{ color: 'var(--ash)' }}>Team members</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num" data-count="">
                4.7
              </span>
              <span style={{ color: 'var(--ash)' }}>Thumbtack rating from 15 reviews</span>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '16px' }} data-reveal="">
            <p className="lead-copy" style={{ color: 'var(--ash)' }}>
              {COMPANY.mbceaSummary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
              <a
                href={COMPANY.links.thumbtack}
                target="_blank"
                rel="noopener"
                className="btn-link"
              >
                <span>See our Thumbtack profile</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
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
        </div>
      </section>

      {/* 5. Featured projects */}
      <section
        className="section bg-white"
        data-section=""
        aria-labelledby="home-projects-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="home-projects-heading" data-split="" suppressHydrationWarning>
            Featured projects
          </h2>

          <div className="project-rows">
            {featuredProjects.map((project) => (
              <a
                key={project.slug}
                href={`/projects/${project.slug}/`}
                className="project-row group"
                data-reveal=""
              >
                <div className="project-row-thumb">
                  <SiteImage
                    imageKey={project.images[0]}
                    aspectRatio="4 / 5"
                    sizes="(max-width: 900px) 100vw, 220px"
                    imageReveal
                  />
                </div>
                <div className="project-row-body">
                  <h3>{project.title}</h3>
                  <p style={{ color: 'var(--slate)', fontSize: '0.9375rem', maxWidth: '52ch' }}>
                    {getFirstSentence(project.description)}
                  </p>
                  <span className="btn-link" style={{ width: 'fit-content' }}>
                    <span>View project</span>
                    <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                  </span>
                </div>
                <span className="ghost-word" aria-hidden="true">
                  {project.ghost}
                </span>
                <span className="project-row-line" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div data-reveal="">
            <a href="/projects/" className="btn-link">
              <span>See all projects</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. How a job goes */}
      <section
        id="process"
        className="section bg-navy is-dark"
        data-section=""
        aria-labelledby="home-process-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '48px' }}>
          <div style={{ display: 'grid', gap: '14px' }}>
            <h2 id="home-process-heading" data-split="" suppressHydrationWarning>
              How a job goes
            </h2>
            <p className="lead-copy" style={{ color: 'var(--ash)' }} data-reveal="">
              Every job follows the same path, from the first call to the last clean-up.
            </p>
          </div>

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

      {/* 7. More than 30 states */}
      <section
        className="section bg-mist has-notch"
        data-section=""
        aria-labelledby="home-states-heading"
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(28px, 5vw, 56px)',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'grid', gap: '18px' }}>
            <h2 id="home-states-heading" data-split="" suppressHydrationWarning>
              More than 30 states
            </h2>
            <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
              Our home base is Colorado Springs. Our crews have completed projects in more than 30
              states, from Hawaii to Pennsylvania.
            </p>
            <div data-reveal="">
              <a href="/service-areas/" className="btn-link">
                <span>See where we work</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }} data-reveal="">
            <TileMap />
          </div>
        </div>
      </section>

      {/* 8. Reviews */}
      <section
        className="section bg-white"
        data-section=""
        aria-labelledby="home-reviews-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '36px' }}>
          <h2 id="home-reviews-heading" data-split="" suppressHydrationWarning>
            What customers say
          </h2>
          <ReviewTabs reviews={REVIEWS} />
          <div data-reveal="">
            <a href="/reviews/" className="btn-link">
              <span>Read more reviews</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Questions */}
      <section
        className="section bg-mist"
        data-section=""
        aria-labelledby="home-faq-heading"
      >
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="home-faq-heading" data-split="" suppressHydrationWarning>
            Questions we get a lot
          </h2>
          <Accordion items={homeFaqs} />
          <div data-reveal="">
            <a href="/reviews/#faq" className="btn-link">
              <span>More questions</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <CtaBanner />
    </>
  );
}
