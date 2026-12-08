import { ShieldCheck, Star } from 'lucide-react';
import {
  BRAND,
  DELIVERY_STEPS,
  FIVERR_REVIEWS,
} from '../data/agencyData';

export function ReviewsAndProcess() {
  return (
    <>
      {/* Verified 5-Star Fiverr Reviews Section */}
      <section id="reviews" className="py-16 lg:py-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          {/* Header & Fiverr 5.0 Proof Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-zinc-200">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-medium text-[#15803D] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Verified Fiverr Client Feedback</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-zinc-950 text-balance">
                A perfect 5.0-star rating across every single Fiverr order.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-xl">
                Every WordPress build, Shopify customization, and Google Apps Script automation we
                have delivered on Fiverr has earned a full five-star client review.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <div className="inline-flex flex-col lg:items-end">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 tabular-nums">
                    {BRAND.fiverrRating}
                  </span>
                  <div className="text-left">
                    <div
                      className="flex items-center gap-0.5 text-[#15803D]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-xs font-medium text-zinc-600 mt-1">
                      100% 5-Star Fiverr Record
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  Communication 5.0 · Service as Described 5.0 · Would Recommend 5.0
                </p>
              </div>
            </div>
          </div>

          {/* Authentic Fiverr Reviews 2x2 Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {FIVERR_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#FAFAFB] border border-zinc-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-[#15803D]"
                      aria-label="Rated 5 out of 5 stars"
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                      <span className="ml-2 font-mono text-xs font-medium text-zinc-900 tabular-nums">
                        5.0
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500">{review.sourceLabel}</span>
                  </div>

                  <blockquote className="mt-5 text-sm sm:text-[15px] leading-relaxed text-zinc-800">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <span className="font-semibold text-zinc-950 font-mono">
                    {review.username}
                  </span>
                  {review.country ? (
                    <span className="text-zinc-500">
                      {review.countryCode} · {review.country}
                    </span>
                  ) : (
                    <span className="text-zinc-500">Fiverr Client</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process Section */}
      <section id="process" className="py-16 lg:py-20 bg-[#FAFAFB] border-b border-zinc-200/80">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10 lg:mb-12">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">How We Work</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-950 text-balance">
              Predictable engineering from brief to launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.index} className="pt-5 border-t border-zinc-300">
                <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                  {step.index}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-zinc-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
