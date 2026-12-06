import { techRows } from '../../data/technologies';
import './TechMarquee.css';

const DIRECTIONS = ['right-to-left', 'left-to-right', 'right-to-left'];

const FORTE_TECHS = new Set([
  'python',
  'pytorch',
  'react',
  'flutter',
  'dart',
  'fastapi',
  'postgresql',
  'supabase',
  'llm integration',
  'figma',
]);

function Pill({ label }) {
  const isForte = FORTE_TECHS.has(label.toLowerCase().trim());
  return (
    <span className={`tech-marquee-pill ${isForte ? 'forte' : ''}`}>
      {isForte && <span className="tech-pill-dot" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export default function TechMarquee() {
  return (
    <div className="tech-marquee">
      <div className="tech-marquee-header reveal-on-scroll">
        <h2 className="tech-marquee-title">Technologies &amp; stack</h2>
        <p className="tech-marquee-subtitle">
          The languages, AI/ML frameworks, and infrastructure tools I use to architect, train, and ship reliable software.
        </p>
      </div>

      <div className="tech-marquee-rows">
        {techRows.map((row, i) => (
          <div
            key={i}
            className={`tech-marquee-track ${DIRECTIONS[i % DIRECTIONS.length]} reveal-on-scroll`}
            style={{ '--pop-delay': `${i * 80}ms` }}
          >
            <div className="tech-marquee-track-inner">
              <div className="tech-marquee-group">
                {row.map((tech, j) => (
                  <Pill key={`${tech}-${j}`} label={tech} />
                ))}
              </div>
              <div className="tech-marquee-group" aria-hidden="true">
                {row.map((tech, j) => (
                  <Pill key={`dup-${tech}-${j}`} label={tech} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
