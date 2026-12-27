import profilePhoto from '../assets/profile.png';
import { profile } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  return (
    <section
      id="hero"
      className="py-section-md md:py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl md:gap-gutter-lg lg:gap-gutter-xl items-center scroll-mt-16"
    >
      <div className="md:col-span-7 flex flex-col gap-gutter-lg">
        <div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high/80 backdrop-blur-md border border-dark-outline-variant text-dark-secondary">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              terminal
            </span>
            <span className="font-label text-label-md">{profile.badge}</span>
          </span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-dark-on-surface text-balance">
            {profile.name}
          </h1>

          <p className="font-headline text-title-lg lg:text-headline-md text-dark-primary text-balance">
            {profile.role}
          </p>

          <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            {profile.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-dark-primary-container text-dark-on-primary-container font-body transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-body text-label-lg">Download Resume</span>
          </a>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
          aria-label="Social and contact links"
        >
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface-variant transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <GitHubIcon />
            <span className="font-body text-label-lg">GitHub</span>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface-variant transition-colors duration-state-change ease-state-change hover:border-dark-secondary hover:text-dark-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <LinkedInIcon />
            <span className="font-body text-label-lg">LinkedIn</span>
          </a>

          <a
            href={`mailto:${profile.email}`}
            aria-label={`Send email to ${profile.name}`}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface-variant transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mail
            </span>
            <span className="font-body text-label-lg">Email</span>
          </a>
        </div>
      </div>

      <div className="md:col-span-5 flex justify-center md:justify-end">
        <div className="relative w-full max-w-[264px] sm:max-w-[288px] md:max-w-[300px] lg:max-w-[340px] p-gutter-md rounded-xl bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant">
          <img
            src={profilePhoto}
            alt={`Portrait of ${profile.name}, Artificial Intelligence and Machine Learning student`}
            className="w-full aspect-square object-cover object-top rounded-lg"
          />
          <div className="mt-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-dark-on-surface truncate">
                {profile.location}
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                {profile.availability}
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
              {profile.graduationYear}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
