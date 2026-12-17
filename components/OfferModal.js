'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getImage } from '@/data/images';
import { cld, srcSet } from '@/lib/cloudinary';
import { getMotion } from '@/lib/motion-pref';

function digitCount(val) {
  return val.replace(/\D/g, '').length;
}

export default function OfferModal() {
  const pathname = usePathname() || '/';
  const excluded =
    pathname.startsWith('/contact') || pathname.startsWith('/privacy');

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const photoRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (excluded) return;
    try {
      if (sessionStorage.getItem('grg_offer') === '1') return;
    } catch (e) {}

    const mountTime = Date.now();
    let cookieResolved = false;
    try {
      if (localStorage.getItem('grg_cookie')) cookieResolved = true;
    } catch (e) {}
    let cookieShownAt = null;
    let triggered = false;
    let desktopTimer = null;
    let mobileTimer = null;
    let pendingTrigger = false;

    const canShowNow = () => {
      if (triggered) return false;
      if (Date.now() - mountTime < 10000) return false;
      if (document.documentElement.dataset.chatOpen === 'true') return false;
      if (!cookieResolved) {
        if (!cookieShownAt || Date.now() - cookieShownAt < 8000) return false;
      }
      return true;
    };

    const tryTrigger = () => {
      if (triggered) return;
      if (!canShowNow()) {
        pendingTrigger = true;
        return;
      }
      triggered = true;
      try {
        sessionStorage.setItem('grg_offer', '1');
      } catch (e) {}
      previousFocusRef.current = document.activeElement;
      setOpen(true);
    };

    const onCookieShown = () => {
      cookieShownAt = Date.now();
      setTimeout(() => {
        if (pendingTrigger) tryTrigger();
      }, 8100);
    };

    const onCookieSaved = () => {
      cookieResolved = true;
      if (pendingTrigger) tryTrigger();
    };

    window.addEventListener('grg:cookie-shown', onCookieShown);
    window.addEventListener('grg:cookie-saved', onCookieSaved);

    const isPhone = window.matchMedia('(max-width: 900px)').matches;
    const onMouseLeave = (e) => {
      if (e.clientY <= 0) {
        tryTrigger();
      }
    };

    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) return;
      const pct = (window.scrollY || window.pageYOffset || 0) / docH;
      if (pct >= 0.55 && !mobileTimer) {
        mobileTimer = setTimeout(tryTrigger, 20000);
      }
    };

    if (!isPhone) {
      document.addEventListener('mouseleave', onMouseLeave);
      desktopTimer = setTimeout(tryTrigger, 35000);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('grg:cookie-shown', onCookieShown);
      window.removeEventListener('grg:cookie-saved', onCookieSaved);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      if (desktopTimer) clearTimeout(desktopTimer);
      if (mobileTimer) clearTimeout(mobileTimer);
    };
  }, [excluded]);

  const handleClose = useCallback(() => {
    setOpen(false);
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent('lenis:stop'));
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const { lite } = getMotion();
    if (backdropRef.current && cardRef.current) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
      if (!lite) {
        gsap.fromTo(
          cardRef.current,
          { y: 24, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.0, ease: 'power4.out' }
        );
        if (photoRef.current) {
          gsap.fromTo(photoRef.current, { scale: 1.1 }, { scale: 1, duration: 3.0, ease: 'power2.out' });
        }
      }
    }

    const firstInput = cardRef.current?.querySelector('input:not([type="hidden"]), button');
    if (firstInput) firstInput.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'Tab' && cardRef.current) {
        const focusables = cardRef.current.querySelectorAll(
          'button:not([disabled]), input:not([tabindex="-1"]), a[href]'
        );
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
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent('lenis:start'));
    };
  }, [open, handleClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (digitCount(phone) < 10) {
      setError('Please enter a phone number with at least 10 digits.');
      return;
    }
    if (!project.trim()) {
      setError('Please tell us what you are building.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/quote/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          message: project.trim(),
          company_website: honeypot,
          source: 'offer-modal',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('success');
      } else {
        setError(`Something went wrong. Please call ${COMPANY.phones.primary.display}.`);
        setStatus('idle');
      }
    } catch (err) {
      setError(`Something went wrong. Please call ${COMPANY.phones.primary.display}.`);
      setStatus('idle');
    }
  };

  if (excluded || !open) return null;

  const hangarImg = getImage('hangar-clearspan');

  return (
    <div
      ref={backdropRef}
      className="offer-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      data-lenis-prevent=""
      onClick={(e) => {
        if (e.target === backdropRef.current) handleClose();
      }}
    >
      <div ref={cardRef} className="offer-modal-card">
        <button
          type="button"
          aria-label="Close popup"
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(19, 19, 19, 0.08)',
            color: 'var(--ink)',
            border: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 5,
          }}
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: 'var(--ink)',
            minHeight: '140px',
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          {hangarImg && (
            <img
              ref={photoRef}
              src={cld(hangarImg.path, 960)}
              srcSet={srcSet(hangarImg.path, [640, 960])}
              sizes="(max-width: 900px) 100vw, 400px"
              alt={hangarImg.alt}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(19,19,19,0.2) 0%, rgba(19,19,19,0.86) 100%)',
            }}
            aria-hidden="true"
          />
          <div style={{ position: 'relative', zIndex: 2, padding: '20px', color: '#FFFFFF', display: 'grid', gap: '4px' }}>
            <p className="text-small" style={{ color: '#FFFFFF', fontWeight: 500 }}>
              Steel, framing, and finish work from one family crew.
            </p>
            <a href={COMPANY.phones.primary.href} className="text-small" style={{ color: 'var(--orange)', fontWeight: 700 }}>
              {COMPANY.phones.primary.display}
            </a>
          </div>
        </div>

        <div style={{ padding: 'clamp(20px, 3vw, 36px)', display: 'grid', gap: '16px', alignContent: 'center' }}>
          {status === 'success' ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              <h2 id="offer-modal-title">Got it. We will be in touch soon.</h2>
              <div>
                <button type="button" className="btn btn-outline" onClick={handleClose}>
                  <span>Close</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gap: '8px', paddingRight: '32px' }}>
                <h2 id="offer-modal-title">Planning a build? Send the basics.</h2>
                <p className="text-small" style={{ color: 'var(--slate)' }}>
                  Tell us what you need built and where. We will get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '14px' }}>
                <input
                  type="text"
                  name="company_website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="honeypot-field"
                  aria-hidden="true"
                />

                <div className="field-group">
                  <label htmlFor="offer-name" className="field-label">
                    Name
                  </label>
                  <div className="field-control-wrap">
                    <input
                      id="offer-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field-input"
                      required
                    />
                    <span className="field-line" aria-hidden="true" />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="offer-phone" className="field-label">
                    Phone
                  </label>
                  <div className="field-control-wrap">
                    <input
                      id="offer-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field-input"
                      required
                    />
                    <span className="field-line" aria-hidden="true" />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="offer-project" className="field-label">
                    What are you building
                  </label>
                  <div className="field-control-wrap">
                    <input
                      id="offer-project"
                      type="text"
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      className="field-input"
                      required
                    />
                    <span className="field-line" aria-hidden="true" />
                  </div>
                </div>

                {error && <p className="field-error">{error}</p>}

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', paddingTop: '4px' }}>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn btn-primary btn-submit-full"
                  >
                    <span>{status === 'sending' ? 'Sending...' : 'Request a quote'}</span>
                  </button>
                  <button type="button" className="btn-link" onClick={handleClose}>
                    <span>No thanks</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
