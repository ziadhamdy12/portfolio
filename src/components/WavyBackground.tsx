"use client";

import { useEffect, useRef } from "react";

// Full-page background of thin vertical lines that ripple slowly and bend
// away from the pointer. Drawn on a fixed canvas behind all content.

const SPACING = 26; // px between lines
const STEP = 14; // px between points along a line
const RADIUS = 200; // pointer influence radius
const PUSH = 46; // max sideways push near the pointer

export function WavyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stroke = "";
    let frame = 0;
    // Pointer target and its smoothed position; strength fades in and out.
    const target = { x: -9999, y: -9999, active: false };
    const pointer = { x: -9999, y: -9999, strength: 0 };

    function readColor() {
      const text = getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
      const hex = /^#([0-9a-f]{6})$/i.exec(text)?.[1] ?? "ffffff";
      const n = parseInt(hex, 16);
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      stroke = `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${dark ? 0.13 : 0.16})`;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height);
      ctx!.strokeStyle = stroke;
      ctx!.lineWidth = 1;

      pointer.x += (target.x - pointer.x) * 0.22;
      pointer.y += (target.y - pointer.y) * 0.22;
      pointer.strength += ((target.active ? 1 : 0) - pointer.strength) * 0.11;

      const time = t * 0.00025;
      const lines = Math.ceil(width / SPACING) + 4;
      for (let i = -2; i < lines; i++) {
        const baseX = i * SPACING;
        ctx!.beginPath();
        for (let y = -STEP; y <= height + STEP; y += STEP) {
          // Layered sines give an organic, contour-map ripple.
          let x =
            baseX +
            Math.sin(y * 0.006 + i * 0.22 + time * 2) * 14 +
            Math.sin(y * 0.013 - i * 0.11 + time * 3.1) * 7 +
            Math.sin(y * 0.0025 + i * 0.05 - time) * 22;

          if (pointer.strength > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS * 1.6) {
              const falloff = Math.exp(-(dist * dist) / (RADIUS * RADIUS));
              x += Math.sign(dx || 1) * falloff * PUSH * pointer.strength;
            }
          }

          if (y === -STEP) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }
    }

    // The ripple is slow, so 30fps looks the same as 60 and halves the work
    // (and battery use on phones).
    let last = 0;
    function loop(t: number) {
      if (t - last >= 32) {
        last = t;
        draw(t);
      }
      frame = requestAnimationFrame(loop);
    }

    function onMove(e: PointerEvent) {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!target.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      target.active = true;
    }
    function onLeave() {
      target.active = false;
    }
    function onResize() {
      resize();
      if (reduceMotion) draw(0);
    }

    readColor();
    resize();
    if (reduceMotion) draw(0);
    else frame = requestAnimationFrame(loop);

    const themeObserver = new MutationObserver(() => {
      readColor();
      if (reduceMotion) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", onResize);
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="wavy-bg" aria-hidden="true" />;
}
