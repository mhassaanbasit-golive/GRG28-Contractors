import { SITE_IMAGES, getPortraitKeys } from '@/data/images';
import { PROJECTS } from '@/data/projects';
import { breadcrumbSchema, galleryCollectionSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';
import CtaBanner from '@/components/CtaBanner';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata = pageMetadata({
  title: 'Project Gallery | GRG 28 Contractors',
  description:
    'Photos of steel buildings, aircraft hangars, cold storage, stairs, pergolas, pavilions, siding, decks, and remodels by GRG 28 Contractors.',
  path: '/gallery/',
  ogImagePath: 'v1797465795/grg-28-contractors-finished-blue-lap-siding-trim-remodel.png',
});

function buildGalleryItems() {
  const portraitKeys = getPortraitKeys();
  const projectByImg = new Map();

  PROJECTS.forEach((project) => {
    project.images.forEach((imgKey) => {
      projectByImg.set(imgKey, project);
    });
  });

  return SITE_IMAGES.map((img) => {
    const parent = projectByImg.get(img.key);
    return {
      key: img.key,
      projectSlug: parent ? parent.slug : 'commercial-pemb-erection',
      projectTitle: parent ? parent.title : 'GRG 28 Contractors Project',
      category: parent ? parent.category : 'steel',
      aspect: portraitKeys.has(img.key) ? '3/4' : '4/3',
    };
  });
}

export default function GalleryPage() {
  const galleryItems = buildGalleryItems();
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery/' },
  ]);
  const colSchema = galleryCollectionSchema();

  return (
    <div className="page-main-solid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([bcSchema, colSchema]) }}
      />

      <section
        className="bg-mist"
        style={{
          padding: 'clamp(48px, 6vw, 84px) 0',
          borderBottom: '1px solid var(--line)',
        }}
        aria-labelledby="gallery-h1"
      >
        <div className="container" style={{ display: 'grid', gap: '12px' }}>
          <h1 id="gallery-h1" data-hero-split="" suppressHydrationWarning>
            Project gallery.
          </h1>
          <p className="lead-copy" style={{ color: 'var(--slate)' }} data-hero="">
            Steel erection, metalwork, and remodeling, in photos.
          </p>
        </div>
      </section>

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Gallery</span>
          </nav>
        </div>
      </div>

      <section className="section bg-white" data-section="" aria-label="Gallery photos">
        <div className="container">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
