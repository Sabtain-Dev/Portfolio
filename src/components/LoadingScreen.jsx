import { useRef, useState } from 'react';
import profileImage from '../data/profile.png';

function LoadingScreen({ progress, isExiting, loadingMessage }) {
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

        {/* Elliptical planet paths sit behind the box layout shown in the PDF. */}
        <div className="portfolio-loader__solar-system" aria-hidden="true">
          <span className="portfolio-loader__orbit portfolio-loader__orbit--one">
            <i className="portfolio-loader__planet portfolio-loader__planet--one" />
          </span>
          <span className="portfolio-loader__orbit portfolio-loader__orbit--two">
            <i className="portfolio-loader__planet portfolio-loader__planet--two" />
          </span>
          <span className="portfolio-loader__orbit portfolio-loader__orbit--three">
            <i className="portfolio-loader__planet portfolio-loader__planet--three" />
          </span>
          <span className="portfolio-loader__orbit portfolio-loader__orbit--four">
            <i className="portfolio-loader__planet portfolio-loader__planet--four" />
          </span>
        </div>

        <div className="portfolio-loader__card">
          <div className="portfolio-loader__avatar-wrap">
            <div className="portfolio-loader__avatar">
              <img src={profileImage} alt="Muhammad Sabtain Khan" />
            </div>
            <span className="portfolio-loader__avatar-ring" />
            <span className="portfolio-loader__avatar-orbit" aria-hidden="true" />
          </div>

          <div className="portfolio-loader__identity">
            <h1>Muhammad Sabtain Khan</h1>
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

          <span className="portfolio-loader__percentage" aria-hidden="true">
            {percentage}%
          </span>

          <p
            className="portfolio-loader__caption"
            aria-live="polite"
            aria-atomic="true"
          >
            {loadingMessage}
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
