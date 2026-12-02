import { ArrowRight, Briefcase, Palette, Sparkles } from 'lucide-react';
import type { CourseCategory } from '../data/pplData';

interface ProgramShowcaseProps {
  onOpenRegister: (
    mode?: 'browse' | 'register' | 'guide',
    options?: { category?: CourseCategory }
  ) => void;
}

export function ProgramShowcase({ onOpenRegister }: ProgramShowcaseProps) {
  return (
    <section id="pathways" className="py-18 lg:py-26 bg-white border-t border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Asymmetrical 4 / 8 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky/Anchored Editorial Intro */}
          <div className="lg:col-span-4">
            <h2
              className="font-display font-semibold text-[#0F1D36] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)' }}
            >
              Three ways to learn with us
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#2A3444] leading-relaxed">
              Short-format classes built around your week—pick up a creative hobby, update job
              skills, or enroll kids in summer camp.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenRegister('browse')}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#FCFBF7] hover:bg-[#F3EFE6] border border-[#D8D0C0] text-[#0F1D36] text-base font-semibold rounded-full transition-colors cursor-pointer"
              >
                <span>See All Categories</span>
                <ArrowRight className="w-4 h-4 text-[#E8A317]" />
              </button>
            </div>
          </div>

          {/* Right Asymmetrical Pathways Stack (1 Full-Width + 2 Uneven Columns Below) */}
          <div className="lg:col-span-8 space-y-5">
            {/* Lead Pathway: Personal Enrichment */}
            <div className="bg-[#F2FAFF] border border-[#73CEFF] rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-lg">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-11 h-11 rounded-full bg-white text-[#0F1D36] ring-1 ring-[#73CEFF] inline-flex items-center justify-center shrink-0">
                    <Palette className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#0F1D36]">
                    Personal Enrichment
                  </h3>
                </div>
                <p className="text-base text-[#2A3444] leading-relaxed">
                  Culinary arts, ceramics, studio painting, languages, fitness, and campus aquatics
                  for adults and lifelong learners.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenRegister('register', { category: 'Personal Enrichment' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm sm:text-base font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore &amp; Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Asymmetric Pair (7/12 and 5/12) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-7 bg-[#F5F2EA] rounded-3xl p-7 flex flex-col justify-between">
                <div>
                  <span className="w-11 h-11 rounded-full bg-white text-[#0F1D36] inline-flex items-center justify-center mb-4">
                    <Briefcase className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display font-semibold text-xl text-[#0F1D36]">
                    Career &amp; Professional
                  </h3>
                  <p className="mt-2 text-base text-[#2A3444] leading-relaxed">
                    Workforce skills, Michigan SCECH educator hours, and flexible Ed2Go online
                    certificates.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenRegister('register', { category: 'Career & Professional' })
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] bg-white hover:bg-[#FCFBF7] border border-[#D8D0C0] text-[#0F1D36] text-sm sm:text-base font-semibold rounded-full transition-colors cursor-pointer"
                  >
                    <span>Explore Career</span>
                    <ArrowRight className="w-4 h-4 text-[#E8A317]" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 bg-[#FEF7E4] border border-[#F7DC94] rounded-3xl p-7 flex flex-col justify-between">
                <div>
                  <span className="w-11 h-11 rounded-full bg-[#F7DC94] text-[#0F1D36] inline-flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display font-semibold text-xl text-[#0F1D36]">
                    Kids on Campus
                  </h3>
                  <p className="mt-2 text-base text-[#2A3444] leading-relaxed">
                    Summer STEM, robotics, junior cooking, and arts camps for Pre-K through Grade
                    12.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenRegister('register', { category: 'Kids on Campus' })}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] bg-white hover:bg-[#FCFBF7] border border-[#E5CA7B] text-[#0F1D36] text-sm sm:text-base font-semibold rounded-full transition-colors cursor-pointer"
                  >
                    <span>Explore Youth</span>
                    <ArrowRight className="w-4 h-4 text-[#E8A317]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
