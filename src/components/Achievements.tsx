import React, { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, FileText, Trash2, Upload } from 'lucide-react';
import { FEATURED_ACHIEVEMENT } from '../data/profile';
import {
  getPreviewFileKind,
  type PreviewFileKind,
} from '../utils/portfolioHelpers';
import { SectionHeading } from './SectionHeading';

export const Achievements: React.FC = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewKind, setPreviewKind] = useState<PreviewFileKind>('unsupported');
  const [previewName, setPreviewName] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const kind = getPreviewFileKind(file.name, file.type);
    if (kind === 'unsupported') {
      setErrorMsg('Please select a PNG, JPG, WebP, or PDF certificate file.');
      event.target.value = '';
      return;
    }
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(URL.createObjectURL(file));
    setPreviewKind(kind);
    setPreviewName(file.name);
    setErrorMsg(null);
    event.target.value = '';
  };

  const handleClearPreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setPreviewKind('unsupported');
    setPreviewName('');
  };

  const savedUrl = FEATURED_ACHIEVEMENT.certificateUrl;
  const activeUrl = previewUrl ?? savedUrl;
  const activeKind = previewUrl
    ? previewKind
    : savedUrl
      ? getPreviewFileKind(savedUrl, '')
      : 'unsupported';

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-[#070E1A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          title="Achievements & Recognition"
          id="achievements-heading"
          subtitle="Verified recognition in applied problem-solving and AI-assisted collaboration."
        />

        <article className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#0F1B30]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#0F1F3D] text-white dark:bg-[#2563EB]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                      {FEATURED_ACHIEVEMENT.rankLabel} · {FEATURED_ACHIEVEMENT.date}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Featured achievement
                    </p>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0B1526] text-balance sm:text-[1.75rem] dark:text-slate-50">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>

                <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.72] text-slate-700 dark:text-slate-300">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
                {FEATURED_ACHIEVEMENT.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between border-t border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-[#0B1526]">
              <div className="flex flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-[#F8FAFC] p-5 text-center dark:border-slate-700 dark:bg-[#0F1B30]">
                {activeUrl && activeKind === 'image' ? (
                  <img
                    src={activeUrl}
                    alt={`${FEATURED_ACHIEVEMENT.title} certificate preview`}
                    referrerPolicy="no-referrer"
                    className="max-h-60 w-full rounded object-contain"
                  />
                ) : activeUrl ? (
                  <div className="py-6">
                    <FileText
                      className="mx-auto h-10 w-10 text-[#1D4ED8] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium text-[#0B1526] dark:text-slate-100">
                      {previewName || 'Certificate PDF'}
                    </p>
                    <a
                      href={activeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                    >
                      <span>Open document</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <div className="py-8">
                    <FileText
                      className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-sm font-semibold text-[#0B1526] dark:text-slate-100">
                      Certificate document slot
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Original certificate document is ready to attach. You can also preview a local image or PDF file below.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,application/pdf"
                  onChange={handleFileSelect}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-medium text-[#0B1526] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview certificate file</span>
                </button>
                {previewUrl && (
                  <button
                    type="button"
                    onClick={handleClearPreview}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-slate-600 hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear preview</span>
                  </button>
                )}
              </div>
              {errorMsg && (
                <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
                  {errorMsg}
                </p>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
