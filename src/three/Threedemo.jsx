// src/three/Threedemo.jsx

import { Canvas } from '@react-three/fiber';
import AIScene from './AIScene';

function ThreeDemo() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{
          position: [0, 0, 4],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
      >
        <AIScene />
      </Canvas>
    </div>
  );
}

export default ThreeDemo;