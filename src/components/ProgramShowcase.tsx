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
    iconBgClass: string;
    ctaLabel: string;
  }[] = [
    {
      icon: Palette,
      title: 'Personal Enrichment',
      description:
        'Culinary arts, ceramics, studio painting, languages, fitness, and campus aquatics.',
      category: 'Personal Enrichment',
      iconBgClass: 'bg-[#F2FAFF] text-[#0F1D36] ring-1 ring-[#73CEFF]/70',
      ctaLabel: 'Explore Enrichment',
    },
    {
      icon: Briefcase,
      title: 'Career & Professional',
      description:
        'Workforce skills, Michigan SCECH educator hours, and flexible Ed2Go online certificates.',
      category: 'Career & Professional',
      iconBgClass: 'bg-[#F2EFE8] text-[#0F1D36]',
      ctaLabel: 'Explore Career',
    },
    {
      icon: Sparkles,
      title: 'Kids on Campus',
      description:
        'Summer STEM, robotics, junior culinary, and creative camps for Pre-K through Grade 12.',
      category: 'Kids on Campus',
      iconBgClass: 'bg-[#FDE6A8] text-[#0F1D36]',
      ctaLabel: 'Explore Youth Camps',
    },
  ];

  return (
    <section id="pathways" className="py-18 lg:py-26 bg-white border-t border-[#EAE5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <h2
              className="font-display font-semibold text-[#0F1D36] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)' }}
            >
              Three ways to learn with us
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4B5565] max-w-xl">
              Short-format courses built around your schedule—learn a craft, advance at work, or
              keep kids engaged all summer.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenRegister('browse')}
            className="self-start md:self-auto text-sm font-semibold text-[#0F1D36] hover:text-[#D18F0B] transition-colors whitespace-nowrap cursor-pointer"
          >
            View all categories →
          </button>
        </div>

        {/* Minimalist Open-List Columns separated by soft hairlines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-10 border-t border-[#EAE5D9]">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col justify-between">
                <div>
                  <span
                    className={`w-11 h-11 rounded-full ${item.iconBgClass} inline-flex items-center justify-center mb-5`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-display font-semibold text-xl text-[#0F1D36]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4B5565] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenRegister('register', { category: item.category })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1D36] hover:text-[#D18F0B] transition-colors cursor-pointer"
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
