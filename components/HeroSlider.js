'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { cld, srcSet } from '@/lib/cloudinary';
import { getMotion } from '@/lib/motion-pref';

export default function HeroSlider({ slides }) {
  const [active, setActive] = useState(0);
  const slideRefs = useRef([]);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const { lite } = getMotion();
    let timer = null;

    const tick = () => {
      if (document.hidden) return;
      setActive((prev) => (prev + 1) % slides.length);
    };

    timer = setInterval(tick, 7000);

    const onVisibility = () => {
      if (!document.hidden && !timer) {
        timer = setInterval(tick, 7000);
      } else if (document.hidden && timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [slides]);

  useEffect(() => {
    const { lite } = getMotion();
    if (lite) return;
    const slideEl = slideRefs.current[active];
    if (!slideEl) return;
    const rev = slideEl.querySelector('.rev');
    if (!rev) return;
    const tween = gsap.fromTo(
      rev,
      { scale: 1.12 },
      { scale: 1, duration: 9, ease: 'power1.out' }
    );
    return () => {
      tween.kill();
    };
  }, [active]);

  return (
    <div className="hero-slides" aria-hidden="true">
      {slides.map((slide, index) => (
        <div
          key={slide.desktop.key}
          ref={(el) => {
            slideRefs.current[index] = el;
          }}
          className={`hero-slide ${index === active ? 'is-active' : ''}`}
        >
          <div className="rev">
            <picture style={{ display: 'block', width: '100%', height: '100%' }}>
              <source
                media="(max-width: 767px)"
                srcSet={srcSet(slide.mobile.path)}
                sizes="100vw"
              />
              <img
                src={cld(slide.desktop.path, 1440)}
                srcSet={srcSet(slide.desktop.path)}
                sizes="100vw"
                width={1600}
                height={1000}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                decoding="async"
              />
            </picture>
          </div>
        </div>
      ))}
    </div>
  );
}
