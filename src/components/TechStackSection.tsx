"use client";

import { m } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SectionReveal } from "@/components/MotionPrimitives";
import type { SkillCategory } from "@/data/cv";

interface TechStackSectionProps {
  categories: SkillCategory[];
}

function getPageSizeForWidth(width: number): number {
  if (width >= 1024) return 8;
  if (width >= 640) return 4;
  return 2;
}

export function TechStackSection({ categories }: TechStackSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(8);
  const [hasMounted, setHasMounted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    width: number;
    axis: "pending" | "x" | "y";
  } | null>(null);

  useEffect(() => {
    const updatePageSize = () => {
      setPageSize(getPageSizeForWidth(window.innerWidth));
      setHasMounted(true);
    };
    updatePageSize();
    window.addEventListener("resize", updatePageSize);
    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  const allSkills = categories.flatMap((category) =>
    category.skills.map((skill) => ({
      ...skill,
      categoryId: category.id,
      categoryLabel: category.shortName,
    }))
  );

  const visibleSkills = activeCategoryId
    ? allSkills.filter((skill) => skill.categoryId === activeCategoryId)
    : allSkills;

  const totalPages = Math.max(1, Math.ceil(visibleSkills.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const pageChunks: (typeof visibleSkills)[] = [];
  for (let i = 0; i < visibleSkills.length; i += pageSize) {
    pageChunks.push(visibleSkills.slice(i, i + pageSize));
  }

  const canGoPrev = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  const handleCategoryClick = (categoryId: string | null) => {
    setActiveCategoryId((prev) =>
      categoryId === null ? null : prev === categoryId ? null : categoryId
    );
    setPage(0);
    setIsDragging(false);
    setDragOffset(0);
    dragStateRef.current = null;
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(0, Math.min(prev, totalPages - 1) - 1));
  };

  const handleNextPage = () => {
    setPage((prev) =>
      Math.min(totalPages - 1, Math.min(prev, totalPages - 1) + 1)
    );
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const width = viewportRef.current?.clientWidth ?? 0;
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      width,
      axis: "pending",
    };
  };

  const applyRubberBand = (dx: number) =>
    (currentPage === 0 && dx > 0) || (currentPage === totalPages - 1 && dx < 0)
      ? dx * 0.3
      : dx;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (state.axis === "pending") {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
        state.axis = "y";
        return;
      }
      if (Math.abs(dx) > 4) {
        state.axis = "x";
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      } else {
        return;
      }
    }

    if (state.axis !== "x") return;
    setDragOffset(applyRubberBand(dx));
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture was already released
      }
    }

    if (!cancelled && state.axis === "x") {
      const effectiveOffset = applyRubberBand(event.clientX - state.startX);
      const threshold =
        state.width > 0 ? Math.min(60, state.width * 0.18) : 60;

      if (effectiveOffset < -threshold && canGoNext) {
        setPage(currentPage + 1);
      } else if (effectiveOffset > threshold && canGoPrev) {
        setPage(currentPage - 1);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    dragStateRef.current = null;
  };

  const isAllActive = activeCategoryId === null;

  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 flex flex-col gap-4 md:gap-6"
    >
      <SectionReveal className="flex flex-col gap-4 md:gap-6">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
            02 // INFRASTRUCTURE MATRIX
          </p>
          <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
            Tech Stack &amp; Skills
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => handleCategoryClick(null)}
            aria-pressed={isAllActive}
            className={`relative inline-flex h-9 items-center gap-2 rounded-full border px-4 font-mono text-[12px] transition-[border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
              isAllActive
                ? "border-transparent font-semibold text-accent-cyan"
                : "border-border-subtle bg-surface-2 font-normal text-text-secondary hover:border-[var(--color-border-cyan-subtle)] hover:text-text-primary"
            }`}
          >
            {isAllActive && (
              <m.span
                layoutId="skill-category-active"
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full border border-[var(--color-border-cyan-active)] bg-badge-bg"
              />
            )}
            {isAllActive && (
              <span
                aria-hidden="true"
                className="relative z-10 h-2 w-2 rounded-full bg-accent-cyan"
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {categories.map((category) => {
            const isActive = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                aria-pressed={isActive}
                className={`relative inline-flex h-9 items-center gap-2 rounded-full border px-4 font-mono text-[12px] transition-[border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                  isActive
                    ? "border-transparent font-semibold text-accent-cyan"
                    : "border-border-subtle bg-surface-2 font-normal text-text-secondary hover:border-[var(--color-border-cyan-subtle)] hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="skill-category-active"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-[var(--color-border-cyan-active)] bg-badge-bg"
                  />
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-2 w-2 rounded-full bg-accent-cyan"
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>
      </SectionReveal>

      <div className="flex flex-col gap-4">
        <div className="relative flex min-h-8 items-center justify-center gap-2 md:min-h-0">
          {canGoPrev && (
            <button
              type="button"
              onClick={handlePrevPage}
              aria-label="Previous skills page"
              className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-2 text-text-primary transition-[background-color,border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:border-accent-cyan hover:bg-surface-hover active:scale-[0.95] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan md:hidden"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          <div
            role="navigation"
            aria-label="Skills pagination"
            className="flex items-center justify-center gap-0.5"
          >
            {Array.from({ length: totalPages }, (_, index) => {
              const isCurrent = index === currentPage;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index)}
                  aria-label={`Page ${index + 1} of ${totalPages}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className="group flex h-7 min-w-6 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-cyan"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 rounded-full transition-[width,background-color] duration-[200ms] ease-[var(--motion-ease)] ${
                      isCurrent
                        ? "w-6 bg-accent-cyan"
                        : "w-2 bg-border-subtle group-hover:bg-text-secondary"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {canGoNext && (
            <button
              type="button"
              onClick={handleNextPage}
              aria-label="Next skills page"
              className="absolute right-0 flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-2 text-text-primary transition-[background-color,border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:border-accent-cyan hover:bg-surface-hover active:scale-[0.95] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan md:hidden"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden w-10 shrink-0 md:flex md:items-center md:justify-center">
            {canGoPrev && (
              <button
                type="button"
                onClick={handlePrevPage}
                aria-label="Previous skills page"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-2 text-text-primary transition-[background-color,border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:border-accent-cyan hover:bg-surface-hover active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M10 3.5L5.5 8L10 12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishDrag(e, false)}
            onPointerCancel={(e) => finishDrag(e, true)}
            onDragStart={(e) => e.preventDefault()}
            className="min-w-0 flex-1 cursor-grab touch-pan-y select-none overflow-hidden py-2 active:cursor-grabbing"
          >
            <div className="-mx-2">
              <div
                key={activeCategoryId ?? "all"}
                style={{
                  transform: isDragging
                    ? `translateX(calc(-${currentPage * 100}% + ${dragOffset}px))`
                    : `translateX(-${currentPage * 100}%)`,
                }}
                className={`flex ${
                  isDragging
                    ? "transition-none"
                    : "transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                }`}
              >
                {pageChunks.map((chunk, pageIndex) => {
                  const isActivePage = pageIndex === currentPage;
                  const slideDisplayClass =
                    !hasMounted && pageIndex > 0 ? "hidden" : "grid";
                  return (
                    <div
                      key={pageIndex}
                      aria-hidden={!isActivePage}
                      inert={!isActivePage}
                      className={`${slideDisplayClass} w-full shrink-0 grid-cols-1 content-start gap-3.5 px-2 sm:grid-cols-2 md:min-h-[200px] md:gap-4 lg:grid-cols-4`}
                    >
                    {chunk.map((skill, index) => {
                      const ssrVisibilityClass =
                        !hasMounted && pageIndex === 0
                          ? index >= 4
                            ? "hidden lg:flex"
                            : index >= 2
                              ? "hidden sm:flex"
                              : "flex"
                          : "flex";
                      return (
                        <div
                          key={`${skill.categoryId}-${skill.name}`}
                          tabIndex={isActivePage ? undefined : -1}
                          style={{ animationDelay: `${index * 20}ms` }}
                          className={`group/tile animate-skill-card ${ssrVisibilityClass} h-[92px] items-center gap-3.5 rounded-xl border border-border-subtle bg-surface-2 p-4 transition-[transform,border-color,background-color,box-shadow] duration-[200ms] ease-[var(--motion-ease)] hover:-translate-y-1 hover:border-accent-cyan hover:bg-surface-hover hover:shadow-[0_10px_24px_rgba(14,165,233,0.12)] motion-reduce:transition-none motion-reduce:transform-none md:p-5`}
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-1 font-mono text-[13px] font-semibold text-accent-cyan transition-[transform,border-color,background-color] duration-[200ms] ease-[var(--motion-ease)] group-hover/tile:scale-105 group-hover/tile:border-[var(--color-border-cyan-active)] group-hover/tile:bg-badge-bg motion-reduce:transition-none motion-reduce:transform-none">
                            {skill.iconPath ? (
                              <Image
                                src={skill.iconPath}
                                alt=""
                                width={28}
                                height={28}
                                sizes="28px"
                                loading="lazy"
                                className="h-7 w-7 rounded-[4px] object-contain"
                              />
                            ) : (
                              skill.glyph
                            )}
                          </div>
                          <div className="flex min-w-0 flex-col gap-1">
                            <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-text-primary transition-colors duration-[200ms] ease-[var(--motion-ease)] group-hover/tile:text-white motion-reduce:transition-none md:text-base md:leading-snug">
                              {skill.name}
                            </span>
                            <span className="truncate font-mono text-xs leading-normal text-text-secondary transition-colors duration-[200ms] ease-[var(--motion-ease)] group-hover/tile:text-accent-cyan motion-reduce:transition-none md:text-[13px]">
                              {skill.categoryLabel}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
              </div>
            </div>
          </div>

          <div className="hidden w-10 shrink-0 md:flex md:items-center md:justify-center">
            {canGoNext && (
              <button
                type="button"
                onClick={handleNextPage}
                aria-label="Next skills page"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-2 text-text-primary transition-[background-color,border-color,color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:border-accent-cyan hover:bg-surface-hover active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
