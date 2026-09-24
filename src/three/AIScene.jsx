// src/three/AIScene.jsx

import AICore from './AICore';

function AIScene() {
  return (
    <>
      <ambientLight intensity={1.1} />

      <pointLight
        color="#00d9ff"
        intensity={16}
        distance={10}
        position={[2.5, 2.5, 3]}
      />

      <pointLight
        color="#ffffff"
        intensity={4}
        distance={8}
        position={[-2, -1, 2]}
      />

      <pointLight
        color="#0066ff"
        intensity={8}
        distance={7}
        position={[0, -2, -2]}
      />

      <AICore />
    </>
  );
}

export default AIScene;