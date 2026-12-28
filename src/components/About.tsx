import React from 'react';
import {
  ABOUT_PARAGRAPHS,
  ABOUT_SNAPSHOTS,
  PERSONAL_INFO,
} from '../data/profile';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#0B1526]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          title="About Me"
          id="about-heading"
          subtitle="Building a career at the intersection of business operations, practical finance and data analytics."
        />

        <blockquote className="mb-12 border-y border-slate-200 py-7 font-display text-lg font-semibold leading-snug tracking-tight text-[#0B1526] text-balance sm:text-2xl dark:border-slate-800 dark:text-slate-100">
          &ldquo;{PERSONAL_INFO.positioningStatement}&rdquo;
        </blockquote>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[65ch] text-[15.5px] leading-[1.72] text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside
            aria-label="Profile overview snapshots"
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0F1B30]">
              <h3 className="font-display text-sm font-bold text-[#0B1526] dark:text-slate-100">
                Profile Summary
              </h3>
              <dl className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                {ABOUT_SNAPSHOTS.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-display text-[15px] font-semibold text-[#0B1526] dark:text-slate-100">
                      {item.value}
                    </dd>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
