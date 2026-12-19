"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE_SMOOTH } from "@/components/MotionPrimitives";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "personal-summary", label: "About" },
  { id: "tech-stack", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contacts", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("personal-summary");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-bg-header backdrop-blur-md">
      <a
        href="#personal-summary"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-text-on-primary focus:outline-2 focus:outline-offset-2 focus:outline-accent-cyan"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 lg:px-8 xl:px-0 md:h-[68px]"
      >
        <a
          href="#personal-summary"
          onClick={() => handleNavClick("personal-summary")}
          className="flex shrink-0 items-center gap-2 rounded-sm transition-colors duration-[180ms] ease-[var(--motion-ease)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent-emerald"
          />
          <span className="text-[16px] font-semibold text-text-primary">
            Wahyu Suseno
          </span>
        </a>

        <ul className="hidden items-center md:flex md:gap-2 lg:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors duration-[180ms] ease-[var(--motion-ease)] lg:text-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                    isActive
                      ? "font-semibold text-text-primary"
                      : "font-normal text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full border border-[var(--color-border-cyan-subtle)] bg-badge-bg"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <m.span
                      layoutId="nav-active-underline"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-accent-cyan"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-2 text-text-primary transition-[background-color,border-color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:bg-surface-hover active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan md:hidden"
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M3 5H17M3 10H17M3 15H17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="mobile-nav-menu"
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="border-t border-border-subtle bg-surface-1/95 px-5 py-4 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: index * 0.025,
                      ease: EASE_SMOOTH,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] transition-colors duration-[180ms] ease-[var(--motion-ease)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                        isActive
                          ? "bg-badge-bg font-semibold text-accent-cyan"
                          : "font-normal text-text-secondary hover:bg-surface-2 hover:text-text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
                        />
                      )}
                    </a>
                  </m.li>
                );
              })}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
