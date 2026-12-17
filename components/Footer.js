'use client';

import { usePathname } from 'next/navigation';
import { COMPANY } from '@/data/company';
import { LOGOS } from '@/data/images';
import { cld } from '@/lib/cloudinary';
import QuickQuoteForm from './QuickQuoteForm';

export default function Footer() {
  const pathname = usePathname() || '/';
  const hideForm = pathname === '/contact' || pathname === '/contact/';

  const reopenCookies = () => {
    window.dispatchEvent(new CustomEvent('grg:open-cookie'));
  };

  return (
    <footer className="bg-ink is-dark" style={{ borderTop: '1px solid var(--line-dark)' }}>
      <div className="container" style={{ paddingTop: 'clamp(56px, 8vw, 96px)', paddingBottom: '36px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: hideForm
              ? 'minmax(0, 1fr)'
              : 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(36px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'grid', gap: '36px' }}>
            <div style={{ display: 'grid', gap: '16px' }}>
              <a href="/" aria-label="GRG 28 Contractors home" style={{ width: 'fit-content' }}>
                <img
                  src={cld(LOGOS.white.path, 480, 'e_trim')}
                  alt={LOGOS.white.alt}
                  width={180}
                  height={40}
                  className="brand-logo"
                  loading="lazy"
                />
              </a>
              <p className="lead-copy" style={{ color: 'var(--ash)', maxWidth: '42ch' }}>
                Family-run steel erection and general contracting in Colorado Springs, CO.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '28px',
              }}
            >
              <div style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
                <h3 style={{ color: 'var(--white)', fontSize: '0.9375rem' }}>Services</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', color: 'var(--ash)', fontSize: '0.875rem' }}>
                  <li><a href="/steel-erection/" className="hover:text-white transition-colors">Steel Erection</a></li>
                  <li><a href="/general-contracting/" className="hover:text-white transition-colors">General Contracting</a></li>
                  <li><a href="/projects/" className="hover:text-white transition-colors">Projects</a></li>
                  <li><a href="/gallery/" className="hover:text-white transition-colors">Gallery</a></li>
                </ul>
              </div>

              <div style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
                <h3 style={{ color: 'var(--white)', fontSize: '0.9375rem' }}>Company</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', color: 'var(--ash)', fontSize: '0.875rem' }}>
                  <li><a href="/about/" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="/service-areas/" className="hover:text-white transition-colors">Service Areas</a></li>
                  <li><a href="/reviews/" className="hover:text-white transition-colors">Reviews and FAQ</a></li>
                  <li><a href="/contact/" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>

              <div style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
                <h3 style={{ color: 'var(--white)', fontSize: '0.9375rem' }}>Contact</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', color: 'var(--ash)', fontSize: '0.875rem' }}>
                  <li><a href={COMPANY.phones.primary.href} style={{ color: 'var(--white)' }}>{COMPANY.phones.primary.display}</a></li>
                  <li><a href={COMPANY.emails.primary.href} className="hover:text-white transition-colors" style={{ wordBreak: 'break-word' }}>{COMPANY.emails.primary.display}</a></li>
                  <li><a href={COMPANY.emails.secondary.href} className="hover:text-white transition-colors" style={{ wordBreak: 'break-word' }}>{COMPANY.emails.secondary.display}</a></li>
                  <li><a href={COMPANY.links.thumbtack} target="_blank" rel="noopener" className="hover:text-white transition-colors">Thumbtack profile</a></li>
                  <li><a href={COMPANY.links.mbceaMember} target="_blank" rel="noopener" className="hover:text-white transition-colors">MBCEA member</a></li>
                </ul>
              </div>
            </div>

            <p className="text-small" style={{ color: 'var(--ash)' }}>
              {COMPANY.location}
            </p>
          </div>

          {!hideForm && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <h2 style={{ color: 'var(--white)' }}>Tell us about your job</h2>
              <QuickQuoteForm dark />
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px solid var(--line-dark)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px 24px',
            fontSize: '0.8125rem',
            color: 'var(--ash)',
          }}
        >
          <span>© 2026 {COMPANY.legalName} All rights reserved.</span>
          <a href="/privacy/" className="hover:text-white transition-colors">
            Privacy
          </a>
          <button
            type="button"
            onClick={reopenCookies}
            style={{
              background: 'transparent',
              border: 0,
              padding: 0,
              color: 'var(--ash)',
              cursor: 'pointer',
              fontSize: '0.8125rem',
            }}
          >
            Cookie settings
          </button>
          <a
            href={COMPANY.links.getgolive}
            target="_blank"
            rel="noopener"
            className="btn-link"
            style={{
              color: 'var(--ash)',
              fontSize: '0.8125rem',
              fontWeight: 400,
              textTransform: 'none',
              letterSpacing: 'normal',
              padding: '2px 0',
            }}
          >
            <span>Website by GetGoLive</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
