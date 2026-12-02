import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { PPL_UPCOMING_DATES, type PPLUpcomingDate } from '../data/pplData';

interface HappeningsFooterProps {
  onSelectUpcomingDate: (item: PPLUpcomingDate) => void;
  onOpenRegister: (mode?: 'browse' | 'register' | 'guide') => void;
}

export function HappeningsFooter({
  onSelectUpcomingDate,
  onOpenRegister,
}: HappeningsFooterProps) {
  const steps = [
    {
      num: '01',
      title: 'Pick your class',
      detail: 'Browse by interest, schedule, or campus location.',
    },
    {
      num: '02',
      title: 'Register in minutes',
      detail: 'Enroll online without an admissions application—or call 734-462-4426.',
    },
    {
      num: '03',
      title: 'Show up and start',
      detail: 'Returning students can also manage seats anytime in Ocelot Access.',
    },
  ];

  const keyDates = PPL_UPCOMING_DATES.slice(0, 3);

  return (
    <>
      <section id="how-to-register" className="py-18 lg:py-26 bg-white border-t border-[#EAE5D9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Warm, Minimalist 3-Step Guide */}
            <div className="lg:col-span-6">
              <h2
                className="font-display font-semibold text-[#0F1D36] tracking-tight leading-tight"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)' }}
              >
                Ready to register?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4B5565]">
                Enrollment stays open right up until a class begins.
              </p>

              <div className="mt-9 divide-y divide-[#EAE5D9]">
                {steps.map((step) => (
                  <div key={step.num} className="py-5 first:pt-0 last:pb-0 flex items-start gap-5">
                    <span className="font-display font-semibold text-sm text-[#D18F0B] tabular-nums pt-0.5 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-base text-[#0F1D36]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4B5565] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenRegister('register')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenRegister('guide')}
                  className="px-4 py-3 text-sm font-semibold text-[#0F1D36] hover:text-[#D18F0B] transition-colors cursor-pointer"
                >
                  Phone &amp; Mail Options →
                </button>
              </div>
            </div>

            {/* Right: Soft Warm Schoolcraft Gold Key Dates Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#F7DC94]/85 rounded-3xl p-8 sm:p-10">
                <h3 className="font-display font-semibold text-xl text-[#0F1D36] mb-6">
                  Upcoming Registration Dates
                </h3>

                <div className="divide-y divide-[#0F1D36]/10">
                  {keyDates.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectUpcomingDate(ev)}
                      className="group w-full text-left py-4.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#5A4B24] tabular-nums">
                          {ev.date}
                        </div>
                        <div className="mt-1 font-display font-semibold text-base text-[#0F1D36] group-hover:underline">
                          {ev.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0F1D36] shrink-0 opacity-65 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#0F1D36]/15 text-xs text-[#3F351B] tabular-nums">
                  Answer Center: <strong>734-462-4426</strong> · Mon–Fri, 8 a.m.–5 p.m.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Warm Footer */}
      <footer id="contact" className="bg-[#F5F2EA] border-t border-[#EAE5D9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-9">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#4B5565]">
            <div className="flex items-center gap-2 font-medium text-[#0F1D36]">
              <MapPin className="w-4 h-4 text-[#E8A317] shrink-0" />
              <span>18600 Haggerty Road, Livonia, MI 48152</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tabular-nums">
              <a
                href="tel:7344624448"
                className="flex items-center gap-1.5 hover:text-[#0F1D36] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                <span>PPL Office: 734-462-4448</span>
              </a>

              <a
                href="mailto:ppl@schoolcraft.edu"
                className="flex items-center gap-1.5 hover:text-[#0F1D36] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                <span>ppl@schoolcraft.edu</span>
              </a>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-[#E8A317]" />
      </footer>
    </>
  );
}
