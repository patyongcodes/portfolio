import { useState, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { smoothScrollToSection, isSmoothScrolling } from '../../utils/smoothScroll';
import './Header.css';

const NAV_LINKS = [
  { label: 'About me', href: '#home', sectionId: 'home' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Services', href: '#services', sectionId: 'services' },
  { label: 'Journey', href: '#about', sectionId: 'about' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function Header() {
  const themeTransitionTimer = useRef(null);
  const viewTransitionRef = useRef(null);
  const lastScrollY = useRef(0);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(true);
  const [isHoverNearTop, setIsHoverNearTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const [theme, setTheme] = useState(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return getSystemTheme();
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Keep in sync with OS scheme changes (when unpinned) and cross-tab storage updates
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (e) => {
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') return;
      } catch {
        // Ignore
      }
      setTheme(e.matches ? 'dark' : 'light');
    };

    const handleStorage = (e) => {
      if (e.key !== 'theme') return;
      const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : getSystemTheme();
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) {
        meta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
      }
      setTheme(next);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const systemTheme = getSystemTheme();
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="color-scheme"]');

    const persistPreference = () => {
      try {
        if (nextTheme === systemTheme) {
          localStorage.removeItem('theme');
          if (meta) meta.content = 'light dark';
        } else {
          localStorage.setItem('theme', nextTheme);
          if (meta) meta.content = nextTheme;
        }
      } catch {
        if (meta) meta.content = nextTheme;
      }
    };

    const applyTheme = () => {
      persistPreference();
      root.setAttribute('data-theme', nextTheme);
      root.classList.toggle('dark', nextTheme === 'dark');
      flushSync(() => setTheme(nextTheme));
    };

    const canUseViewTransition =
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (canUseViewTransition) {
      root.classList.add('theme-vt');
      const transition = document.startViewTransition(applyTheme);
      viewTransitionRef.current = transition;
      transition.finished
        .catch(() => {})
        .finally(() => {
          if (viewTransitionRef.current === transition) {
            root.classList.remove('theme-vt');
          }
        });
      return;
    }

    root.classList.add('theme-switching');
    window.clearTimeout(themeTransitionTimer.current);
    themeTransitionTimer.current = window.setTimeout(() => {
      root.classList.remove('theme-switching');
    }, 320);

    applyTheme();
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrolled = currentY > 64;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      if (Math.abs(currentY - lastScrollY.current) > 6) {
        const goingUp = currentY < lastScrollY.current || currentY <= 80;
        setIsScrollingUp((prev) => (prev !== goingUp ? goingUp : prev));
        lastScrollY.current = currentY;
      }

      // Update active pill based on scroll position (locked during programmatic glide)
      if (!isSmoothScrolling()) {
        const atBottom =
          window.innerHeight + currentY >= document.documentElement.scrollHeight - 48;
        if (atBottom) {
          const lastSection = NAV_LINKS[NAV_LINKS.length - 1].sectionId;
          setActiveSection((prev) => (prev !== lastSection ? lastSection : prev));
        } else {
          const probeY = currentY + window.innerHeight * 0.3;
          let currentSection = 'home';
          for (const link of NAV_LINKS) {
            const el = document.getElementById(link.sectionId);
            if (el && el.offsetTop <= probeY) {
              currentSection = link.sectionId;
            }
          }
          setActiveSection((prev) => (prev !== currentSection ? currentSection : prev));
        }
      }
    };

    const handleMouseMove = (e) => {
      const nearTop = e.clientY <= 84;
      setIsHoverNearTop((prev) => (prev !== nearTop ? nearTop : prev));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const cleanId = targetId.replace('#', '');
    setActiveSection(cleanId);
    smoothScrollToSection(targetId);
  };

  const isHeaderVisible = !isScrolled || isScrollingUp || isHoverNearTop || isMenuOpen;

  return (
    <header
      className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${!isHeaderVisible ? 'header-hidden' : ''}`}
    >
      <div className="header-inner">
        {/* LEFT: BRAND WORDMARK */}
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <span className="logo-text">&lt;/&gt; codebypat.</span>
        </a>

        {/* CENTER: CAPSULE PILL NAV */}
        <nav className={`nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <div className="nav-pill-shell">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* RIGHT: THEME TOGGLE & COLLABORATE PILL CTA */}
        <div className="header-actions">
          <button
            className={`theme-toggle ${theme === 'dark' ? 'is-dark' : ''}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span className="toggle-sun" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            </span>
            <span className="toggle-moon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
              </svg>
            </span>
          </button>

          <a
            href="#contact"
            className="header-collab-btn"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            <span>Let&apos;s Collaborate</span>
            <span className="header-collab-icon" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </a>

          <button
            className={`menu-toggle ${isMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
