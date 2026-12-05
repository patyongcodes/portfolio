import profilePhoto from '../../assets/images/patyong.png';
import learnshiftIcon from '../../assets/images/learnshift-icon.webp';
import sentryIcon from '../../assets/images/sentry-icon.png';
import notiqImage from '../../assets/images/notiq.png';
import pythonImage from '../../assets/images/python.png';
import reactImage from '../../assets/images/react.png';
import flutterImage from '../../assets/images/flutter.png';
import postgresqlImage from '../../assets/images/postgresql.png';
import HeroChat from '../HeroChat/HeroChat';
import { smoothScrollToSection } from '../../utils/smoothScroll';
import './Hero.css';

const PROOF_AVATARS = [
  { src: profilePhoto, label: 'Patrick Carpio' },
  { src: learnshiftIcon, label: 'LearnShift Platform' },
  { src: sentryIcon, label: 'SENTRY Campus AI' },
  { src: notiqImage, label: 'Notiq AI App' },
];

const PyTorchIcon = () => (
  <svg
    className="hero-tech-svg"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 4.38L7.19 9.19a6.8 6.8 0 1 0 9.62 0"
      stroke="#EE4C2C"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="15.35" cy="6.15" r="1.35" fill="#EE4C2C" />
  </svg>
);

const CORE_ECOSYSTEM = [
  { name: 'Python', subtitle: 'AI & Backend', image: pythonImage },
  { name: 'React', subtitle: 'Web Frontend', image: reactImage },
  { name: 'Flutter', subtitle: 'Cross-Platform', image: flutterImage },
  { name: 'PyTorch', subtitle: 'Deep Learning', CustomIcon: PyTorchIcon },
  { name: 'PostgreSQL', subtitle: 'Data Systems', image: postgresqlImage },
];

function StarIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
    </svg>
  );
}

export default function Hero() {
  const handleScrollTo = (e, selector) => {
    e.preventDefault();
    smoothScrollToSection(selector);
  };

  return (
    <>
      <section className="hero" id="home" aria-label="Introduction">
        {/* AMBIENT GLOWING GRADIENT BACKDROP */}
        <div className="hero-ambient" aria-hidden="true">
          <div className="hero-glow hero-glow-left" />
          <div className="hero-glow hero-glow-right" />
          <div className="hero-glow hero-glow-center" />
        </div>

        <div className="hero-inner">
          {/* MAIN CENTERED COPY */}
          <div className="hero-main">
            <h1 className="hero-display-title">
              <span className="hero-title-line hero-anim hero-anim-1">
                Turning bold ideas
              </span>
              <span className="hero-title-line hero-anim hero-anim-2">
                into intelligent software
              </span>
            </h1>

            <p className="hero-tagline hero-anim hero-anim-3">
              I&apos;m Patrick Carpio, a Software Developer &amp; AI/ML Engineer helping startups
              and businesses ship fast web platforms, mobile apps, and AI systems that drive real
              results.
            </p>

            {/* PRIMARY PILL CTA + OVERLAPPING AVATARS & CREDIBILITY */}
            <div className="hero-cta-row hero-anim hero-anim-4">
              <a
                href="#projects"
                className="hero-primary-pill"
                onClick={(e) => handleScrollTo(e, '#projects')}
              >
                <span className="hero-primary-label">Explore Work</span>
                <span className="hero-primary-circle" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>

              <div className="hero-proof-cluster">
                <div className="hero-avatar-stack" aria-label="Patrick Carpio and flagship AI systems">
                  {PROOF_AVATARS.map((item) => (
                    <span className="hero-stack-avatar" key={item.label} title={item.label}>
                      <img src={item.src} alt={item.label} />
                    </span>
                  ))}
                </div>

                <div className="hero-proof-meta">
                  <div className="hero-stars" aria-label="5 out of 5 quality commitment">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </div>
                  <span className="hero-proof-caption">
                    6+ AI, Mobile &amp; Full-Stack Systems
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM ECOSYSTEM / TECH STRIP */}
          <div className="hero-ecosystem hero-anim hero-anim-5">
            <div className="hero-divider-row">
              <span className="hero-divider-line hero-divider-left" aria-hidden="true" />
              <p className="hero-divider-text">
                Engineered end-to-end with modern software &amp; AI/ML technologies
              </p>
              <span className="hero-divider-line hero-divider-right" aria-hidden="true" />
            </div>

            <ul className="hero-logo-strip" aria-label="Core engineering stack">
              {CORE_ECOSYSTEM.map(({ name, subtitle, image, CustomIcon }) => (
                <li className="hero-logo-item" key={name}>
                  <span className="hero-logo-icon-wrap">
                    {CustomIcon ? (
                      <CustomIcon />
                    ) : (
                      <img src={image} alt="" className="hero-logo-img" />
                    )}
                  </span>
                  <div className="hero-logo-wordmark">
                    <span className="hero-logo-name">{name}</span>
                    <span className="hero-logo-sub">{subtitle}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HeroChat />
    </>
  );
}
