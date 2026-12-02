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
      {/* Focused Conversion Band: Simple 3-Step Registration + Key Dates */}
      <section id="how-to-register" className="py-16 lg:py-22 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: 3-Step Registration Overview */}
            <div className="lg:col-span-6">
              <h2
                className="font-display font-extrabold text-[#0F1D36] tracking-tight leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
              >
                Ready to register?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4B5565]">
                Enrollment stays open right up until a class begins.
              </p>

              <div className="mt-8 space-y-6">
                {steps.map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-display font-bold text-sm text-[#E8A317] tabular-nums pt-0.5 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0F1D36]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#4B5565]">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenRegister('register')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#E8A317] hover:bg-[#D18F0B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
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

            {/* Right: Warm Schoolcraft Gold Key Dates Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#F7DC94] rounded-2xl p-7 sm:p-8">
                <h3 className="font-display font-extrabold text-xl text-[#0F1D36] mb-5">
                  Upcoming Registration Dates
                </h3>

                <div className="divide-y divide-[#0F1D36]/10">
                  {keyDates.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectUpcomingDate(ev)}
                      className="group w-full text-left py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#5A4B24] tabular-nums">
                          {ev.date}
                        </div>
                        <div className="mt-0.5 font-display font-bold text-base text-[#0F1D36] group-hover:underline">
                          {ev.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0F1D36] shrink-0 opacity-70 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[#0F1D36]/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#3F351B]">
                  <span className="tabular-nums">
                    Answer Center: <strong>734-462-4426</strong> (Mon–Fri, 8 a.m.–5 p.m.)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer id="contact" className="bg-[#F6F7F9] border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
