import { about } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function About() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-section-md border-t border-dark-outline-variant/60 scroll-mt-16 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-dark-secondary">{about.eyebrow}</span>
          <h2 className="font-headline text-display-md-mobile md:text-headline-lg text-dark-on-surface text-balance">
            {about.heading}
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant flex flex-col gap-gutter-md">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-body-md text-dark-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="h-full p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant flex flex-col gap-gutter-xs"
              >
                <span
                  className={`font-headline text-headline-lg ${
                    item.accent === 'primary' ? 'text-dark-primary' : 'text-dark-secondary'
                  } ${item.tabular ? 'tabular-nums' : ''}`}
                >
                  {item.value}
                </span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
