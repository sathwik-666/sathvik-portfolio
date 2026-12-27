import { useState } from 'react';
import { navLinks, profile } from '../data/portfolioData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-dark-surface/80 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-primary-container text-dark-on-primary-container font-headline text-title-md">
            {profile.initials}
          </span>
          <span className="font-headline text-title-md text-dark-on-surface">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-primary-container text-dark-on-primary-container font-body transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-body text-label-lg">Resume</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-dark-outline-variant bg-dark-surface-container-low/95 backdrop-blur-md"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-gutter-sm font-body text-body-md text-dark-on-surface hover:text-dark-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-dark-primary-container text-dark-on-primary-container font-body"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span className="font-body text-label-lg">Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
