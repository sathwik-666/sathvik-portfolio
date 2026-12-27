import { useEffect } from 'react';
import { profile } from '../data/portfolioData';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-dark-scrim/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg p-gutter-xl rounded-xl bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-lg"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md text-dark-primary">RESUME SUMMARY</span>
            <h2 id="resume-modal-title" className="font-headline text-headline-md text-dark-on-surface">
              {profile.name} — CV
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm text-body-sm text-dark-on-surface-variant">
          <p>
            <strong className="text-dark-on-surface">Education:</strong> B.E. Artificial
            Intelligence &amp; Machine Learning (Final Year), CGPA {profile.cgpa}/10
          </p>
          <p>
            <strong className="text-dark-on-surface">Core Stack:</strong> Python, HTML, CSS,
            JavaScript, Machine Learning, Data Analytics
          </p>
          {!profile.resumeUrl && (
            <p className="text-dark-on-surface-variant/80 text-body-sm pt-gutter-xs border-t border-dark-outline-variant/60">
              To enable PDF downloads, place your resume at{' '}
              <code className="font-label text-label-sm text-dark-primary">public/resume.pdf</code>{' '}
              and set <code className="font-label text-label-sm text-dark-primary">resumeUrl</code>{' '}
              in <code className="font-label text-label-sm text-dark-primary">src/data/portfolioData.js</code>.
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-gutter-sm">
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg hover:-translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg hover:-translate-y-0.5 transition-transform duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Close Summary</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
