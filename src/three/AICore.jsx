// src/three/AICore.jsx

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function AICore() {
  const coreRef = useRef(null);
  const innerCoreRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (!coreRef.current || !innerCoreRef.current) {
      return;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = time * 0.22;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x = time * -0.16;
      ringTwoRef.current.rotation.z = time * 0.12;
    }

    // Main system rotation
    coreRef.current.rotation.x = time * 0.18;
    coreRef.current.rotation.y = time * 0.32;

    // Inner energy movement
    innerCoreRef.current.rotation.x = time * 0.45;
    innerCoreRef.current.rotation.y = time * 0.7;

    // Subtle energy pulse
    const pulse = 1 + Math.sin(time * 3) * 0.06;

    innerCoreRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={coreRef}>
      {/* Main Core */}
      <mesh>
        <icosahedronGeometry args={[1, 1]} />

        <meshStandardMaterial
          color="#007f9f"
          metalness={0.9}
          roughness={0.22}
        />
      </mesh>

      {/* Technical Wireframe Shell */}
      <mesh scale={1.04}>
        <icosahedronGeometry args={[1, 1]} />

        <meshBasicMaterial
          color="#00d9ff"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Inner Energy Core */}
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.42, 2]} />

        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={1.5}
          metalness={0.5}
          roughness={0.15}
        />
      </mesh>
            {/* Energy Ring 1 */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.008, 8, 96]} />

        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Energy Ring 2 */}
      <mesh ref={ringTwoRef} rotation={[0.8, 0.4, 0]}>
        <torusGeometry args={[1.28, 0.006, 8, 96]} />

        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.22}
        />
      </mesh>
    </group>
  );
}

export default AICore;