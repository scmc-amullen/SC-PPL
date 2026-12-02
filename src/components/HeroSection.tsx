import { ArrowRight, Phone } from 'lucide-react';
import { PPL_IMAGES } from '../data/pplData';

interface HeroSectionProps {
  onOpenRegister: (mode?: 'browse' | 'register' | 'guide') => void;
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <section className="pt-12 pb-18 lg:pt-20 lg:pb-26 bg-[#FCFBF7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column (5 cols) — Clear, calm, senior-friendly typography & large controls */}
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-medium text-[#374151] mb-4">
              Schoolcraft College · Personal &amp; Professional Learning
            </p>

            <h1
              className="font-display font-semibold text-[#0F1D36] tracking-tight leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.65rem)' }}
            >
              Practical classes for{' '}
              <span className="italic font-medium text-[#D18F0B]">every stage</span> of life.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#2A3444] leading-relaxed">
              Join non-credit studio arts, culinary workshops, career training, and Kids on Campus
              camps in Livonia or online. No application or entrance exam needed.
            </p>

            {/* Clear Primary Action + Reassuring Phone Registration Option */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenRegister('register')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[54px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-base font-semibold rounded-full shadow-xs transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
              >
                <span>Register Online</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenRegister('browse')}
                className="inline-flex items-center justify-center px-6 py-4 min-h-[54px] bg-[#F2FAFF] hover:bg-[#E0F2FE] border border-[#73CEFF] text-[#0F1D36] text-base font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D224C]"
              >
                Browse Schedule
              </button>
            </div>

            {/* Friendly Phone Help Callout for visitors who prefer speaking to someone */}
            <div className="mt-7 pt-6 border-t border-[#E6E0D2] flex items-center gap-3 text-sm sm:text-base text-[#2A3444]">
              <span className="w-10 h-10 rounded-full bg-[#F7DC94]/80 text-[#0F1D36] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <span className="block text-sm text-[#4B5565]">
                  Prefer to register with a real person?
                </span>
                <a
                  href="tel:7344624426"
                  className="font-semibold text-[#0F1D36] hover:text-[#D18F0B] underline underline-offset-4 tabular-nums"
                >
                  Call 734-462-4426 (Mon–Fri, 8 a.m.–5 p.m.)
                </a>
              </div>
            </div>
          </div>

          {/* Right Asymmetrical Editorial Collage (7 cols) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-start">
              {/* Primary Wide Image */}
              <div className="col-span-12 sm:col-span-8 aspect-[4/3] rounded-3xl overflow-hidden bg-[#F1EDE4]">
                <img
                  src={PPL_IMAGES.lifelong}
                  alt="Adult learners painting watercolors together in a bright sunlit Schoolcraft studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Offset Secondary Portrait + Warm Note */}
              <div className="col-span-12 sm:col-span-4 sm:mt-14 space-y-4">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-[#F1EDE4]">
                  <img
                    src={PPL_IMAGES.artisan}
                    alt="Adult learner smiling at a ceramic pottery wheel"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="bg-[#F7DC94]/80 rounded-2xl p-4 text-sm text-[#0F1D36] leading-snug">
                  <strong className="font-display font-semibold block">
                    No login required
                  </strong>
                  <span className="text-[#2A3444]">
                    First-time guests can sign up in just a few clicks.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
