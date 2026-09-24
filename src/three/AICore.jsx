// src/three/AICore.jsx

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function AICore() {
  const coreRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (!coreRef.current) return;

    coreRef.current.rotation.x = time * 0.25;
    coreRef.current.rotation.y = time * 0.4;
  });

  return (
    <group ref={coreRef}>
      {/* Main Core */}
      <mesh>
        <icosahedronGeometry args={[1, 1]} />

        <meshStandardMaterial
          color="#00d9ff"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Wireframe Shell */}
      <mesh scale={1.04}>
        <icosahedronGeometry args={[1, 1]} />

        <meshBasicMaterial
          color="#00d9ff"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Inner Core */}
      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />

        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={0.8}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export default AICore;