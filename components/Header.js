'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Phone, X } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { LOGOS } from '@/data/images';
import { cld } from '@/lib/cloudinary';

const SERVICES_ITEMS = [
  { label: 'Steel Erection', href: '/steel-erection/' },
  { label: 'General Contracting', href: '/general-contracting/' },
  { label: 'All Services', href: '/services/' },
];

const COMPANY_ITEMS = [
  { label: 'About', href: '/about/' },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'Reviews and FAQ', href: '/reviews/' },
];

export default function Header({ variant }) {
  const pathname = usePathname() || '/';
  const resolvedVariant = variant || (pathname === '/' ? 'transparent' : 'solid');
  const isTransparentMode = resolvedVariant === 'transparent';

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAcc, setMobileAcc] = useState(null);

  const lastYRef = useRef(0);
  const closeTimerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const mobileOverlayRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setScrolled(y > 80);
      if (y > 240 && y > lastYRef.current && !mobileOpen) {
        setHidden(true);
      } else if (y < lastYRef.current || y <= 240) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.dispatchEvent(new CustomEvent('lenis:stop'));
      const firstFocusable = mobileOverlayRef.current?.querySelector('button, a');
      if (firstFocusable) firstFocusable.focus();
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.dispatchEvent(new CustomEvent('lenis:start'));
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && mobileOverlayRef.current) {
        const focusables = mobileOverlayRef.current.querySelectorAll(
          'a[href], button:not([disabled])'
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
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const openDropdown = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  };

  const closeDropdownDelayed = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 200);
  };

  const isServicesActive =
    pathname.startsWith('/services') ||
    pathname.startsWith('/steel-erection') ||
    pathname.startsWith('/general-contracting');

  const isCompanyActive =
    pathname.startsWith('/about') ||
    pathname.startsWith('/service-areas') ||
    pathname.startsWith('/reviews');

  const headerClass = [
    'site-header',
    isTransparentMode && !scrolled ? 'is-transparent' : 'is-solid',
    scrolled ? 'is-scrolled' : '',
    hidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass}>
        <div className="container header-inner">
          <a href="/" className="header-logo-link" aria-label="GRG 28 Contractors home">
            <img
              src={cld(LOGOS.white.path, 480, 'e_trim')}
              alt={LOGOS.white.alt}
              width={180}
              height={40}
              className="brand-logo"
              loading="eager"
            />
          </a>

          <nav className="header-nav" aria-label="Main">
            <div
              className={`nav-item ${openMenu === 'services' ? 'is-open' : ''}`}
              onMouseEnter={() => openDropdown('services')}
              onMouseLeave={closeDropdownDelayed}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === 'services'}
                aria-current={isServicesActive ? 'page' : undefined}
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              >
                <span>Services</span>
                <ChevronDown className="nav-caret" aria-hidden="true" />
              </button>
              <div className="nav-dropdown" role="menu">
                {SERVICES_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="/projects/"
              className="nav-link"
              aria-current={pathname.startsWith('/projects') ? 'page' : undefined}
            >
              Projects
            </a>

            <a
              href="/gallery/"
              className="nav-link"
              aria-current={pathname.startsWith('/gallery') ? 'page' : undefined}
            >
              Gallery
            </a>

            <div
              className={`nav-item ${openMenu === 'company' ? 'is-open' : ''}`}
              onMouseEnter={() => openDropdown('company')}
              onMouseLeave={closeDropdownDelayed}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === 'company'}
                aria-current={isCompanyActive ? 'page' : undefined}
                onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
              >
                <span>Company</span>
                <ChevronDown className="nav-caret" aria-hidden="true" />
              </button>
              <div className="nav-dropdown" role="menu">
                {COMPANY_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="/contact/"
              className="nav-link"
              aria-current={pathname.startsWith('/contact') ? 'page' : undefined}
            >
              Contact
            </a>
          </nav>

          <a href="/contact/#quote" className="btn btn-primary header-cta">
            <span>Get a Quote</span>
            <ArrowUpRight className="btn-arrow" aria-hidden="true" />
          </a>

          <div className="header-mobile-actions">
            <a
              href={COMPANY.phones.primary.href}
              className="mobile-call-btn"
              aria-label="Call GRG 28 Contractors"
            >
              <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <svg
                className="hamburger-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <line
                  x1="3"
                  y1="7"
                  x2="21"
                  y2="7"
                  className="hamburger-line"
                  style={{
                    transform: mobileOpen ? 'translateY(5px) rotate(45deg)' : 'none',
                  }}
                />
                <line
                  x1="3"
                  y1="12"
                  x2="21"
                  y2="12"
                  className="hamburger-line"
                  style={{ opacity: mobileOpen ? 0 : 1 }}
                />
                <line
                  x1="3"
                  y1="17"
                  x2="21"
                  y2="17"
                  className="hamburger-line"
                  style={{
                    transform: mobileOpen ? 'translateY(-5px) rotate(-45deg)' : 'none',
                  }}
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="header-rule-wrap">
          <div className="container">
            <div className="header-rule" />
          </div>
        </div>
      </header>

      <div
        ref={mobileOverlayRef}
        className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
        data-lenis-prevent=""
      >
        <button
          type="button"
          className="mobile-menu-close"
          aria-label="Close menu"
          onClick={() => {
            setMobileOpen(false);
            menuBtnRef.current?.focus();
          }}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          <div className="mobile-nav-item">
            <button
              type="button"
              className="mobile-acc-trigger"
              aria-expanded={mobileAcc === 'services'}
              onClick={() => setMobileAcc(mobileAcc === 'services' ? null : 'services')}
            >
              <span>Services</span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                style={{
                  transform: mobileAcc === 'services' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.6s var(--ease-out)',
                }}
              />
            </button>
            <div className={`mobile-acc-panel ${mobileAcc === 'services' ? 'is-open' : ''}`}>
              <div className="mobile-acc-inner">
                {SERVICES_ITEMS.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mobile-nav-item">
            <a
              href="/projects/"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Projects
            </a>
          </div>

          <div className="mobile-nav-item">
            <a
              href="/gallery/"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Gallery
            </a>
          </div>

          <div className="mobile-nav-item">
            <button
              type="button"
              className="mobile-acc-trigger"
              aria-expanded={mobileAcc === 'company'}
              onClick={() => setMobileAcc(mobileAcc === 'company' ? null : 'company')}
            >
              <span>Company</span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                style={{
                  transform: mobileAcc === 'company' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.6s var(--ease-out)',
                }}
              />
            </button>
            <div className={`mobile-acc-panel ${mobileAcc === 'company' ? 'is-open' : ''}`}>
              <div className="mobile-acc-inner">
                {COMPANY_ITEMS.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mobile-nav-item">
            <a
              href="/contact/"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </a>
          </div>

          <div className="mobile-nav-item" style={{ paddingTop: '8px' }}>
            <a
              href="/contact/#quote"
              className="btn btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </nav>

        <div className="mobile-menu-footer">
          <div>
            <a
              href={COMPANY.phones.primary.href}
              className="btn btn-outline"
              style={{ height: '42px', padding: '0 20px' }}
            >
              <span>Call {COMPANY.phones.primary.display}</span>
            </a>
          </div>
          <a href={COMPANY.emails.primary.href} style={{ color: 'var(--white)' }}>
            {COMPANY.emails.primary.display}
          </a>
          <span>{COMPANY.location}</span>
        </div>
      </div>
    </>
  );
}
