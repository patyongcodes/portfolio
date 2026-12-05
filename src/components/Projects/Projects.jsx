import { useState, useEffect, useRef } from 'react';
import ProjectModal from './ProjectModal';
import TechMarquee from './TechMarquee';
import Certifications from './Certifications';
import './Projects.css';

import learnshiftIcon from '../../assets/images/learnshift-icon.webp';
import learnshiftAppImg from '../../assets/images/learnshift-app.png';
import learnshiftWebImg from '../../assets/images/learnshift-web.png';
import sentryIcon from '../../assets/images/sentry-icon.png';
import sentryAppImg from '../../assets/images/sentry-app.png';
import notiqIcon from '../../assets/images/notiq.png';
import notiqAppImg from '../../assets/images/notiq-app.png';
import smartfitIcon from '../../assets/images/smartfit.png';
import smartfitScreens from '../../assets/images/project2.png';

const PROJECT_LIST = [
  {
    id: 'learnshift',
    brandName: 'LearnShift',
    title: 'LearnShift',
    category: 'AI & Mobile',
    role: 'Full-Stack, Native & AI Engineer',
    status: 'Deployed',
    description:
      'An offline-first mobile and web platform that detects passive doomscrolling on budget smartphones and transforms those moments into 45-second adaptive, bilingual micro-lessons across Students, Guardians, and Teachers.',
    icon: learnshiftIcon,
    screenshot: learnshiftAppImg,
    previewType: 'learnshift-mobile',
    techTags: ['React Native / Expo', 'Kotlin Sentinel', 'PostgreSQL 17 RLS', 'Gemini AI Tutor', 'TypeScript'],
  },
  {
    id: 'learnshift-web',
    brandName: 'LearnShift Web',
    title: 'LearnShift Website',
    category: 'Web',
    role: 'Frontend & Motion Engineer',
    status: 'Deployed',
    description:
      'Standalone bilingual (English & Filipino) product website for LearnShift featuring an interactive browser doomscroll demo, Isla showcase, and dedicated walkthroughs for students, parents, and teachers.',
    icon: learnshiftIcon,
    screenshot: learnshiftWebImg,
    previewType: 'learnshift-web',
    techTags: ['React 19', 'Vite 8', 'React Router 7', 'Motion 14', 'Lenis'],
  },
  {
    id: 'sentry',
    brandName: 'SENTRY',
    title: 'SENTRY: AI Campus Parking & Access',
    category: 'AI & Backend',
    role: 'Backend, Database & Security Lead',
    status: 'Deployed',
    description:
      'A campus gate-access and live lot-occupancy platform powered by FastAPI, PostgreSQL 17, WebSockets, and Flutter that correlates plate, face, RFID, and camera events backed by 7,596+ passing tests.',
    icon: sentryIcon,
    screenshot: sentryAppImg,
    previewType: 'sentry-mobile',
    techTags: ['Python 3.12', 'FastAPI', 'PostgreSQL 17', 'WebSockets', 'Flutter', 'pytest'],
  },
  {
    id: 'notiq',
    brandName: 'Notiq',
    title: 'Notiq',
    category: 'AI & Mobile',
    role: 'Full-Stack & AI Developer',
    status: 'Deployed',
    description:
      'An AI-powered Android study companion built with Flutter and Google ML Kit that turns scanned notes and PDFs into exam reviewers, active-recall flashcards, and quizzes.',
    icon: notiqIcon,
    screenshot: notiqAppImg,
    previewType: 'notiq-ui',
    techTags: ['Flutter', 'Dart', 'ML Kit OCR', 'Llama 3.3', 'SQLite'],
  },
  {
    id: 'smartfit',
    brandName: 'SmartFit',
    title: 'SmartFit',
    category: 'AI & Mobile',
    role: 'Lead IoT & AI Developer',
    status: 'Ongoing',
    description:
      'A dual-ESP32 wearable IoT fitness assistant streaming real-time IMU posture, rep-velocity, and heart-rate telemetry over BLE to an on-device Flutter AI coach.',
    icon: smartfitIcon,
    previewImage: smartfitScreens,
    previewType: 'image',
    techTags: ['Flutter', 'ESP32 BLE', 'Gemini AI', 'MPU6050', 'SQLite'],
  },
  {
    id: 'wisespend',
    brandName: 'Sagip-Kapital',
    title: 'SAGIP-KAPITAL AI',
    category: 'AI & Backend',
    role: 'Lead AI/ML Engineer',
    status: 'Ongoing',
    description:
      'An intelligent capital safeguarding platform combining XGBoost payment prediction, NLP response classification, and local LLMs to automate cooperative loan recovery.',
    previewType: 'sagip-ui',
    techTags: ['Python', 'FastAPI', 'XGBoost', 'Hugging Face', 'PostgreSQL'],
  },
];

const FILTER_TABS = ['All', 'AI & Mobile', 'AI & Backend', 'Web'];

function BrandMark({ project }) {
  if (project.id === 'wisespend') {
    return (
      <span className="showcase-brand-badge badge-sagip" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M7 7h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z" />
          <circle cx="9.5" cy="12.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="12.5" r="1" fill="currentColor" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src={project.icon}
      alt=""
      className={`showcase-brand-icon ${project.id.startsWith('learnshift') ? 'is-pixel' : ''}`}
    />
  );
}

function ProjectPreviewWindow({ project }) {
  if (project.previewType === 'learnshift-web') {
    return (
      <div className="preview-window preview-learnshift-web">
        <div className="preview-web-crop">
          <img
            src={project.screenshot}
            alt={`${project.title} desktop interface preview`}
            className="preview-web-full-img"
          />
        </div>
      </div>
    );
  }

  if (project.previewType === 'learnshift-mobile') {
    return (
      <div className="preview-window preview-iphone-showcase theme-learnshift">
        <div className="preview-showcase-copy" aria-hidden="true">
          <span className="preview-showcase-kicker">Offline-First Mobile App</span>
          <h4 className="preview-showcase-heading">
            Scrolling Better Minutes.
          </h4>
          <p className="preview-showcase-desc">
            Detects passive doomscrolling and turns upward swipes into 45s bilingual micro-lessons.
          </p>
          <div className="preview-feature-checks">
            <span><i>&#10003;</i> 3,000 offline items</span>
            <span><i>&#10003;</i> BKT + Gemini Tutor</span>
            <span><i>&#10003;</i> 3-role RLS privacy</span>
          </div>
        </div>

        <div className="preview-iphone-stage" aria-hidden="true">
          <div className="preview-iphone-backdrop" />
          <div className="preview-iphone-device">
            <span className="preview-pixel-camera" />
            <div className="preview-iphone-screen">
              <img
                src={project.screenshot}
                alt={`${project.title} mobile app screen`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'sentry-mobile') {
    return (
      <div className="preview-window preview-iphone-showcase theme-sentry">
        <div className="preview-showcase-copy" aria-hidden="true">
          <span className="preview-showcase-kicker">AI Campus Security</span>
          <h4 className="preview-showcase-heading">
            Smart Gate &amp;<span> Lot Access.</span>
          </h4>
          <p className="preview-showcase-desc">
            Correlates plate, face, RFID, and camera streams for live B1&ndash;B5 campus parking control.
          </p>
          <div className="preview-feature-checks">
            <span><i>&#10003;</i> FastAPI + PG17</span>
            <span><i>&#10003;</i> Live WebSockets</span>
            <span><i>&#10003;</i> 7,596+ tests passed</span>
          </div>
        </div>

        <div className="preview-iphone-stage" aria-hidden="true">
          <div className="preview-iphone-backdrop" />
          <div className="preview-iphone-device">
            <span className="preview-pixel-camera" />
            <div className="preview-iphone-screen">
              <img
                src={project.screenshot}
                alt={`${project.title} mobile screen`}
              />
            </div>
          </div>
          <div className="preview-floating-toast">
            <span className="toast-check sentry">&#10003;</span>
            <span>Gate Verified</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'notiq-ui') {
    return (
      <div className="preview-window preview-iphone-showcase theme-notiq" aria-hidden="true">
        <div className="preview-showcase-copy">
          <span className="preview-showcase-kicker">AI Study Companion</span>
          <h4 className="preview-showcase-heading">
            Snap Notes into<span> Flashcards.</span>
          </h4>
          <p className="preview-showcase-desc">
            Offline ML Kit OCR and Llama 3.3 transform class notes and PDFs into reviewers &amp; quizzes.
          </p>
          <div className="preview-feature-checks">
            <span><i>&#10003;</i> Offline OCR</span>
            <span><i>&#10003;</i> Active recall</span>
            <span><i>&#10003;</i> Exam alerts</span>
          </div>
        </div>

        <div className="preview-iphone-stage" aria-hidden="true">
          <div className="preview-iphone-backdrop" />
          <div className="preview-iphone-device">
            <span className="preview-pixel-camera" />
            <div className="preview-iphone-screen">
              <img
                src={project.screenshot}
                alt={`${project.title} mobile app screen`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'sagip-ui') {
    return (
      <div className="preview-window preview-sagip-dark" aria-hidden="true">
        <div className="sagip-dark-copy">
          <span className="sagip-kicker">XGBoost + Local LLM</span>
          <h4>Predict &amp; Safeguard<span> Capital.</span></h4>
          <p>Payment probability scoring, NLP intent analysis &amp; staged cooperative reminders.</p>
          <div className="sagip-chips">
            <span>FastAPI</span>
            <span>Hugging Face</span>
          </div>
        </div>
        <div className="sagip-metric-card">
          <small>Recovery Score</small>
          <strong>91.4%</strong>
          <div className="sagip-bar"><span /></div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'image' && project.previewImage) {
    return (
      <div className="preview-window preview-window-light">
        <img
          src={project.previewImage}
          alt={`${project.title} mobile interface preview`}
          className="preview-screenshot-img"
        />
      </div>
    );
  }

  return null;
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const allProjectsDialogRef = useRef(null);
  const fullpageScrollRef = useRef(null);

  const featuredProjects = PROJECT_LIST.slice(0, 3);
  const filteredAllProjects =
    selectedFilter === 'All'
      ? PROJECT_LIST
      : PROJECT_LIST.filter((p) => p.category === selectedFilter);

  useEffect(() => {
    const dialog = allProjectsDialogRef.current;
    if (!dialog) return;

    if (isAllProjectsOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      fullpageScrollRef.current?.scrollTo(0, 0);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isAllProjectsOpen]);

  useEffect(() => {
    const dialog = allProjectsDialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setIsAllProjectsOpen(false);
      setSelectedFilter('All');
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.projects .reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      {/* AMBIENT HERO-MATCHED GLOW BACKDROP */}
      <div className="projects-ambient" aria-hidden="true">
        <div className="projects-glow projects-glow-left" />
        <div className="projects-glow projects-glow-right" />
      </div>

      {/* SHOWCASE HEADER & 3 FEATURED PROJECT BOXES */}
      <div className="projects-showcase-shell">
        <header className="projects-header reveal-on-scroll">
          <h2 className="projects-title" id="projects-heading">
            Selected work
          </h2>
          <p className="projects-subtitle">
            Every project is a unique engineering endeavor. See what I have built and architected so far!
          </p>
        </header>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card reveal-on-scroll"
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${project.title} case study`}
            >
              <div className="project-stage">
                <div className="showcase-brand-header">
                  <BrandMark project={project} />
                  <span className="showcase-brand-title">{project.brandName}</span>
                </div>

                <div className="showcase-frame-wrap">
                  <ProjectPreviewWindow project={project} />
                </div>
              </div>

              <div className="project-card-body">
                <div className="project-card-heading-row">
                  <h3 className="card-title">{project.title}</h3>
                  <span className="card-open-hint" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                </div>
                <p className="card-description">{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* HERO-STYLE PILL BUTTON FOR FULL-PAGE ALL PROJECTS */}
        <div className="view-all-projects-container reveal-on-scroll">
          <button
            type="button"
            className="view-all-projects-btn"
            onClick={() => setIsAllProjectsOpen(true)}
          >
            <span>View All Projects ({PROJECT_LIST.length})</span>
            <span className="view-all-projects-circle" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* TECHNOLOGIES & CERTIFICATIONS SUBSECTIONS */}
      <div className="projects-subsections">
        <TechMarquee />
        <Certifications />
      </div>

      {/* FULL-PAGE ALL PROJECTS ARCHIVE OVERLAY */}
      <dialog
        ref={allProjectsDialogRef}
        className="all-projects-fullpage-dialog"
        aria-labelledby="all-projects-heading"
      >
        <div className="all-projects-fullpage-shell" ref={fullpageScrollRef}>
          {/* AMBIENT HERO GLOW */}
          <div className="all-projects-page-ambient" aria-hidden="true">
            <div className="projects-glow projects-glow-left" />
            <div className="projects-glow projects-glow-right" />
          </div>

          {/* STICKY TOP NAVIGATION BAR */}
          <header className="all-projects-topbar">
            <div className="all-projects-topbar-inner">
              <button
                type="button"
                className="all-projects-back-pill"
                onClick={() => setIsAllProjectsOpen(false)}
                autoFocus
              >
                <span className="all-projects-back-circle" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </span>
                <span>Back to Portfolio</span>
              </button>

              <div className="all-projects-topbar-right">
                <span className="projects-count-badge">{PROJECT_LIST.length} Systems Built</span>
                <button
                  type="button"
                  className="all-projects-close-btn"
                  onClick={() => setIsAllProjectsOpen(false)}
                  aria-label="Close all projects page"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* FULL-PAGE ARCHIVE CONTENT */}
          <div className="all-projects-page-content">
            <div className="all-projects-page-hero">
              <h1 id="all-projects-heading" className="all-projects-page-title">
                All projects &amp; case studies
              </h1>
              <p className="all-projects-page-subtitle">
                Explore every AI/ML system, cross-platform mobile app, backend platform, and web product I&apos;ve designed and engineered.
              </p>

              {/* HERO-STYLE CAPSULE FILTER PILLS */}
              <div className="all-projects-filter-bar" role="tablist" aria-label="Filter projects by category">
                {FILTER_TABS.map((tab) => {
                  const isActive = selectedFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`all-projects-filter-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setSelectedFilter(tab)}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-COLUMN SHOWCASE ARCHIVE GRID */}
            <div className="all-projects-archive-grid">
              {filteredAllProjects.map((project) => (
                <article
                  key={project.id}
                  className="project-card all-projects-grid-card"
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${project.title} case study`}
                >
                  <div className="project-stage">
                    <div className="showcase-brand-header">
                      <BrandMark project={project} />
                      <span className="showcase-brand-title">{project.brandName}</span>
                    </div>

                    <div className="showcase-frame-wrap">
                      <ProjectPreviewWindow project={project} />
                    </div>
                  </div>

                  <div className="project-card-body">
                    <div className="all-projects-meta-top">
                      <span className="all-projects-role-label">{project.role}</span>
                      <span className={`status-pill status-${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </div>

                    <div className="project-card-heading-row">
                      <h2 className="card-title">{project.title}</h2>
                      <span className="card-open-hint" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </div>

                    <p className="card-description">{project.description}</p>

                    <div className="all-projects-item-tech">
                      {project.techTags.slice(0, 4).map((tag) => (
                        <span key={tag} className="all-projects-tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </dialog>

      {/* SINGLE PROJECT CASE STUDY DIALOG (STACKS CLEANLY ABOVE FULL-PAGE ARCHIVE) */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
