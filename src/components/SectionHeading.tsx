import React from 'react';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  subtitle,
  id,
}) => {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
        {index}
      </p>
      <h2
        id={id}
        className="font-display text-2xl font-bold tracking-tight text-[#0B1526] text-balance sm:text-[2rem] sm:leading-[1.2] dark:text-slate-50 dark:tracking-[0.005em]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  );
};
