"use client";

import { m } from "motion/react";
import Image from "next/image";
import { EASE_SMOOTH, SectionReveal } from "@/components/MotionPrimitives";
import type { CertificationItem } from "@/data/cv";

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 flex flex-col gap-4 md:gap-6"
    >
      <SectionReveal className="flex flex-col gap-1">
        <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
          04 // VERIFIED CREDENTIALS
        </p>
        <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
          Training &amp; Certifications
        </h2>
      </SectionReveal>

      <div className="flex flex-col gap-4 md:gap-3">
        {certifications.map((cert, index) => (
          <m.article
            key={cert.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.38,
              delay: index * 0.05,
              ease: EASE_SMOOTH,
            }}
            className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-1 p-4 transition-colors duration-[180ms] ease-[var(--motion-ease)] hover:border-[var(--color-border-cyan-subtle)] md:flex-row md:items-center md:justify-between md:gap-4 md:px-5 md:py-4"
          >
            <div className="flex items-center gap-3 md:min-w-0 md:flex-1 md:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-2 md:h-12 md:w-12">
                <Image
                  src={cert.badgePath}
                  alt={`${cert.title} badge`}
                  width={48}
                  height={48}
                  sizes="(max-width: 767px) 44px, 48px"
                  loading="lazy"
                  className={
                    cert.badgePath.endsWith(".svg")
                      ? "h-full w-full object-cover"
                      : "h-full w-full object-contain p-1"
                  }
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="text-[17px] font-semibold leading-snug text-text-primary">
                  {cert.title}
                </h3>
                <p className="text-sm font-normal leading-snug text-text-secondary">
                  {cert.issuer}
                  {cert.date ? `  |  ${cert.date}` : ""}
                </p>
              </div>
            </div>

            {cert.verifyUrl ? (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.title} credential`}
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--color-border-emerald)] bg-badge-emerald-bg px-3.5 py-1.5 font-mono text-[13px] font-semibold leading-none text-accent-emerald transition-[background-color,border-color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:bg-accent-emerald/20 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-emerald"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent-emerald"
                />
                <span>Verify Credential -&gt;</span>
              </a>
            ) : (
              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-border-subtle bg-surface-2 px-3.5 py-1.5 font-mono text-[13px] font-normal leading-none text-text-secondary">
                Program Completed
              </span>
            )}
          </m.article>
        ))}
      </div>
    </section>
  );
}
