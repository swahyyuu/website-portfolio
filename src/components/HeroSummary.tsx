"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import type { HeroData } from "@/data/cv";

interface HeroSummaryProps {
  hero: HeroData;
}

export function HeroSummary({ hero }: HeroSummaryProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = cardRef.current;
    if (!el) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    const rotateX = Number((-dy * 4).toFixed(2));
    const rotateY = Number((dx * 4).toFixed(2));

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--tilt-x", `${rotateX}deg`);
      el.style.setProperty("--tilt-y", `${rotateY}deg`);
    });
  };

  const resetTilt = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      id="personal-summary"
      className="scroll-mt-24 flex flex-col gap-6 md:flex-row md:items-center md:gap-12"
    >
      <div className="flex flex-1 flex-col gap-4 md:gap-6">
        <div className="inline-flex w-fit rounded-[4px] border border-[var(--color-border-cyan-subtle)] bg-badge-bg px-3 py-1 font-mono text-[12px] font-semibold uppercase leading-[1.4] text-accent-cyan">
          {hero.rolesEyebrow}
        </div>

        <h1 className="text-[24px] font-semibold leading-[32px] text-text-primary md:text-[40px] md:leading-[48px]">
          {hero.headline}
        </h1>

        <p className="text-[16px] font-normal leading-[24px] text-text-secondary md:leading-[28px]">
          {hero.summary}
        </p>

        <div className="flex items-center gap-2 font-mono text-[12px] text-text-secondary">
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="shrink-0 text-accent-cyan"
          >
            <path
              d="M8 14C8 14 13 9.75 13 6C13 3.23858 10.7614 1 8 1C5.23858 1 3 3.23858 3 6C3 9.75 8 14 8 14Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="8"
              cy="6"
              r="1.75"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span>{hero.location}</span>
        </div>

        <div className="flex flex-col gap-3">
          {hero.cvDownloads.map((option) => {
            const isPrimary = option.variant === "primary";
            return (
              <div
                key={option.href}
                className="flex flex-col items-center gap-3 md:flex-row md:items-center md:gap-4"
              >
                <a
                  href={option.href}
                  download
                  aria-label={`Download ${option.roleLabel} CV (PDF)`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent-primary px-5 text-[14px] font-semibold text-text-on-primary transition-[background-color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:bg-accent-cyan active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan md:w-auto"
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13.5H13"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{option.label}</span>
                </a>

                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      isPrimary ? "bg-accent-emerald" : "bg-accent-cyan"
                    }`}
                  />
                  <span
                    className={`font-mono text-[12px] ${
                      isPrimary ? "text-accent-emerald" : "text-accent-cyan"
                    }`}
                  >
                    {option.roleLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[320px] shrink-0 flex-col items-center md:mx-0">
        <div
          aria-hidden="true"
          className="h-6 w-10 rounded-t-[4px] border border-b-0 border-border-subtle bg-surface-hover md:h-9 md:w-12"
        />
        <div
          aria-hidden="true"
          className="relative z-10 h-3 w-14 rounded-[4px] bg-[#64748B] shadow-inner md:w-16"
        >
          <span className="absolute inset-x-2 top-0.5 h-px bg-white/30" />
        </div>

        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
          className="animate-badge-enter w-full [perspective:900px]"
        >
          <div
            ref={cardRef}
            style={{
              transform:
                "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
            }}
            className="flex w-full flex-col items-center gap-4 rounded-2xl border border-border-subtle bg-surface-2 p-5 shadow-[0_12px_24px_rgba(0,0,0,0.25)] transition-[transform,border-color,box-shadow] duration-[220ms] ease-[var(--motion-ease)] hover:border-[var(--color-border-cyan-active)] hover:shadow-[0_16px_32px_rgba(14,165,233,0.12)] md:gap-5 md:p-6"
          >
            <div
              aria-hidden="true"
              className="h-2 w-11 rounded-full border border-border-subtle bg-bg-canvas md:w-12"
            />

            <div className="flex w-full items-center justify-between font-mono text-[12px]">
              <span className="font-semibold text-accent-cyan">
                DEVOPS // SRE // IT SUPPORT
              </span>
              <span className="text-text-secondary">ID: {hero.badgeId}</span>
            </div>

            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[var(--color-border-cyan-active)] bg-surface-1 md:h-[120px] md:w-[120px]">
              <Image
                src={hero.profileImage}
                alt={`${hero.name} portrait`}
                width={120}
                height={120}
                sizes="(max-width: 767px) 96px, 120px"
                preload
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col items-center gap-1 text-center">
              <p className="text-[24px] font-semibold leading-tight text-text-primary">
                {hero.name}
              </p>
              <p className="text-[14px] font-normal text-text-secondary">
                {hero.badgeSubtitle}
              </p>
            </div>

            <div className="flex w-full items-center justify-between rounded-full border border-border-subtle bg-bg-canvas px-3 py-2 font-mono text-[12px] md:rounded-lg">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent-emerald"
                />
                <span className="font-semibold text-accent-emerald">
                  ACTIVE
                </span>
              </div>
              <span className="text-text-secondary">{hero.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
