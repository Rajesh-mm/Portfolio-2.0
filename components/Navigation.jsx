'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './Providers';

const NAV = [
  { href: '/',        label: 'Home'    },
  { href: '/about',   label: 'About'   },
  { href: '/work',    label: 'Work'    },
  { href: '/resume',  label: 'Resume'  },
  { href: '/contact', label: 'Contact' },
];

/* ── Sun icon SVG ── */
function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2" x2="12" y2="4"/>
      <line x1="12" y1="20" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="4" y2="12"/>
      <line x1="20" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

/* ── Moon icon SVG ── */
function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

/* ── Theme Toggle Button ── */
function ThemeToggle({ theme, toggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,14,11,0.06)',
        border: isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(15,14,11,0.12)',
        color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(15,14,11,0.6)',
        borderRadius: '99px',
        padding: '6px 12px',
        fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em',
        cursor: 'pointer',
        transition: 'background 0.35s, border-color 0.35s, color 0.35s, transform 0.2s',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <span style={{ display: 'flex', alignItems: 'center' }}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  /* Is the hero section in dark-bg mode? Only on homepage. */
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    const check = () => {
      const hero = document.getElementById('hero-section');
      if (hero) {
        setHeroVisible(window.scrollY < hero.offsetHeight - 72);
      } else {
        setHeroVisible(false);
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  /* Nav appears "floating on dark bg" only when hero is dark AND scrolled < hero end */
  const onDarkHero = heroVisible && !open;
  const heroBgIsDark = onDarkHero && isDark;
  /* On light-mode hero, hero bg is cream — nav should use ink colours */
  const onLightHero = heroVisible && !isDark;

  /* Logo + link colour logic:
     - On dark hero (dark mode): white
     - On light hero (light mode): ink
     - After scroll / on other pages: always ink (via CSS var --ink)
  */
  const logoColor    = heroBgIsDark ? '#ffffff' : 'var(--ink)';
  const logoSubColor = heroBgIsDark ? 'rgba(255,255,255,0.38)' : 'var(--muted)';

  const linkColor = (href) => {
    const isActive = pathname === href;
    if (heroBgIsDark) {
      return isActive ? '#ffffff' : 'rgba(255,255,255,0.45)';
    }
    return isActive ? 'var(--accent)' : 'var(--muted)';
  };

  /* Header background */
  const headerBg = (scrolled || open)
    ? `color-mix(in srgb, var(--bg) 90%, transparent)`
    : 'transparent';

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: headerBg,
          backdropFilter: (scrolled || open) ? 'blur(12px)' : 'none',
          borderBottom: (scrolled || open) ? '1px solid var(--rule)' : '1px solid transparent',
          transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
        }}
      >
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: '0 40px', height: '60px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>

          {/* Logo — always visible */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{
              fontFamily: 'var(--font-cormorant)', fontSize: '17px', fontWeight: 600,
              color: logoColor, letterSpacing: '-0.02em',
              transition: 'color 0.35s',
            }}>
              Rajesh M
            </span>
            <span className="t-label" style={{ color: logoSubColor, transition: 'color 0.35s' }}>
              UX Designer
            </span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="nav-desktop">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`link-line t-xs ${pathname === href ? 'on' : ''}`}
                style={{
                  fontWeight: 600, color: linkColor(href),
                  textDecoration: 'none', transition: 'color 0.25s',
                }}>
                {label}
              </Link>
            ))}
            <ThemeToggle theme={theme} toggle={toggle} />
          </nav>

          {/* Mobile row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="nav-mobile">
            <ThemeToggle theme={theme} toggle={toggle} />
            <button
              onClick={() => setOpen(v => !v)} aria-label="Menu"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column',
                gap: '5px', alignItems: 'flex-end', justifyContent: 'center',
                width: '32px', height: '32px', padding: '2px',
              }}
            >
              <span style={{ display: 'block', height: '1px', background: 'var(--ink)', width: '20px', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translateY(6px)' : 'none' }} />
              <span style={{ display: 'block', height: '1px', background: 'var(--ink)', width: '12px', transition: 'all 0.3s', opacity: open ? 0 : 1 }} />
              <span style={{ display: 'block', height: '1px', background: 'var(--ink)', width: '16px', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              background: 'color-mix(in srgb, var(--bg) 97%, transparent)',
              backdropFilter: 'blur(10px)',
              display: 'flex', flexDirection: 'column', paddingTop: '60px',
            }}
          >
            <nav style={{ padding: '36px 28px', display: 'flex', flexDirection: 'column' }}>
              {NAV.map(({ href, label }, i) => (
                <motion.div key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={href} style={{
                    display: 'block', padding: '14px 0',
                    borderBottom: '1px solid var(--rule)',
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(26px,7vw,38px)', fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: pathname === href ? 'var(--accent)' : 'var(--ink)',
                    textDecoration: 'none', transition: 'color 0.2s',
                  }}>
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div style={{ padding: '0 28px', marginTop: 'auto', paddingBottom: '36px' }}>
              <p className="t-xs" style={{ color: 'var(--muted)' }}>rajeshmm5321@gmail.com</p>
              <p className="t-xs" style={{ color: 'var(--muted)', marginTop: '4px' }}>Bengaluru · Open to opportunities</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop { display: flex !important; }
          .nav-mobile  { display: none !important; }
        }
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
