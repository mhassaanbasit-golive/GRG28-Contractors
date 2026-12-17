import { PROJECTS } from '@/data/projects';
import { breadcrumbSchema, projectsCollectionSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import ProjectBrowser from '@/components/ProjectBrowser';

export const metadata = pageMetadata({
  title: 'Projects | Steel Erection and Remodeling | GRG 28 Contractors',
  description:
    'Browse 14 projects: metal buildings, aircraft hangars, cold storage, steel canopies, pergolas, pavilions, siding remodels, decks, and bathrooms.',
  path: '/projects/',
  ogImagePath: 'v1797465774/grg-28-contractors-clear-span-structural-steel-hangar-erection.png',
});

export default function ProjectsPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects/' },
  ]);
  const colSchema = projectsCollectionSchema(PROJECTS);

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, colSchema]) }}
      />

      <section
        className="bg-ink is-dark"
        style={{
          minHeight: '36vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(48px, 6vw, 80px) 0',
        }}
        aria-labelledby="projects-h1"
      >
        <div className="container" style={{ display: 'grid', gap: '14px' }}>
          <h1 id="projects-h1" data-hero-split="" suppressHydrationWarning>
            Our projects
          </h1>
          <p className="lead-copy" style={{ color: 'var(--ash)' }} data-hero="">
            14 projects across steel erection, metalwork, and remodeling.
          </p>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Projects</span>
          </nav>
        </div>
      </div>

      <ProjectBrowser projects={PROJECTS} />

      <CtaBanner />
    </div>
  );
}
