import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FolderOpen,
  Github,
  ImagePlus,
  Layers,
  Trash2,
} from 'lucide-react';
import {
  PROJECTS,
  UPCOMING_PROJECT_TRACKS,
  type ProjectItem,
} from '../data/projects';
import { getPreviewFileKind } from '../utils/portfolioHelpers';
import { Modal } from './Modal';
import { SectionHeading } from './SectionHeading';

interface LocalScreenshot {
  id: string;
  src: string;
  name: string;
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [localScreenshots, setLocalScreenshots] = useState<
    Record<string, LocalScreenshot[]>
  >({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      Object.values(localScreenshots)
        .flat()
        .forEach((shot) => URL.revokeObjectURL(shot.src));
    };
    // Cleanup any created object URLs on unmount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddScreenshot = (
    projectId: string,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (getPreviewFileKind(file.name, file.type) !== 'image') {
      setUploadError('Please choose a PNG, JPG, or WebP screenshot.');
      event.target.value = '';
      return;
    }
    const nextShot: LocalScreenshot = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      src: URL.createObjectURL(file),
      name: file.name,
    };
    setLocalScreenshots((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] ?? []), nextShot],
    }));
    setUploadError(null);
    event.target.value = '';
  };

  const handleRemoveScreenshot = (projectId: string, shotId: string) => {
    setLocalScreenshots((prev) => {
      const existing = prev[projectId] ?? [];
      const target = existing.find((item) => item.id === shotId);
      if (target) {
        URL.revokeObjectURL(target.src);
      }
      return {
        ...prev,
        [projectId]: existing.filter((item) => item.id !== shotId),
      };
    });
  };

  const getAllScreenshots = (project: ProjectItem) => {
    const saved = project.screenshots.map((shot, idx) => ({
      id: `saved-${idx}`,
      src: shot.src,
      alt: shot.alt,
      isLocal: false,
    }));
    const preview = (localScreenshots[project.id] ?? []).map((shot) => ({
      id: shot.id,
      src: shot.src,
      alt: `${project.name} local preview screenshot: ${shot.name}`,
      isLocal: true,
    }));
    return [...saved, ...preview];
  };

  const activeScreenshots = selectedProject
    ? getAllScreenshots(selectedProject)
    : [];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#0B1526]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          title="Project Portfolio"
          id="projects-heading"
          subtitle="Applied personal work translating accounting, finance and business concepts into structured digital solutions."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, projectIndex) => {
            const shots = getAllScreenshots(project);
            const coverShot = shots[0];

            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F1B30]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative flex flex-col justify-between border-b border-slate-200 bg-[#0F1F3D] p-7 text-white lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9 dark:border-slate-800 dark:bg-[#070E1A]">
                    {coverShot ? (
                      <div className="relative -m-7 flex h-full min-h-[280px] flex-col lg:-m-9">
                        <img
                          src={coverShot.src}
                          alt={coverShot.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <div className="bg-gradient-to-t from-[#070E1A]/90 via-[#070E1A]/40 to-transparent p-6 absolute inset-x-0 bottom-0">
                          <p className="text-xs font-medium text-slate-200">
                            {project.projectType} · {project.category}
                          </p>
                          <p className="mt-1 font-display text-2xl font-bold text-white">
                            {project.name}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-20"
                        />
                        <div className="relative">
                          <p className="font-mono text-xs text-blue-300">
                            Featured · {String(projectIndex + 1).padStart(2, '0')}
                          </p>
                          <p className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-[2.1rem]">
                            {project.name}
                          </p>
                          <p className="mt-2 text-sm text-slate-300">
                            {project.category}
                          </p>
                        </div>

                        <div className="relative mt-10 border-t border-white/15 pt-5">
                          <p className="text-xs font-medium text-slate-300">
                            Core indicator scope
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-slate-100">
                            {project.indicators.join(' · ')}
                          </p>
                          <p className="mt-5 text-xs text-slate-400">
                            Visit the live application to explore {project.name} directly, or open Project Details for full scope and screenshots.
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-9">
                    <div>
                      <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                        {project.projectType} · {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1526] sm:text-3xl dark:text-slate-50">
                        {project.name}
                      </h3>

                      <p className="mt-4 max-w-[65ch] text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>

                      <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Project highlights
                        </h4>
                        <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-200">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Verified tooling &amp; hosting:{' '}
                        </span>
                        <span>{project.verifiedTechnologies.join(' · ')}</span>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0F1F3D] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                        >
                          <span>Visit Live Project</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1526] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-transparent dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800/60"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>View Source Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setUploadError(null);
                          setSelectedProject(project);
                        }}
                        aria-label={`View project details for ${project.name}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium text-[#1D4ED8] transition-colors duration-150 hover:underline dark:text-[#60A5FA]"
                      >
                        <span>View Project Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0B1526] dark:text-slate-100">
                Upcoming Portfolio Tracks
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Planned areas for future additions. These slots represent upcoming tracks, not completed projects.
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Planned future additions
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_PROJECT_TRACKS.map((track) => (
              <div
                key={track.id}
                className="flex flex-col justify-between rounded-lg border border-dashed border-slate-300 bg-white/70 p-5 dark:border-slate-700 dark:bg-[#0F1B30]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upcoming track</span>
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-[15px] font-semibold text-[#0B1526] dark:text-slate-100">
                    {track.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {track.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.name ?? ''}
        subtitle={
          selectedProject
            ? `${selectedProject.projectType} · ${selectedProject.category}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div>
              <h4 className="font-display text-sm font-bold text-[#0B1526] dark:text-slate-100">
                Detailed Overview
              </h4>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.detailedOverview}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 md:grid-cols-2 dark:border-slate-800">
              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1526] dark:text-slate-100">
                  Project Objectives
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedProject.objectives.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1526] dark:text-slate-100">
                  Key Focus Areas
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedProject.keyFeatures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Layers
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0B1526] dark:text-slate-100">
                    Application Screenshots
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Only real screenshots are displayed. Preview files locally or commit paths in src/data/projects.ts.
                  </p>
                </div>
                <div>
                    <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) =>
                      handleAddScreenshot(selectedProject.id, event)
                    }
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-medium text-[#0B1526] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview screenshot</span>
                  </button>
                </div>
              </div>

              {uploadError && (
                <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
                  {uploadError}
                </p>
              )}

              {activeScreenshots.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {activeScreenshots.map((shot) => (
                    <figure
                      key={shot.id}
                      className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#070E1A]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      {shot.isLocal && (
                        <figcaption className="flex items-center justify-between px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>Local session preview</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveScreenshot(selectedProject.id, shot.id)
                            }
                            aria-label="Remove local screenshot preview"
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-[#070E1A] dark:text-slate-400">
                  No screenshots attached yet. Visit the live project to inspect {selectedProject.name} directly.
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Verified: {selectedProject.verifiedTechnologies.join(' · ')}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0F1F3D] px-4 text-xs font-medium text-white transition-colors hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                  >
                    <span>Visit Live Project</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 px-4 text-xs font-medium text-[#0B1526] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
