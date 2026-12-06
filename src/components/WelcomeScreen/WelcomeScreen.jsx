import { useEffect, useRef, useState } from 'react';
import './WelcomeScreen.css';

export default function WelcomeScreen({ onHandoff, onComplete }) {
  const [stage, setStage] = useState('entering'); // 'entering' | 'popping-out' | 'exiting-veil'
  const onHandoffRef = useRef(onHandoff);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onHandoffRef.current = onHandoff;
    onCompleteRef.current = onComplete;
  }, [onHandoff, onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const popOutTime = prefersReducedMotion ? 800 : 1900;
    const handoffTime = prefersReducedMotion ? 1000 : 2320;
    const completeTime = prefersReducedMotion ? 1340 : 3080;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const popOutTimer = window.setTimeout(() => {
      setStage((prev) => (prev === 'entering' ? 'popping-out' : prev));
    }, popOutTime);

    const handoffTimer = window.setTimeout(() => {
      setStage('exiting-veil');
      document.documentElement.style.overflow = prevOverflow;
      onHandoffRef.current?.();
    }, handoffTime);

    const finishTimer = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, completeTime);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.clearTimeout(popOutTimer);
      window.clearTimeout(handoffTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <div
      className={`welcome-screen is-${stage}`}
      role="status"
      aria-live="polite"
      aria-label="Welcome to my Portfolio"
    >
      {/* HERO-ALIGNED DUAL-TONE AMBIENT GLOW + SUBTLE ARCHITECTURAL GRID */}
      <div className="welcome-ambient" aria-hidden="true">
        <div className="welcome-glow welcome-glow-left" />
        <div className="welcome-glow welcome-glow-right" />
        <div className="welcome-glow welcome-glow-center" />
        <div className="welcome-subtle-grid" />
      </div>

      {/* EXACT VIEWPORT-CENTERED HEADLINE */}
      <div className="welcome-center">
        <h1 className="welcome-big-text">
          <span className="welcome-line welcome-line-1">Welcome to</span>
          <span className="welcome-line welcome-line-2">my Portfolio</span>
        </h1>
      </div>

      {/* MINIMALIST SWISS EDITORIAL CORNER FRAME */}
      <div className="welcome-frame" aria-hidden="true">
        <div className="welcome-edge welcome-edge-top">
          <span className="welcome-brand">&lt;/&gt; codebypat.</span>
          <span className="welcome-meta">2026 Edition</span>
        </div>

        <div className="welcome-edge welcome-edge-bottom">
          <span className="welcome-meta">Software &amp; AI/ML Engineer</span>
          <span className="welcome-meta">Patrick Carpio</span>
        </div>
      </div>
    </div>
  );
}
