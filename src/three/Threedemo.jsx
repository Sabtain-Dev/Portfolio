// src/three/Threedemo.jsx

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Bounds,
  Center,
  OrbitControls,
  useGLTF,
} from '@react-three/drei';

function DesktopPCModel() {
  // Load the computer model and its textures from public/desktop_pc.
  const { scene } = useGLTF('/desktop_pc/scene.gltf');

  // Center the entire model within the available 3D space.
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function ThreeDemo() {
  return (
    <div className="h-full w-full">
      <Canvas
        // Adjust the Z value to change the initial camera distance.
        camera={{
          position: [0, 0, 9],
          fov: 35,
          near: 0.01,
          far: 1000,
        }}
        // Limit pixel density for smoother performance on mobile.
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
        {/* Main lighting for the computer and its accessories. */}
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

        {/* Cyan accent lighting matching the portfolio theme. */}
        <directionalLight
          color="#00d9ff"
          intensity={1.5}
          position={[-5, 3, -4]}
        />

        <Suspense fallback={null}>
          {/*
            margin={0.5} controls the framing around the complete model.
            Increase it if any accessories are clipped during rotation.
          */}
          <Bounds fit clip observe margin={0.8}>
            <DesktopPCModel />
          </Bounds>
        </Suspense>

        {/* Mouse drag and touch swipe rotate the model horizontally. */}
        <OrbitControls
          makeDefault
          enableRotate
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.7}
          // Lock the vertical angle while allowing a full horizontal turn.
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          target={[0, 0, 0]}
          screenSpacePanning={false}
        />
      </Canvas>
    </div>
  );
}

// Preload the model for faster initial rendering.
useGLTF.preload('/desktop_pc/scene.gltf');

export default ThreeDemo;