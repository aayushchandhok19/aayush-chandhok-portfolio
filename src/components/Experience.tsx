import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-[#070E1A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          title="Professional Experience"
          id="experience-heading"
          subtitle="Hands-on accounting operations experience grounded in accuracy, documentation and routine financial oversight."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 hidden w-px bg-slate-200 sm:block dark:bg-slate-800"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="relative sm:pl-14"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-[#F8FAFC] text-[#0F1F3D] sm:flex dark:border-slate-700 dark:bg-[#0F1B30] dark:text-[#60A5FA]"
                >
                  <Briefcase className="h-4 w-4" />
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F1B30]">
                  <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-start dark:border-slate-800">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1526] sm:text-2xl dark:text-slate-50">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-sm text-slate-600 md:text-right dark:text-slate-300">
                      <p className="font-mono text-[13px] font-medium tabular-nums text-[#0B1526] dark:text-slate-100">
                        {exp.duration}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {exp.tenureNote} · {exp.sector}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-[72ch] text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {exp.summary}
                  </p>

                  <div className="mt-7">
                    <h4 className="mb-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Core responsibilities
                    </h4>
                    <ol className="grid grid-cols-1 gap-x-10 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 md:gap-y-6 dark:divide-slate-800">
                      {exp.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3.5 py-4 max-md:first:pt-0 max-md:last:pb-0 md:border-t md:border-slate-200 md:py-0 md:pt-4 dark:md:border-slate-800"
                        >
                          <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
