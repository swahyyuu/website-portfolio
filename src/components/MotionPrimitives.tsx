"use client";

import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  useEffect,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-emerald"
    />
  );
}

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: SectionRevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  glare?: boolean;
}

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

export function Tilt3DCard({
  children,
  className = "",
  innerClassName = "",
  maxTilt = 9,
  glare = true,
}: Tilt3DCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, TILT_SPRING);
  const smoothRotateY = useSpring(rotateY, TILT_SPRING);
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 240,
    damping: 28,
  });

  const cardTransform = useMotionTemplate`perspective(1000px) rotateX(${smoothRotateX}deg) rotateY(${smoothRotateY}deg)`;
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.24), rgba(241, 245, 249, 0.08) 38%, transparent 72%)`;

  useEffect(() => {
    const mq = window.matchMedia("(any-pointer: fine)");
    const update = () => setCanTilt(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const tiltEnabled = canTilt && !prefersReducedMotion;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      className={`[perspective:1000px] ${className}`}
    >
      <m.div
        style={
          tiltEnabled
            ? {
                transform: cardTransform,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={`relative [transform-style:preserve-3d] ${innerClassName}`}
      >
        {children}
        {glare && tiltEnabled && (
          <m.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: smoothGlareOpacity,
              transform: "translateZ(28px)",
            }}
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          />
        )}
      </m.div>
    </div>
  );
}
