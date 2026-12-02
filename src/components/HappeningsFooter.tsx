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
      detail: 'Browse by topic, day of the week, or campus building.',
    },
    {
      num: '02',
      title: 'Register online or by phone',
      detail: 'Sign up here with no password needed—or call 734-462-4426 for help.',
    },
    {
      num: '03',
      title: 'Show up and enjoy',
      detail: 'Returning students can also review schedules anytime in Ocelot Access.',
    },
  ];

  const keyDates = PPL_UPCOMING_DATES.slice(0, 3);

  return (
    <>
      <section id="how-to-register" className="py-18 lg:py-26 bg-white border-t border-[#EAE5D9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Asymmetrical 7 / 5 Split with vertical stagger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Clear Senior-Friendly Registration Steps (7 cols) */}
            <div className="lg:col-span-7">
              <h2
                className="font-display font-semibold text-[#0F1D36] tracking-tight leading-tight"
                style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)' }}
              >
                Ready to register?
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#2A3444]">
                Enrollment stays open right up until a class begins.
              </p>

              <div className="mt-9 divide-y divide-[#EAE5D9]">
                {steps.map((step) => (
                  <div key={step.num} className="py-5 first:pt-0 last:pb-0 flex items-start gap-5">
                    <span className="font-display font-bold text-base text-[#D18F0B] tabular-nums pt-0.5 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-[#0F1D36]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-base text-[#2A3444] leading-relaxed">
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
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 min-h-[52px] bg-[#E8A317] hover:bg-[#D18F0B] text-white text-base font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Register Online Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:7344624426"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] bg-[#FCFBF7] hover:bg-[#F3EFE6] border border-[#D8D0C0] text-[#0F1D36] text-base font-semibold rounded-full transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D18F0B]" />
                  <span>Call 734-462-4426</span>
                </a>
              </div>
            </div>

            {/* Right: Vertically Offset Warm Gold Key Dates Card (5 cols) */}
            <div className="lg:col-span-5 lg:mt-10">
              <div className="bg-[#F7DC94]/85 rounded-3xl p-7 sm:p-9">
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#0F1D36] mb-6">
                  Upcoming Registration Dates
                </h3>

                <div className="divide-y divide-[#0F1D36]/12">
                  {keyDates.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectUpcomingDate(ev)}
                      className="group w-full text-left py-4.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 min-h-[56px] cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#5A4B24] tabular-nums">
                          {ev.date}
                        </div>
                        <div className="mt-1 font-display font-semibold text-base sm:text-lg text-[#0F1D36] group-hover:underline">
                          {ev.title}
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#0F1D36] shrink-0 opacity-75 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#0F1D36]/15 flex items-center justify-between gap-3">
                  <span className="text-sm text-[#2A3444] tabular-nums">
                    Mon–Fri, 8:00 a.m.–5:00 p.m.
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenRegister('guide')}
                    className="text-sm font-bold text-[#0F1D36] underline underline-offset-4 hover:text-[#5A4B24] cursor-pointer"
                  >
                    Mail-in info
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast Quiet Warm Footer */}
      <footer id="contact" className="bg-[#F5F2EA] border-t border-[#EAE5D9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-wrap items-center justify-between gap-6 text-sm sm:text-base text-[#2A3444]">
            <div className="flex items-center gap-2.5 font-medium text-[#0F1D36]">
              <MapPin className="w-5 h-5 text-[#D18F0B] shrink-0" />
              <span>18600 Haggerty Road, Livonia, MI 48152</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 tabular-nums">
              <a
                href="tel:7344624448"
                className="inline-flex items-center gap-2 py-1.5 hover:text-[#0F1D36] underline-offset-4 hover:underline"
              >
                <Phone className="w-4 h-4 text-[#D18F0B] shrink-0" />
                <span>PPL Office: 734-462-4448</span>
              </a>

              <a
                href="mailto:ppl@schoolcraft.edu"
                className="inline-flex items-center gap-2 py-1.5 hover:text-[#0F1D36] underline-offset-4 hover:underline"
              >
                <Mail className="w-4 h-4 text-[#D18F0B] shrink-0" />
                <span>ppl@schoolcraft.edu</span>
              </a>
            </div>
          </div>
        </div>
        <div className="h-1.5 w-full bg-[#E8A317]" />
      </footer>
    </>
  );
}
