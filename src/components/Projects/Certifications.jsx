import { useState, useEffect, useRef } from 'react';
import certChampion from '../../assets/images/cert-aideathon-champion.jpg';
import certInnovation from '../../assets/images/cert-aideathon-innovation.jpg';
import certAiEngineer from '../../assets/images/cert-datacamp-ai-engineer.png';
import certAiFundamentals from '../../assets/images/cert-datacamp-ai-fundamentals.png';
import cert1 from '../../assets/images/cert1.png';
import cert3 from '../../assets/images/cert3.png';

const CERTIFICATIONS_DATA = [
  {
    id: 'aideathon-champion',
    date: 'Dec 2026',
    title: 'Champion: Tech Connect SYNC AIdeathon',
    issuer: 'BatStateU - TNEU',
    award: 'Grand Champion',
    skills: ['AI Hackathon', 'LearnShift Platform', 'UI/UX & QA'],
    image: certChampion,
  },
  {
    id: 'aideathon-best-ai',
    date: 'Dec 2026',
    title: 'Best AI Innovation: SYNC AIdeathon',
    issuer: 'BatStateU - TNEU',
    award: 'Special Award',
    skills: ['Applied AI', 'Bilingual AI Tutor', 'Adaptive EdTech'],
    image: certInnovation,
  },
  {
    id: 'datacamp-ai-engineer',
    date: 'Dec 2026',
    title: 'AI Engineer for Developers Associate',
    issuer: 'DataCamp',
    skills: ['AI Engineering', 'LLM Integration', 'Developer AI'],
    image: certAiEngineer,
  },
  {
    id: 'datacamp-ai-fundamentals',
    date: 'Dec 2026',
    title: 'AI Fundamentals',
    issuer: 'DataCamp',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Generative AI'],
    image: certAiFundamentals,
  },
  {
    id: 'ccna-intro-networks',
    date: 'Dec 2025',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    institution: 'Batangas State University',
    skills: ['Network Architecture', 'TCP/IP & Routing', 'IPv4 / IPv6'],
    image: cert3,
  },
  {
    id: 'html-fundamentals',
    date: 'Aug 2026',
    title: 'HTML Fundamentals',
    issuer: 'CodeCred',
    score: '92% Score',
    skills: ['HTML5', 'Semantic Markup', 'Accessible Forms'],
    verifyUrl: 'https://codecred.dev/verify/4b3c1476-13a1-461d-97de-88d801782a8d',
    image: cert1,
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedCert(null);
    };

    dialog.addEventListener('close', handleClose);

    let cleanupLightDismiss = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        if (e.target !== dialog) {
          pressedOutside = false;
          return;
        }
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupLightDismiss) cleanupLightDismiss();
    };
  }, []);

  return (
    <div className="certifications-section">
      <div className="certifications-header reveal-on-scroll">
        <h2 className="certifications-main-title">Certifications</h2>
        <p className="certifications-subtitle">
          Hackathon recognitions and verified technical credentials in AI innovation, networking, and modern web engineering.
        </p>
      </div>

      <div className="certifications-grid">
        {CERTIFICATIONS_DATA.map((cert) => (
          <article
            key={cert.id}
            className="cert-card reveal-on-scroll"
            onClick={() => setSelectedCert(cert)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedCert(cert);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
          >
            {/* SOFT SHOWCASE STAGE WITH FRAMED CERTIFICATE */}
            <div className="cert-card-stage">
              <div className="cert-frame">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate awarded to Patrick Carpio`}
                  className="cert-frame-img"
                />
              </div>
            </div>

            {/* CLEAN EDITORIAL FOOTER */}
            <div className="cert-card-body">
              <div className="cert-meta-row">
                <span className="cert-issuer-pill">{cert.issuer}</span>
                <span className="cert-date-chip">{cert.date}</span>
                {cert.award && <span className="cert-award-chip">{cert.award}</span>}
              </div>

              <div className="cert-title-row">
                <h3 className="cert-item-title">{cert.title}</h3>
                <span className="cert-expand-hint" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </div>

              <div className="cert-skills-row">
                {cert.skills.map((skill) => (
                  <span key={skill} className="cert-skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* HERO-THEMED CERTIFICATE VIEWER DIALOG */}
      <dialog
        ref={dialogRef}
        className="cert-dialog"
        closedby="any"
        aria-labelledby="cert-dialog-title"
      >
        {selectedCert && (
          <div className="cert-dialog-panel">
            <header className="cert-dialog-header">
              <div className="cert-dialog-glow" aria-hidden="true" />

              <div className="cert-dialog-meta">
                <div className="cert-meta-row">
                  <span className="cert-issuer-pill">{selectedCert.issuer}</span>
                  <span className="cert-date-chip">{selectedCert.date}</span>
                  {selectedCert.award && (
                    <span className="cert-award-chip">{selectedCert.award}</span>
                  )}
                  {selectedCert.score && (
                    <span className="cert-score-chip">{selectedCert.score}</span>
                  )}
                </div>
                <h1 id="cert-dialog-title" className="cert-dialog-title">
                  {selectedCert.title}
                </h1>
              </div>

              <button
                type="button"
                className="cert-dialog-close"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                autoFocus
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </header>

            <div className="cert-dialog-body">
              <div className="cert-dialog-stage">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} full certificate`}
                  className="cert-dialog-img"
                />
              </div>

              <div className="cert-dialog-footer">
                <div className="cert-skills-row">
                  {selectedCert.skills.map((skill) => (
                    <span key={skill} className="cert-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>

                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-btn"
                  >
                    <span>Verify Credential</span>
                    <span className="cert-verify-circle" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
