"use client";

import Image from "next/image";
import { SectionReveal, Tilt3DCard } from "@/components/MotionPrimitives";
import type { EducationData } from "@/data/cv";

interface EducationSectionProps {
  education: EducationData;
}

export function EducationSection({ education }: EducationSectionProps) {
  const ieltsVerifyUrl = education.languages.find(
    (item) => item.ieltsVerifyUrl
  )?.ieltsVerifyUrl;

  return (
    <section
      id="education"
      className="scroll-mt-24 flex flex-col gap-4 md:gap-6"
    >
      <SectionReveal className="flex flex-col gap-1">
        <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
          05 // ACADEMIC BACKGROUND
        </p>
        <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
          Education &amp; Languages
        </h2>
      </SectionReveal>

      <div className="flex flex-col gap-4 md:gap-6">
        <SectionReveal delay={0.04}>
          <Tilt3DCard
            maxTilt={5}
            innerClassName="flex flex-col-reverse rounded-2xl border border-border-subtle bg-surface-1 transition-[border-color,box-shadow] duration-[220ms] ease-[var(--motion-ease)] hover:border-[var(--color-border-cyan-subtle)] hover:shadow-[0_14px_30px_rgba(14,165,233,0.1)] md:flex-row"
          >
            <div className="flex flex-1 flex-col items-start justify-center gap-4 p-5 text-left md:gap-5 md:p-8">
              <div className="flex w-full flex-col items-start gap-2">
                <span className="text-[18px] font-semibold leading-tight text-text-primary">
                  Education
                </span>
                <span className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
                  UNDERGRADUATE DEGREE
                </span>
                <h3 className="text-[22px] font-semibold leading-[30px] text-text-primary md:text-[24px] md:leading-[32px]">
                  {education.degree}
                </h3>
                <p className="text-[14px] font-normal text-text-secondary">
                  {education.institution}
                </p>
              </div>

              <div className="flex w-full flex-wrap items-center justify-start gap-2 md:gap-3">
                <span className="inline-flex h-8 items-center rounded-full border border-[var(--color-border-amber)] bg-badge-amber-bg px-3 font-mono text-[12px] font-semibold text-accent-amber md:px-4">
                  GPA {education.gpa}
                </span>
                <span className="inline-flex h-8 items-center rounded-full border border-border-subtle bg-surface-2 px-3 font-mono text-[12px] font-semibold text-text-primary md:px-4">
                  Graduation Year of {education.graduationYear}
                </span>
              </div>
            </div>

            <div className="flex h-[160px] w-full shrink-0 items-center justify-center rounded-t-[15px] border-b border-border-subtle bg-surface-2 p-5 md:h-auto md:w-[240px] md:rounded-t-none md:rounded-r-[15px] md:border-b-0 md:border-l md:p-6 lg:w-[280px] lg:p-8">
              <Image
                src={education.photoPath}
                alt={`${education.institution} crest`}
                width={200}
                height={200}
                sizes="(max-width: 767px) 116px, 140px"
                loading="lazy"
                className="h-[116px] w-auto object-contain md:h-[140px]"
              />
            </div>
          </Tilt3DCard>
        </SectionReveal>

        <SectionReveal
          delay={0.09}
          className="flex w-full flex-col items-start gap-3 rounded-2xl border border-border-subtle bg-surface-1 p-5 text-left md:px-8 md:py-6"
        >
          <span className="text-[18px] font-semibold leading-tight text-text-primary">
            Languages
          </span>

          <div className="flex w-full flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:justify-start">
            {education.languages.map((item) => (
              <span
                key={item.language}
                className="inline-flex min-h-8 max-w-full items-center rounded-xl border border-border-subtle bg-surface-2 px-3 py-1.5 text-left font-mono text-[12px] font-normal leading-snug text-text-primary md:rounded-full"
              >
                {item.language} ({item.proficiency})
              </span>
            ))}

            {ieltsVerifyUrl && (
              <a
                href={ieltsVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View IELTS Certificate"
                className="inline-flex h-8 w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--color-border-emerald)] bg-badge-emerald-bg px-3 font-mono text-[12px] font-semibold text-accent-emerald transition-[background-color,border-color,transform] duration-[180ms] ease-[var(--motion-ease)] hover:bg-accent-emerald/20 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-emerald"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent-emerald"
                />
                <span>IELTS Certificate -&gt;</span>
              </a>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
