import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  FileSpreadsheet,
  Layers,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SHOWCASE_ITEMS,
  type ShowcaseItem,
  type WorkCategory,
} from '../data/agencyData';

interface TemplatesSectionProps {
  activeFilter: WorkCategory;
  onFilterChange: (filter: WorkCategory) => void;
  onOrderTemplate: (item: ShowcaseItem) => void;
}

const FILTER_TABS: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'shopify', label: 'Shopify & E-Commerce' },
  { id: 'automation', label: 'Apps Script & Sheets' },
  { id: 'templates', label: 'Templates' },
];

function ArchitectureSchematicVisual() {
  return (
    <div className="w-full h-full bg-[#111318] text-zinc-100 p-6 sm:p-7 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span>SYNC PIPELINE ARCHITECTURE</span>
        <span className="tabular-nums text-zinc-300">2,400+ SKUs</span>
      </div>

      <div className="my-5 grid grid-cols-3 gap-3 items-center">
        <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col gap-2">
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <div>
            <p className="text-xs font-semibold text-white">Google Sheets</p>
            <p className="text-[11px] text-zinc-400 mt-0.5">Master SKU &amp; Pricing</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex flex-col gap-2">
          <Database className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-xs font-semibold text-white">Apps Script</p>
            <p className="text-[11px] text-blue-200/80 mt-0.5">Batch REST Sync</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col gap-2">
          <ShoppingBag className="w-4 h-4 text-zinc-200" />
          <div>
            <p className="text-xs font-semibold text-white">Storefront</p>
            <p className="text-[11px] text-zinc-400 mt-0.5">Shopify / Woo</p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-800/90 grid grid-cols-3 gap-3 text-[11px] font-mono tabular-nums">
        <div>
          <p className="text-zinc-500">SYNC INTERVAL</p>
          <p className="text-zinc-200 mt-0.5">Every 5 min</p>
        </div>
        <div>
          <p className="text-zinc-500">ERROR RETRY</p>
          <p className="text-zinc-200 mt-0.5">Auto-logged</p>
        </div>
        <div>
          <p className="text-zinc-500">WEBHOOKS</p>
          <p className="text-zinc-200 mt-0.5">Two-way JSON</p>
        </div>
      </div>
    </div>
  );
}

function ShowcaseVisual({
  item,
  compact = false,
}: {
  item: ShowcaseItem;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!item.image) {
    return (
      <div className={`${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full overflow-hidden`}>
        <ArchitectureSchematicVisual />
      </div>
    );
  }

  return (
    <div
      className={`${
        compact ? 'aspect-[16/10]' : 'aspect-[4/3]'
      } w-full overflow-hidden bg-zinc-100 relative`}
    >
      {!failed ? (
        <img
          src={item.image}
          alt={item.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            item.imageCropClass ?? ''
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-zinc-100 to-zinc-200 text-zinc-700">
          <Layers className="w-8 h-8 text-[#1D4ED8] mb-2" />
          <span className="font-display text-sm font-semibold text-zinc-900 text-center">
            {item.title}
          </span>
        </div>
      )}
    </div>
  );
}

export function TemplatesSection({
  activeFilter,
  onFilterChange,
  onOrderTemplate,
}: TemplatesSectionProps) {
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const getSpanClass = (idx: number, total: number) => {
    if (activeFilter !== 'all' || total !== 6) {
      return 'lg:col-span-6';
    }
    // Dynamic editorial rhythm across 6 items (3 balanced 12-column rows)
    const pattern = [
      'lg:col-span-6',
      'lg:col-span-6',
      'lg:col-span-7',
      'lg:col-span-5',
      'lg:col-span-5',
      'lg:col-span-7',
    ];
    return pattern[idx] ?? 'lg:col-span-6';
  };

  return (
    <section id="templates" className="py-16 lg:py-24 bg-[#FAFAFB] border-b border-zinc-200/80">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">
              Templates &amp; Featured Solutions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-zinc-950 text-balance">
              Order-ready templates and custom builds tailored to your brand.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter templates and work by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-xl w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className={`${getSpanClass(
                idx,
                filteredItems.length
              )} group flex flex-col justify-between bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:border-zinc-300 transition-colors duration-150`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                >
                  <ShowcaseVisual item={item} />
                </button>

                <div className="p-6 sm:p-7">
                  {/* Quiet Unboxed Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-700">{item.categoryLabel}</span>
                    <span className="font-mono tabular-nums">
                      {item.startingTier} · {item.turnaround}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-zinc-950">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      {item.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>

                  <p className="mt-4 pt-4 border-t border-zinc-100 text-xs sm:text-[13px] font-medium text-zinc-800">
                    Result: {item.outcome}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100">
                <span className="text-xs font-mono text-zinc-500">
                  {item.stack.slice(0, 4).join(' · ')}
                </span>

                <div className="flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs sm:text-sm font-semibold text-zinc-700 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderTemplate(item)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Order Similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Specification & Preview Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/70 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-zinc-200">
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500 truncate">
                  {selectedItem.categoryLabel} · {selectedItem.subtitle}
                </p>
                <h3
                  id="template-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-zinc-950 truncate"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close specification preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="rounded-xl overflow-hidden border border-zinc-200">
                <ShowcaseVisual item={selectedItem} compact />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-zinc-200 text-sm">
                <div>
                  <span className="text-xs text-zinc-500 block">Starting Investment</span>
                  <span className="font-mono font-medium text-zinc-950 tabular-nums mt-0.5 block">
                    {selectedItem.startingTier}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block">Estimated Turnaround</span>
                  <span className="font-mono font-medium text-zinc-950 tabular-nums mt-0.5 block">
                    {selectedItem.turnaround}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block">Core Stack</span>
                  <span className="font-mono text-xs text-zinc-800 mt-1 block">
                    {selectedItem.stack.join(' · ')}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-zinc-950">Architecture Overview</h4>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                  {selectedItem.description}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-zinc-950">What Is Included</h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedItem.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-zinc-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-zinc-500">
                  Customized to your brand colors, content, and functional requirements.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = selectedItem;
                    setSelectedItem(null);
                    onOrderTemplate(chosen);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order This Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
