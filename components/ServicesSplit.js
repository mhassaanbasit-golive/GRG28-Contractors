'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getImage } from '@/data/images';
import { cld, srcSet } from '@/lib/cloudinary';

export default function ServicesSplit({
  title,
  description,
  ctaLabel,
  ctaHref,
  services,
  mirrored = false,
}) {
  const [activeId, setActiveId] = useState(services[0]?.id || null);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: 'clamp(32px, 5vw, 64px)',
        alignItems: 'start',
      }}
    >
      <div
        className="services-sticky-col"
        style={{
          order: mirrored ? 2 : 1,
          display: 'grid',
          gap: '16px',
        }}
      >
        <h2 data-split="" suppressHydrationWarning>
          {title}
        </h2>
        <p className="lead-copy" style={{ color: 'var(--slate)' }} data-reveal="">
          {description}
        </p>
        <div data-reveal="">
          <a href={ctaHref} className="btn-link">
            <span>{ctaLabel}</span>
            <ArrowUpRight className="btn-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div style={{ order: mirrored ? 1 : 2, display: 'grid', gap: '28px' }}>
        <div
          className="services-preview-panel frame"
          style={{ aspectRatio: '16 / 10', position: 'relative' }}
          data-image-reveal=""
        >
          {services.map((svc) => {
            const img = getImage(svc.image);
            if (!img) return null;
            const isActive = svc.id === activeId;
            return (
              <img
                key={svc.id}
                src={cld(img.path, 1440)}
                srcSet={srcSet(img.path)}
                sizes="(max-width: 900px) 100vw, 50vw"
                width={1600}
                height={1000}
                alt={img.alt}
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: isActive ? 1 : 0,
                  transition: 'opacity 1.2s var(--ease-out)',
                }}
              />
            );
          })}
        </div>

        <div style={{ borderTop: '1px solid var(--line)' }} data-stagger="">
          {services.map((svc) => {
            const img = getImage(svc.image);
            return (
              <a
                key={svc.id}
                href={`${svc.page}#${svc.id}`}
                className="service-split-row"
                onMouseEnter={() => setActiveId(svc.id)}
                onFocus={() => setActiveId(svc.id)}
              >
                {img && (
                  <div className="service-mobile-thumb frame" style={{ aspectRatio: '16 / 10' }}>
                    <img
                      src={cld(img.path, 960)}
                      srcSet={srcSet(img.path, [640, 960])}
                      sizes="100vw"
                      width={1600}
                      height={1000}
                      alt={img.alt}
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="service-split-row-inner">
                  <div style={{ display: 'grid', gap: '4px' }}>
                    <h3>{svc.title}</h3>
                    <p className="text-small" style={{ color: 'var(--slate)' }}>
                      {svc.summary}
                    </p>
                  </div>
                  <ArrowUpRight size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
