import React from 'react';
import {
  BarChart2,
  Building2,
  Compass,
  Database,
  FileSpreadsheet,
  TrendingUp,
} from 'lucide-react';
import { CAREER_INTERESTS, INTERESTS_INTRO } from '../data/profile';
import { SectionHeading } from './SectionHeading';

const INTEREST_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'business-analysis': Compass,
  'data-analytics': Database,
  'financial-analysis': TrendingUp,
  banking: Building2,
  'finance-operations': FileSpreadsheet,
  'business-intelligence': BarChart2,
};

export const Interests: React.FC = () => {
  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-[#070E1A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          title="Where I Want to Create an Impact"
          id="interests-heading"
          subtitle={INTERESTS_INTRO}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_INTERESTS.map((interest) => {
            const Icon = INTEREST_ICONS[interest.id] ?? Compass;
            return (
              <article
                key={interest.id}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#0F1B30]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0F1F3D] dark:border-slate-700 dark:bg-[#0B1526] dark:text-[#60A5FA]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0B1526] dark:text-slate-50">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {interest.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
