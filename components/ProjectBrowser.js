'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { CATEGORY_LABELS, PROJECT_CATEGORIES } from '@/data/projects';
import SiteImage from './SiteImage';

export default function ProjectBrowser({ projects }) {
  const [queryInput, setQueryInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get('q') || '';
      const catParam = params.get('category') || 'all';
      if (qParam || PROJECT_CATEGORIES.some((c) => c.slug === catParam)) {
        queueMicrotask(() => {
          if (qParam) {
            setQueryInput(qParam);
            setDebouncedQuery(qParam);
          }
          if (PROJECT_CATEGORIES.some((c) => c.slug === catParam)) {
            setCategory(catParam);
          }
        });
      }
    } catch (e) {}

    const checkMobile = () => setIsMobile(window.innerWidth <= 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedQuery(queryInput);
    }, 120);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [queryInput]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.description,
        p.location || '',
        CATEGORY_LABELS[p.category] || p.category,
        ...(p.specs || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, category, debouncedQuery]);

  const total = projects.length;

  return (
    <div>
      <div
        className="bg-white js-only"
        style={{ borderBottom: '1px solid var(--line)', padding: '28px 0 0' }}
      >
        <div className="container" style={{ display: 'grid', gap: '20px' }}>
          <div style={{ display: 'grid', gap: '10px' }}>
            <label htmlFor="project-search-input" className="sr-only">
              Search projects
            </label>
            <div className="field-control-wrap" style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--line)' }}>
              <Search size={18} style={{ color: 'var(--slate)', flexShrink: 0 }} aria-hidden="true" />
              <input
                id="project-search-input"
                type="search"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Search projects, for example hangar, pergola, siding"
                className="field-input"
                style={{ borderBottom: 0, padding: '12px 0' }}
              />
              <span className="field-line" aria-hidden="true" />
            </div>
            <p className="text-small" style={{ color: 'var(--slate)' }} aria-live="polite">
              Showing {filtered.length} of {total} projects
            </p>
          </div>

          <div className="filter-tabs-bar" role="group" aria-label="Project categories" style={{ borderBottom: 0 }}>
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.slug)}
                  className="filter-tab-btn"
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="section bg-white" style={{ paddingTop: 'clamp(36px, 5vw, 64px)' }} aria-labelledby="projects-list-heading">
        <div className="container">
          <h2 id="projects-list-heading" className="sr-only">
            All projects
          </h2>
          {filtered.length === 0 ? (
            <div style={{ padding: '48px 0', display: 'grid', gap: '16px' }}>
              <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                No projects match your search. Try another word or call {COMPANY.phones.primary.display}.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setQueryInput('');
                    setDebouncedQuery('');
                    setCategory('all');
                  }}
                >
                  <span>Reset filters</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="editorial-grid" data-stagger="">
              {filtered.map((project, index) => {
                const slot = index % 7;
                const isWide = slot === 0 || slot === 6;
                const spanCols = isMobile ? 'span 1' : isWide ? 'span 8' : 'span 4';
                const aspect = isWide ? '16 / 10' : '4 / 5';

                return (
                  <a
                    key={project.slug}
                    href={`/projects/${project.slug}/`}
                    className="editorial-tile group"
                    style={{
                      gridColumn: spanCols,
                      aspectRatio: aspect,
                    }}
                  >
                    <SiteImage
                      imageKey={project.images[0]}
                      sizes={isWide ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                      parallax
                      imageReveal
                    />
                    <div className="editorial-tile-meta">
                      <div style={{ display: 'grid', gap: '4px' }}>
                        <h3 className="editorial-tile-title" style={{ textTransform: 'none' }}>
                          {project.title}
                        </h3>
                        {project.location && (
                          <span className="text-small" style={{ color: 'rgba(255,255,255,0.8)' }}>
                            {project.location}
                          </span>
                        )}
                      </div>
                      <span className="editorial-tile-arrow" aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
