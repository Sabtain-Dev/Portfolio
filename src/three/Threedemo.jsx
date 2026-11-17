// src/three/Threedemo.jsx


import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Bounds,
  Center,
  OrbitControls,
  useGLTF,
  useProgress,
} from '@react-three/drei';

function DesktopPCModel({ onModelProgress }) {
  // Load the computer model and its textures.
  const { scene } = useGLTF('/desktop_pc/scene.gltf');

  useEffect(() => {
    // The model being ready is more reliable than the loader's final percentage.
    onModelProgress(100);
  }, [onModelProgress]);

  return (
    <Center>
      {/*
        Set the initial horizontal rotation so the computer
        faces forward when the portfolio first loads.

        If the computer faces the wrong direction, change
        Math.PI / 2 to -Math.PI / 2.
      */}
      <primitive
        object={scene}
        rotation={[0, -Math.PI / 2, 0]}
      />
    </Center>
  );
}

function LoadProgressReporter({ onProgress }) {
  const { progress } = useProgress();

  useEffect(() => {
    onProgress(progress);
  }, [onProgress, progress]);

  return null;
}

function ThreeDemo({ onModelProgress }) {
  return (
    <div className="h-full w-full">
      <Canvas
        tabIndex={0}
        aria-label="Interactive 3D desktop computer. Drag to rotate or use the arrow keys."
        camera={{
          position: [0, 0, 9],
          fov: 35,
          near: 0.01,
          far: 1000,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          // Keep the canvas background transparent.
          gl.setClearColor('#000000', 0);
        }}
      >
        <LoadProgressReporter onProgress={onModelProgress} />

        {/* Main lighting */}
        <ambientLight intensity={1.8} />

        <hemisphereLight
          skyColor="#ffffff"
          groundColor="#263344"
          intensity={1.5}
        />

        <directionalLight
          color="#ffffff"
          intensity={2.5}
          position={[5, 8, 6]}
        />

        {/* Cyan accent lighting */}
        <directionalLight
          color="#00d9ff"
          intensity={1.5}
          position={[-5, 3, -4]}
        />

        <Suspense fallback={null}>
          <Bounds fit clip observe margin={0.9}>
            <DesktopPCModel onModelProgress={onModelProgress} />
          </Bounds>
        </Suspense>

        {/* Mouse and touch rotation */}
        <OrbitControls
          makeDefault
          enableRotate
          enableKeys
          keyEvents
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.7}
          autoRotate
          autoRotateSpeed={0.75}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          target={[0, 0, 0]}
          screenSpacePanning={false}
        />
      </Canvas>
    </div>
  );
}

// Preload the model for faster rendering.
useGLTF.preload('/desktop_pc/scene.gltf');

export default ThreeDemo;