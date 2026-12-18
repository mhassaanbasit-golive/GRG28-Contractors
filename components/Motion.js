'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { getMotion } from '@/lib/motion-pref';

function splitWords(el) {
  if (!el || el.dataset.splitDone === '1') {
    return el ? el.querySelectorAll('.w-in') : [];
  }
  const text = (el.textContent || '').trim();
  if (!text) return [];
  el.dataset.originalText = text;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const words = text.split(/\s+/);
  words.forEach((w, i) => {
    const mask = document.createElement('span');
    mask.className = 'w-mask';
    mask.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.className = 'w-in';
    inner.textContent = w;
    mask.appendChild(inner);
    el.appendChild(mask);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  el.dataset.splitDone = '1';
  return el.querySelectorAll('.w-in');
}

function restoreSplitWords() {
  document.querySelectorAll('[data-split-done="1"]').forEach((el) => {
    if (el.dataset.originalText) {
      el.textContent = el.dataset.originalText;
    }
    delete el.dataset.splitDone;
  });
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.remove('motion-failed');

    const { reduced, full, lite } = getMotion();
    const mobile = window.matchMedia('(max-width: 900px)').matches;
    const durScale = mobile ? 0.8 : 1;

    let lenis = null;
    let tickerFn = null;
    let heroOpened = false;
    let heroFallbackTimer = null;
    let refreshTimer = null;
    const cleanups = [];
    const ctx = gsap.context(() => {});

    const safe = (name, fn) => {
      try {
        fn();
      } catch (err) {
        console.warn('[GRG motion]', name, err);
      }
    };

    const scheduleRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        try {
          ScrollTrigger.refresh();
        } catch (e) {}
      }, 150);
    };

    const runHeroOpening = () => {
      if (heroOpened) return;
      heroOpened = true;
      safe('heroOpening', () => {
        ctx.add(() => {
          const isHomeHero = !!document.querySelector('.hero-section');
          const headerEl = document.querySelector('.site-header');
          const headerRule = document.querySelector('.header-rule');
          const heroSplitEls = gsap.utils.toArray('[data-hero-split]');
          const heroFadeEls = gsap.utils.toArray('[data-hero]');
          const activeHeroRev = document.querySelector('.hero-slide.is-active .rev');

          const tl = gsap.timeline();

          if (isHomeHero && headerEl && !lite) {
            tl.fromTo(
              headerEl,
              { yPercent: -100 },
              { yPercent: 0, duration: 0.85 * durScale, ease: 'power3.out', clearProps: 'transform' },
              0
            );
          }

          if (isHomeHero && headerRule && !lite) {
            tl.fromTo(
              headerRule,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.95 * durScale, ease: 'power3.inOut' },
              0.08
            );
          }

          if (heroSplitEls.length > 0) {
            heroSplitEls.forEach((el) => {
              if (lite) {
                tl.fromTo(
                  el,
                  { opacity: 0 },
                  { opacity: 1, duration: 0.7, ease: 'power2.out' },
                  0.05
                );
              } else {
                const words = splitWords(el);
                if (words.length > 0) {
                  tl.fromTo(
                    words,
                    { yPercent: 108 },
                    {
                      yPercent: 0,
                      duration: 1.15 * durScale,
                      stagger: 0.045,
                      ease: 'power4.out',
                      clearProps: 'transform',
                    },
                    0.06
                  );
                }
              }
            });
          }

          if (heroFadeEls.length > 0) {
            heroFadeEls.forEach((el, idx) => {
              tl.fromTo(
                el,
                { y: lite ? 0 : 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: lite ? 0.7 : 0.9 * durScale,
                  ease: 'power3.out',
                  clearProps: 'transform',
                },
                lite ? 0.1 + idx * 0.08 : 0.28 + idx * 0.12
              );
            });
          }

          if (isHomeHero && activeHeroRev && !lite) {
            tl.fromTo(
              activeHeroRev,
              { scale: 1.09 },
              { scale: 1, duration: 2.1, ease: 'power2.out' },
              0
            );
          }
        });
      });
    };

    const setupScrollAnimations = () => {
      ctx.add(() => {
        // 1. Reveals
        safe('reveals', () => {
          gsap.utils.toArray('[data-reveal]').forEach((el) => {
            gsap.fromTo(
              el,
              { y: lite ? 0 : mobile ? 40 : 80, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: lite ? 0.9 : 2 * durScale,
                ease: 'power4.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              }
            );
          });
        });

        // 2. Staggers
        safe('stagger', () => {
          gsap.utils.toArray('[data-stagger]').forEach((box) => {
            if (!box.children || box.children.length === 0) return;
            gsap.fromTo(
              box.children,
              { y: lite ? 0 : mobile ? 40 : 70, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: lite ? 0.9 : 1.8 * durScale,
                stagger: lite ? 0.08 : 0.14,
                ease: 'power4.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: box, start: 'top 88%', once: true },
              }
            );
          });
        });

        // 3. Split headings
        safe('splitText', () => {
          gsap.utils.toArray('[data-split]').forEach((el) => {
            if (lite) {
              gsap.fromTo(
                el,
                { opacity: 0 },
                {
                  opacity: 1,
                  duration: 0.9,
                  ease: 'power2.out',
                  scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                }
              );
              return;
            }
            const words = splitWords(el);
            if (!words.length) return;
            gsap.fromTo(
              words,
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: 1.8 * durScale,
                stagger: 0.08,
                ease: 'power4.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }
            );
          });
        });

        // 4. Image reveals
        safe('imageReveals', () => {
          gsap.utils.toArray('[data-image-reveal]').forEach((frame) => {
            const rev = frame.querySelector('.rev');
            if (lite) {
              gsap.set(frame, { clipPath: 'none' });
              gsap.fromTo(
                frame,
                { opacity: 0 },
                {
                  opacity: 1,
                  duration: 0.9,
                  ease: 'power2.out',
                  scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
                }
              );
              return;
            }
            gsap.fromTo(
              frame,
              { clipPath: 'inset(0 0 100% 0)' },
              {
                clipPath: 'inset(0 0 0% 0)',
                duration: 2.2 * durScale,
                ease: 'power3.inOut',
                onComplete: () => {
                  frame.style.clipPath = 'none';
                },
                scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
              }
            );
            if (rev) {
              gsap.fromTo(
                rev,
                { scale: 1.35 },
                {
                  scale: 1,
                  duration: 2.6 * durScale,
                  ease: 'power3.out',
                  clearProps: 'transform',
                  scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
                }
              );
            }
          });
        });

        // 5. Parallax (desktop only, not LITE)
        safe('parallax', () => {
          if (mobile || lite) return;
          gsap.utils.toArray('[data-parallax]').forEach((frame) => {
            const par = frame.querySelector('.par');
            if (!par) return;
            const speed = parseFloat(frame.dataset.parallax || '10');
            gsap.fromTo(
              par,
              { yPercent: -speed },
              {
                yPercent: speed,
                ease: 'none',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          });
        });

        // 6. Section entrance
        safe('sectionEntrance', () => {
          if (lite) return;
          gsap.utils.toArray('[data-section]').forEach((sec) => {
            gsap.fromTo(
              sec,
              { y: mobile ? 24 : 40, scale: 0.985, opacity: 0.92 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 1.8 * durScale,
                ease: 'power4.out',
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: sec, start: 'top 92%', once: true },
              }
            );
          });
        });

        // 7. Hero scroll scale
        safe('heroScroll', () => {
          if (lite) return;
          const hero = document.querySelector('.hero-section');
          if (!hero) return;
          const heroSlides = hero.querySelector('.hero-slides');
          const heroText = hero.querySelector('.hero-text-block');
          const heroShade = hero.querySelector('.hero-scroll-shade');

          const st = {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          };

          if (heroSlides) {
            gsap.fromTo(heroSlides, { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: st });
          }
          if (heroText) {
            gsap.fromTo(
              heroText,
              { y: 0, opacity: 1 },
              { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: st }
            );
          }
          if (heroShade) {
            gsap.fromTo(heroShade, { opacity: 0 }, { opacity: 0.25, ease: 'none', scrollTrigger: st });
          }
        });

        // 8. Text fill
        safe('textFill', () => {
          gsap.utils.toArray('[data-text-fill]').forEach((block) => {
            const words = block.querySelectorAll('.tf-word');
            if (!words.length) return;
            if (lite) {
              words.forEach((w) => w.style.setProperty('--p', '1'));
              return;
            }
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: block,
                start: 'top 78%',
                end: 'bottom 48%',
                scrub: 0.4,
              },
            });
            tl.to(words, { '--p': 1, ease: 'none', stagger: 0.5, duration: 1 });
          });
        });

        // 9. Counters
        safe('counters', () => {
          gsap.utils.toArray('[data-count]').forEach((el) => {
            const raw = (el.textContent || '').trim();
            const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
            if (!match) return;
            const target = parseFloat(match[1]);
            const suffix = match[2] || '';
            const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
            const obj = { val: 0 };
            ScrollTrigger.create({
              trigger: el,
              start: 'top 90%',
              once: true,
              onEnter: () => {
                gsap.to(obj, {
                  val: target,
                  duration: lite ? 1.0 : 2.2 * durScale,
                  ease: 'power2.out',
                  onUpdate: () => {
                    el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
                  },
                  onComplete: () => {
                    el.textContent = raw;
                  },
                });
              },
            });
          });
        });

        // 10. SVG Line Draws (desktop only, not LITE)
        safe('lineDraws', () => {
          if (mobile || lite) return;
          gsap.utils.toArray('[data-line-draw]').forEach((path) => {
            if (typeof path.getTotalLength !== 'function') return;
            const len = path.getTotalLength();
            path.style.strokeDasharray = `${len}`;
            path.style.strokeDashoffset = `${len}`;
            const sectionTrigger = path.closest('section') || path;
            gsap.to(path, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionTrigger,
                start: 'top 80%',
                end: 'bottom 40%',
                scrub: true,
              },
            });
          });

          // Checklist ticks on /steel-erection/
          gsap.utils.toArray('[data-check-list]').forEach((list) => {
            const ticks = list.querySelectorAll('[data-check-tick]');
            if (!ticks.length) return;
            ticks.forEach((p) => {
              if (typeof p.getTotalLength === 'function') {
                const l = p.getTotalLength();
                p.style.strokeDasharray = `${l}`;
                p.style.strokeDashoffset = `${l}`;
              }
            });
            gsap.to(ticks, {
              strokeDashoffset: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: list, start: 'top 86%', once: true },
            });
          });
        });
      });
    };

    // Lenis setup
    safe('lenis', () => {
      if (lite) return;
      lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.85,
        smoothWheel: true,
        touchMultiplier: 1.1,
        syncTouch: false,
      });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (t) => {
        if (lenis) lenis.raf(t * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    });

    // Run scroll animations immediately at mount
    setupScrollAnimations();

    // Run hero opening right away unless arriving via page transition cover
    const hasPtCover = document.documentElement.classList.contains('pt-cover');
    if (window.__grgSiteReady || !hasPtCover) {
      if (!window.__grgSiteReady) {
        window.__grgSiteReady = true;
        window.dispatchEvent(new CustomEvent('site:ready'));
      }
      runHeroOpening();
    } else {
      const onReady = () => runHeroOpening();
      window.addEventListener('site:ready', onReady, { once: true });
      cleanups.push(() => window.removeEventListener('site:ready', onReady));
      heroFallbackTimer = setTimeout(runHeroOpening, 2500);
    }

    // Stop / start Lenis on modals/chat/menu
    const stopLenis = () => {
      if (lenis) lenis.stop();
    };
    const startLenis = () => {
      if (lenis) lenis.start();
    };
    window.addEventListener('chat:open', stopLenis);
    window.addEventListener('chat:close', startLenis);
    window.addEventListener('lenis:stop', stopLenis);
    window.addEventListener('lenis:start', startLenis);
    cleanups.push(() => {
      window.removeEventListener('chat:open', stopLenis);
      window.removeEventListener('chat:close', startLenis);
      window.removeEventListener('lenis:stop', stopLenis);
      window.removeEventListener('lenis:start', startLenis);
    });

    // Anchor smooth scroll via Lenis
    const onAnchorClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      if (lenis && !lite) {
        lenis.scrollTo(target, { offset: -90, duration: 2.2 });
      } else {
        target.scrollIntoView({ behavior: 'auto' });
      }
    };
    document.addEventListener('click', onAnchorClick);
    cleanups.push(() => document.removeEventListener('click', onAnchorClick));

    // Refresh triggers on fonts, window load, resize, and below-the-fold images
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }
    window.addEventListener('load', scheduleRefresh);
    window.addEventListener('resize', scheduleRefresh);
    cleanups.push(() => {
      window.removeEventListener('load', scheduleRefresh);
      window.removeEventListener('resize', scheduleRefresh);
    });

    const imgListeners = [];
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', scheduleRefresh, { once: true });
        imgListeners.push(img);
      }
    });
    cleanups.push(() => {
      imgListeners.forEach((img) => img.removeEventListener('load', scheduleRefresh));
    });

    // Mark ready and log once
    window.__grgMotionReady = true;
    scheduleRefresh();
    const triggerCount = ScrollTrigger.getAll().length;
    console.info('[GRG motion]', {
      reduced,
      full,
      lenis: !!lenis,
      triggers: triggerCount,
    });

    const onPageShow = (e) => {
      if (e.persisted) {
        document.documentElement.classList.remove('pt-cover');
        scheduleRefresh();
      }
    };
    window.addEventListener('pageshow', onPageShow);
    cleanups.push(() => window.removeEventListener('pageshow', onPageShow));

    return () => {
      if (heroFallbackTimer) clearTimeout(heroFallbackTimer);
      if (refreshTimer) clearTimeout(refreshTimer);
      cleanups.forEach((fn) => fn());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      ctx.revert();
      restoreSplitWords();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
