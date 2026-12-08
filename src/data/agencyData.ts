export type WorkCategory =
  | 'all'
  | 'wordpress'
  | 'shopify'
  | 'automation'
  | 'templates';

export interface ServicePillar {
  index: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  turnaround: string;
  spanClass: string;
  inquiryCategory: string;
  workFilter: WorkCategory;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  image?: string;
  imageCropClass?: string;
  imageAlt: string;
  outcome: string;
  description: string;
  stack: string[];
  deliverables: string[];
  turnaround: string;
  startingTier: string;
  featured?: boolean;
  inquiryCategory: string;
}

export interface FiverrReview {
  id: string;
  username: string;
  country?: string;
  countryCode?: string;
  rating: 5;
  quote: string;
  sourceLabel: string;
}

export interface DeliveryStep {
  index: string;
  title: string;
  description: string;
}

export const BRAND = {
  name: 'The Next Press',
  domain: 'thenextpress.com',
  email: 'hello@thenextpress.com',
  fiverrRating: '5.0',
  fiverrOrdersNote: 'Every completed Fiverr order rated 5 stars',
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_agency_workspace_1796712197413.jpg',
  alt: 'The Next Press studio workstation displaying a clean Swiss-grid website layout',
};

export const PROOF_METRICS = [
  {
    value: '5.0 / 5.0',
    label: 'Fiverr Client Rating',
    detail: '100% five-star rating across all completed orders',
  },
  {
    value: '4 Practices',
    label: 'Core Engineering Areas',
    detail: 'WordPress, Shopify, Apps Script, and custom templates',
  },
  {
    value: '3–10 Days',
    label: 'Typical Turnaround',
    detail: 'Structured milestone delivery with staging previews',
  },
  {
    value: '< 24 Hours',
    label: 'Scope & Quote Response',
    detail: 'Clear written specification before development starts',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    index: '01.',
    id: 'wordpress',
    title: 'WordPress Themes, Plugins & Custom Functionality',
    summary:
      'From blank-canvas custom themes to specialized plugins and complex PHP/MySQL business logic, we engineer fast WordPress builds without bloated page-builder overhead.',
    deliverables: [
      'Custom WordPress theme creation & child-theme customization',
      'Bespoke plugin creation and third-party plugin customization',
      'Custom post types, ACF architectures, and client-specific workflows',
      'PHP, MySQL query optimization, security hardening, and WooCommerce logic',
    ],
    technologies: ['WordPress', 'PHP', 'MySQL', 'Plugin Creation', 'Theme Creation'],
    turnaround: '4–10 days',
    spanClass: 'lg:col-span-7',
    inquiryCategory: 'WordPress Theme / Plugin Development',
    workFilter: 'wordpress',
  },
  {
    index: '02.',
    id: 'shopify',
    title: 'Shopify & E-Commerce Storefronts',
    summary:
      'Conversion-focused online stores designed for fast checkout, clear merchandising, and effortless catalog management across Shopify and WooCommerce.',
    deliverables: [
      'Complete Shopify store setup, theme customization, and Liquid sections',
      'Custom product options, tiered pricing, and cart drawer enhancements',
      'WooCommerce store builds, payment gateways, and shipping rules',
      'Mobile-first checkout tuning and store speed optimization',
    ],
    technologies: ['Shopify', 'E-Commerce', 'WooCommerce', 'Liquid', 'JavaScript'],
    turnaround: '5–12 days',
    spanClass: 'lg:col-span-5',
    inquiryCategory: 'Shopify & E-Commerce Storefront',
    workFilter: 'shopify',
  },
  {
    index: '03.',
    id: 'automation',
    title: 'Google Sheets Automation & Apps Script Websites',
    summary:
      'Eliminate manual spreadsheet work with automated Google Sheets pipelines, scheduled reports, and lightweight client portals or websites powered directly by Google Apps Script.',
    deliverables: [
      'Automated Google Sheets workflows, triggers, and custom menu tools',
      'Websites, booking forms, and client dashboards hosted on Google Apps Script',
      'Automated PDF invoicing, Gmail dispatch, and Calendar/Drive sync',
      'Two-way REST API integrations connecting Sheets with WordPress or Shopify',
    ],
    technologies: ['Google Apps Script', 'Google Sheets', 'JavaScript', 'HTML5', 'Webhooks'],
    turnaround: '2–7 days',
    spanClass: 'lg:col-span-5',
    inquiryCategory: 'Google Sheets & Apps Script Automation',
    workFilter: 'automation',
  },
  {
    index: '04.',
    id: 'frontend',
    title: 'Front-End Engineering & Custom Template Creation',
    summary:
      'Clean, responsive HTML5, CSS3, JavaScript, and jQuery front-end engineering—ideal for bespoke landing pages, reusable UI templates, and interactive calculators.',
    deliverables: [
      'Pixel-accurate Figma or PSD to responsive HTML5 & CSS3 conversion',
      'Interactive JavaScript & jQuery modules, sliders, filters, and forms',
      'Reusable multi-page website templates ready for any CMS or static host',
      'Cross-browser debugging, Core Web Vitals tuning, and custom client features',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Template Creation'],
    turnaround: '3–7 days',
    spanClass: 'lg:col-span-7',
    inquiryCategory: 'Front-End & Custom Template Creation',
    workFilter: 'templates',
  },
];

export const TECHNICAL_STACK: { name: string; inquiryCategory: string }[] = [
  { name: 'WordPress', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'PHP', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'MySQL', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'JavaScript', inquiryCategory: 'Front-End & Custom Template Creation' },
  { name: 'jQuery', inquiryCategory: 'Front-End & Custom Template Creation' },
  { name: 'HTML5', inquiryCategory: 'Front-End & Custom Template Creation' },
  { name: 'CSS3', inquiryCategory: 'Front-End & Custom Template Creation' },
  { name: 'Plugin Creation', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'Plugin Customization', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'Theme Creation', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'Theme Customization', inquiryCategory: 'WordPress Theme / Plugin Development' },
  { name: 'Template Creation', inquiryCategory: 'Front-End & Custom Template Creation' },
  { name: 'Shopify', inquiryCategory: 'Shopify & E-Commerce Storefront' },
  { name: 'E-Commerce', inquiryCategory: 'Shopify & E-Commerce Storefront' },
  { name: 'Google Sheets Automation', inquiryCategory: 'Google Sheets & Apps Script Automation' },
  { name: 'Google Apps Script', inquiryCategory: 'Google Sheets & Apps Script Automation' },
  { name: 'Custom Functionalities', inquiryCategory: 'Custom Client Functionality' },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'pressgrid-wp-theme',
    title: 'PressGrid Editorial & Agency Theme',
    subtitle: 'Custom WordPress Theme Template',
    category: 'wordpress',
    categoryLabel: 'WordPress Theme',
    image: '/src/assets/images/template_wordpress_editorial_1796712198111.jpg',
    imageAlt: 'PressGrid modern WordPress editorial theme displayed on a frameless studio monitor',
    outcome: '98/100 mobile Lighthouse performance with zero heavy page builders',
    description:
      'A modular WordPress theme engineered from scratch in clean PHP, HTML5, CSS3, and vanilla JavaScript. Built for publishing brands, B2B consultancies, and service agencies that need full block-editor control without sluggish dependencies.',
    stack: ['WordPress', 'PHP', 'MySQL', 'CSS3', 'JavaScript'],
    deliverables: [
      'Custom responsive WordPress theme package (.zip) with child-theme support',
      'Editable homepage, service, article, and contact page templates',
      'SEO-ready semantic HTML5 markup and structured schema',
      'Full installation, brand color customization, and 14-day launch support',
    ],
    turnaround: '5–7 business days',
    startingTier: 'From $490',
    featured: true,
    inquiryCategory: 'WordPress Theme / Plugin Development',
  },
  {
    id: 'atelier-shopify-store',
    title: 'Atelier Minimalist Commerce Storefront',
    subtitle: 'Shopify E-Commerce Template & Setup',
    category: 'shopify',
    categoryLabel: 'Shopify E-Commerce',
    image: '/src/assets/images/template_shopify_storefront_1796712196851.jpg',
    imageAlt: 'Atelier minimalist Shopify e-commerce store shown on laptop and mobile checkout screen',
    outcome: 'Streamlined 2-step mobile checkout and custom variant drawer',
    description:
      'A refined Shopify Online Store 2.0 storefront tailored for apparel, accessories, homeware, and boutique DTC brands. Includes custom Liquid merchandising blocks, instant slide-out cart upsells, and crisp product galleries.',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'HTML5', 'CSS3'],
    deliverables: [
      'Complete Shopify storefront setup with custom Liquid sections',
      'Slide-out AJAX cart drawer with free-shipping progress bar',
      'Collection filtering, size/variant selector, and mobile-first checkout styling',
      'Payment gateway, shipping zones, and core analytics configuration',
    ],
    turnaround: '6–9 business days',
    startingTier: 'From $650',
    featured: true,
    inquiryCategory: 'Shopify & E-Commerce Storefront',
  },
  {
    id: 'bookflow-wp-plugin',
    title: 'BookFlow Booking & Admin Plugin',
    subtitle: 'Custom WordPress Plugin Architecture',
    category: 'wordpress',
    categoryLabel: 'WordPress Plugin',
    image: '/src/assets/images/template_wp_plugin_dashboard_1796712199605.jpg',
    imageAlt: 'BookFlow custom WordPress plugin dashboard showing booking calendar and analytics on tablet',
    outcome: 'Replaced 4 paid SaaS subscriptions with one lightweight PHP/MySQL plugin',
    description:
      'A bespoke WordPress plugin featuring custom MySQL tables, nonce-secured AJAX booking handlers, role-based admin dashboards, and automated email confirmations tailored precisely to a client’s service workflow.',
    stack: ['WordPress', 'Plugin Creation', 'PHP', 'MySQL', 'jQuery'],
    deliverables: [
      'Custom OOP PHP plugin built to WordPress Coding Standards',
      'Dedicated MySQL tables with indexed queries and CSV export',
      'Interactive front-end booking shortcode and wp-admin management screen',
      'Automated email notifications and webhook/calendar integration',
    ],
    turnaround: '5–8 business days',
    startingTier: 'From $420',
    inquiryCategory: 'WordPress Theme / Plugin Development',
  },
  {
    id: 'ledgersync-apps-script',
    title: 'LedgerSync Sheets & Web Portal',
    subtitle: 'Google Sheets Automation & Apps Script Web App',
    category: 'automation',
    categoryLabel: 'Apps Script & Sheets',
    image: '/src/assets/images/template_sheets_automation_1796712200472.jpg',
    imageAlt: 'LedgerSync Google Sheets automated financial dashboard and Apps Script web interface on laptop',
    outcome: 'Cut 14 hours/week of manual reporting down to one automated daily trigger',
    description:
      'An end-to-end Google Workspace automation combining structured Google Sheets data pipelines with a browser-accessible Google Apps Script web portal. Team members submit entries via a clean web form while leadership views live profit, expense, and invoice summaries.',
    stack: ['Google Apps Script', 'Google Sheets', 'JavaScript', 'HTML5', 'CSS3'],
    deliverables: [
      'Custom Google Apps Script web app deployed with role-based access',
      'Time-driven triggers for automated daily/weekly PDF reports via Gmail',
      'Data validation, multi-sheet consolidation, and error logging',
      'Clean handover documentation so your team can edit ranges safely',
    ],
    turnaround: '3–6 business days',
    startingTier: 'From $290',
    inquiryCategory: 'Google Sheets & Apps Script Automation',
  },
  {
    id: 'framekit-frontend-template',
    title: 'FrameKit Multi-Page Business Template',
    subtitle: 'Responsive HTML5, CSS3 & JS Template Kit',
    category: 'templates',
    categoryLabel: 'Front-End Template',
    image: '/src/assets/images/template_saas_landing_kit_1796712201501.jpg',
    imageCropClass: 'scale-[1.12]',
    imageAlt: 'FrameKit responsive HTML5 and CSS3 business template displayed on a silver laptop',
    outcome: '12 reusable modular sections built in clean, framework-free code',
    description:
      'A conversion-oriented front-end template system built with semantic HTML5, modular CSS3, and lightweight JavaScript/jQuery interactions. Designed to drop cleanly into static hosting, custom PHP backends, or WordPress themes.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Template Creation'],
    deliverables: [
      '5 complete responsive page templates (Home, Services, Pricing, Case Study, Contact)',
      'Interactive pricing toggles, tabbed showcases, and validated forms',
      'Cleanly commented source files ready for CMS or direct deployment',
      'Cross-browser QA across desktop, tablet, and mobile viewports',
    ],
    turnaround: '3–5 business days',
    startingTier: 'From $320',
    inquiryCategory: 'Front-End & Custom Template Creation',
  },
  {
    id: 'wooscale-commerce-bridge',
    title: 'CommerceBridge Sheets-to-Store Sync',
    subtitle: 'Custom E-Commerce & Spreadsheet Automation Architecture',
    category: 'automation',
    categoryLabel: 'E-Commerce Automation',
    imageAlt: 'Architecture diagram connecting Shopify and WooCommerce inventory with Google Sheets via Apps Script',
    outcome: 'Real-time SKU price and stock updates across 2,400+ store products',
    description:
      'A custom integration bridging Google Sheets directly to WooCommerce or Shopify REST APIs. Operations teams update prices, bulk stock quantities, and order statuses in Google Sheets while Apps Script syncs every change securely to the live storefront.',
    stack: ['Google Apps Script', 'PHP', 'MySQL', 'WooCommerce', 'Shopify API'],
    deliverables: [
      'Custom Google Sheets sidebar control panel for one-click catalog sync',
      'Secure API authentication with rate-limit batching and retry handling',
      'Automated low-stock alerts and daily order summary sheets',
      'Custom WordPress/Shopify webhook listener for instant order capture',
    ],
    turnaround: '4–7 business days',
    startingTier: 'From $380',
    inquiryCategory: 'Google Sheets & Apps Script Automation',
  },
];

export const FIVERR_REVIEWS: FiverrReview[] = [
  {
    id: 'rev-bhagyashree0629',
    username: 'bhagyashree0629',
    rating: 5,
    quote:
      "Great understanding & cooperation shown towards the requirement. Delivered more than expected & maintain professionalism throughout the project. Anyone seeking the right freelancer to do the work can rely on this comment & go ahead with this person as he's reliable & his approach to each task is sensible.",
    sourceLabel: 'Verified Fiverr Order',
  },
  {
    id: 'rev-jevonwilson',
    username: 'jevonwilson',
    countryCode: 'US',
    country: 'United States',
    rating: 5,
    quote:
      'Awesome work! A pleasure to work with a super fast completion! Hire him today!',
    sourceLabel: 'Verified Fiverr Order',
  },
  {
    id: 'rev-rjwassink',
    username: 'rjwassink',
    countryCode: 'US',
    country: 'United States',
    rating: 5,
    quote:
      'I had a very good experience. Exactly what I wanted, fast, and he took the time to explain how it all worked. Time difference was a challenge to meet f2f online, but he made it work.',
    sourceLabel: 'Verified Fiverr Order',
  },
  {
    id: 'rev-jrdenis34',
    username: 'jrdenis34',
    countryCode: 'CA',
    country: 'Canada',
    rating: 5,
    quote:
      'Did an OUTSTANDING job—his attention to detail and professionalism really stood out! He exceeded expectations with his deep understanding and timely delivery. Working with him was a breeze thanks to his clear communication and language fluency—highly recommended! 🙌',
    sourceLabel: 'Verified Fiverr Order',
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    index: '01.',
    title: 'Scope & Technical Plan',
    description:
      'Share your goals, reference template, or spreadsheet workflow. Within 24 hours you receive a clear scope, fixed quote, and timeline.',
  },
  {
    index: '02.',
    title: 'Clean Build & Staging Link',
    description:
      'We build in modular PHP, JavaScript, Liquid, or Apps Script and provide a live staging preview so you can test real functionality early.',
  },
  {
    index: '03.',
    title: 'Testing & Revisions',
    description:
      'Every breakpoint, form validation, database query, and automation trigger is tested across devices with structured revision rounds.',
  },
  {
    index: '04.',
    title: 'Launch & Documentation',
    description:
      'We deploy to your domain or Google Workspace, hand over clean source files, and include concise instructions for your team.',
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  'WordPress Theme / Plugin Development',
  'Shopify & E-Commerce Storefront',
  'Google Sheets & Apps Script Automation',
  'Front-End & Custom Template Creation',
  'Custom Client Functionality',
];

export const BUDGET_OPTIONS = [
  'Under $300 (Quick Fix / Script)',
  '$300 – $750 (Template / Plugin / Automation)',
  '$750 – $1,500 (Full Store / Custom Theme)',
  '$1,500+ (End-to-End Custom System)',
];
