//src/components/ScrollProgress.jsx


import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function ScrollProgress() {
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const element = progressRef.current;

      if (!element) return;

      const media = gsap.matchMedia();

      // Hide the decorative progress animation when reduced motion is preferred.
      media.add(
        '(prefers-reduced-motion: reduce)',
        () => {
          gsap.set(element, {
            scaleX: 0,
          });
        }
      );

      // Animate scroll progress when motion is permitted.
      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap.set(element, {
            scaleX: 0,
            transformOrigin: 'left center',
          });

          gsap.to(element, {
            scaleX: 1,
            ease: 'none',
            overwrite: 'auto',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      );

      // Remove the ScrollTrigger and animations during cleanup.
      return () => media.revert();
    },
    {
      scope: progressRef,
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-px w-full origin-left scale-x-0 bg-[#00d9ff] shadow-[0_0_12px_#00d9ff]"
    />
  );
}

export default ScrollProgress;