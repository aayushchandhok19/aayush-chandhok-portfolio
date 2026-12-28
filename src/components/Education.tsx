import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#0B1526]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          title="Education & Academic Background"
          id="education-heading"
          subtitle="Combining formal commerce training with postgraduate specialisation in business analytics."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu, idx) => {
            const Icon = idx === 0 ? GraduationCap : BookOpen;
            return (
              <article
                key={edu.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F1B30]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-[#0F1F3D] dark:bg-slate-800 dark:text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                      {edu.statusOrYear}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#0B1526] dark:text-slate-50">
                    {edu.degree}
                  </h3>

                  {edu.institution && (
                    <p className="mt-2 text-[15px] font-medium text-slate-800 dark:text-slate-200">
                      {edu.institution}
                    </p>
                  )}
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 text-sm sm:grid-cols-2 dark:border-slate-800">
                  {edu.collaboration && (
                    <div>
                      <dt className="text-xs text-slate-500 dark:text-slate-400">
                        Academic collaboration
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0B1526] dark:text-slate-100">
                        {edu.collaboration}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">
                      Status
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0B1526] dark:text-slate-100">
                      {edu.statusOrYear}
                    </dd>
                  </div>
                  {edu.performance && (
                    <div>
                      <dt className="text-xs text-slate-500 dark:text-slate-400">
                        Academic performance
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#0B1526] dark:text-slate-100">
                        {edu.performance}
                      </dd>
                    </div>
                  )}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
