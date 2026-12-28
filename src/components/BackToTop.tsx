import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 480);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-[#0B1526] shadow-md transition-colors duration-150 hover:bg-[#0F1F3D] hover:text-white dark:border-slate-700 dark:bg-[#0F1B30] dark:text-slate-100 dark:hover:bg-[#2563EB] dark:hover:text-white"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
};
