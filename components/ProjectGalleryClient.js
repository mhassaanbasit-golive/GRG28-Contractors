'use client';

import { useMemo, useState } from 'react';
import { getImage } from '@/data/images';
import { cld, srcSet } from '@/lib/cloudinary';
import Lightbox from './Lightbox';

export default function ProjectGalleryClient({ projectTitle, imageKeys, mode = 'stack' }) {
  const [filmIdx, setFilmIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const lightboxItems = useMemo(() => {
    return imageKeys
      .map((key) => {
        const img = getImage(key);
        if (!img) return null;
        return {
          src: cld(img.path, 1600),
          srcSet: srcSet(img.path),
          alt: img.alt,
          caption: projectTitle,
        };
      })
      .filter(Boolean);
  }, [imageKeys, projectTitle]);

  if (mode === 'filmstrip') {
    const activeKey = imageKeys[filmIdx] || imageKeys[0];
    const activeImg = getImage(activeKey);

    return (
      <div style={{ display: 'grid', gap: '16px' }}>
        <button
          type="button"
          onClick={() => setLightboxIdx(filmIdx)}
          aria-label={`Open ${projectTitle} photo in lightbox`}
          style={{
            display: 'block',
            width: '100%',
            padding: 0,
            border: 0,
            background: 'var(--ink)',
            cursor: 'pointer',
            position: 'relative',
            aspectRatio: '16 / 10',
            overflow: 'hidden',
          }}
        >
          {imageKeys.map((key, idx) => {
            const img = getImage(key);
            if (!img) return null;
            return (
              <img
                key={key}
                src={cld(img.path, 1440)}
                srcSet={srcSet(img.path)}
                sizes="(max-width: 900px) 100vw, 80vw"
                width={1600}
                height={1000}
                alt={img.alt}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: idx === filmIdx ? 1 : 0,
                  transition: 'opacity 0.8s var(--ease-out)',
                }}
              />
            );
          })}
          {!activeImg && null}
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${imageKeys.length}, minmax(0, 1fr))`, gap: '12px' }}>
          {imageKeys.map((key, idx) => {
            const img = getImage(key);
            if (!img) return null;
            const isSelected = idx === filmIdx;
            return (
              <button
                key={key}
                type="button"
                aria-label={`Show photo ${idx + 1} of ${projectTitle}`}
                aria-pressed={isSelected}
                onClick={() => setFilmIdx(idx)}
                style={{
                  padding: 0,
                  border: isSelected ? '2px solid var(--orange)' : '2px solid transparent',
                  background: 'var(--ink)',
                  cursor: 'pointer',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={cld(img.path, 640)}
                  srcSet={srcSet(img.path, [400, 640])}
                  sizes="25vw"
                  width={1600}
                  height={1000}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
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

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      {imageKeys.map((key, idx) => {
        const img = getImage(key);
        if (!img) return null;
        return (
          <button
            key={key}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Open ${projectTitle} photo ${idx + 1} in lightbox`}
            className="group"
            style={{
              display: 'block',
              width: '100%',
              padding: 0,
              border: 0,
              background: 'transparent',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div className="frame" style={{ aspectRatio: '16 / 10' }} data-image-reveal="">
              <div className="rev">
                <img
                  src={cld(img.path, 1440)}
                  srcSet={srcSet(img.path)}
                  sizes="(max-width: 900px) 100vw, 60vw"
                  width={1600}
                  height={1000}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </button>
        );
      })}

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
