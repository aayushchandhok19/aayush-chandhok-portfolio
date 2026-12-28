import React, { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  type CertificationItem,
} from '../data/certifications';
import {
  formatCredentialMeta,
  getPreviewFileKind,
  type PreviewFileKind,
} from '../utils/portfolioHelpers';
import { Modal } from './Modal';
import { SectionHeading } from './SectionHeading';

interface LocalCertFile {
  url: string;
  kind: PreviewFileKind;
  name: string;
}

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [localFiles, setLocalFiles] = useState<Record<string, LocalCertFile>>({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      Object.values(localFiles).forEach((file) => URL.revokeObjectURL(file.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (
    certId: string,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const kind = getPreviewFileKind(file.name, file.type);
    if (kind === 'unsupported') {
      setUploadError('Please choose a PNG, JPG, WebP, or PDF file.');
      event.target.value = '';
      return;
    }
    setLocalFiles((prev) => {
      if (prev[certId]) {
        URL.revokeObjectURL(prev[certId].url);
      }
      return {
        ...prev,
        [certId]: {
          url: URL.createObjectURL(file),
          kind,
          name: file.name,
        },
      };
    });
    setUploadError(null);
    event.target.value = '';
  };

  const handleClearFile = (certId: string) => {
    setLocalFiles((prev) => {
      const existing = prev[certId];
      if (existing) {
        URL.revokeObjectURL(existing.url);
      }
      const next = { ...prev };
      delete next[certId];
      return next;
    });
  };

  const activeLocal = selectedCert ? localFiles[selectedCert.id] : undefined;
  const activeDocumentUrl = activeLocal?.url ?? selectedCert?.documentUrl;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#0B1526]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          title="Certifications & Professional Credentials"
          id="certifications-heading"
          subtitle="Completed courses, workshops and academic credentials listed with verified details only."
        />

        <div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-testid="certifications-grid"
        >
          {CERTIFICATIONS.map((cert) => {
            const hasLocal = Boolean(localFiles[cert.id]);
            const hasDocument = Boolean(cert.documentUrl || hasLocal);
            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F1B30] dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                      {cert.index}
                    </span>
                    {cert.date && (
                      <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                        {cert.date}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-[15px] font-bold leading-snug text-[#0B1526] dark:text-slate-50">
                    {cert.title}
                  </h3>

                  {cert.organisation && (
                    <p className="mt-2 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                      {cert.organisation}
                    </p>
                  )}

                  {cert.duration && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Duration: {cert.duration}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setUploadError(null);
                      setSelectedCert(cert);
                    }}
                    aria-label={`View certificate for ${cert.title}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#0B1526] transition-colors hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:text-[#60A5FA]"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{hasDocument ? 'View Certificate' : 'Certificate Details'}</span>
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#1D4ED8] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-[#60A5FA]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title ?? ''}
        subtitle={
          selectedCert
            ? formatCredentialMeta(selectedCert) || `Credential ${selectedCert.index}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedCert && (
          <div className="space-y-5">
            <dl className="grid grid-cols-1 gap-4 border-b border-slate-200 pb-5 text-sm sm:grid-cols-3 dark:border-slate-800">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Issuing organisation
                </dt>
                <dd className="mt-1 font-medium text-[#0B1526] dark:text-slate-100">
                  {selectedCert.organisation ?? 'To be added'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Completion date
                </dt>
                <dd className="mt-1 font-medium text-[#0B1526] dark:text-slate-100">
                  {selectedCert.date ?? 'To be added'}
                </dd>
              </div>
              {selectedCert.duration && (
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Duration
                  </dt>
                  <dd className="mt-1 font-medium text-[#0B1526] dark:text-slate-100">
                    {selectedCert.duration}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-[#070E1A]">
              {activeDocumentUrl &&
              (activeLocal
                ? activeLocal.kind === 'image'
                : getPreviewFileKind(activeDocumentUrl, '') === 'image') ? (
                <img
                  src={activeDocumentUrl}
                  alt={`${selectedCert.title} preview`}
                  referrerPolicy="no-referrer"
                  className="max-h-96 w-full rounded object-contain"
                />
              ) : activeDocumentUrl ? (
                <div className="py-6">
                  <FileText
                    className="mx-auto h-10 w-10 text-[#1D4ED8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-[#0B1526] dark:text-slate-100">
                    {activeLocal?.name ?? `${selectedCert.title}.pdf`}
                  </p>
                  <a
                    href={activeDocumentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                  >
                    <span>Open certificate PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="py-6">
                  <FileText
                    className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-[#0B1526] dark:text-slate-100">
                    Original certificate file not uploaded yet
                  </p>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Place your certificate image or PDF inside public/assets/ and set documentUrl in src/data/certifications.ts to attach it permanently, or preview a file locally below.
                  </p>
                </div>
              )}
            </div>

            {uploadError && (
              <p className="text-xs text-red-600 dark:text-red-400" role="alert">
                {uploadError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,application/pdf"
                  onChange={(event) => handleFileChange(selectedCert.id, event)}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 px-3.5 text-xs font-medium text-[#0B1526] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview local file</span>
                </button>
                {activeLocal && (
                  <button
                    type="button"
                    onClick={() => handleClearFile(selectedCert.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-xs font-medium text-slate-600 hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear preview</span>
                  </button>
                )}
              </div>

              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0F1F3D] px-4 text-xs font-medium text-white transition-colors hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                >
                  <span>Verify credential</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
