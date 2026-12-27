import { skills } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function Skills() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-section-md border-t border-dark-outline-variant/60 scroll-mt-16 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-dark-primary">TECHNICAL SKILLS</span>
        <h2 className="font-headline text-display-md-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Core Engineering &amp; ML Stack
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
          Languages, web technologies, and analytical frameworks used across academic research and
          software projects.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {skills.map((skill) => {
          const isPrimary = skill.accent === 'primary';
          return (
            <article
              key={skill.name}
              className={`h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 ${
                isPrimary ? 'hover:border-dark-primary' : 'hover:border-dark-secondary'
              }`}
            >
              <header className="flex items-center gap-gutter-md">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-md border ${
                    isPrimary
                      ? 'bg-dark-primary-container/30 border-dark-primary/40 text-dark-primary'
                      : 'bg-dark-secondary-container/30 border-dark-secondary/40 text-dark-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {skill.icon}
                  </span>
                </span>
                <div>
                  <h3 className="font-headline text-title-lg text-dark-on-surface">{skill.name}</h3>
                  <p
                    className={`font-label text-label-md ${
                      isPrimary ? 'text-dark-primary' : 'text-dark-secondary'
                    }`}
                  >
                    {skill.subtitle}
                  </p>
                </div>
              </header>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                {skill.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
