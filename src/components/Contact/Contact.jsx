import { useEffect, useRef } from 'react';
import resumePdf from '../../assets/resume.pdf';
import './Contact.css';

const EMAIL_ADDRESS = 'patrick.carpio1604@gmail.com';
const PHONE_DISPLAY = '(+63) 948 435 0233';

let lastCopyStatusMessage = '';

export default function Contact() {
  const sectionRef = useRef(null);
  const copyBtnRef = useRef(null);
  const copyTimerRef = useRef(null);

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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.contact .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Modern Web Guidance copy-button implementation (Invoker Commands + click fallback)
  useEffect(() => {
    const btn = copyBtnRef.current;
    if (!btn) return undefined;

    const legacyCopy = (text) => {
      const previousFocus = document.activeElement;
      const field = Object.assign(document.createElement('textarea'), { value: text });
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
      document.body.append(field);
      field.select();
      try {
        return document.execCommand('copy');
      } finally {
        field.remove();
        previousFocus?.focus({ preventScroll: true });
      }
    };

    const reportStatus = (button, ok) => {
      const tip = button.nextElementSibling;
      clearTimeout(copyTimerRef.current);
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');

      let message = ok ? 'Copied' : 'Copy failed';
      if (message === lastCopyStatusMessage) message += '\u00A0';
      lastCopyStatusMessage = message;

      if (tip) tip.textContent = '';
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
      if (tip) {
        requestAnimationFrame(() => {
          tip.textContent = message;
        });
      }

      copyTimerRef.current = setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
      }, 2000);
    };

    const performCopy = async (button, target) => {
      const text = target?.innerText?.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        reportStatus(button, true);
      } catch {
        const ok = legacyCopy(text);
        reportStatus(button, ok);
      }
    };

    if ('CommandEvent' in window) {
      const onCommand = (event) => {
        if (event.source === btn && event.command === '--copy') {
          performCopy(event.source, event.target);
        }
      };
      document.addEventListener('command', onCommand, true);
      return () => {
        clearTimeout(copyTimerRef.current);
        document.removeEventListener('command', onCommand, true);
      };
    }

    const onClick = (event) => {
      if (event.defaultPrevented) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (target) performCopy(btn, target);
    };

    btn.addEventListener('click', onClick);
    return () => {
      clearTimeout(copyTimerRef.current);
      btn.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef} aria-labelledby="contact-heading">
      {/* AMBIENT HERO-MATCHED GLOW BACKDROP */}
      <div className="contact-ambient" aria-hidden="true">
        <div className="contact-glow contact-glow-left" />
        <div className="contact-glow contact-glow-right" />
      </div>

      <div className="contact-wrapper">
        {/* LEFT COLUMN: AVAILABILITY, DISPLAY HEADING & COPY */}
        <div className="contact-left reveal-on-scroll">
          <div className="availability-pill">
            <span className="indicator-dot-wrapper" aria-hidden="true">
              <span className="indicator-dot-pulse" />
              <span className="indicator-dot" />
            </span>
            <span>Available for freelance &amp; full-time roles</span>
          </div>

          <h2 className="contact-title" id="contact-heading">
            Got a bold idea?
            <br />
            Let&apos;s bring it to life.
          </h2>

          <p className="contact-subtitle">
            Whether you&apos;re launching an AI-powered product, scaling a web or mobile platform,
            or hiring an engineer for your team, reach out directly below and I&apos;ll get back to
            you within 24 hours.
          </p>

          {/* SOCIAL PILLS */}
          <div className="contact-socials-group">
            <span className="contact-socials-label">Connect</span>
            <div className="contact-social-pills">
              <a
                href="https://github.com/patyongcodes"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                aria-label="Patrick Carpio on GitHub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/patrick-carpio-b71227430"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                aria-label="Patrick Carpio on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003zM7.12 20.452H3.558V9h3.562v11.452zM5.339 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zm15.113 13.019h-3.555v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/pty.ng?igsi=b3c0MzNuZHh6cG5l"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                aria-label="Patrick Carpio on Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HERO-STYLED ACTION CARDS */}
        <div className="contact-right">
          <div className="action-list">
            {/* EMAIL CARD WITH COPY HELPER */}
            <div className="contact-action-card reveal-on-scroll" style={{ transitionDelay: '0.06s' }}>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-card-link">
                <span className="btn-label">Direct Email</span>
                <span className="btn-value" id="contact-email-value">
                  {EMAIL_ADDRESS}
                </span>
              </a>

              <div className="contact-email-actions">
                <span className="copy-context">
                  <button
                    ref={copyBtnRef}
                    type="button"
                    className="copy-email-btn"
                    {...{ command: '--copy', commandfor: 'contact-email-value' }}
                    aria-label="Copy email address"
                  >
                    <svg className="icon-copy" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <svg className="icon-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                  <span className="copy-tip" role="status" />
                </span>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="action-circle-badge"
                  aria-label="Compose email to Patrick Carpio"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
            </div>

            {/* PHONE ACTION */}
            <a
              href="tel:+639484350233"
              className="contact-action-card reveal-on-scroll"
              style={{ transitionDelay: '0.12s' }}
            >
              <div className="btn-content">
                <span className="btn-label">Phone / WhatsApp</span>
                <span className="btn-value">{PHONE_DISPLAY}</span>
              </div>
              <span className="action-circle-badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>

            {/* VIEW RESUME ACTION */}
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-action-card reveal-on-scroll"
              style={{ transitionDelay: '0.18s' }}
            >
              <div className="btn-content">
                <span className="btn-label">Curriculum Vitae</span>
                <span className="btn-value">View Resume in Browser</span>
              </div>
              <span className="action-circle-badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>

            {/* DOWNLOAD RESUME PRIMARY HERO PILL CARD */}
            <a
              href={resumePdf}
              download="Patrick_Carpio_Resume.pdf"
              className="contact-action-card is-primary reveal-on-scroll"
              style={{ transitionDelay: '0.24s' }}
            >
              <div className="btn-content">
                <span className="btn-label">PDF Copy</span>
                <span className="btn-value">Download Full Resume</span>
              </div>
              <span className="action-circle-badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
