let animationFrameId = null;
let removeCancellationListeners = () => {};

function cancelScrollAnimation() {
  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  removeCancellationListeners();
  removeCancellationListeners = () => {};
}

function scrollToSection(event) {
  const href = event.currentTarget.getAttribute('href');

  if (!href?.startsWith('#')) return;

  const section = document.getElementById(href.slice(1));
  if (!section) return;

  event.preventDefault();
  cancelScrollAnimation();

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (window.location.hash !== href) {
    window.history.pushState(null, '', href);
  }

  if (prefersReducedMotion) {
    section.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }

  const rootStyles = window.getComputedStyle(document.documentElement);
  const sectionStyles = window.getComputedStyle(section);
  const scrollPadding = Number.parseFloat(rootStyles.scrollPaddingTop) || 0;
  const scrollMargin = Number.parseFloat(sectionStyles.scrollMarginTop) || 0;
  const start = window.scrollY;
  const target = Math.max(
    0,
    section.getBoundingClientRect().top + start - scrollPadding - scrollMargin,
  );
  const duration = Math.min(1000, Math.max(350, Math.abs(target - start) * 0.08));
  const startTime = performance.now();

  const cancelOnUserInput = (inputEvent) => {
    if (
      inputEvent.type !== 'keydown' ||
      ['ArrowDown', 'ArrowUp', 'End', 'Home', 'PageDown', 'PageUp', ' '].includes(
        inputEvent.key,
      )
    ) {
      cancelScrollAnimation();
    }
  };

  const inputEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  inputEvents.forEach((type) =>
    window.addEventListener(type, cancelOnUserInput, { passive: true }),
  );
  removeCancellationListeners = () => {
    inputEvents.forEach((type) =>
      window.removeEventListener(type, cancelOnUserInput),
    );
  };

  const animateScroll = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress =
      progress < 0.5
        ? 4 * progress ** 3
        : 1 - ((-2 * progress + 2) ** 3) / 2;

    window.scrollTo(0, start + (target - start) * easedProgress);

    if (progress < 1) {
      animationFrameId = window.requestAnimationFrame(animateScroll);
    } else {
      animationFrameId = null;
      removeCancellationListeners();
      removeCancellationListeners = () => {};
    }
  };

  animationFrameId = window.requestAnimationFrame(animateScroll);
}

export default scrollToSection;
