'use client';

import { useEffect, useState } from 'react';

export default function ReviewTabs({ reviews }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !reviews || reviews.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [paused, reviews]);

  return (
    <div
      className="review-tabs-grid"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      data-reveal=""
    >
      <div className="review-quote-stage">
        {reviews.map((review, index) => {
          const isActive = index === active;
          return (
            <div
              key={review.name}
              role="tabpanel"
              id={`review-panel-${index}`}
              aria-labelledby={`review-tab-${index}`}
              aria-hidden={!isActive}
              className={`review-panel ${isActive ? 'is-active' : ''}`}
            >
              <blockquote style={{ margin: 0 }} className="review-quote-text">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div style={{ display: 'grid', gap: '2px' }}>
                <span style={{ fontWeight: 700, color: 'var(--ink)' }}>
                  {review.name}
                </span>
                <span className="text-small" style={{ color: 'var(--slate)' }}>
                  {review.stars} stars on {review.source}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="review-tab-list" role="tablist" aria-label="Customer reviews">
        {reviews.map((review, index) => {
          const isSelected = index === active;
          const preview = review.text.split(/\s+/).slice(0, 7).join(' ') + '...';
          return (
            <button
              key={review.name}
              type="button"
              role="tab"
              id={`review-tab-${index}`}
              aria-selected={isSelected}
              aria-controls={`review-panel-${index}`}
              className="review-tab-btn"
              onClick={() => setActive(index)}
            >
              <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)' }}>
                {review.name}
              </span>
              <span className="text-small" style={{ color: 'var(--slate)' }}>
                {preview}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
