// src/App.jsx

import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';

import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';

const LOADER_EXIT_START_DELAY_MS = 180;
const LOADER_CROSSFADE_DURATION_MS = 2500;
const LOADER_REMOVE_DELAY_MS = LOADER_CROSSFADE_DURATION_MS + 100;

function App() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [pageAssetsReady, setPageAssetsReady] = useState(false);
  const [modelProgress, setModelProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const progressRef = useRef(0);
  const targetProgress = pageAssetsReady
    ? modelProgress >= 100
      ? 100
      : Math.min(95, 12 + modelProgress * 0.83)
    : 8;
  const loadingMessage = !pageAssetsReady
    ? modelProgress > 0 && modelProgress < 100
      ? 'Loading portfolio images, fonts & 3D model'
      : 'Loading portfolio images & fonts'
    : modelProgress < 100
      ? 'Loading 3D desktop model & textures'
      : 'Finalizing portfolio';

  useEffect(() => {
    if (!isLoading) {
      return undefined;
    }

    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [isLoading]);

  useEffect(() => {
    let cancelled = false;
    const images = Array.from(document.images);
    const imageLoads = images.map((image) => {
      image.loading = 'eager';

      if (image.complete) {
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        image.addEventListener('load', resolve, { once: true });
        image.addEventListener('error', resolve, { once: true });
      });
    });

    Promise.all([document.fonts.ready, ...imageLoads]).then(() => {
      if (!cancelled) {
        setPageAssetsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleModelProgress = useCallback((progress) => {
    setModelProgress((currentProgress) =>
      Math.max(currentProgress, progress),
    );
  }, []);

  useEffect(() => {
    let frameId;

    const animateProgress = () => {
      const currentProgress = progressRef.current;
      const distance = targetProgress - currentProgress;

      if (distance <= 0) {
        return;
      }

      const nextProgress = Math.min(
        targetProgress,
        currentProgress + Math.max(distance * 0.08, 0.1),
      );

      progressRef.current = nextProgress;
      setLoadingProgress(nextProgress);
      frameId = window.requestAnimationFrame(animateProgress);
    };

    frameId = window.requestAnimationFrame(animateProgress);

    return () => window.cancelAnimationFrame(frameId);
  }, [targetProgress]);

  useEffect(() => {
    if (loadingProgress < 100) {
      return undefined;
    }

    // Keep the loader mounted until its full crossfade to the portfolio finishes.
    const exitTimer = window.setTimeout(
      () => setIsExiting(true),
      LOADER_EXIT_START_DELAY_MS,
    );

    return () => window.clearTimeout(exitTimer);
  }, [loadingProgress]);

  useEffect(() => {
    if (!isExiting) {
      return undefined;
    }

    // Let the exit state paint before starting the unmount timer on slower devices.
    const removeTimer = window.setTimeout(
      () => setIsLoading(false),
      LOADER_REMOVE_DELAY_MS,
    );

    return () => window.clearTimeout(removeTimer);
  }, [isExiting]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <div
        aria-hidden={isLoading}
        inert={isLoading}
        className={`portfolio-content${isExiting ? ' portfolio-content--visible' : ''}`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#00d9ff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>

        <ScrollProgress />

        <Navbar />

        <main id="main-content" className="relative min-w-0">
          <Hero
            onModelProgress={handleModelProgress}
          />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>

      {isLoading && (
        <LoadingScreen
          progress={loadingProgress}
          isExiting={isExiting}
          loadingMessage={loadingMessage}
        />
      )}
    </div>
  );
}

export default App;