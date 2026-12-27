import { projects } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { GitHubIcon } from './SocialIcons';

export function Projects() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-section-md border-t border-dark-outline-variant/60 scroll-mt-16 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-dark-secondary">PROJECTS</span>
        <h2 className="font-headline text-display-md-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Selected Work
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
          Space reserved for real software engineering and machine learning projects. Update the
          entries inside{' '}
          <code className="font-label text-label-md text-dark-primary bg-dark-surface-container-high px-gutter-xs py-0.5 rounded-sm">
            src/data/portfolioData.js
          </code>{' '}
          to showcase your work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {projects.map((project) => {
          const isPrimary = project.accent === 'primary';
          const hasLinks = Boolean(project.repoUrl || project.demoUrl);

          return (
            <article
              key={project.slot}
              className={`h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dashed border-dark-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 ${
                hasLinks ? 'border-solid' : ''
              } ${isPrimary ? 'hover:border-dark-primary' : 'hover:border-dark-secondary'}`}
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-md tabular-nums ${
                      isPrimary ? 'text-dark-primary' : 'text-dark-secondary'
                    }`}
                  >
                    PROJECT {project.slot}
                  </span>
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full border font-label text-label-sm ${
                      isPrimary
                        ? 'bg-dark-primary-container/20 border-dark-primary/40 text-dark-primary'
                        : 'bg-dark-secondary-container/20 border-dark-secondary/40 text-dark-secondary'
                    }`}
                  >
                    {project.status}
                  </span>
                </header>

                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-gutter-xs">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-label text-label-sm text-dark-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="pt-gutter-sm border-t border-dark-outline-variant flex flex-wrap items-center gap-gutter-sm">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant font-body text-label-lg text-dark-primary transition-colors duration-state-change hover:border-dark-primary"
                  >
                    <GitHubIcon className="w-4 h-4 fill-current" />
                    <span>View Source</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-on-surface-variant">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      add_circle
                    </span>
                    Add project link when ready
                  </span>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg transition-transform duration-state-change hover:-translate-y-0.5"
                  >
                    <span>Live Demo</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                )}
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
