import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import {
  NAV_ITEMS,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
} from '../data/profile';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm dark:border-slate-800/90 dark:bg-[#070E1A]/95">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md py-1"
          aria-label="Aayush Chandhok — Go to top"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B1526] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B1526] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#1D4ED8] transition-opacity duration-150 dark:bg-[#60A5FA] ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-[#0B1526] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={RESUME_ASSET_PATH}
            download={RESUME_DOWNLOAD_FILENAME}
            className="hidden sm:inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#0F1F3D] px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex xl:hidden h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-[#0B1526] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 dark:border-slate-800 dark:bg-[#070E1A]"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-[#0B1526] dark:bg-slate-800/80 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1526] dark:text-slate-300 dark:hover:bg-slate-800/50 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-slate-200 pt-4 sm:hidden dark:border-slate-800">
            <a
              href={RESUME_ASSET_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0F1F3D] px-4 text-sm font-medium text-white transition-colors hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
