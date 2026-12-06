let activeScrollRaf = null;
let cleanupInterruptListeners = null;

function stopActiveSmoothScroll() {
  if (activeScrollRaf !== null) {
    cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
}

export function isSmoothScrolling() {
  return activeScrollRaf !== null;
}

// Exact C1-continuous curve: gentle quadratic launch (no initial lurch or lag)
// joined seamlessly into a long, cushioned cubic landing.
const T0 = 0.35;
const INV_K = 1 / (T0 * T0 + (2 / 3) * T0 * (1 - T0));
const B = (2 * T0 * INV_K) / (3 * (1 - T0) * (1 - T0));

function easeSmoothGlide(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  if (t < T0) {
    return INV_K * t * t;
  }
  const u = 1 - t;
  return 1 - B * u * u * u;
}

/**
 * Smoothly glides to a target section with distance-scaled timing so both
 * adjacent hops and 2-5 section jumps feel unhurried and fluid.
 */
export function smoothScrollToSection(selector) {
  const targetElement = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if (!targetElement) return;

  stopActiveSmoothScroll();

  const isHome = selector === '#home';
  const isCompactHeader = window.innerWidth <= 1060;
  const headerEl = document.querySelector('.site-header');
  const headerOffset = isHome
    ? 0
    : isCompactHeader
      ? (headerEl ? headerEl.offsetHeight + 10 : 68)
      : 28;

  const startY = window.scrollY || window.pageYOffset;
  const rawTargetY = targetElement.getBoundingClientRect().top + startY - headerOffset;
  const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = isHome ? 0 : Math.max(0, Math.min(rawTargetY, maxScrollY));
  const distance = targetY - startY;
  const absDistance = Math.abs(distance);

  if (absDistance < 2) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, targetY);
    return;
  }

  // Pre-settle intermediate sections along the travel path so gliding across 2-4+ sections
  // stays calm, while leaving the destination section ready to fade & pop in on arrival.
  if (absDistance > window.innerHeight * 0.85) {
    const minY = Math.min(startY, targetY) - 240;
    const maxY = Math.max(startY, targetY) + window.innerHeight;
    document.querySelectorAll('.reveal-on-scroll:not(.is-visible)').forEach((el) => {
      if (targetElement.contains(el)) return;
      const rect = el.getBoundingClientRect();
      const absTop = rect.top + startY;
      if (absTop >= minY && absTop <= maxY) {
        el.classList.add('is-visible', 'is-instant');
      }
    });
  }

  // Distance-adaptive duration: ~1.2s for 1 section, ~1.45s-1.9s across 2-5 sections
  const duration = Math.min(1950, Math.max(1020, 760 + Math.sqrt(absDistance) * 15.5));
  const startTime = performance.now();

  const cancelOnUserInput = () => stopActiveSmoothScroll();
  window.addEventListener('wheel', cancelOnUserInput, { passive: true, once: true });
  window.addEventListener('touchstart', cancelOnUserInput, { passive: true, once: true });
  cleanupInterruptListeners = () => {
    window.removeEventListener('wheel', cancelOnUserInput);
    window.removeEventListener('touchstart', cancelOnUserInput);
  };

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeSmoothGlide(progress);

    if (progress < 1) {
      window.scrollTo(0, startY + distance * eased);
      activeScrollRaf = requestAnimationFrame(step);
    } else {
      stopActiveSmoothScroll();
      window.scrollTo(0, targetY);
    }
  };

  activeScrollRaf = requestAnimationFrame(step);
}
