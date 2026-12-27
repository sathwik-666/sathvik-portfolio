import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const { ref, isVisible } = useRevealOnScroll();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-section-md border-t border-dark-outline-variant/60 scroll-mt-16 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md text-dark-secondary">CONTACT</span>
        <h2 className="font-headline text-display-md-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Let’s Connect
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
          Actively seeking 2027 Software Engineering and Machine Learning internships or full-time
          graduate roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {/* GitHub */}
        <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-dark-primary">
          <div className="flex flex-col gap-gutter-sm">
            <header className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-primary-container/30 border border-dark-primary/40 text-dark-primary">
                <GitHubIcon className="w-4 h-4 fill-current" />
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">GitHub</h3>
            </header>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Browse source code, ML experiments, and repositories.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-dark-outline-variant">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant font-body text-label-lg text-dark-primary transition-colors duration-state-change hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Open GitHub</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </footer>
        </article>

        {/* LinkedIn */}
        <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-dark-secondary">
          <div className="flex flex-col gap-gutter-sm">
            <header className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-secondary-container/30 border border-dark-secondary/40 text-dark-secondary">
                <LinkedInIcon className="w-4 h-4 fill-current" />
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">LinkedIn</h3>
            </header>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Connect for software engineering &amp; ML opportunities.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-dark-outline-variant">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant font-body text-label-lg text-dark-secondary transition-colors duration-state-change hover:border-dark-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Open LinkedIn</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </footer>
        </article>

        {/* Email */}
        <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-dark-primary">
          <div className="flex flex-col gap-gutter-sm">
            <header className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-primary-container/30 border border-dark-primary/40 text-dark-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">Email</h3>
            </header>
            <p className="font-label text-label-md text-dark-on-surface-variant break-all">
              {copied ? `Copied: ${profile.email}` : profile.email}
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-dark-outline-variant flex flex-wrap items-center gap-gutter-sm">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Send Email</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                send
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title="Copy email address"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant font-body text-label-lg transition-colors duration-state-change hover:border-dark-primary hover:text-dark-primary"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
            </button>
          </footer>
        </article>
      </div>
    </section>
  );
}
