import { profile } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant/60 mt-section-md">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-dark-on-surface-variant text-center sm:text-left">
          © {profile.graduationYear} {profile.name}. Built with React, Vite, Tailwind CSS &amp;
          Obsidian Neural tokens.
        </p>
        <div className="flex items-center gap-gutter-md">
          <a
            href="#hero"
            className="font-label text-label-md text-dark-on-surface-variant hover:text-dark-primary"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
