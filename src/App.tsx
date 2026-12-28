import React, { useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BackToTop } from './components/BackToTop';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Interests } from './components/Interests';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/profile';
import { getActiveSectionId } from './utils/portfolioHelpers';

const THEME_STORAGE_KEY = 'ac-portfolio-theme';

function getInitialDarkState(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [isDark]);

  useEffect(() => {
    const updateCanonical = () => {
      const canonicalUrl = window.location.origin + window.location.pathname;
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    };
    updateCanonical();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      const sections = NAV_ITEMS.map((item) => {
        const element = document.getElementById(item.id);
        return {
          id: item.id,
          top: element ? element.offsetTop : Number.POSITIVE_INFINITY,
        };
      });
      setActiveSection(getActiveSectionId(sections, window.scrollY, 150));
    };

    const handleScroll = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1526] transition-colors duration-200 dark:bg-[#070E1A] dark:text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0F1F3D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Interests />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
