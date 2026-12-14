"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed interactive 3D tube background (Three.js).
 * - Tubes weave across the viewport and drift with the pointer.
 * - A point light follows the pointer; clicking spikes its intensity and rotates the palette gold <-> silver.
 * - Brightness is capped at 0.6 so overlaid text stays legible.
 * - three.js is loaded lazily; with reduced motion, or if WebGL is unavailable, it degrades to a still frame / plain charcoal.
 */

const PALETTES = [
  ["#1a1a1a", "#c5a059", "#333333"], // gold
  ["#1a1a1a", "#c9c9c9", "#333333"], // silver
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
        return; // No WebGL: the charcoal background remains.
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 0, 14);

      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const pointer = new THREE.PointLight(0xffffff, 40, 40, 1.6);
      pointer.position.set(0, 0, 6);
      scene.add(pointer);
      const rim = new THREE.PointLight(0xc5a059, 18, 50, 1.6);
      rim.position.set(-10, 6, 4);
      scene.add(rim);

      // Deterministic pseudo-random so the composition is stable between visits.
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

      const group = new THREE.Group();
      scene.add(group);
      const tubes: { mesh: import("three").Mesh; slot: number; speed: number }[] = [];
      const TUBE_COUNT = 9;
      for (let i = 0; i < TUBE_COUNT; i++) {
        const pts = Array.from({ length: 7 }, (_, k) =>
          new THREE.Vector3(-15 + k * 5 + (rand() - 0.5) * 3, (rand() - 0.5) * 12, (rand() - 0.5) * 9 - 2),
        );
        const geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.14 + rand() * 0.26, 14, false);
        const slot = i % 3;
        const material = new THREE.MeshStandardMaterial({
          color: PALETTES[0][slot],
          metalness: 0.92,
          roughness: 0.28,
        });
        const mesh = new THREE.Mesh(geometry, material);
        group.add(mesh);
        tubes.push({ mesh, slot, speed: 0.04 + rand() * 0.06 });
      }

      let paletteIndex = 0;
      let boost = 0; // click-driven light spike, decays to 0
      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      const tmpColor = new THREE.Color();

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        target.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      };
      const onClick = () => {
        boost = 1;
        paletteIndex = (paletteIndex + 1) % PALETTES.length;
        if (reduceMotion) render(0);
      };
      host.addEventListener("pointermove", onMove);
      host.addEventListener("click", onClick);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(host);

      const render = (t: number) => {
        current.x += (target.x - current.x) * 0.05;
        current.y += (target.y - current.y) * 0.05;
        boost *= 0.94;

        pointer.position.set(current.x * 12, current.y * 7, 5);
        pointer.intensity = 40 + boost * 160;
        group.rotation.y = current.x * 0.12;
        group.rotation.x = -current.y * 0.08;

        const palette = PALETTES[paletteIndex];
        for (const tube of tubes) {
          tube.mesh.rotation.z = Math.sin(t * tube.speed + tube.slot) * 0.08;
          tube.mesh.position.y = Math.sin(t * tube.speed * 1.4 + tube.slot * 2) * 0.6;
          (tube.mesh.material as import("three").MeshStandardMaterial).color.lerp(tmpColor.set(palette[tube.slot]), 0.06);
        }
        rim.color.lerp(tmpColor.set(palette[1]), 0.06);
        renderer.render(scene, camera);
      };

      let raf = 0;
      const loop = (ms: number) => {
        raf = requestAnimationFrame(loop);
        if (visible && !document.hidden) render(ms / 1000);
      };
      if (reduceMotion) render(0);
      else raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("click", onClick);
        for (const tube of tubes) {
          tube.mesh.geometry.dispose();
          (tube.mesh.material as import("three").Material).dispose();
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
      className={`pointer-events-none absolute inset-0 h-full w-full [filter:brightness(0.6)] ${className}`}
    />
  );
}
