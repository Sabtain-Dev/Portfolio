import { useRef, useState } from 'react';
import profileImage from '../data/profile.png';

function LoadingScreen({ progress, isExiting }) {
  const percentage = Math.round(progress);
  const sceneRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const rotateScene = (clientX, clientY) => {
    const scene = sceneRef.current;

    if (!scene) {
      return;
    }

    const rotateY = ((clientX / window.innerWidth) * 2 - 1) * 12;
    const rotateX = ((clientY / window.innerHeight) * 2 - 1) * -10;

    scene.style.setProperty('--loader-rotate-x', `${rotateX}deg`);
    scene.style.setProperty('--loader-rotate-y', `${rotateY}deg`);
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    rotateScene(event.clientX, event.clientY);
  };

  const handlePointerMove = (event) => {
    if (isDragging) {
      rotateScene(event.clientX, event.clientY);
    }
  };

  const resetScene = (event) => {
    if (!isDragging) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsDragging(false);

    if (sceneRef.current) {
      sceneRef.current.style.setProperty('--loader-rotate-x', '0deg');
      sceneRef.current.style.setProperty('--loader-rotate-y', '0deg');
    }
  };

  return (
    <div
      className={`portfolio-loader${isExiting ? ' portfolio-loader--exiting' : ''}${isDragging ? ' portfolio-loader--dragging' : ''}`}
      role="status"
      aria-label="Loading portfolio"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={resetScene}
      onPointerCancel={resetScene}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div ref={sceneRef} className="portfolio-loader__scene">
        <div className="portfolio-loader__grid" aria-hidden="true" />
        <div className="portfolio-loader__glow" aria-hidden="true" />

        <div className="portfolio-loader__decor" aria-hidden="true">
          <span className="portfolio-loader__orbit portfolio-loader__orbit--outer" />
          <span className="portfolio-loader__orbit portfolio-loader__orbit--inner" />
          <span className="portfolio-loader__orb portfolio-loader__orb--one" />
          <span className="portfolio-loader__orb portfolio-loader__orb--two" />
          <span className="portfolio-loader__orb portfolio-loader__orb--three" />
          <span className="portfolio-loader__glass portfolio-loader__glass--left">
            <span />
            <span />
            <span />
          </span>
          <span className="portfolio-loader__glass portfolio-loader__glass--right">
            <span />
            <span />
          </span>
        </div>

        <div className="portfolio-loader__content">
          <div className="portfolio-loader__avatar-wrap">
            <div className="portfolio-loader__avatar">
              <img src={profileImage} alt="Muhammad Sabtain Khan" />
            </div>
            <span className="portfolio-loader__avatar-ring" />
          </div>

          <div className="portfolio-loader__identity">
            <h1>Muhammad Sabtain Khan</h1>
            <span className="portfolio-loader__percentage" aria-hidden="true">
              {percentage}%
            </span>
          </div>

          <div
            className="portfolio-loader__track"
            role="progressbar"
            aria-label="Portfolio loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentage}
          >
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>

          <p className="portfolio-loader__caption" aria-hidden="true">
            Preparing your experience
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
