import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  RotateCcw,
  ShieldAlert,
  PhoneOff,
  Mail,
  MessageSquareOff,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  APPOINTMENT_WINDOWS,
  SERVICES,
  SITE_TYPES,
} from '../data/content';
import type {
  EnquiryFormState,
  EnquiryValidationErrors,
} from '../types/site';
import {
  INITIAL_ENQUIRY_STATE,
  formatEnquirySummary,
  validateEnquiryForm,
} from '../utils/enquiry';

interface QuoteSectionProps {
  preselectedService?: string;
  preselectedSiteType?: string;
  selectionVersion: number;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  preselectedService,
  preselectedSiteType,
  selectionVersion,
}) => {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_ENQUIRY_STATE);
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [previewSummary, setPreviewSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectionVersion) return;
    setForm((prev) => ({
      ...prev,
      requestedService: preselectedService || prev.requestedService,
      siteType: preselectedSiteType || prev.siteType,
    }));
    setPreviewSummary(null);
  }, [preselectedService, preselectedSiteType, selectionVersion]);

  const updateField = <K extends keyof EnquiryFormState>(
    key: K,
    value: EnquiryFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof EnquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (previewSummary) {
      setPreviewSummary(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setPreviewSummary(null);
      return;
    }
    setErrors({});
    setPreviewSummary(formatEnquirySummary(form));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!previewSummary) return;
    try {
      await navigator.clipboard.writeText(previewSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = previewSummary;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_ENQUIRY_STATE);
    setErrors({});
    setPreviewSummary(null);
    setCopied(false);
  };

  const hasPhone = Boolean(siteConfig.contactPlaceholders.phone);
  const hasEmail = Boolean(siteConfig.contactPlaceholders.email);
  const hasWhatsapp = Boolean(siteConfig.contactPlaceholders.whatsapp);

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="bg-sand-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: context + owner-editable contact placeholders */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              06 · Quote &amp; Site Visit Request
            </p>
            <h2
              id="quote-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-earth-900 sm:text-4xl"
            >
              Prepare a local enquiry preview.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-earth-700 sm:text-base">
              Enter your broad locality, requested service, site type, and
              appointment preference to see how a clean contractor enquiry is
              structured. Do not enter exact bore locations, personal identity
              numbers, or sensitive information.
            </p>

            {/* Clear demo-only banner */}
            <div className="mt-6 rounded-lg border border-cobalt-600/25 bg-cobalt-50 p-4">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-700"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-earth-800">
                  <p className="font-semibold text-cobalt-800">
                    Local preview only — nothing is transmitted
                  </p>
                  <p className="mt-1">
                    Submitting this form displays a summary in your browser so
                    you can copy or reset it. No enquiry, booking, email, SMS,
                    or WhatsApp message is sent.
                  </p>
                </div>
              </div>
            </div>

            {/* Disabled / Owner-editable contact placeholders */}
            <div className="mt-6 rounded-xl border border-sand-300 bg-sand-50 p-5">
              <h3 className="font-display text-base font-bold text-earth-900">
                Direct contact placeholders
              </h3>
              <p className="mt-1 text-xs text-earth-700">
                Disabled in this demo until a real business owner configures
                verified details in{' '}
                <code className="rounded bg-sand-200 px-1 py-0.5 font-mono text-[11px]">
                  src/config/siteConfig.ts
                </code>
                .
              </p>

              <div className="mt-4 space-y-2.5">
                {hasPhone ? (
                  <a
                    href={`tel:${siteConfig.contactPlaceholders.phone}`}
                    className="flex items-center justify-between rounded-md border border-sand-300 bg-sand-100 px-3.5 py-2.5 text-sm font-medium text-earth-900"
                  >
                    <span>Call: {siteConfig.contactPlaceholders.phone}</span>
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-2.5 rounded-md border border-dashed border-sand-300 bg-sand-100/70 px-3.5 py-2.5 text-xs text-earth-700"
                  >
                    <PhoneOff className="h-4 w-4 shrink-0 text-earth-600" aria-hidden="true" />
                    <span>Click-to-call disabled (owner placeholder)</span>
                  </div>
                )}

                {hasEmail ? (
                  <a
                    href={`mailto:${siteConfig.contactPlaceholders.email}`}
                    className="flex items-center justify-between rounded-md border border-sand-300 bg-sand-100 px-3.5 py-2.5 text-sm font-medium text-earth-900"
                  >
                    <span>Email: {siteConfig.contactPlaceholders.email}</span>
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-2.5 rounded-md border border-dashed border-sand-300 bg-sand-100/70 px-3.5 py-2.5 text-xs text-earth-700"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-earth-600" aria-hidden="true" />
                    <span>Email link disabled (owner placeholder)</span>
                  </div>
                )}

                {hasWhatsapp ? (
                  <a
                    href={`https://wa.me/${siteConfig.contactPlaceholders.whatsapp}`}
                    className="flex items-center justify-between rounded-md border border-sand-300 bg-sand-100 px-3.5 py-2.5 text-sm font-medium text-earth-900"
                  >
                    <span>WhatsApp: Configured</span>
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-2.5 rounded-md border border-dashed border-sand-300 bg-sand-100/70 px-3.5 py-2.5 text-xs text-earth-700"
                  >
                    <MessageSquareOff className="h-4 w-4 shrink-0 text-earth-600" aria-hidden="true" />
                    <span>WhatsApp disabled (owner placeholder)</span>
                  </div>
                )}
              </div>

              <dl className="mt-4 border-t border-sand-200 pt-3 text-xs text-earth-700 space-y-1">
                <div>
                  <dt className="inline font-semibold text-earth-800">
                    Service area:{' '}
                  </dt>
                  <dd className="inline">
                    {siteConfig.contactPlaceholders.officeArea}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-earth-800">
                    Hours:{' '}
                  </dt>
                  <dd className="inline">
                    {siteConfig.contactPlaceholders.hoursNote}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: Interactive form + local preview card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-sand-300 bg-sand-50 p-6 shadow-xs sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name / Alias */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Name or alias <span className="text-cobalt-600">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="e.g. Arun (demo)"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-earth-900 placeholder:text-earth-700/45 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 ${
                        errors.name ? 'border-red-600' : 'border-sand-300'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="err-name"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Broad Locality */}
                  <div>
                    <label
                      htmlFor="enquiry-locality"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Broad locality <span className="text-cobalt-600">*</span>
                    </label>
                    <input
                      id="enquiry-locality"
                      type="text"
                      value={form.broadLocality}
                      onChange={(e) =>
                        updateField('broadLocality', e.target.value)
                      }
                      placeholder="Town / taluk (no exact plot pin)"
                      aria-invalid={Boolean(errors.broadLocality)}
                      aria-describedby={
                        errors.broadLocality ? 'err-locality' : undefined
                      }
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-earth-900 placeholder:text-earth-700/45 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 ${
                        errors.broadLocality
                          ? 'border-red-600'
                          : 'border-sand-300'
                      }`}
                    />
                    {errors.broadLocality && (
                      <p
                        id="err-locality"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.broadLocality}
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred contact method */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-contact-method"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Preferred contact method
                    </label>
                    <select
                      id="enquiry-contact-method"
                      value={form.contactMethod}
                      onChange={(e) => {
                        const val = e.target
                          .value as EnquiryFormState['contactMethod'];
                        updateField('contactMethod', val);
                        if (val === 'callback-note') {
                          setErrors((prev) => ({
                            ...prev,
                            contactValue: undefined,
                          }));
                        }
                      }}
                      className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                    >
                      <option value="phone-placeholder">
                        Phone placeholder
                      </option>
                      <option value="email-placeholder">
                        Email placeholder
                      </option>
                      <option value="callback-note">
                        Prefer callback (no value)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact-value"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      {form.contactMethod === 'email-placeholder'
                        ? 'Placeholder email'
                        : form.contactMethod === 'callback-note'
                          ? 'Contact note (optional)'
                          : 'Placeholder phone number'}
                      {form.contactMethod !== 'callback-note' && (
                        <span className="text-cobalt-600"> *</span>
                      )}
                    </label>
                    <input
                      id="enquiry-contact-value"
                      type={
                        form.contactMethod === 'email-placeholder'
                          ? 'email'
                          : 'text'
                      }
                      disabled={form.contactMethod === 'callback-note'}
                      value={
                        form.contactMethod === 'callback-note'
                          ? ''
                          : form.contactValue
                      }
                      onChange={(e) =>
                        updateField('contactValue', e.target.value)
                      }
                      placeholder={
                        form.contactMethod === 'email-placeholder'
                          ? 'name@example.com'
                          : form.contactMethod === 'callback-note'
                            ? 'Skipped in preview'
                            : 'e.g. 90000 00000 (demo)'
                      }
                      aria-invalid={Boolean(errors.contactValue)}
                      aria-describedby={
                        errors.contactValue ? 'err-contact' : undefined
                      }
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-earth-900 placeholder:text-earth-700/45 disabled:bg-sand-100 disabled:text-earth-600 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20 ${
                        errors.contactValue
                          ? 'border-red-600'
                          : 'border-sand-300'
                      }`}
                    />
                    {errors.contactValue && (
                      <p
                        id="err-contact"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.contactValue}
                      </p>
                    )}
                  </div>
                </div>

                {/* Requested service & site type */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Requested service{' '}
                      <span className="text-cobalt-600">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      value={form.requestedService}
                      onChange={(e) =>
                        updateField('requestedService', e.target.value)
                      }
                      className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.enquiryValue}>
                          {s.enquiryValue}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-site-type"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Site type <span className="text-cobalt-600">*</span>
                    </label>
                    <select
                      id="enquiry-site-type"
                      value={form.siteType}
                      onChange={(e) => updateField('siteType', e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                    >
                      {SITE_TYPES.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Appointment preference & optional date */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-window"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Appointment preference{' '}
                      <span className="text-cobalt-600">*</span>
                    </label>
                    <select
                      id="enquiry-window"
                      value={form.appointmentPreference}
                      onChange={(e) =>
                        updateField('appointmentPreference', e.target.value)
                      }
                      className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                    >
                      {APPOINTMENT_WINDOWS.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-sm font-semibold text-earth-900"
                    >
                      Preferred date{' '}
                      <span className="font-normal text-earth-600">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={form.preferredDay}
                      onChange={(e) =>
                        updateField('preferredDay', e.target.value)
                      }
                      className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                    />
                  </div>
                </div>

                {/* Optional brief note */}
                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-semibold text-earth-900"
                  >
                    Brief access note{' '}
                    <span className="font-normal text-earth-600">
                      (optional — do not enter bore location or technical instructions)
                    </span>
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="e.g. Level approach road, gate unlocked after 09:00."
                    className="mt-1.5 w-full rounded-md border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-earth-900 placeholder:text-earth-700/45 focus:border-cobalt-600 focus:outline-none focus:ring-2 focus:ring-cobalt-600/20"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-cobalt-600 px-6 py-3 text-sm font-semibold text-sand-50 shadow-xs transition-colors hover:bg-cobalt-700"
                  >
                    Preview enquiry summary
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-sand-300 bg-sand-100 px-4 py-3 text-sm font-medium text-earth-800 transition-colors hover:bg-sand-200"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset form
                  </button>
                </div>
              </form>

              {/* Local Preview Summary Output */}
              {previewSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 rounded-lg border-2 border-cobalt-600/40 bg-earth-900 p-5 text-sand-50"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand-50/15 pb-3.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-cobalt-100"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-base font-bold text-sand-50">
                          Demo only — no enquiry has been sent.
                        </p>
                        <p className="text-xs text-sand-300">
                          Review, copy, or reset your local preview below.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-md bg-cobalt-600 px-3.5 py-1.5 text-xs font-semibold text-sand-50 transition-colors hover:bg-cobalt-700"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy summary
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-sand-100">
                    {previewSummary}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
