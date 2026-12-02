import { ArrowRight } from 'lucide-react';
import { PPL_IMAGES } from '../data/pplData';

interface HeroSectionProps {
  onOpenRegister: (mode?: 'browse' | 'register' | 'guide') => void;
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Copy & Main Register CTA */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#4B5565] mb-4">
              Schoolcraft College · Personal &amp; Professional Learning
            </p>

            <h1
              className="font-display font-extrabold text-[#0F1D36] tracking-tight leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)' }}
            >
              Practical classes for{' '}
              <span className="text-[#E8A317]">every stage</span> of life.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4B5565] leading-relaxed max-w-lg">
              Non-credit studio arts, culinary workshops, career training, and Kids on Campus camps
              in Livonia and online—no admissions application required.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenRegister('register')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
              >
                <span>Register for Classes</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenRegister('browse')}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 bg-[#F2FAFF] hover:bg-[#E2F3FF] border border-[#73CEFF] text-[#0F1D36] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
              >
                <span>Browse Schedule</span>
              </button>
            </div>

            {/* Quiet essential info line */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#4B5565]">
              <span>Winter &amp; Spring enrollment open</span>
              <span aria-hidden="true">·</span>
              <span>Livonia campus &amp; online</span>
              <span aria-hidden="true">·</span>
              <span>Pre-K through adult</span>
            </div>
          </div>

          {/* Right Original Focal Frame: Single clean landscape photo + warm gold inset */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={PPL_IMAGES.lifelong}
                  alt="Community members learning watercolor and studio illustration together at Schoolcraft College"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 bg-[#F6F7F9] rounded-xl px-5 py-3.5">
                <div className="text-xs sm:text-sm text-[#0F1D36]">
                  <span className="font-display font-bold">Open enrollment.</span>{' '}
                  <span className="text-[#4B5565]">
                    First-time students register online with no login.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenRegister('guide')}
                  className="text-xs font-bold text-[#D18F0B] hover:text-[#0F1D36] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  How it works →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
