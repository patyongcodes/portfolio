import { useEffect } from 'react';
import pogiImg from '../../assets/images/pogi.png';
import './About.css';

const EDUCATION_LIST = [
  {
    degree: 'Bachelor of Science in Computer Engineering',
    badge: 'Major in AI',
    institution: 'Batangas State University - TNEU Alangilan',
    details:
      'Specialized in Software Engineering and Artificial Intelligence systems, combining embedded IoT hardware, machine learning, and full-stack product development.',
  },
  {
    degree: 'Science, Technology, Engineering & Mathematics',
    badge: 'With High Honors',
    institution: 'Laiya Integrated National High School',
    details:
      'Graduated with High Honors and built the analytical foundation that sparked my journey into software engineering.',
  },
];

const PERSONAL_INTERESTS = [
  {
    title: 'Pixel Photography',
    description: 'Capturing streetscapes, coastal light, landscapes, and my cats on a Google Pixel.',
    tag: 'Visuals',
  },
  {
    title: 'Fitness & Outdoor Trails',
    description: 'Staying sharp and grounded through weekend swims, trail runs, and strength training.',
    tag: 'Lifestyle',
  },
  {
    title: 'Part-Time Barista',
    description: 'Dialing in espresso shots and experimenting with clean pour-over coffee ratios.',
    tag: 'Craft',
  },
  {
    title: 'Sports & Strategy',
    description: 'Unwinding over chess matches, pickup basketball, and sepak takraw with friends.',
    tag: 'Active',
  },
];

export default function About() {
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

    const elements = document.querySelectorAll('.about .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      {/* AMBIENT HERO-MATCHED GLOW BACKDROP */}
      <div className="about-ambient" aria-hidden="true">
        <div className="about-glow about-glow-left" />
        <div className="about-glow about-glow-right" />
      </div>

      <div className="about-container">
        {/* SECTION HEADER */}
        <header className="about-section-header reveal-on-scroll">
          <h2 className="about-heading" id="about-heading">
            About me
          </h2>
          <p className="about-subtitle">
            The engineer, background, and everyday curiosity behind the code.
          </p>
        </header>

        {/* 1. OPEN EDITORIAL BIO & PORTRAIT */}
        <div className="about-intro-split">
          <div className="about-portrait-col reveal-on-scroll" style={{ '--pop-delay': '40ms' }}>
            <div className="about-profile-frame">
              <img
                src={pogiImg}
                alt="Patrick Carpio"
                className="about-profile-img"
                loading="lazy"
              />
            </div>
            <div className="about-identity-meta">
              <span className="about-identity-name">Patrick B. Carpio</span>
              <span className="about-identity-loc">Batangas, Philippines &bull; GMT+8</span>
            </div>
          </div>

          <div className="about-narrative-col reveal-on-scroll" style={{ '--pop-delay': '120ms' }}>
            <p className="about-lead">
              I&apos;m a Software Developer and AI/ML Engineer focused on bridging intelligent
              backend systems with clean, human-centered interfaces.
            </p>
            <p className="about-bio">
              From training predictive machine learning pipelines and wiring dual-ESP32 wearable
              sensors to shipping multi-tenant web platforms and Flutter mobile apps, I care deeply
              about building software that feels effortless on the surface and rock-solid underneath.
              I approach every build with curiosity, discipline, and clear communication.
            </p>
          </div>
        </div>

        <hr className="about-rule" />

        {/* 2. EDITORIAL SPLIT: EDUCATION */}
        <div className="about-editorial-row">
          <div className="about-row-index reveal-on-scroll">
            <h3 className="about-subheading">Education</h3>
            <p className="about-row-note">
              Academic foundation in computer engineering and applied AI.
            </p>
          </div>

          <div className="about-row-content">
            {EDUCATION_LIST.map((edu, idx) => (
              <div
                key={edu.degree}
                className="education-entry reveal-on-scroll"
                style={{ '--pop-delay': `${idx * 85 + 60}ms` }}
              >
                <div className="education-top-line">
                  <h4 className="education-degree">{edu.degree}</h4>
                  <span className="about-pill">{edu.badge}</span>
                </div>
                <p className="education-school">{edu.institution}</p>
                <p className="education-details">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        <hr className="about-rule" />

        {/* 3. EDITORIAL SPLIT: OUTSIDE THE IDE (PURE HAIRLINE LIST, NO BENTO) */}
        <div className="about-editorial-row">
          <div className="about-row-index reveal-on-scroll">
            <h3 className="about-subheading">Outside the IDE</h3>
            <p className="about-row-note">
              What keeps me inspired, active, and grounded away from code.
            </p>
          </div>

          <div className="about-row-content">
            <ul className="interests-editorial-list">
              {PERSONAL_INTERESTS.map((interest, idx) => (
                <li
                  key={interest.title}
                  className="interest-line-item reveal-on-scroll"
                  style={{ '--pop-delay': `${idx * 70 + 50}ms` }}
                >
                  <div className="interest-line-header">
                    <h4 className="interest-title">{interest.title}</h4>
                    <span className="about-pill soft">{interest.tag}</span>
                  </div>
                  <p className="interest-desc">{interest.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
