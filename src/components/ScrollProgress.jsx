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
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    },
    {
      scope: progressRef,
    }
  );

  return (
    <div
      ref={progressRef}
      className="pointer-events-none fixed left-0 top-0 z-[100] h-px w-full origin-left scale-x-0 bg-[#00d9ff] shadow-[0_0_12px_#00d9ff]"
    />
  );
}

export default ScrollProgress;