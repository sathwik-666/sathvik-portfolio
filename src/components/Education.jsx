import { education } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function Education() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="education"
      ref={ref}
      className={`py-section-md border-t border-dark-outline-variant/60 scroll-mt-16 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-dark-primary">EDUCATION</span>
        <h2 className="font-headline text-display-md-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Academic Background
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {education.map((item) => (
          <article
            key={item.degree}
            className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant"
          >
            <header className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-dark-secondary tabular-nums">
                  {item.level}
                </span>
                {item.badge && (
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-dark-primary-container/30 border border-dark-primary/40 font-label text-label-sm text-dark-primary tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <h3 className="font-headline text-title-lg text-dark-on-surface">{item.degree}</h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">{item.subtitle}</p>
            </header>
            <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
              {item.details}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
