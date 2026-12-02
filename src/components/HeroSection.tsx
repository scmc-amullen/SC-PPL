import { ArrowRight } from 'lucide-react';
import { PPL_IMAGES } from '../data/pplData';

interface HeroSectionProps {
  onOpenRegister: (mode?: 'browse' | 'register' | 'guide') => void;
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <section className="pt-14 pb-18 lg:pt-24 lg:pb-24 bg-[#FCFBF7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Warm Minimalist Opening */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium text-[#4B5565] tracking-wide mb-4">
            Schoolcraft College · Personal &amp; Professional Learning
          </p>

          <h1
            className="font-display font-semibold text-[#0F1D36] tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.15rem)' }}
          >
            Practical classes for{' '}
            <span className="italic font-medium text-[#D18F0B]">every stage</span> of life.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#4B5565] leading-relaxed max-w-2xl mx-auto">
            Non-credit studio arts, culinary workshops, career training, and Kids on Campus camps in
            Livonia and online—open to everyone with no admissions application required.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenRegister('register')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
            >
              <span>Register for Classes</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenRegister('browse')}
              className="inline-flex items-center gap-1.5 px-6 py-3.5 bg-[#F2FAFF] hover:bg-[#E4F3FF] border border-[#73CEFF] text-[#0F1D36] text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
            >
              <span>Browse Schedule</span>
            </button>
          </div>

          <p className="mt-7 text-xs font-medium text-[#5A6475]">
            Winter &amp; Spring enrollment open · Livonia campus &amp; online · Pre-K through adult
          </p>
        </div>

        {/* Warm Editorial Triptych: Human warmth without text clutter */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-4 aspect-[4/3] md:aspect-auto md:h-80 rounded-3xl overflow-hidden bg-[#F1EDE4]">
            <img
              src={PPL_IMAGES.culinary}
              alt="Participant smiling while preparing seasonal dishes in a Schoolcraft culinary kitchen"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:h-80 rounded-3xl overflow-hidden bg-[#F1EDE4]">
            <img
              src={PPL_IMAGES.lifelong}
              alt="Community members painting watercolors together around a sunlit studio table"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-3 aspect-[4/3] md:aspect-auto md:h-80 rounded-3xl overflow-hidden bg-[#F1EDE4]">
            <img
              src={PPL_IMAGES.artisan}
              alt="Adult learner smiling at the pottery wheel in the campus ceramics studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
