// src/three/AIScene.jsx

import AICore from './AICore';

function AIScene() {
  return (
    <>
      <ambientLight intensity={1.3} />

      <pointLight
        color="#00d9ff"
        intensity={18}
        distance={10}
        position={[2.5, 2.5, 3]}
      />

      <pointLight
        color="#ffffff"
        intensity={5}
        distance={8}
        position={[-2, -1, 2]}
      />

      <AICore />
    </>
  );
}

export default AIScene;