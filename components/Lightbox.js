'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose }) {
  const [current, setCurrent] = useState(index);
  const [fading, setFading] = useState(false);
  const backdropRef = useRef(null);
  const touchStartX = useRef(null);

  const go = useCallback(
    (delta) => {
      if (items.length <= 1) return;
      setFading(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + delta + items.length) % items.length);
        setFading(false);
      }, 260);
    },
    [items.length]
  );

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('lenis:stop'));
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const closeBtn = backdropRef.current?.querySelector('button');
    if (closeBtn) closeBtn.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        go(-1);
      } else if (e.key === 'ArrowRight') {
        go(1);
      } else if (e.key === 'Tab' && backdropRef.current) {
        const focusables = backdropRef.current.querySelectorAll('button, a[href]');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent('lenis:start'));
    };
  }, [go, onClose]);

  const item = items[current];
  if (!item) return null;

  return (
    <div
      ref={backdropRef}
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || 'Project photo'}
      data-lenis-prevent=""
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(dx) > 40) {
          go(dx > 0 ? -1 : 1);
        }
        touchStartX.current = null;
      }}
    >
      <button
        type="button"
        aria-label="Close lightbox"
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '18px',
          right: '18px',
          width: '44px',
          height: '44px',
          background: 'transparent',
          border: 0,
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 5,
        }}
      >
        <X size={26} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <div
        style={{
          width: '100%',
          maxWidth: '1120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flex: '1 1 auto',
          minHeight: 0,
        }}
      >
        {items.length > 1 ? (
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(-1)}
            style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              border: 0,
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={30} strokeWidth={1.5} aria-hidden="true" />
          </button>
        ) : (
          <span style={{ width: '44px' }} />
        )}

        <div
          style={{
            flex: '1 1 auto',
            height: '100%',
            maxHeight: '72vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: fading ? 0 : 1,
            transition: 'opacity 0.8s var(--ease-out)',
          }}
        >
          <img
            src={item.src}
            srcSet={item.srcSet}
            sizes="90vw"
            alt={item.alt}
            style={{
              maxWidth: '100%',
              maxHeight: '72vh',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
            }}
          />
        </div>

        {items.length > 1 ? (
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(1)}
            style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              border: 0,
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronRight size={30} strokeWidth={1.5} aria-hidden="true" />
          </button>
        ) : (
          <span style={{ width: '44px' }} />
        )}
      </div>

      <div
        style={{
          marginTop: '16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          textAlign: 'center',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {item.caption && (
          <p style={{ color: '#FFFFFF', fontWeight: 500 }}>{item.caption}</p>
        )}
        {item.href && (
          <a
            href={item.href}
            className="inline-link"
            style={{ color: '#FFFFFF', fontSize: '0.875rem' }}
            onClick={onClose}
          >
            View project
          </a>
        )}
      </div>
    </div>
  );
}
