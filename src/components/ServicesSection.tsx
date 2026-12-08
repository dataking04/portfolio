import { ArrowUpRight, Check } from 'lucide-react';
import {
  SERVICE_PILLARS,
  TECHNICAL_STACK,
  type WorkCategory,
} from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceInquiry: (serviceCategory: string, note?: string) => void;
  onJumpToWorkFilter: (filter: WorkCategory) => void;
}

export function ServicesSection({
  onSelectServiceInquiry,
  onJumpToWorkFilter,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-zinc-200/80">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">
              Services &amp; Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-zinc-950 text-balance">
              Full-stack web engineering built around real client requirements.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600">
              Whether you need a custom WordPress plugin, a high-converting Shopify store, or a
              Google Sheets system automated with Apps Script, every deliverable is hand-coded for
              reliability and long-term maintainability.
            </p>
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className={`${pillar.spanClass} flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#FAFAFB] border border-zinc-200 hover:border-zinc-300 transition-colors duration-150`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-zinc-500">
                  <span className="font-mono font-medium text-zinc-900 tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="font-mono tabular-nums">Typical delivery: {pillar.turnaround}</span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-zinc-950 text-balance">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                  {pillar.summary}
                </p>

                <ul className="mt-6 space-y-2.5 pt-5 border-t border-zinc-200/80">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-zinc-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-mono text-zinc-500 leading-relaxed">
                  {pillar.technologies.join(' · ')}
                </p>

                <div className="flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToWorkFilter(pillar.workFilter)}
                    className="text-xs sm:text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    See examples
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectServiceInquiry(pillar.inquiryCategory)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Unboxed Core Technology & Skill Index (Zero Pill Enclosures) */}
        <div className="mt-12 pt-8 border-t border-zinc-200">
          <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4">
            <h3 className="text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0">
              Full Technical Scope
            </h3>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm text-zinc-600">
              {TECHNICAL_STACK.map((skill, idx) => (
                <span key={skill.name} className="inline-flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceInquiry(
                        skill.inquiryCategory,
                        `Looking for assistance with ${skill.name}.`
                      )
                    }
                    className="hover:text-[#1D4ED8] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {skill.name}
                  </button>
                  {idx < TECHNICAL_STACK.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
