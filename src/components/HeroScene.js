import { useEffect, useRef, useState } from "react";

function HeroScene() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    let disposed = false;
    let animationFrameId;
    let resizeHandler;
    let renderer;
    let scene;
    let geometries = [];
    let materials = [];
    const pointer = { x: 0, y: 0 };
    const targetRotation = { x: 0, y: 0 };

    if (!container || !canvas) return undefined;

    if (typeof window.WebGLRenderingContext === "undefined") {
      setHasFailed(true);
      return undefined;
    }

    const handlePointerMove = (event) => {
      const bounds = container.getBoundingClientRect();

      if (!bounds.width || !bounds.height) return;

      const clamp = (value) => Math.max(-1, Math.min(1, value));
      pointer.x = clamp((event.clientX - bounds.left) / bounds.width - 0.5) * 0.28;
      pointer.y = clamp((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2;
    };

    const renderScene = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0x000000, 0);

        scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.z = 6.2;

        const subject = new THREE.Group();
        scene.add(subject);
        scene.add(new THREE.AmbientLight(0xb7d9ff, 1.5));

        const keyLight = new THREE.PointLight(0x55e6d0, 34, 12);
        keyLight.position.set(-2.2, 2.4, 3.5);
        scene.add(keyLight);

        const fillLight = new THREE.PointLight(0x9484ff, 24, 10);
        fillLight.position.set(2.4, -1.6, 2.5);
        scene.add(fillLight);

        const coreGeometry = new THREE.IcosahedronGeometry(1.12, 4);
        const coreMaterial = new THREE.MeshPhysicalMaterial({
          color: 0x4bd8c3,
          metalness: 0.55,
          roughness: 0.24,
          clearcoat: 0.7,
          clearcoatRoughness: 0.18,
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        subject.add(core);
        geometries.push(coreGeometry);
        materials.push(coreMaterial);

        const wireGeometry = new THREE.IcosahedronGeometry(1.2, 1);
        const wireMaterial = new THREE.MeshBasicMaterial({
          color: 0x9c91ff,
          wireframe: true,
          transparent: true,
          opacity: 0.34,
        });
        const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
        subject.add(wireframe);
        geometries.push(wireGeometry);
        materials.push(wireMaterial);

        const orbitMaterial = new THREE.MeshBasicMaterial({
          color: 0x70e2d0,
          transparent: true,
          opacity: 0.58,
        });
        const orbitGeometry = new THREE.TorusGeometry(1.72, 0.009, 8, 160);
        const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit.rotation.set(1.02, 0.24, -0.42);
        subject.add(orbit);
        geometries.push(orbitGeometry);
        materials.push(orbitMaterial);

        const secondOrbitGeometry = new THREE.TorusGeometry(1.48, 0.006, 8, 160);
        const secondOrbit = new THREE.Mesh(secondOrbitGeometry, orbitMaterial);
        secondOrbit.rotation.set(-0.88, 0.68, 0.8);
        subject.add(secondOrbit);
        geometries.push(secondOrbitGeometry);

        const nodeGeometry = new THREE.SphereGeometry(0.075, 20, 20);
        const nodeMaterial = new THREE.MeshStandardMaterial({
          color: 0xf3bd7b,
          emissive: 0xa96036,
          emissiveIntensity: 0.6,
          metalness: 0.25,
          roughness: 0.28,
        });
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.set(1.53, 0.8, 0.3);
        subject.add(node);
        geometries.push(nodeGeometry);
        materials.push(nodeMaterial);

        const secondaryNode = node.clone();
        secondaryNode.position.set(-1.28, -1.05, 0.2);
        secondaryNode.scale.setScalar(0.72);
        subject.add(secondaryNode);

        const resize = () => {
          if (!renderer) return;
          const { width, height } = container.getBoundingClientRect();
          if (!width || !height) return;

          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };

        // La scène ignore les événements (pointer-events: none) : on écoute la fenêtre.
        window.addEventListener("pointermove", handlePointerMove);
        resize();

        resizeHandler = resize;
        window.addEventListener("resize", resizeHandler);

        setIsReady(true);

        const prefersReducedMotion =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!prefersReducedMotion) {
          const animate = () => {
            if (disposed) return;
            targetRotation.x += (pointer.y - targetRotation.x) * 0.035;
            targetRotation.y += (pointer.x - targetRotation.y) * 0.035;
            const time = Date.now() * 0.00022;
            subject.rotation.x = targetRotation.x + Math.sin(time) * 0.08;
            subject.rotation.y = targetRotation.y + Math.cos(time * 0.72) * 0.14;
            wireframe.rotation.y = -subject.rotation.y * 0.65;
            renderer.render(scene, camera);
            animationFrameId = window.requestAnimationFrame(animate);
          };

          animationFrameId = window.requestAnimationFrame(animate);
        }
      } catch (error) {
        if (!disposed) {
          console.error("Impossible d'initialiser la scène 3D du portfolio.", error);
          setHasFailed(true);
          geometries.forEach((geometry) => geometry.dispose());
          materials.forEach((material) => material.dispose());
          renderer?.dispose();
        }
      }
    };

    renderScene();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrameId);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      window.removeEventListener("pointermove", handlePointerMove);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`hero-scene${isReady ? " hero-scene--ready" : ""}${hasFailed ? " hero-scene--fallback" : ""}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="hero-scene__canvas" />
      <div className="hero-scene__fallback">
        <span className="hero-scene__ring hero-scene__ring--one" />
        <span className="hero-scene__ring hero-scene__ring--two" />
        <span className="hero-scene__core" />
        <span className="hero-scene__node hero-scene__node--one" />
        <span className="hero-scene__node hero-scene__node--two" />
      </div>
    </div>
  );
}

export default HeroScene;
