// src/components/Reveal.jsx

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function Reveal({
  children,
  className = '',
  y = 40,
  duration = 0.8,
  delay = 0,
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const element = ref.current;

      if (!element) return;

      const media = gsap.matchMedia();

      // Respect the visitor's motion preference.
      media.add(
        '(prefers-reduced-motion: reduce)',
        () => {
          gsap.set(element, {
            autoAlpha: 1,
            y: 0,
          });
        }
      );

      // Animate only when motion is permitted.
      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            element,
            {
              autoAlpha: 0,
              y,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration,
              delay,
              ease: 'power3.out',
              overwrite: 'auto',
              scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
                once: true,
              },
            }
          );
        }
      );

      // Clean up animations and ScrollTriggers created by matchMedia.
      return () => media.revert();
    },
    {
      scope: ref,
      dependencies: [y, duration, delay],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export default Reveal;