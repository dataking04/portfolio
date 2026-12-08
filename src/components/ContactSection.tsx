import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  BRAND,
  BUDGET_OPTIONS,
  INQUIRY_SERVICE_OPTIONS,
} from '../data/agencyData';

export interface PrefilledInquiry {
  serviceCategory: string;
  templateTitle?: string;
  note?: string;
}

interface SubmittedInquiry {
  referenceId: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  templateTitle?: string;
  message: string;
  submittedAt: string;
}

interface ContactSectionProps {
  prefill: PrefilledInquiry | null;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'thenextpress_last_inquiry';

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function ContactSection({ prefill, onClearPrefill }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(INQUIRY_SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [templateRef, setTemplateRef] = useState<string | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedInquiry) : null;
    } catch {
      return null;
    }
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(null);
    if (INQUIRY_SERVICE_OPTIONS.includes(prefill.serviceCategory)) {
      setService(prefill.serviceCategory);
    }
    setTemplateRef(prefill.templateTitle);
    if (prefill.note) {
      setMessage(prefill.note);
    }
  }, [prefill]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyBrief = async (record: SubmittedInquiry) => {
    const formatted = [
      `Project Inquiry — ${BRAND.name} (${BRAND.domain})`,
      `Reference: ${record.referenceId}`,
      `Name: ${record.name}`,
      `Email: ${record.email}`,
      `Service: ${record.service}`,
      record.templateTitle ? `Reference Template: ${record.templateTitle}` : null,
      `Estimated Scope: ${record.budget}`,
      `Details:\n${record.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message =
        'Please share at least a brief summary of your project or requirements (15+ characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const referenceId = `TNP-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SubmittedInquiry = {
      referenceId,
      name: name.trim(),
      email: email.trim(),
      service,
      budget,
      templateTitle: templateRef,
      message: message.trim(),
      submittedAt: new Date().toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in private browsing modes
    }

    setSubmitted(record);
    setName('');
    setEmail('');
    setMessage('');
    setTemplateRef(undefined);
    onClearPrefill();
  };

  const handleResetForm = () => {
    setSubmitted(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Studio Details & Expectations */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8]">Start a Project</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-zinc-950 text-balance">
              Tell us what you need built or automated.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600">
              Send your WordPress theme or plugin requirements, Shopify storefront goals, or Google
              Sheets workflow details. We respond within 24 hours with a clear plan and fixed quote.
            </p>

            <div className="mt-8 pt-6 border-t border-zinc-200 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-sm text-zinc-700 min-w-0">
                  <Mail className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-medium text-zinc-950 hover:text-[#1D4ED8] transition-colors truncate"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-700">
                <Globe className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                <span className="font-mono text-zinc-900">{BRAND.domain}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 space-y-2.5 text-sm text-zinc-600">
              <p className="font-semibold text-zinc-950">Every project quote includes:</p>
              <p className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Written technical breakdown with fixed milestone pricing</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Direct collaboration or Fiverr order escrow if preferred</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Clean, documented source code you own 100% on handover</span>
              </p>
            </div>
          </div>

          {/* Right Column: Validated Order / Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FAFAFB] border border-zinc-200">
              {submitted ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-mono text-zinc-500 tabular-nums">
                        Reference {submitted.referenceId} · {submitted.submittedAt}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-zinc-950">
                        Project brief received.
                      </h3>
                      <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                        Thank you, {submitted.name}. Your inquiry for{' '}
                        <span className="font-medium text-zinc-900">{submitted.service}</span> has
                        been logged. We will follow up at{' '}
                        <span className="font-medium text-zinc-900">{submitted.email}</span> within
                        24 hours.
                      </p>
                    </div>
                  </div>

                  <div className="py-4 border-y border-zinc-200 space-y-2 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-zinc-500">Selected Service</span>
                      <span className="font-medium text-zinc-950">{submitted.service}</span>
                    </div>
                    {submitted.templateTitle && (
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="text-zinc-500">Reference Template</span>
                        <span className="font-medium text-zinc-950">
                          {submitted.templateTitle}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-zinc-500">Estimated Scope</span>
                      <span className="font-mono text-xs sm:text-sm text-zinc-900">
                        {submitted.budget}
                      </span>
                    </div>
                    <div className="pt-2">
                      <span className="text-zinc-500 block mb-1">Project Summary</span>
                      <p className="text-zinc-700 leading-relaxed whitespace-pre-wrap">
                        {submitted.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyBrief(submitted)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Formatted Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:text-zinc-950 border border-zinc-300 rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {templateRef && (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-blue-50/80 border border-blue-200 text-sm">
                      <div className="min-w-0">
                        <span className="text-xs text-[#1D4ED8] font-medium block">
                          Selected Reference Solution
                        </span>
                        <span className="font-semibold text-zinc-950 truncate block">
                          {templateRef}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTemplateRef(undefined);
                          onClearPrefill();
                        }}
                        aria-label="Remove selected reference solution"
                        className="p-1.5 text-zinc-500 hover:text-zinc-900 rounded-md cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-zinc-900 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.name ? 'border-red-500' : 'border-zinc-300'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-zinc-900 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
                          errors.email ? 'border-red-500' : 'border-zinc-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-zinc-900 mb-1.5"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border border-zinc-300 text-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {INQUIRY_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-medium text-zinc-900 mb-1.5"
                      >
                        Estimated Scope / Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border border-zinc-300 text-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-900 mb-1.5"
                    >
                      Project Requirements
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Describe your website, plugin, Shopify store, or Google Sheets / Apps Script automation goals, plus your target timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] resize-y ${
                        errors.message ? 'border-red-500' : 'border-zinc-300'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-zinc-500">
                      Direct reply within 24 hours · No obligation quote.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                    >
                      <span>Send Project Brief</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
