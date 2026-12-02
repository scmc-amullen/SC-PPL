import { ArrowRight, Briefcase, Palette, Sparkles } from 'lucide-react';
import type { CourseCategory } from '../data/pplData';

interface ProgramShowcaseProps {
  onOpenRegister: (
    mode?: 'browse' | 'register' | 'guide',
    options?: { category?: CourseCategory }
  ) => void;
}

export function ProgramShowcase({ onOpenRegister }: ProgramShowcaseProps) {
  const pathways: {
    icon: typeof Palette;
    title: string;
    description: string;
    category: CourseCategory;
    surfaceClass: string;
    ctaLabel: string;
  }[] = [
    {
      icon: Palette,
      title: 'Personal Enrichment',
      description:
        'Culinary arts, ceramics, studio painting, languages, fitness, and campus aquatics.',
      category: 'Personal Enrichment',
      surfaceClass: 'bg-[#F2FAFF] border border-[#73CEFF]',
      ctaLabel: 'Explore Enrichment',
    },
    {
      icon: Briefcase,
      title: 'Career & Professional',
      description:
        'Workforce skills, Michigan SCECH educator hours, and flexible Ed2Go online certificates.',
      category: 'Career & Professional',
      surfaceClass: 'bg-[#F6F7F9] border border-slate-200',
      ctaLabel: 'Explore Career',
    },
    {
      icon: Sparkles,
      title: 'Kids on Campus',
      description:
        'Summer STEM, robotics, junior culinary, and creative camps for Pre-K through Grade 12.',
      category: 'Kids on Campus',
      surfaceClass: 'bg-[#FEF7E4] border border-[#F7DC94]',
      ctaLabel: 'Explore Youth Camps',
    },
  ];

  return (
    <section id="pathways" className="py-16 lg:py-22 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2
              className="font-display font-extrabold text-[#0F1D36] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            >
              Three ways to learn with us
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5565] max-w-xl">
              Short-format courses built around your schedule—learn a craft, advance at work, or
              keep kids engaged all summer.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenRegister('browse')}
            className="self-start md:self-auto text-sm font-semibold text-[#0F1D36] hover:text-[#E8A317] transition-colors whitespace-nowrap cursor-pointer"
          >
            View all categories →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`${item.surfaceClass} rounded-2xl p-7 flex flex-col justify-between`}
              >
                <div>
                  <Icon className="w-7 h-7 text-[#0F1D36] mb-5" strokeWidth={1.75} />
                  <h3 className="font-display font-bold text-xl text-[#0F1D36]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4B5565] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenRegister('register', { category: item.category })}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F1D36] hover:text-[#D18F0B] transition-colors cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#E8A317]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
