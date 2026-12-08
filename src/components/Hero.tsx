import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { BRAND, HERO_MEDIA, PROOF_METRICS } from '../data/agencyData';

interface HeroProps {
  onStartProject: () => void;
  onBrowseTemplates: () => void;
}

export function Hero({ onStartProject, onBrowseTemplates }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-zinc-200/80 bg-[#FAFAFB]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Split-Screen Editorial Hero with balanced height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typography & Single Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-mono text-zinc-900">{BRAND.domain}</span>
                <span aria-hidden="true">·</span>
                <span>WordPress, Shopify &amp; Apps Script Engineering</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-zinc-950 text-balance">
                Custom websites, plugins, and sheet automations built to perform.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-zinc-600 max-w-[54ch]">
                The Next Press designs and codes WordPress themes and plugins, Shopify e-commerce
                storefronts, responsive HTML5 templates, and Google Apps Script automations tailored
                to your exact business workflow.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200/80">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <span>Request a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onBrowseTemplates}
                  className="inline-flex items-center gap-1.5 py-2 text-sm sm:text-base font-semibold text-zinc-800 hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
                >
                  <span>Explore Templates &amp; Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-zinc-500">
                5.0-star rated on Fiverr across every completed order · Direct delivery via{' '}
                <span className="text-zinc-800 font-medium">{BRAND.domain}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Dominant Bespoke Editorial Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
              {!imgFailed ? (
                <img
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200 text-zinc-700">
                  <Layers className="w-10 h-10 text-[#1D4ED8] mb-3" />
                  <p className="font-display text-lg font-semibold text-zinc-900">{BRAND.name}</p>
                  <p className="text-sm text-zinc-500 mt-1">
                    WordPress · Shopify · Google Apps Script
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/65 via-zinc-950/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/95">
                <span className="font-medium">WordPress · Shopify · Google Apps Script</span>
                <span className="font-mono tabular-nums text-white/80">thenextpress.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-2xl sm:text-[26px] font-medium tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-zinc-900">{metric.label}</span>
              <span className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-zinc-500">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
