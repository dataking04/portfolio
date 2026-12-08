import { BRAND } from '../data/agencyData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FAFAFB] border-t border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-200/80">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-zinc-950"
            >
              {BRAND.name}
            </a>
            <p className="mt-2.5 text-sm text-zinc-600 max-w-sm leading-relaxed">
              WordPress theme and plugin development, Shopify e-commerce storefronts, Google Sheets
              automation, and custom web engineering.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-zinc-900">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <a href="#services" className="hover:text-zinc-950 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#templates" className="hover:text-zinc-950 transition-colors">
                  Templates &amp; Work
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-zinc-950 transition-colors">
                  Fiverr Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-zinc-950 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-zinc-900">Direct Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-zinc-950 transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="font-mono text-xs text-zinc-500">{BRAND.domain}</li>
              <li className="text-xs text-zinc-500">
                5.0-star Fiverr rating across all completed orders
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {year} {BRAND.name} ({BRAND.domain}). All rights reserved.
          </p>
          <p>PHP · WordPress · Shopify · Google Apps Script · HTML5 / CSS3 / JavaScript</p>
        </div>
      </div>
    </footer>
  );
}
