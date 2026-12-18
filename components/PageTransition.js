'use client';

import { useEffect } from 'react';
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
    if (!panel) return;
    const { lite } = getMotion();

    let navTimer = null;
    let exitTimer = null;
    let clearTimer = null;
    let safetyTimer = null;
    let navigating = false;

    const resetPanelInstant = () => {
      panel.classList.remove('is-entering', 'is-covered', 'is-leaving', 'is-lite');
      html.classList.remove('pt-cover');
      navigating = false;
    };

    const clearTimers = () => {
      if (navTimer) clearTimeout(navTimer);
      if (exitTimer) clearTimeout(exitTimer);
      if (clearTimer) clearTimeout(clearTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
      navTimer = null;
      exitTimer = null;
      clearTimer = null;
      safetyTimer = null;
    };

    const arrive = () => {
      if (!html.classList.contains('pt-cover')) {
        resetPanelInstant();
        return;
      }

      panel.classList.remove('is-entering', 'is-leaving');
      panel.classList.add('is-covered');
      if (lite) panel.classList.add('is-lite');

      const finish = () => {
        try {
          sessionStorage.removeItem('grg_pt');
        } catch (e) {}
        resetPanelInstant();
        window.__grgSiteReady = true;
        window.dispatchEvent(new CustomEvent('site:ready'));
      };

      const ready = Promise.race([
        Promise.all([
          document.fonts ? document.fonts.ready : Promise.resolve(),
          waitForHeroImage(),
        ]),
        new Promise((r) => setTimeout(r, lite ? 250 : 900)),
      ]);

      ready.then(() => {
        // Let dots finish one brief frame then lift the full navy panel + dots together
        panel.classList.remove('is-covered');
        panel.classList.add('is-leaving');
        exitTimer = setTimeout(finish, lite ? 280 : 680);
      });

      safetyTimer = setTimeout(finish, 3200);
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
      if (navigating) return;
      navigating = true;
      clearTimers();

      try {
        sessionStorage.setItem('grg_pt', '1');
      } catch (err) {}

      // Force starting position below viewport before transitioning up
      panel.classList.remove('is-covered', 'is-leaving');
      if (lite) panel.classList.add('is-lite');
      void panel.offsetHeight;
      panel.classList.add('is-entering');

      const go = () => {
        window.location.href = url.href;
      };

      // Navigate once the navy curtain + 3 dots fully cover the screen
      navTimer = setTimeout(go, lite ? 260 : 640);
      safetyTimer = setTimeout(go, 2500);
    };

    const onShow = (e) => {
      if (e.persisted) {
        clearTimers();
        try {
          sessionStorage.removeItem('grg_pt');
        } catch (err) {}
        resetPanelInstant();
      }
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onShow);
    arrive();

    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onShow);
      clearTimers();
    };
  }, []);

  return (
    <div id="page-transition" aria-hidden="true">
      <div className="pt-panel">
        <div className="pt-dots">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
