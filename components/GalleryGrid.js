'use client';

import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES } from '@/data/projects';
import { getImage } from '@/data/images';
import { cld, srcSet } from '@/lib/cloudinary';
import Lightbox from './Lightbox';

export default function GalleryGrid({ items }) {
  const [category, setCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'all') return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const lightboxItems = useMemo(() => {
    return filtered.map((item) => {
      const img = getImage(item.key);
      return {
        src: img ? cld(img.path, 1600) : '',
        srcSet: img ? srcSet(img.path) : '',
        alt: img ? img.alt : item.projectTitle,
        caption: item.projectTitle,
        href: `/projects/${item.projectSlug}/`,
      };
    });
  }, [filtered]);

  return (
    <div style={{ display: 'grid', gap: '32px' }}>
      <div className="filter-tabs-bar" role="group" aria-label="Gallery categories">
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            aria-pressed={category === cat.slug}
            onClick={() => setCategory(cat.slug)}
            className="filter-tab-btn"
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="masonry-grid" data-stagger="">
        {filtered.map((item, idx) => {
          const img = getImage(item.key);
          if (!img) return null;
          const portrait = item.aspect === '3/4';

          return (
            <button
              key={`${item.key}-${idx}`}
              type="button"
              className="gallery-tile group"
              style={{ aspectRatio: item.aspect }}
              aria-label={`Open ${item.projectTitle} photo`}
              onClick={() => setLightboxIdx(idx)}
            >
              <div className="frame" style={{ aspectRatio: item.aspect }}>
                <div className="rev">
                  <img
                    src={cld(img.path, 960)}
                    srcSet={srcSet(img.path, [480, 720, 960, 1440])}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    width={portrait ? 900 : 1200}
                    height={portrait ? 1200 : 900}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <span className="gallery-tile-label">{item.projectTitle}</span>
            </button>
          );
        })}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          key={lightboxIdx}
          items={lightboxItems}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  );
}
