"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { SectionReveal } from "@/components/MotionPrimitives";
import type { ContactItem } from "@/data/cv";

function GlobePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="aspect-square w-full max-w-[240px] rounded-full border border-[var(--color-border-cyan-subtle)] bg-[radial-gradient(circle_at_35%_30%,rgba(56,189,248,0.16),rgba(15,22,35,0.88)_60%,rgba(9,13,22,0.96)_100%)] md:max-w-[260px]"
    />
  );
}

const InfraGlobe = dynamic(
  () => import("@/components/InfraGlobe").then((mod) => mod.InfraGlobe),
  {
    ssr: false,
    loading: () => <GlobePlaceholder />,
  }
);

interface ContactsFooterProps {
  contacts: ContactItem[];
}

export function ContactsFooter({ contacts }: ContactsFooterProps) {
  return (
    <footer className="mt-auto flex w-full flex-col">
      <section
        id="contacts"
        className="scroll-mt-24 mx-auto w-full max-w-[1200px] px-5 pt-4 pb-12 lg:px-8 xl:px-0 md:pt-8 md:pb-16"
      >
        <SectionReveal className="flex flex-col items-center justify-between gap-8 rounded-2xl border border-border-subtle bg-surface-1 p-6 md:flex-row md:gap-12 md:p-10">
          <div className="flex w-full flex-1 flex-col items-center gap-5 text-center md:items-start md:text-left">
            <div className="flex flex-col items-center gap-1 md:items-start">
              <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
                06 // CONNECT
              </p>
              <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
                Contacts
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-[12px] text-text-secondary tabular-nums">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-cyan"
              />
              <span>Jakarta, Indonesia &middot; 6.2088&deg; S, 106.8456&deg; E</span>
            </div>

            <div className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center md:gap-5">
              {contacts.map((contact) => (
                <a
                  key={contact.platform}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Wahyu Suseno on ${contact.platform}`}
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface-2 px-5 py-4 transition-[transform,border-color,background-color] duration-[200ms] ease-[var(--motion-ease)] hover:-translate-y-0.5 hover:border-accent-cyan hover:bg-surface-hover active:translate-y-0 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan sm:w-auto sm:justify-start md:px-6"
                >
                  <span className="flex h-9 w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f1f5f9] px-2">
                    <Image
                      src={contact.badgePath}
                      alt={contact.platform}
                      width={108}
                      height={36}
                      sizes="108px"
                      loading="lazy"
                      className="h-full w-full object-contain object-center"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[14px] font-semibold text-text-primary transition-[color,transform] duration-[200ms] ease-[var(--motion-ease)] group-hover:translate-x-0.5 group-hover:text-accent-cyan motion-reduce:group-hover:translate-x-0"
                  >
                    -&gt;
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center">
            <InfraGlobe />
          </div>
        </SectionReveal>
      </section>

      <div className="w-full border-t border-border-subtle bg-surface-1 px-5 py-5 text-center md:py-6">
        <p className="font-mono text-[12px] font-normal text-text-secondary">
          &copy; 2026 Wahyu Suseno
        </p>
      </div>
    </footer>
  );
}
