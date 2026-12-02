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

  // Show just 3 clean cards per tab to keep the landing page spacious and uncluttered
  const visibleCourses = PPL_COURSES.filter((course) => course.tab === activeTab).slice(0, 3);
  const currentTabConfig =
    AUDIENCE_TABS.find((t) => t.id === activeTab) ?? AUDIENCE_TABS[0];

  return (
    <section id="classes" className="py-16 lg:py-22 bg-[#FAFBFD] border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Inline Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2
              className="font-display font-extrabold text-[#0F1D36] tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            >
              Featured classes this season
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5565]">
              Select any class to claim your seat online.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Featured class categories"
            className="inline-flex items-center gap-1 p-1 bg-[#EAECEF] rounded-xl self-start md:self-auto"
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
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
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

        {/* Clean 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourse(course)}
              className="group text-left bg-white hover:bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-4 transition-colors flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]"
            >
              <div>
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="font-display font-bold text-lg text-[#0F1D36] leading-snug">
                  {course.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#4B5565] tabular-nums">
                  {course.dates} · {course.location}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#0F1D36] tabular-nums">
                  ${course.tuition}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D18F0B] group-hover:text-[#0F1D36] transition-colors">
                  <span>Register</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Clean Centered Action Row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onOpenRegister('register', { category: currentTabConfig.category })
            }
            className="px-6 py-3 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Register for Classes
          </button>
          <button
            type="button"
            onClick={() => onOpenRegister('browse')}
            className="px-5 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-[#0F1D36] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Search Full Schedule
          </button>
        </div>
      </div>
    </section>
  );
}
