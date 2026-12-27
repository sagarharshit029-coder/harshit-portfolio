import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSceneProps {
  reducedMotion: boolean;
}

export function HeroScene({ reducedMotion }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050507');

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 40);
    camera.position.set(0.35, 0.1, 8.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Baked studio softbox environment (lightweight, zero runtime env passes)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#050507');

    const keyPanelGeo = new THREE.PlaneGeometry(8, 8);
    const keyPanelMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#F2F2F5').multiplyScalar(4.2),
      side: THREE.DoubleSide,
    });
    const keyPanel = new THREE.Mesh(keyPanelGeo, keyPanelMat);
    keyPanel.position.set(-6, 6, 5);
    keyPanel.lookAt(0, 0, 0);
    envScene.add(keyPanel);

    const rimStripGeo = new THREE.PlaneGeometry(1.2, 10);
    const rimStripMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#BCD4FF').multiplyScalar(7.5),
      side: THREE.DoubleSide,
    });
    const rimStrip = new THREE.Mesh(rimStripGeo, rimStripMat);
    rimStrip.position.set(6.5, 2.5, -5.5);
    rimStrip.lookAt(0, 0, 0);
    envScene.add(rimStrip);

    const accentPanelGeo = new THREE.PlaneGeometry(6, 1.8);
    const accentPanelMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FF4D00').multiplyScalar(3.4),
      side: THREE.DoubleSide,
    });
    const accentPanel = new THREE.Mesh(accentPanelGeo, accentPanelMat);
    accentPanel.position.set(3, -4.5, 4);
    accentPanel.lookAt(0, 0, 0);
    envScene.add(accentPanel);

    const envRT = pmremGenerator.fromScene(envScene, 0.035);
    scene.environment = envRT.texture;

    // Dispose temporary env scene geometries/materials immediately
    keyPanelGeo.dispose();
    keyPanelMat.dispose();
    rimStripGeo.dispose();
    rimStripMat.dispose();
    accentPanelGeo.dispose();
    accentPanelMat.dispose();
    pmremGenerator.dispose();

    // Real key light + subtle vermilion rim point
    const keyLight = new THREE.DirectionalLight('#F2F2F5', 1.35);
    keyLight.position.set(-5, 7, 6);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight('#FF4D00', 14, 14, 2);
    accentLight.position.set(2.6, -1.8, 2.8);
    scene.add(accentLight);

    // Centerpiece assembly
    const rig = new THREE.Group();
    rig.position.set(1.05, 0.05, 0);
    scene.add(rig);

    // 1. Machined faceted obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(1.22, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#111218',
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
      envMapIntensity: 1.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    // 2. Precision hairline wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(1.245, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#8A8A98',
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rig.add(wireMesh);

    // 3. Gimbal rings
    const ringOuterGeo = new THREE.TorusGeometry(1.88, 0.014, 12, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#2B2D38',
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.4,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringMat);
    ringOuter.rotation.set(Math.PI * 0.32, Math.PI * 0.14, 0);
    rig.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(1.56, 0.011, 10, 64);
    const ringInnerMat = new THREE.MeshStandardMaterial({
      color: '#FF4D00',
      metalness: 0.65,
      roughness: 0.32,
      emissive: '#FF4D00',
      emissiveIntensity: 0.35,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0);
    rig.add(ringInner);

    // 4. Instanced orbital telemetry markers (single draw call)
    const nodeCount = 24;
    const nodeGeo = new THREE.BoxGeometry(0.045, 0.045, 0.045);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#F2F2F5',
      metalness: 0.85,
      roughness: 0.25,
    });
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.18;
      dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.22,
        Math.sin(angle) * radius
      );
      dummy.rotation.set(angle, angle * 0.5, 0);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
    }
    nodes.instanceMatrix.needsUpdate = true;
    rig.add(nodes);

    // Responsive offset for mobile viewports
    const updateRigLayout = (w: number) => {
      if (w < 768) {
        rig.position.set(0, 0.35, -0.6);
        rig.scale.setScalar(0.82);
      } else {
        rig.position.set(1.05, 0.05, 0);
        rig.scale.setScalar(1);
      }
    };
    updateRigLayout(width);

    // Pointer + scroll state
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let scrollPull = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = nx;
      pointer.targetY = ny;
    };

    const onScroll = () => {
      if (reducedMotion) return;
      const vh = window.innerHeight || 1;
      scrollPull = Math.min(Math.max(window.scrollY / vh, 0), 1.5);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(entry.contentRect.width, 1);
      const nextH = Math.max(entry.contentRect.height, 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      updateRigLayout(nextW);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      coreMesh.rotation.y = elapsed * 0.18 + pointer.currentX * 0.45;
      coreMesh.rotation.x = elapsed * 0.11 + pointer.currentY * 0.35;
      wireMesh.rotation.copy(coreMesh.rotation);

      ringOuter.rotation.z = elapsed * 0.14;
      ringInner.rotation.z = -elapsed * 0.2;
      nodes.rotation.y = -elapsed * 0.09 + pointer.currentX * 0.2;

      camera.position.x = 0.35 + pointer.currentX * 0.28;
      camera.position.y = 0.1 - pointer.currentY * 0.22;
      camera.position.z = 8.2 + scrollPull * 1.4;
      camera.lookAt(0.35, 0, 0);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    if (reducedMotion) {
      coreMesh.rotation.set(0.35, 0.65, 0);
      wireMesh.rotation.copy(coreMesh.rotation);
      camera.lookAt(0.35, 0, 0);
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringOuterGeo.dispose();
      ringInnerGeo.dispose();
      ringMat.dispose();
      ringInnerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
