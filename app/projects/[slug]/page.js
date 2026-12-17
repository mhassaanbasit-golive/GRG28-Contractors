import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getImage } from '@/data/images';
import { CATEGORY_LABELS, PROJECTS, getFirstSentence, getProjectBySlug } from '@/data/projects';
import { cld } from '@/lib/cloudinary';
import { breadcrumbSchema, projectCreativeWorkSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import ProjectGalleryClient from '@/components/ProjectGalleryClient';
import SiteImage from '@/components/SiteImage';
import Tile from '@/components/Tile';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const mainImg = getImage(project.images[0]);
  const firstSentence = getFirstSentence(project.description);

  return pageMetadata({
    title: `${project.title} | GRG 28 Contractors`,
    description: `${firstSentence} GRG 28 Contractors, Colorado Springs, CO.`,
    path: `/projects/${project.slug}/`,
    ogImagePath: mainImg?.path,
  });
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const sameCategory = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category === project.category
  );
  const others = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category !== project.category
  );
  const moreProjects = [...sameCategory, ...others].slice(0, 3);

  const imageCount = project.images.length;
  const isSteelGroup = project.category === 'steel' || project.category === 'specialized';
  const serviceHref = isSteelGroup ? '/steel-erection/' : '/general-contracting/';
  const serviceLabel = isSteelGroup ? 'See steel erection services' : 'See general contracting services';

  const specsLine = project.specs.join(', ') + '.';
  const typeLabel = CATEGORY_LABELS[project.category] || project.category;

  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects/' },
    { name: project.title, path: `/projects/${project.slug}/` },
  ]);
  const imageUrls = project.images
    .map((key) => getImage(key))
    .filter(Boolean)
    .map((img) => cld(img.path, 1440));
  const workSchema = projectCreativeWorkSchema(project, imageUrls);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, workSchema]) }}
      />

      {/* Hero (full-bleed for 1 image, 60vh for 2+) */}
      <section
        className={`inner-hero ${imageCount === 1 ? 'is-full' : 'is-tall'}`}
        aria-labelledby="project-h1"
      >
        <div className="hero-bg">
          <SiteImage imageKey={project.images[0]} sizes="100vw" eager parallax={imageCount === 1 ? 8 : false} />
        </div>
        <div className="container inner-hero-body">
          <div style={{ display: 'grid', gap: '10px', maxWidth: '760px' }}>
            <h1 id="project-h1" data-hero-split="" suppressHydrationWarning>
              {project.title}
            </h1>
            {project.location && (
              <p style={{ color: 'rgba(255,255,255,0.88)' }} data-hero="">
                {project.location}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/projects/">Projects</a>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>
        </div>
      </div>

      {/* Layout 1: Single image */}
      {imageCount === 1 && (
        <section className="section bg-white" data-section="" aria-labelledby="proj-details-heading">
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'clamp(28px, 5vw, 64px)',
              alignItems: 'start',
            }}
          >
            <div style={{ display: 'grid', gap: '20px' }} data-reveal="">
              <h2 id="proj-details-heading">What was involved</h2>
              <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                {project.description}
              </p>
              <div>
                <a href={serviceHref} className="btn-link">
                  <span>{serviceLabel}</span>
                  <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '24px' }} data-reveal="">
              <div style={{ display: 'grid', gap: '8px', borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
                <h3>Scope</h3>
                <p style={{ color: 'var(--slate)' }}>{specsLine}</p>
              </div>
              <div style={{ display: 'grid', gap: '8px', borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
                <h3>Type of work</h3>
                <p style={{ color: 'var(--slate)' }}>{typeLabel}</p>
              </div>
              {project.location && (
                <div style={{ display: 'grid', gap: '8px', borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
                  <h3>Location</h3>
                  <p style={{ color: 'var(--slate)' }}>{project.location}</p>
                </div>
              )}
              <div style={{ paddingTop: '8px' }}>
                <ProjectGalleryClient
                  projectTitle={project.title}
                  imageKeys={project.images}
                  mode="stack"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Layout 2: Two or three images */}
      {(imageCount === 2 || imageCount === 3) && (
        <section className="section bg-white" data-section="" aria-labelledby="proj-details-heading">
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 'clamp(32px, 5vw, 64px)',
              alignItems: 'start',
            }}
          >
            <div className="sticky-col" style={{ display: 'grid', gap: '20px' }} data-reveal="">
              <h2 id="proj-details-heading">What was involved</h2>
              <p style={{ color: 'var(--slate)' }}>{specsLine}</p>
              <p className="text-small" style={{ color: 'var(--slate)' }}>
                {typeLabel}
              </p>
              {project.location && (
                <p className="text-small" style={{ color: 'var(--ink)', fontWeight: 500 }}>
                  {project.location}
                </p>
              )}
              <p className="lead-copy" style={{ color: 'var(--ink)' }}>
                {project.description}
              </p>
              <div>
                <a href={serviceHref} className="btn-link">
                  <span>{serviceLabel}</span>
                  <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '20px' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Gallery</h3>
              <ProjectGalleryClient
                projectTitle={project.title}
                imageKeys={project.images}
                mode="stack"
              />
            </div>
          </div>
        </section>
      )}

      {/* Layout 3: Four images (filmstrip) */}
      {imageCount >= 4 && (
        <section className="section bg-white" data-section="" aria-labelledby="proj-details-heading">
          <div className="container" style={{ display: 'grid', gap: '48px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(28px, 5vw, 64px)',
              }}
              data-reveal=""
            >
              <div style={{ display: 'grid', gap: '16px' }}>
                <h2 id="proj-details-heading">What was involved</h2>
                <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                  {project.description}
                </p>
              </div>
              <div style={{ display: 'grid', gap: '14px', alignContent: 'start' }}>
                <p style={{ color: 'var(--slate)' }}>{specsLine}</p>
                <p className="text-small" style={{ color: 'var(--slate)' }}>
                  {typeLabel}
                </p>
                {project.location && (
                  <p className="text-small" style={{ color: 'var(--ink)', fontWeight: 500 }}>
                    {project.location}
                  </p>
                )}
                <div>
                  <a href={serviceHref} className="btn-link">
                    <span>{serviceLabel}</span>
                    <ArrowUpRight className="btn-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '20px' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Gallery</h3>
              <ProjectGalleryClient
                projectTitle={project.title}
                imageKeys={project.images}
                mode="filmstrip"
              />
            </div>
          </div>
        </section>
      )}

      {/* Next project */}
      {nextProject && (
        <section className="section-tight bg-ink is-dark" data-section="" aria-label="Next project">
          <div className="container" style={{ display: 'grid', gap: '20px' }}>
            <a
              href={`/projects/${nextProject.slug}/`}
              className="tile group next-project-tile"
            >
              <SiteImage imageKey={nextProject.images[0]} sizes="100vw" parallax />
              <div className="wipe" aria-hidden="true" />
              <span className="arrow" aria-hidden="true">
                <ArrowUpRight size={24} />
              </span>
              <div className="content">
                <span className="rule" aria-hidden="true" />
                <p className="text-small" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                  Next project
                </p>
                <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.75rem, 4.5vw, 3.75rem)' }}>
                  {nextProject.title}
                </h2>
              </div>
            </a>
          </div>
        </section>
      )}

      {/* More projects */}
      <section className="section bg-mist" data-section="" aria-labelledby="more-projects-heading">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="more-projects-heading" data-split="" suppressHydrationWarning>
            More projects
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}
            data-stagger=""
          >
            {moreProjects.map((p) => (
              <Tile
                key={p.slug}
                href={`/projects/${p.slug}/`}
                image={p.images[0]}
                title={p.title}
                aspect="4 / 5"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
