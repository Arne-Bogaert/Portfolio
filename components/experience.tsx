import Image from 'next/image';
import { siteConfig } from '@/lib/config';

export function Experience() {
  // Sort by startYear descending; on a tie, ongoing roles (endYear null) come first
  const sortedExperiences = [...siteConfig.experiences].sort(
    (a, b) =>
      b.startYear - a.startYear || (b.endYear ?? 9999) - (a.endYear ?? 9999),
  );

  return (
    <section
      id="experience"
      className="section-light flex min-h-screen items-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h2 className="mb-16 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Experience
        </h2>

        <div className="relative">
          {/* Timeline line: left on mobile, centered from md */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px bg-[var(--section-border)] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-10 md:space-y-12">
            {sortedExperiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const period =
                exp.endYear === exp.startYear
                  ? `${exp.startYear}`
                  : `${exp.startYear} - ${exp.endYear ?? 'Present'}`;

              return (
                <li
                  key={`${exp.company}-${exp.role}`}
                  className="group relative pl-16 md:pl-0"
                >
                  {/* Timeline marker */}
                  <div className="absolute left-5 top-4 z-10 -translate-x-1/2 md:left-1/2">
                    {exp.logo ? (
                      <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[var(--section-border)] bg-[var(--section-card)]">
                        <Image
                          src={exp.logo}
                          alt=""
                          width={40}
                          height={40}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mt-3.5 h-3 w-3 rounded-full border-2 border-[var(--section-fg)] bg-[var(--section-bg)]" />
                    )}
                  </div>

                  <div
                    className={`relative md:w-[calc(50%-2rem)] ${
                      isLeft
                        ? 'md:mr-auto md:pr-8 md:text-right'
                        : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    {/* Connector line (desktop) */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-7 hidden h-px w-8 bg-[var(--section-border)] md:block ${
                        isLeft ? 'right-0' : 'left-0'
                      }`}
                    />

                    <article className="rounded-xl border border-[var(--section-border)] bg-[var(--section-card)] p-5 transition-shadow duration-300 group-hover:shadow-lg">
                      <p className="mb-2 font-mono text-xs tabular-nums text-[var(--section-muted)]">
                        {period}
                      </p>
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[var(--section-muted)] transition-colors hover:text-[var(--section-fg)] hover:underline"
                      >
                        {exp.company}
                      </a>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--section-muted)]">
                        {exp.description}
                      </p>

                      <ul
                        className={`mt-4 flex flex-wrap gap-2 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        {exp.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md bg-[var(--section-bg)] px-2 py-1 text-xs font-medium"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
