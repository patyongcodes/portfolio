import { useEffect, useState } from 'react';
import ServiceModal from './ServiceModal';
import './Services.css';

const SERVICES_LIST = [
  {
    number: '01',
    badge: 'Flagship Specialty',
    title: 'AI/ML Systems',
    description:
      'Turn raw data and repetitive workflows into an unfair product advantage. I architect custom machine learning models, LLM pipelines, OCR/vision modules, and guardrailed AI agents that automate decisions and scale cleanly.',
    deliverables: ['PyTorch & XGBoost', 'LLM & NLP Pipelines', 'On-Device / Edge ML', 'Smart Automation'],
    icon: 'ai',
    featured: true,
  },
  {
    number: '02',
    badge: 'Scalable Core',
    title: 'Backend Engineering',
    description:
      'Rock-solid APIs, database schemas, and multi-tenant server logic built for speed and security. From Row-Level Security isolation to real-time webhooks and background jobs, your infrastructure stays fast under load.',
    deliverables: ['Python & FastAPI', 'Node.js & Express', 'PostgreSQL & Supabase', 'REST APIs & Auth'],
    icon: 'backend',
    featured: true,
  },
  {
    number: '03',
    badge: 'Product & Brand',
    title: 'UI/UX Design',
    description:
      'Clean, conversion-focused interfaces and interactive Figma prototypes that make complex software feel effortless and trustworthy from the very first click.',
    deliverables: ['Figma Design Systems', 'Interactive Prototypes', 'User Flows'],
    icon: 'uiux',
  },
  {
    number: '04',
    badge: 'Full-Stack SaaS',
    title: 'Web Development',
    description:
      'High-performing web apps, SaaS dashboards, and landing platforms engineered with React and Next.js for instant responsiveness, SEO, and smooth motion.',
    deliverables: ['React & Next.js', 'Multi-Tenant SaaS', 'Responsive UI'],
    icon: 'web',
  },
  {
    number: '05',
    badge: 'iOS & Android Ready',
    title: 'Mobile App Development',
    description:
      'Polished cross-platform Flutter applications with 60fps native feel, offline-first local storage, hardware/BLE sensor integration, and smart push reminders.',
    deliverables: ['Flutter & Dart', 'Offline-First SQLite', 'BLE & IoT Sync'],
    icon: 'mobile',
  },
];

function ServiceIcon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'ai') {
    return (
      <svg {...common}>
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }

  if (name === 'backend') {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
      </svg>
    );
  }

  if (name === 'uiux') {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    );
  }

  if (name === 'web') {
    return (
      <svg {...common}>
        <rect x="2.5" y="4" width="19" height="16" rx="3" />
        <path d="M8.75 9.75 6.5 12l2.25 2.25" />
        <path d="M15.25 9.75 17.5 12l-2.25 2.25" />
        <path d="m13 9.25-2 5.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10 5.5h4m-2 13h.01" />
    </svg>
  );
}

export default function Services() {
  const [quotedService, setQuotedService] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll('.services .reveal-on-scroll');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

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

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      {/* AMBIENT HERO-MATCHED GLOW BACKDROP */}
      <div className="services-ambient" aria-hidden="true">
        <div className="services-glow services-glow-left" />
        <div className="services-glow services-glow-right" />
      </div>

      <div className="services-content">
        <header className="services-header reveal-on-scroll">
          <h2 className="services-heading" id="services-heading">
            Services built to ship &amp; scale
          </h2>
          <p className="services-description">
            From custom AI models and resilient backends to sleek web and mobile interfaces, I partner with founders and teams to turn ambitious ideas into production-ready software.
          </p>
        </header>

        {/* 6-COLUMN BENTO GRID (2 FLAGSHIP TOP + 3 CORE BOTTOM) */}
        <div className="services-bento-grid">
          {SERVICES_LIST.map((service, index) => (
            <article
              key={service.title}
              className={`service-bento-card reveal-on-scroll ${service.featured ? 'is-featured' : ''}`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              {service.featured && <div className="service-card-aura" aria-hidden="true" />}

              <div className="service-card-top">
                <div className="service-icon-box">
                  <ServiceIcon name={service.icon} />
                </div>
                <div className="service-meta-group">
                  <span className="service-badge-pill">{service.badge}</span>
                  <span className="service-index">{service.number}</span>
                </div>
              </div>

              <div className="service-card-copy">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-text">{service.description}</p>
              </div>

              <ul className="service-deliverables" aria-label={`${service.title} capabilities`}>
                {service.deliverables.map((item) => (
                  <li key={item} className="service-deliverable-pill">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="service-card-footer">
                <button
                  type="button"
                  className="service-quote-cta"
                  onClick={() => setQuotedService(service.title)}
                  aria-label={`Request a quote for ${service.title}`}
                >
                  <span>Request a Quote</span>
                  <span className="service-quote-circle" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CLIENT CONVERSION CALLOUT BANNER */}
        <div className="services-collab-banner reveal-on-scroll">
          <div className="services-collab-glow" aria-hidden="true" />
          <div className="services-collab-copy">
            <h3>Need an end-to-end build combining AI, backend, and UI?</h3>
            <p>
              Share your scope or idea and get a clear technical plan and custom quote within 24 hours.
            </p>
          </div>
          <button
            type="button"
            className="services-collab-btn"
            onClick={() => setQuotedService('End-to-End Custom Build')}
          >
            <span>Start a Project</span>
            <span className="services-collab-circle" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <ServiceModal
        isOpen={quotedService !== null}
        onClose={() => setQuotedService(null)}
        serviceName={quotedService || 'General Inquiry'}
      />
    </section>
  );
}
