import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function ThreeDemo() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;

    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(
      1,
      1
    );

    const material = new THREE.MeshStandardMaterial({
      color: 0x00d9ff,
      metalness: 0.85,
      roughness: 0.2,
    });

    const mesh = new THREE.Mesh(
      geometry,
      material
    );

    scene.add(mesh);

    const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            wireframe: true,
            transparent: true,
            opacity: 0.18,
          });

          const wireframeMesh = new THREE.Mesh(
            geometry,
            wireframeMaterial
          );

          wireframeMesh.scale.setScalar(1.04);

          scene.add(wireframeMesh);

          const coreGeometry = new THREE.SphereGeometry(
        0.18,
        32,
        32
      );

      const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0x00d9ff,
      });

      const core = new THREE.Mesh(
        coreGeometry,
        coreMaterial
      );

      scene.add(core);

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        0.25
      );

      scene.add(ambientLight);

      const keyLight = new THREE.PointLight(
        0x00d9ff,
        18,
        10
      );

      keyLight.position.set(2.5, 2.5, 3);

      scene.add(keyLight);

      const fillLight = new THREE.PointLight(
        0xffffff,
        5,
        8
      );

      fillLight.position.set(-2, -1, 2);

      scene.add(fillLight);

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener(
      'resize',
      handleResize
    );

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.x = elapsedTime * 0.25;
      mesh.rotation.y = elapsedTime * 0.4;

      wireframeMesh.rotation.x =
        elapsedTime * -0.15;

      wireframeMesh.rotation.y =
        elapsedTime * -0.2;

      const pulse =
        1 + Math.sin(elapsedTime * 3) * 0.08;

      core.scale.setScalar(pulse);

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    return () => {
      window.removeEventListener(
        'resize',
        handleResize
      );

      renderer.setAnimationLoop(null);

      geometry.dispose();
      material.dispose();
      wireframeMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-full w-full"
    />
  );
}

export default ThreeDemo;