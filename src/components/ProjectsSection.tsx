import type { ProjectItem } from "@/data/cv";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

function TechStackPills({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center rounded-[4px] border border-[var(--color-border-cyan-subtle)] bg-badge-bg px-2.5 py-1 font-mono text-[13px] font-normal leading-none text-accent-cyan"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function RepoLink({ project }: { project: ProjectItem }) {
  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.title} repository on GitHub`}
      className="inline-flex w-fit items-center whitespace-nowrap rounded-sm font-mono text-[13px] font-semibold text-accent-cyan transition-colors duration-[180ms] ease-[var(--motion-ease)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
    >
      View Repo -&gt;
    </a>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-24 flex flex-col gap-4 md:gap-6"
    >
      <div className="flex flex-col gap-1">
        <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
          03 // PRODUCTION &amp; LAB WORK
        </p>
        <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
          Projects
        </h2>
      </div>

      {/* Desktop 4-column table */}
      <div className="hidden overflow-hidden rounded-xl border border-border-subtle bg-surface-1 md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-2">
              <th
                scope="col"
                className="w-[24%] px-6 py-4 font-mono text-xs font-semibold uppercase text-text-secondary lg:w-[288px]"
              >
                PROJECT TITLE
              </th>
              <th
                scope="col"
                className="px-6 py-4 font-mono text-xs font-semibold uppercase text-text-secondary"
              >
                BRIEF DESCRIPTION
              </th>
              <th
                scope="col"
                className="w-[26%] px-6 py-4 font-mono text-xs font-semibold uppercase text-text-secondary lg:w-[320px]"
              >
                TECH STACK
              </th>
              <th
                scope="col"
                className="w-[136px] px-6 py-4 font-mono text-xs font-semibold uppercase text-text-secondary lg:w-[156px]"
              >
                GITHUB
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.title}
                className="border-b border-border-subtle transition-colors duration-[180ms] ease-[var(--motion-ease)] last:border-b-0 hover:bg-surface-hover/40"
              >
                <td className="px-6 py-6 align-middle text-[17px] font-semibold leading-snug text-text-primary">
                  {project.title}
                </td>
                <td className="px-6 py-6 align-middle text-[15px] font-normal leading-relaxed text-text-secondary">
                  {project.description}
                </td>
                <td className="px-6 py-6 align-middle">
                  <TechStackPills items={project.techStack} />
                </td>
                <td className="px-6 py-6 align-middle">
                  <RepoLink project={project} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked project cards */}
      <div className="flex flex-col gap-4 md:hidden">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col gap-3.5 rounded-xl border border-border-subtle bg-surface-1 p-5"
          >
            <h3 className="text-[17px] font-semibold leading-snug text-text-primary">
              {project.title}
            </h3>
            <p className="text-[15px] font-normal leading-relaxed text-text-secondary">
              {project.description}
            </p>
            <TechStackPills items={project.techStack} />
            <RepoLink project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
