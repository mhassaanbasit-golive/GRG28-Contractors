'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { getMotion } from '@/lib/motion-pref';

export default function Intro() {
  const introRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = introRef.current;
    if (!el) return;

    const dispatchReady = () => {
      if (!window.__grgSiteReady) {
        window.__grgSiteReady = true;
        window.dispatchEvent(new CustomEvent('site:ready'));
      }
    };

    const forceIntro = /[?&]intro=1/.test(window.location.search);
    if (forceIntro && !html.classList.contains('pt-cover')) {
      html.classList.add('show-intro');
    }

    if (!html.classList.contains('show-intro')) {
      if (!html.classList.contains('pt-cover')) {
        dispatchReady();
      }
      return;
    }

    const { lite } = getMotion();
    const wordSpans = el.querySelectorAll('.iw > span');
    let tl = null;
    let readyFired = false;

    const finishIntro = () => {
      html.classList.remove('show-intro');
      try {
        sessionStorage.setItem('grg_intro', '1');
      } catch (e) {}
      if (!readyFired) {
        readyFired = true;
        dispatchReady();
      }
    };

    if (lite) {
      gsap.set(el, { opacity: 1, clipPath: 'none' });
      tl = gsap.timeline({ onComplete: finishIntro });
      tl.fromTo(wordSpans, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.1 })
        .to(el, { opacity: 0, duration: 0.6, delay: 0.3, onStart: () => {
          readyFired = true;
          dispatchReady();
        } });
    } else {
      gsap.set(el, { clipPath: 'inset(0 0 0% 0)', opacity: 1 });
      tl = gsap.timeline({ onComplete: finishIntro });
      tl.fromTo(
        wordSpans,
        { yPercent: 115 },
        { yPercent: 0, duration: 1.3, stagger: 0.35, ease: 'power4.out' }
      )
        .to({}, { duration: 0.6 })
        .addLabel('wipeStart')
        .call(
          () => {
            readyFired = true;
            dispatchReady();
          },
          [],
          'wipeStart+=0.5'
        )
        .to(
          el,
          { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'power3.inOut' },
          'wipeStart'
        );
    }

    const onSkip = () => {
      if (tl && !lite) {
        tl.seek('wipeStart');
      } else if (tl) {
        tl.progress(1);
      }
    };
    el.addEventListener('click', onSkip);

    return () => {
      el.removeEventListener('click', onSkip);
      if (tl) tl.kill();
    };
  }, []);

  return (
    <div id="intro" ref={introRef} aria-hidden="true">
      <div className="intro-words">
        <span className="iw">
          <span>Steel.</span>
        </span>
        <span className="iw">
          <span>Framing.</span>
        </span>
        <span className="iw">
          <span>
            Finish<span className="iw-dot">.</span>
          </span>
        </span>
      </div>
    </div>
  );
}
