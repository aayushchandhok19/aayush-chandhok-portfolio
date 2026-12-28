import React from 'react';
import { Download, ExternalLink, Github, Linkedin } from 'lucide-react';
import {
  NAV_ITEMS,
  PERSONAL_INFO,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
} from '../data/profile';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070E1A]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <BrandMark />
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {PERSONAL_INFO.roleHeadline} · {PERSONAL_INFO.identityLine}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
              {PERSONAL_INFO.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-3 gap-x-8 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="py-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 text-xs">
            <a
              href={RESUME_ASSET_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="inline-flex items-center gap-2 font-medium text-[#0B1526] transition-colors hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-[#60A5FA]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href={RESUME_ASSET_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-[#1D4ED8] dark:text-slate-300 dark:hover:text-[#60A5FA]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Resume in New Tab</span>
            </a>
            <div className="mt-1 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aayush Chandhok on LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1526] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aayush Chandhok on GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1526] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p>{PERSONAL_INFO.email}</p>
        </div>
      </div>
    </footer>
  );
};
