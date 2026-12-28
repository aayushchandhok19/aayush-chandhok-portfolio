import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import {
  BRAND_PILLARS,
  PERSONAL_INFO,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
} from '../data/profile';
import { getPreviewFileKind } from '../utils/portfolioHelpers';

export const Hero: React.FC = () => {
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const [photoNotice, setPhotoNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
      }
    };
  }, [customPhotoUrl]);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const kind = getPreviewFileKind(file.name, file.type);
    if (kind !== 'image') {
      setPhotoNotice('Please select a PNG, JPG, or WebP image file.');
      event.target.value = '';
      return;
    }
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomPhotoUrl(nextUrl);
    setPhotoError(false);
    setPhotoNotice('Local preview active. Update avatarUrl in src/data/profile.ts to save permanently.');
    event.target.value = '';
  };

  const handleResetPhoto = () => {
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    setCustomPhotoUrl(null);
    setPhotoError(false);
    setPhotoNotice(null);
  };

  const activePhotoSrc = customPhotoUrl ?? PERSONAL_INFO.avatarUrl;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070E1A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="animate-enter text-xs font-medium text-[#1D4ED8] sm:text-[13px] dark:text-[#60A5FA]">
              {PERSONAL_INFO.identificationLine}
            </p>

            <h1
              id="hero-heading"
              className="animate-enter mt-4 font-display text-[clamp(2.35rem,4.6vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#0B1526] text-balance dark:text-slate-50"
            >
              {PERSONAL_INFO.fullName}
            </h1>

            <p className="animate-enter-delay-1 mt-3 font-display text-lg font-semibold text-slate-800 sm:text-xl dark:text-slate-200">
              {PERSONAL_INFO.roleHeadline}
            </p>
            <p className="animate-enter-delay-1 mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
              {PERSONAL_INFO.identityLine}
            </p>

            <p className="animate-enter-delay-1 mt-6 max-w-[60ch] text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
              {PERSONAL_INFO.heroIntroduction}
            </p>

            <div className="animate-enter-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <a
                href={RESUME_ASSET_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0F1F3D] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1526] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-transparent dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800/60"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium text-[#1D4ED8] transition-colors duration-150 hover:text-[#1E40AF] hover:underline dark:text-[#60A5FA] dark:hover:text-blue-300"
              >
                Let&apos;s Connect
              </a>
            </div>

            <div className="animate-enter-delay-2 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={RESUME_ASSET_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Resume</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <figure className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#0F1B30]">
              <div className="relative aspect-[4/4.3] w-full flex-1 overflow-hidden bg-white lg:aspect-auto lg:min-h-[420px] dark:bg-slate-900">
                {!photoError ? (
                  <img
                    src={activePhotoSrc}
                    alt={PERSONAL_INFO.avatarAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className={`h-full w-full object-cover object-top transition-transform duration-300 dark:brightness-[0.95] dark:contrast-[1.02] ${
                      customPhotoUrl ? 'scale-100' : 'scale-[1.06]'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 px-6 text-center dark:bg-[#0F1B30]">
                    <span className="font-display text-4xl font-bold tracking-tight text-[#0F1F3D] dark:text-slate-200">
                      {PERSONAL_INFO.initials}
                    </span>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      Portrait photograph unavailable.
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoChange}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0F1B30] dark:text-slate-300">
                <span className="truncate">
                  {PERSONAL_INFO.fullName} · {PERSONAL_INFO.location}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  {customPhotoUrl && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1526] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      aria-label="Restore default profile photograph"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`inline-flex items-center gap-1 rounded px-1.5 py-1 text-slate-500 transition-opacity duration-150 hover:bg-slate-100 hover:text-[#0B1526] focus-visible:opacity-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white ${
                      customPhotoUrl
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                    }`}
                    aria-label="Replace profile photograph for local preview"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview photo</span>
                  </button>
                </div>
              </figcaption>
            </figure>
            {photoNotice && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400" role="status">
                {photoNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 pt-10 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
          {BRAND_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`${
                idx === 0
                  ? 'pb-6 md:pb-0 md:pr-8'
                  : idx === 1
                    ? 'py-6 md:px-8 md:py-0'
                    : 'pt-6 md:pl-8 md:pt-0'
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  {pillar.index}
                </span>
                <h2 className="font-display text-base font-bold text-[#0B1526] dark:text-slate-50">
                  {pillar.title}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
