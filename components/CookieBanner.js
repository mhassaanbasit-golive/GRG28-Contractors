'use client';

import { useEffect, useState } from 'react';

const COOKIE_KEY = 'grg_cookie';

function publishConsent(analytics, marketing) {
  if (typeof window !== 'undefined') {
    window.GRG_CONSENT = { analytics: !!analytics, marketing: !!marketing };
    window.dispatchEvent(new CustomEvent('grg:cookie-saved'));
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    let saved = null;
    try {
      const raw = localStorage.getItem(COOKIE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    if (saved) {
      const nextAnalytics = !!saved.analytics;
      const nextMarketing = !!saved.marketing;
      queueMicrotask(() => {
        setAnalytics(nextAnalytics);
        setMarketing(nextMarketing);
        publishConsent(nextAnalytics, nextMarketing);
      });
    } else {
      const timer = setTimeout(() => {
        setVisible(true);
        window.dispatchEvent(new CustomEvent('grg:cookie-shown'));
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const onReopen = () => {
      setCustomizing(true);
      setVisible(true);
    };
    window.addEventListener('grg:open-cookie', onReopen);
    return () => window.removeEventListener('grg:open-cookie', onReopen);
  }, []);

  const saveChoice = (allowAnalytics, allowMarketing) => {
    try {
      localStorage.setItem(
        COOKIE_KEY,
        JSON.stringify({
          necessary: true,
          analytics: allowAnalytics,
          marketing: allowMarketing,
          savedAt: new Date().toISOString(),
        })
      );
    } catch (e) {}
    setAnalytics(allowAnalytics);
    setMarketing(allowMarketing);
    publishConsent(allowAnalytics, allowMarketing);
    setVisible(false);
    setCustomizing(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-label="Cookie choices"
      data-lenis-prevent=""
    >
      <div style={{ display: 'grid', gap: '16px' }}>
        <p className="text-small" style={{ color: 'var(--ink)' }}>
          We use cookies to keep the site working and to understand how it is used. Choose what you allow.
        </p>

        {customizing && (
          <div style={{ display: 'grid', gap: '10px', padding: '12px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', fontSize: '0.875rem' }}>
              <span>Necessary</span>
              <input type="checkbox" checked readOnly disabled />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', fontSize: '0.875rem', cursor: 'pointer' }}>
              <span>Analytics</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                style={{ accentColor: 'var(--orange-deep)', width: '18px', height: '18px' }}
              />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', fontSize: '0.875rem', cursor: 'pointer' }}>
              <span>Marketing</span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                style={{ accentColor: 'var(--orange-deep)', width: '18px', height: '18px' }}
              />
            </label>
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ height: '40px', padding: '0 18px' }}
            onClick={() => saveChoice(true, true)}
          >
            <span>Accept all</span>
          </button>
          <button
            type="button"
            className="btn btn-outline"
            style={{ height: '40px', padding: '0 16px' }}
            onClick={() => saveChoice(false, false)}
          >
            <span>Only necessary</span>
          </button>
          {customizing ? (
            <button
              type="button"
              className="btn-link"
              onClick={() => saveChoice(analytics, marketing)}
            >
              <span>Save choices</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-link"
              onClick={() => setCustomizing(true)}
            >
              <span>Customize</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
