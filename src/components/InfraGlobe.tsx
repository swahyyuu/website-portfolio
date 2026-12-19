"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const JAKARTA_COORDS: [number, number] = [-6.2088, 106.8456];
const INITIAL_PHI = -2.848;
const INITIAL_THETA = 0.08;
const MIN_THETA = -0.6;
const MAX_THETA = 0.6;
const AUTO_ROTATE_STEP = 0.0032;

function hasWebGLSupport(canvas: HTMLCanvasElement): boolean {
  try {
    return Boolean(
      canvas.getContext("webgl2", { alpha: true }) ||
        canvas.getContext("webgl", { alpha: true })
    );
  } catch {
    return false;
  }
}

export function StaticGlobeFallback() {
  return (
    <div
      role="img"
      aria-label="Stylized globe centered on Jakarta, Indonesia"
      className="relative flex aspect-square w-full items-center justify-center rounded-full border border-[var(--color-border-cyan-subtle)] bg-[radial-gradient(circle_at_35%_30%,rgba(56,189,248,0.22),rgba(15,22,35,0.92)_58%,rgba(9,13,22,0.98)_100%)] shadow-[0_16px_40px_rgba(14,165,233,0.12)]"
    >
      <div
        aria-hidden="true"
        className="h-[72%] w-[72%] rounded-full border border-dashed border-[var(--color-border-cyan-subtle)] opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute h-[44%] w-[92%] rounded-full border border-[var(--color-border-cyan-subtle)] opacity-45"
      />
      <span
        aria-hidden="true"
        className="absolute left-[54%] top-[54%] h-2.5 w-2.5 rounded-full bg-accent-cyan shadow-[0_0_12px_rgba(56,189,248,0.9)]"
      />
    </div>
  );
}

export function InfraGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(INITIAL_PHI);
  const thetaRef = useRef(INITIAL_THETA);
  const dragRef = useRef<{
    pointerId: number;
    lastX: number;
    lastY: number;
  } | null>(null);
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null);
  const scheduleFrameRef = useRef<(() => void) | null>(null);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    if (!hasWebGLSupport(canvas)) {
      let cancelled = false;
      queueMicrotask(() => {
        if (!cancelled) setWebglUnavailable(true);
      });
      return () => {
        cancelled = true;
      };
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;

    const getSize = () => {
      const rect = container.getBoundingClientRect();
      return Math.max(180, Math.round(rect.width || 240));
    };

    const initialSize = getSize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let globe: ReturnType<typeof createGlobe>;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: initialSize,
        height: initialSize,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 14000,
        mapBrightness: 8.5,
        mapBaseBrightness: 0.14,
        baseColor: [0.18, 0.28, 0.42],
        markerColor: [0.22, 0.74, 0.97],
        glowColor: [0.12, 0.48, 0.72],
        opacity: 0.98,
        markers: [{ location: JAKARTA_COORDS, size: 0.085, id: "jakarta" }],
        markerElevation: 0.03,
      });
    } catch {
      let cancelled = false;
      queueMicrotask(() => {
        if (!cancelled) setWebglUnavailable(true);
      });
      return () => {
        cancelled = true;
      };
    }
    globeRef.current = globe;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    let rafId: number | null = null;
    let isPageVisible = !document.hidden;

    const renderFrame = () => {
      rafId = null;
      if (!inViewRef.current || !isPageVisible) return;

      if (!dragRef.current && !reducedMotionRef.current) {
        phiRef.current += AUTO_ROTATE_STEP;
        globe.update({
          phi: phiRef.current,
          theta: thetaRef.current,
        });
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const scheduleFrame = () => {
      if (
        rafId === null &&
        inViewRef.current &&
        isPageVisible &&
        !dragRef.current &&
        !reducedMotionRef.current
      ) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopFrames = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        stopFrames();
      } else {
        scheduleFrame();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        scheduleFrame();
      } else {
        stopFrames();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          scheduleFrame();
        } else {
          stopFrames();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      const nextSize = getSize();
      globe.update({
        width: nextSize,
        height: nextSize,
        phi: phiRef.current,
        theta: thetaRef.current,
      });
    });
    resizeObserver.observe(container);

    scheduleFrameRef.current = scheduleFrame;
    scheduleFrame();

    return () => {
      scheduleFrameRef.current = null;
      stopFrames();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      globe.destroy();
      globeRef.current = null;
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
    };
    setIsDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;

    phiRef.current += dx * 0.008;
    thetaRef.current = Math.min(
      MAX_THETA,
      Math.max(MIN_THETA, thetaRef.current + dy * 0.006)
    );

    globeRef.current?.update({
      phi: phiRef.current,
      theta: thetaRef.current,
    });
  };

  const finishDrag = (event: PointerEvent<HTMLCanvasElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if already released
      }
    }
    dragRef.current = null;
    setIsDragging(false);
    scheduleFrameRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[240px] select-none md:max-w-[260px]"
    >
      {webglUnavailable ? (
        <StaticGlobeFallback />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive 3D globe centered on Jakarta, Indonesia. Drag to rotate."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`h-full w-full touch-none rounded-full transition-opacity duration-300 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />
      )}
    </div>
  );
}
