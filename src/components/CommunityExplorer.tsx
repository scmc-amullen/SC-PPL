import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  PPL_COURSES,
  type AudienceTabId,
  type CourseCategory,
  type PPLCourse,
} from '../data/pplData';

interface CommunityExplorerProps {
  onSelectCourse: (course: PPLCourse) => void;
  onOpenRegister: (
    mode?: 'browse' | 'register' | 'guide',
    options?: { category?: CourseCategory }
  ) => void;
}

const AUDIENCE_TABS: { id: AudienceTabId; label: string; category: CourseCategory }[] = [
  { id: 'enrichment', label: 'Personal', category: 'Personal Enrichment' },
  { id: 'career', label: 'Career', category: 'Career & Professional' },
  { id: 'youth', label: 'Kids & Youth', category: 'Kids on Campus' },
];

export function CommunityExplorer({
  onSelectCourse,
  onOpenRegister,
}: CommunityExplorerProps) {
  const [activeTab, setActiveTab] = useState<AudienceTabId>('enrichment');

  const visibleCourses = PPL_COURSES.filter((course) => course.tab === activeTab).slice(0, 3);
  const currentTabConfig =
    AUDIENCE_TABS.find((t) => t.id === activeTab) ?? AUDIENCE_TABS[0];

  return (
    <section id="classes" className="py-18 lg:py-26 bg-[#FCFBF7] border-t border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Header + Soft Segmented Filter */}
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-display font-semibold text-[#0F1D36] tracking-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)' }}
          >
            Featured classes this season
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4B5565]">
            Select any class to reserve your seat online.
          </p>

          <div
            role="tablist"
            aria-label="Featured class categories"
            className="mt-7 inline-flex items-center gap-1 p-1.5 bg-[#EFECE3] rounded-full"
          >
            {AUDIENCE_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#FDE6A8] text-[#0F1D36] shadow-xs'
                      : 'text-[#4B5565] hover:text-[#0F1D36]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist 3-Card Showcase */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {visibleCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourse(course)}
              className="group text-left bg-white rounded-3xl p-3.5 pb-5 shadow-[0_2px_18px_rgba(15,29,54,0.04)] hover:shadow-[0_6px_26px_rgba(15,29,54,0.08)] transition-all flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]"
            >
              <div>
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F1EDE4] mb-4">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-1.5">
                  <h3 className="font-display font-semibold text-lg text-[#0F1D36] leading-snug">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5565] tabular-nums">
                    {course.dates} · {course.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 mx-1.5 pt-3 border-t border-[#F0ECE3] flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-[#0F1D36] tabular-nums">
                  ${course.tuition}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D18F0B] group-hover:text-[#0F1D36] transition-colors">
                  <span>Register</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Clean Action Pair */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onOpenRegister('register', { category: currentTabConfig.category })
            }
            className="px-7 py-3 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            Register for Classes
          </button>
          <button
            type="button"
            onClick={() => onOpenRegister('browse')}
            className="px-6 py-3 bg-[#F2FAFF] hover:bg-[#E4F3FF] border border-[#73CEFF] text-[#0F1D36] text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            Search Full Schedule
          </button>
        </div>
      </div>
    </section>
  );
}
