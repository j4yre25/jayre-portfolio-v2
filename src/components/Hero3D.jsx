import { useEffect, useRef } from "react";

// Live 3D bust (built with kiln, see art/hero.kx.js) rendered with three.js.
// It sways gently and turns toward the cursor. three.js is imported on demand
// so it only loads when this view is shown.
const MODELS = { light: "/models/hero-light.glb", dark: "/models/hero-dark.glb" };

export default function Hero3D({ size, theme }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const key = theme === "light" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let raf = 0;
    let cleanup3d = () => {};
    const mouse = { x: 0, y: 0, active: false };
    const onMove = (e) => {
      const r = host.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1; // -1 .. 1
      mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      mouse.active = true;
    };
    const onLeave = () => (mouse.active = false);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.add(new THREE.HemisphereLight(0xffffff, key === "dark" ? 0x1a2040 : 0x8890a8, 1.4));
      const sun = new THREE.DirectionalLight(0xffffff, 2.6);
      sun.position.set(-1.2, 1.6, 2); // key light from the top left, like the 2D art
      scene.add(sun);
      const rim = new THREE.DirectionalLight(key === "dark" ? 0x35d6ff : 0xffd9b0, key === "dark" ? 2.2 : 1.2);
      rim.position.set(1.5, 1, -1.5); // rim light from behind on the right
      scene.add(rim);

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
      camera.position.set(0, 0.48, 1.85);
      camera.lookAt(0, 0.41, 0);

      const gltf = await new GLTFLoader().loadAsync(MODELS[key]);
      if (cancelled) {
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }
      const bust = gltf.scene;
      scene.add(bust);

      let yaw = 0;
      let pitch = 0;
      const frame = (t) => {
        const targetYaw = mouse.active ? mouse.x * 0.6 : Math.sin(t / 2200) * 0.45;
        const targetPitch = mouse.active ? mouse.y * 0.12 : 0;
        yaw += (targetYaw - yaw) * 0.06;
        pitch += (targetPitch - pitch) * 0.06;
        bust.rotation.y = reduceMotion ? 0.35 : yaw;
        bust.rotation.x = reduceMotion ? 0 : pitch;
        renderer.render(scene, camera);
        if (!reduceMotion) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);

      cleanup3d = () => {
        renderer.dispose();
        renderer.domElement.remove();
        bust.traverse((o) => {
          o.geometry?.dispose();
          [].concat(o.material || []).forEach((m) => m.dispose());
        });
      };
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanup3d();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [size, theme]);

  return <div ref={hostRef} style={{ width: size, height: size }} aria-hidden="true" />;
}
