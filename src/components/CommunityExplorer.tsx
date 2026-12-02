import { ArrowRight, Calendar, MapPin } from 'lucide-react';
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
  const leadCourse = visibleCourses[0];
  const secondaryCourses = visibleCourses.slice(1, 3);
  const currentTabConfig =
    AUDIENCE_TABS.find((t) => t.id === activeTab) ?? AUDIENCE_TABS[0];

  return (
    <section id="classes" className="py-18 lg:py-26 bg-[#FCFBF7] border-t border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Left-aligned Title + Right-aligned Large Easy-to-Tap Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2
              className="font-display font-semibold text-[#0F1D36] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)' }}
            >
              Featured classes this season
            </h2>
            <p className="mt-2 text-base text-[#2A3444]">
              Choose a category below, then select any class to reserve your seat.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Featured class categories"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE5D9] rounded-full self-start md:self-auto"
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
                  className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D224C] ${
                    isActive
                      ? 'bg-[#FDE6A8] text-[#0F1D36] shadow-xs'
                      : 'text-[#2A3444] hover:text-[#0F1D36]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical 1 + 2 Split Layout */}
        {leadCourse && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Lead Featured Class (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_18px_rgba(15,29,54,0.05)] flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F1EDE4] mb-5">
                  <img
                    src={leadCourse.image}
                    alt={leadCourse.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display font-semibold text-2xl text-[#0F1D36] leading-snug">
                    {leadCourse.title}
                  </h3>
                  <span className="font-display font-bold text-xl text-[#0F1D36] tabular-nums shrink-0">
                    ${leadCourse.tuition}
                  </span>
                </div>

                <p className="mt-2.5 text-base text-[#2A3444] leading-relaxed">
                  {leadCourse.summary}
                </p>

                <div className="mt-4 space-y-1.5 text-sm sm:text-base text-[#374151] tabular-nums">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D18F0B] shrink-0" />
                    <span>
                      {leadCourse.dates} · {leadCourse.schedule}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D18F0B] shrink-0" />
                    <span>{leadCourse.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFECE3]">
                <button
                  type="button"
                  onClick={() => onSelectCourse(leadCourse)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[50px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-base font-semibold rounded-full transition-colors cursor-pointer"
                >
                  <span>Register for This Class</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Stacked Horizontal Class Cards (6 cols) */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {secondaryCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex-1 bg-white rounded-3xl p-5 shadow-[0_2px_18px_rgba(15,29,54,0.05)] flex flex-col sm:flex-row gap-5 items-stretch"
                >
                  <div className="sm:w-44 aspect-[4/3] sm:aspect-auto rounded-2xl overflow-hidden bg-[#F1EDE4] shrink-0">
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display font-semibold text-xl text-[#0F1D36] leading-snug">
                          {course.title}
                        </h3>
                        <span className="font-display font-bold text-lg text-[#0F1D36] tabular-nums shrink-0">
                          ${course.tuition}
                        </span>
                      </div>

                      <p className="mt-2 text-sm sm:text-base text-[#2A3444] tabular-nums">
                        {course.dates} · {course.schedule}
                      </p>
                      <p className="mt-1 text-sm text-[#4B5565]">{course.location}</p>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#F2FAFF] hover:bg-[#E0F2FE] border border-[#73CEFF] text-[#0F1D36] text-sm sm:text-base font-semibold rounded-full transition-colors cursor-pointer"
                      >
                        <span>Register</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clear Bottom Actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-[#EAE5D9]">
          <p className="text-base text-[#2A3444]">
            Want to browse all {PPL_COURSES.length} upcoming workshops and camps?
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenRegister('register', { category: currentTabConfig.category })
              }
              className="px-7 py-3.5 min-h-[50px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-base font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              Register Online
            </button>
            <button
              type="button"
              onClick={() => onOpenRegister('browse')}
              className="px-6 py-3.5 min-h-[50px] bg-white hover:bg-[#F3EFE6] border border-[#D8D0C0] text-[#0F1D36] text-base font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              Search Full Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
