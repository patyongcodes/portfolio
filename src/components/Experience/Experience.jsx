import { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_ITEMS } from '../../data/experience';
import './Experience.css';

function TrophyIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function CameraSlotIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <circle cx="8.5" cy="10" r="1.5" />
      <path d="m21 15-4.5-4.5L9 18" />
    </svg>
  );
}

export default function Experience() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const dialogRef = useRef(null);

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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    const elements = document.querySelectorAll('.experience .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxPhoto) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxPhoto]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setLightboxPhoto(null);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  return (
    <section className="experience" id="experience" aria-labelledby="experience-heading">
      {/* AMBIENT HERO-MATCHED GLOW BACKDROP */}
      <div className="experience-ambient" aria-hidden="true">
        <div className="experience-glow experience-glow-left" />
        <div className="experience-glow experience-glow-right" />
      </div>

      <div className="experience-shell">
        <header className="experience-header reveal-on-scroll">
          <h2 className="experience-title" id="experience-heading">
            Experience &amp; hackathons
          </h2>
          <p className="experience-subtitle">
            Competitions, engineering roles, and real-world builds where I ship under pressure and collaborate across teams.
          </p>
        </header>

        {/* EDITORIAL TIMELINE */}
        <div className="experience-timeline">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="experience-entry reveal-on-scroll"
              style={{ '--pop-delay': `${idx * 80}ms` }}
            >
              {/* LEFT RAIL: PERIOD & CATEGORY */}
              <div className="experience-rail">
                <span className="experience-period">{item.period}</span>
                <span className="experience-category-pill">{item.category}</span>
              </div>

              {/* TIMELINE NODE & SPINE */}
              <div className="experience-spine" aria-hidden="true">
                <span className="experience-node" />
              </div>

              {/* RIGHT CONTENT & PHOTO SLOTS */}
              <div className="experience-body">
                <div className="experience-top-row">
                  <div className="experience-heading-group">
                    <h3 className="experience-item-title">{item.title}</h3>
                    <p className="experience-org">
                      <span>{item.role}</span>
                      <span className="experience-dot" aria-hidden="true">&bull;</span>
                      <span>{item.organization}</span>
                    </p>
                  </div>
                  <div className="experience-badges-group">
                    {Array.isArray(item.awards) && item.awards.length > 0 ? (
                      item.awards.map((award) => (
                        <span key={award} className="experience-award-badge">
                          <TrophyIcon />
                          <span>{award}</span>
                        </span>
                      ))
                    ) : (
                      item.badge && <span className="experience-badge">{item.badge}</span>
                    )}
                  </div>
                </div>

                <p className="experience-desc">{item.description}</p>

                {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                  <ul className="experience-tags" aria-label={`${item.title} key technologies`}>
                    {item.highlights.map((tag) => (
                      <li key={tag} className="experience-tag-pill">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                {/* DEDICATED EVENT / PROOF PHOTO SLOTS */}
                {Array.isArray(item.photoSlots) && item.photoSlots.length > 0 && (
                  <div className="experience-photos-grid">
                    {item.photoSlots.map((slot, slotIdx) =>
                      slot.src ? (
                        <button
                          key={slot.id}
                          type="button"
                          className="experience-photo-frame has-image reveal-on-scroll"
                          style={{ '--pop-delay': `${slotIdx * 90 + 80}ms` }}
                          onClick={() => setLightboxPhoto({ src: slot.src, label: slot.label, title: item.title })}
                          aria-label={`View ${slot.label} for ${item.title}`}
                        >
                          <img
                            src={slot.src}
                            alt={slot.label}
                            loading="lazy"
                            decoding="async"
                            style={slot.objectPosition ? { objectPosition: slot.objectPosition } : undefined}
                          />
                          <span className="experience-photo-caption">{slot.label}</span>
                        </button>
                      ) : (
                        <div key={slot.id} className="experience-photo-frame is-placeholder">
                          <div className="photo-slot-inner">
                            <span className="photo-slot-icon">
                              <CameraSlotIcon />
                            </span>
                            <span className="photo-slot-title">{slot.label}</span>
                            <span className="photo-slot-hint">Photo slot ready</span>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PHOTO LIGHTBOX DIALOG (ACTIVE ONCE REAL PHOTOS ARE ADDED) */}
      <dialog
        ref={dialogRef}
        className="experience-photo-dialog"
        closedby="any"
        aria-label={lightboxPhoto ? `${lightboxPhoto.title} - ${lightboxPhoto.label}` : 'Event photo'}
      >
        {lightboxPhoto && (
          <div className="exp-lightbox-panel">
            <header className="exp-lightbox-header">
              <div>
                <strong>{lightboxPhoto.title}</strong>
                <span>{lightboxPhoto.label}</span>
              </div>
              <button
                type="button"
                className="exp-lightbox-close"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                autoFocus
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </header>
            <div className="exp-lightbox-body">
              <img src={lightboxPhoto.src} alt={lightboxPhoto.label} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
