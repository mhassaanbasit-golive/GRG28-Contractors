'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { getMotion } from '@/lib/motion-pref';

function waitForHeroImage() {
  const img =
    document.querySelector('.hero-slide.is-active img') ||
    document.querySelector('.inner-hero img') ||
    document.querySelector('main img');
  if (!img || img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => resolve();
    img.addEventListener('load', finish, { once: true });
    img.addEventListener('error', finish, { once: true });
  });
}

export default function PageTransition() {
  useEffect(() => {
    const html = document.documentElement;
    const root = document.getElementById('page-transition');
    if (!root) return;
    const panel = root.querySelector('.pt-panel');
    const dotsWrap = root.querySelector('.pt-dots');
    const dots = root.querySelectorAll('.pt-dots i');
    const { lite } = getMotion();
    const ease = 'power3.inOut';
    let pulseTween = null;

    const arrive = () => {
      if (!html.classList.contains('pt-cover')) return;
      gsap.set(panel, { yPercent: 0 });
      gsap.set(dotsWrap, { opacity: 1 });
      gsap.set(dots, { scale: 1, opacity: 1 });

      const done = () => {
        html.classList.remove('pt-cover');
        try {
          sessionStorage.removeItem('grg_pt');
        } catch (e) {}
        gsap.set(panel, { yPercent: 100 });
        gsap.set(dotsWrap, { opacity: 0 });
        window.__grgSiteReady = true;
        window.dispatchEvent(new CustomEvent('site:ready'));
      };

      const ready = Promise.race([
        Promise.all([
          document.fonts ? document.fonts.ready : Promise.resolve(),
          waitForHeroImage(),
        ]),
        new Promise((r) => setTimeout(r, 1200)),
      ]);

      ready.then(() => {
        if (lite) {
          gsap.to(panel, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
              gsap.set(panel, { opacity: 1 });
              done();
            },
          });
          return;
        }
        const tl = gsap.timeline({ onComplete: done });
        tl.to(dots, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.in',
        }).to(panel, { yPercent: -100, duration: 1.2, ease }, '-=0.2');
      });
    };

    const onClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const a = e.target.closest && e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) {
        return;
      }
      if (a.target === '_blank' || a.hasAttribute('download')) return;

      let url;
      try {
        url = new URL(a.href, window.location.href);
      } catch (err) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      e.preventDefault();
      try {
        sessionStorage.setItem('grg_pt', '1');
      } catch (err) {}

      gsap.set(panel, { yPercent: 100 });
      gsap.set(dotsWrap, { opacity: 0 });
      const go = () => {
        window.location.href = url.href;
      };

      if (lite) {
        gsap.to(panel, { yPercent: 0, duration: 0.3, onComplete: go });
        return;
      }

      const tl = gsap.timeline({ onComplete: () => setTimeout(go, 150) });
      tl.to(panel, { yPercent: 0, duration: 1.0, ease })
        .set(dotsWrap, { opacity: 1 })
        .fromTo(
          dots,
          { scale: 0.4, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.14, ease: 'power3.out' }
        );
      pulseTween = gsap.to(dots, {
        scale: 0.6,
        duration: 0.8,
        stagger: 0.14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.4,
      });
      setTimeout(go, 3500);
    };

    document.addEventListener('click', onClick, true);
    const onShow = (e) => {
      if (e.persisted) {
        html.classList.remove('pt-cover');
        gsap.set(panel, { yPercent: 100 });
      }
    };
    window.addEventListener('pageshow', onShow);
    arrive();
    const safety = setTimeout(() => html.classList.remove('pt-cover'), 4000);

    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onShow);
      clearTimeout(safety);
      if (pulseTween) pulseTween.kill();
    };
  }, []);

  return (
    <div id="page-transition" aria-hidden="true">
      <div className="pt-panel" />
      <div className="pt-dots">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
