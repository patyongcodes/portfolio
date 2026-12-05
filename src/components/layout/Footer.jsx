import { useState, useEffect } from 'react';
import { smoothScrollToSection } from '../../utils/smoothScroll';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'About me', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Journey', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [time, setTime] = useState('');
  const [views, setViews] = useState(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
          timeZone: 'Asia/Manila',
        }) + ' PHT'
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchVisitorCount = async () => {
      try {
        const response = await fetch(
          'https://api.visitorbadge.io/api/visitors?path=codebypat-portfolio&countOnly=true'
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const rawData = await response.text();
        const parsedCount = parseInt(rawData.replace(/,/g, ''), 10);
        setViews(!isNaN(parsedCount) ? parsedCount : 120);
      } catch {
        setViews(120);
      }
    };

    fetchVisitorCount();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    const elements = document.querySelectorAll('.site-footer .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSmoothNav = (e, selector) => {
    e.preventDefault();
    smoothScrollToSection(selector);
  };

  return (
    <footer className="site-footer">
      {/* SUBTLE HERO AMBIENT GLOW */}
      <div className="footer-ambient" aria-hidden="true">
        <div className="footer-glow footer-glow-left" />
        <div className="footer-glow footer-glow-right" />
      </div>

      <div className="footer-shell">
        <div className="footer-container">
          {/* 1. BRAND & BACK TO TOP */}
          <div className="footer-col footer-col-brand reveal-on-scroll">
            <a
              href="#home"
              className="footer-logo"
              onClick={(e) => handleSmoothNav(e, '#home')}
            >
              &lt;/&gt; codebypat.
            </a>
            <p className="footer-desc">
              Software Developer &amp; AI/ML Engineer turning bold ideas into fast, intelligent products.
            </p>
            <button
              type="button"
              className="footer-top-pill"
              onClick={(e) => handleSmoothNav(e, '#home')}
            >
              <span>Back to top</span>
              <span className="footer-top-circle" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </span>
            </button>
          </div>

          {/* 2. NAVIGATION */}
          <div className="footer-col footer-col-nav reveal-on-scroll">
            <span className="footer-label">Navigation</span>
            <ul className="footer-list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer-link"
                    onClick={(e) => handleSmoothNav(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. SERVICES */}
          <div className="footer-col footer-col-services reveal-on-scroll">
            <span className="footer-label">Services</span>
            <ul className="footer-list">
              <li>AI/ML Systems</li>
              <li>Backend Engineering</li>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>Mobile App Development</li>
            </ul>
          </div>

          {/* 4. LOCATION & LIVE TIME */}
          <div className="footer-col footer-col-contact reveal-on-scroll">
            <span className="footer-label">Location &amp; Contact</span>
            <p className="footer-location">Batangas, Philippines</p>

            <div className="footer-clock-pill" aria-label="Current local time in Philippines">
              <span className="footer-clock-dot" aria-hidden="true" />
              <span>{time || '12:00:00 PM PHT'}</span>
            </div>

            <div className="footer-contact-links">
              <a href="tel:+639484350233" className="footer-link">
                (+63) 948 435 0233
              </a>
              <a href="mailto:patrick.carpio1604@gmail.com" className="footer-link">
                patrick.carpio1604@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: COPYRIGHT + VIEWS PILL */}
        <div className="footer-bottom-bar reveal-on-scroll">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} codebypat. Designed &amp; engineered by Patrick Carpio.
          </p>

          <div className="footer-views-badge" aria-label="Portfolio total page views">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>{views !== null ? `${views.toLocaleString()} Views` : 'Loading...'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
