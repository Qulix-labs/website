"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed interactive 3D "neon tube" cursor background (Three.js).
 * - Glowing tubes trail the pointer, each chasing it with a different lag, so they ribbon and weave behind it.
 * - Coloured lights ride on the tube heads and light the metal surfaces.
 * - Clicking switches to a new palette (gold, silver, bronze, graphite) and spikes the light intensity.
 * - With no pointer movement the tubes drift on their own, so the hero is alive on touch screens too.
 * - Brightness is capped (CSS filter) so overlaid text stays legible.
 * three.js loads lazily; with reduced motion it draws one still frame, and without WebGL the charcoal background remains.
 */

const PALETTES = [
  { tubes: ["#1a1a1a", "#c5a059", "#333333"], lights: ["#c5a059", "#ffffff", "#b8860b", "#444444"] }, // gold
  { tubes: ["#c9c9c9", "#8a8a8a", "#111111"], lights: ["#ffffff", "#cccccc", "#888888", "#444444"] }, // silver
  { tubes: ["#b8860b", "#8b6508", "#333333"], lights: ["#b8860b", "#c5a059", "#ffffff", "#444444"] }, // bronze
  { tubes: ["#444444", "#888888", "#000000"], lights: ["#888888", "#ffffff", "#444444", "#c5a059"] }, // graphite
] as const;

const TRAIL_POINTS = 44;
const TUBE_CONFIG = [
  { lag: 0.16, radius: 0.3, wiggle: 0.5 },
  { lag: 0.11, radius: 0.22, wiggle: 0.9 },
  { lag: 0.075, radius: 0.38, wiggle: 0.3 },
] as const;

export function TubeBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 0, 14);
      const halfH = () => Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;

      scene.add(new THREE.AmbientLight(0xffffff, 0.25));
      const lights = Array.from({ length: 4 }, (_, i) => {
        const light = new THREE.PointLight(0xffffff, 150, 0, 2);
        light.position.set(0, 0, 3 + i);
        scene.add(light);
        return light;
      });

      // Each tube keeps a trail of points; the head eases toward the pointer, the rest follow in a chain.
      const tubes = TUBE_CONFIG.map((cfg, i) => {
        const points = Array.from({ length: TRAIL_POINTS }, () => new THREE.Vector3());
        const material = new THREE.MeshStandardMaterial({
          color: PALETTES[0].tubes[i],
          metalness: 0.85,
          roughness: 0.22,
        });
        const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return { cfg, points, mesh, material };
      });

      const pointerWorld = new THREE.Vector3();
      const pointerTarget = new THREE.Vector3();
      let hasPointer = false;
      let boost = 0;
      let paletteIndex = 0;
      const tmp = new THREE.Color();

      const setSize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      setSize();
      const ro = new ResizeObserver(() => {
        setSize();
        if (reduceMotion) frame(0);
      });
      ro.observe(host);

      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
        const hh = halfH();
        pointerTarget.set(nx * hh * camera.aspect, ny * hh, 0);
        hasPointer = true;
      };
      const onClick = () => {
        paletteIndex = (paletteIndex + 1) % PALETTES.length;
        boost = 1;
        if (reduceMotion) frame(0);
      };
      host.addEventListener("pointermove", onMove);
      host.addEventListener("click", onClick);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(host);

      const frame = (t: number) => {
        const hh = halfH();
        // Idle drift (a slow Lissajous) until the pointer has moved.
        if (!hasPointer) {
          pointerTarget.set(Math.sin(t * 0.45) * hh * camera.aspect * 0.55, Math.sin(t * 0.7 + 1) * hh * 0.45, 0);
        }
        pointerWorld.lerp(pointerTarget, 0.1);

        const palette = PALETTES[paletteIndex];
        tubes.forEach((tube, i) => {
          const { points, cfg } = tube;
          const head = points[0];
          const wob = cfg.wiggle;
          head.x += (pointerWorld.x + Math.sin(t * 1.3 + i * 2) * wob - head.x) * cfg.lag * 2.2;
          head.y += (pointerWorld.y + Math.cos(t * 1.1 + i * 3) * wob - head.y) * cfg.lag * 2.2;
          head.z = Math.sin(t * 0.8 + i * 1.7) * 1.6;
          for (let k = 1; k < points.length; k++) {
            const prev = points[k - 1];
            const p = points[k];
            p.x += (prev.x - p.x) * cfg.lag * 2;
            p.y += (prev.y - p.y) * cfg.lag * 2;
            p.z += (prev.z + Math.sin(t * 0.9 + k * 0.35 + i) * 0.12 - p.z) * cfg.lag * 2;
          }
          const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
          tube.mesh.geometry.dispose();
          tube.mesh.geometry = new THREE.TubeGeometry(curve, 110, cfg.radius, 10, false);
          tube.material.color.lerp(tmp.set(palette.tubes[i]), 0.08);
        });

        boost *= 0.95;
        lights.forEach((light, i) => {
          const head = tubes[i % tubes.length].points[0];
          light.position.set(head.x + (i - 1.5) * 1.2, head.y + (i % 2 ? 1.4 : -1.4), 3.5 + i * 0.6);
          light.color.lerp(tmp.set(palette.lights[i]), 0.08);
          light.intensity = 150 + boost * 450;
        });

        renderer.render(scene, camera);
      };

      // Pre-roll so the trails are already stretched out on first paint.
      for (let s = 0; s < 90; s++) frame(s / 60);

      let raf = 0;
      const loop = (ms: number) => {
        raf = requestAnimationFrame(loop);
        if (visible && !document.hidden) frame(ms / 1000 + 1.5);
      };
      if (!reduceMotion) raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("click", onClick);
        for (const tube of tubes) {
          tube.mesh.geometry.dispose();
          tube.material.dispose();
        }
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full [filter:brightness(0.6)_contrast(1.1)] ${className}`}
    />
  );
}
