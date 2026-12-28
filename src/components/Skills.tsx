import React, { useState } from 'react';
import {
  BarChart3,
  BriefcaseBusiness,
  Calculator,
  Cpu,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profile';
import { filterSkillCategories } from '../utils/portfolioHelpers';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'accounting-finance': Calculator,
  'data-technology': BarChart3,
  'business-professional': BriefcaseBusiness,
  'ai-productivity': Cpu,
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-[#070E1A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            title="Skills & Technologies"
            id="skills-heading"
            subtitle="Practical accounting foundations alongside developing analytical, technical and AI-assisted capabilities."
          />

          <div
            role="group"
            aria-label="Filter skills by category"
            className="mb-10 flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] p-1 dark:border-slate-800 dark:bg-[#0F1B30]"
          >
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors duration-150 ${
                activeCategory === 'all'
                  ? 'bg-[#0F1F3D] text-white dark:bg-[#2563EB] dark:text-white'
                  : 'text-slate-600 hover:text-[#0B1526] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
                className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors duration-150 ${
                  activeCategory === category.id
                    ? 'bg-[#0F1F3D] text-white dark:bg-[#2563EB] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B1526] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
          data-testid="skills-grid"
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? BarChart3;
            return (
              <article
                key={category.id}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0F1B30]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#0F1F3D] border border-slate-200 dark:border-slate-700 dark:bg-[#0B1526] dark:text-[#60A5FA]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                        Category {category.index}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#0B1526] dark:text-slate-50">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {category.skills.length} items
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border-b border-slate-200/70 pb-2 text-[14.5px] text-slate-700 last:border-b-0 sm:last:border-b sm:last:border-slate-200/70 dark:border-slate-800/80 dark:text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
