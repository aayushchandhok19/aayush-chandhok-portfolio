import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
} from '../data/profile';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
} from '../utils/contactValidation';
import { SectionHeading } from './SectionHeading';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  companyWebsite: '',
};

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'sent'; message: string }
  | { type: 'unconfigured'; mailtoHref: string }
  | { type: 'error'; message: string };

const FORM_ENDPOINT = (
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined
)?.trim();

export const Contact: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field as keyof ContactValidationErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof ContactValidationErrors];
        return next;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus(
        validation.errors.form
          ? { type: 'error', message: validation.errors.form }
          : { type: 'idle' },
      );
      return;
    }

    setErrors({});

    if (!FORM_ENDPOINT) {
      setStatus({
        type: 'unconfigured',
        mailtoHref: buildMailtoHref(PERSONAL_INFO.email, values),
      });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setValues(INITIAL_VALUES);
      setStatus({
        type: 'sent',
        message: 'Thank you. Your message has been submitted successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to submit the form right now. Please use the direct email link below to reach Aayush.',
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] py-20 sm:py-24 dark:bg-[#0B1526]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          title="Contact & Connect"
          id="contact-heading"
          subtitle={PERSONAL_INFO.closingStatement}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0F1B30]">
              <h3 className="font-display text-base font-bold text-[#0B1526] dark:text-slate-50">
                Direct Contact Details
              </h3>

              <dl className="mt-5 divide-y divide-slate-200 text-sm dark:divide-slate-800">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Name
                  </dt>
                  <dd className="mt-1 font-medium text-[#0B1526] dark:text-slate-100">
                    {PERSONAL_INFO.fullName}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Email
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={PERSONAL_INFO.emailHref}
                      className="inline-flex items-center gap-2 font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-all">{PERSONAL_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email to clipboard"
                      className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="inline-flex items-center gap-2 font-mono text-[13.5px] tabular-nums text-[#0B1526] hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{PERSONAL_INFO.phoneDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Location
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-2 text-[#0B1526] dark:text-slate-100">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{PERSONAL_INFO.location}</span>
                  </dd>
                </div>

                <div className="py-3.5 last:pb-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Profiles
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={PERSONAL_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0B1526] transition-colors hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#0B1526] transition-colors hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <a
                  href={RESUME_ASSET_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0F1F3D] px-4 text-xs font-medium text-white transition-colors hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={RESUME_ASSET_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 px-4 text-xs font-medium text-[#0B1526] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send a message to Aayush Chandhok"
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F1B30]"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0B1526] dark:text-slate-50">
                  Send a Message
                </h3>
                {!FORM_ENDPOINT && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Direct email mode (no external form endpoint configured)
                  </p>
                )}
              </div>

              {/* Hidden honeypot field for spam protection */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company-website">Company Website</label>
                <input
                  id="company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.companyWebsite ?? ''}
                  onChange={(event) =>
                    handleChange('companyWebsite', event.target.value)
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(event) =>
                      handleChange('fullName', event.target.value)
                    }
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'contact-full-name-error' : undefined
                    }
                    placeholder="Your full name"
                    className={`mt-1.5 w-full rounded-md border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1526] placeholder:text-slate-400 dark:bg-[#070E1A] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                      errors.fullName
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-full-name-error"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) =>
                      handleChange('email', event.target.value)
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="you@company.com"
                    className={`mt-1.5 w-full rounded-md border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1526] placeholder:text-slate-400 dark:bg-[#070E1A] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                      errors.email
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(event) =>
                    handleChange('subject', event.target.value)
                  }
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Regarding a business analytics opportunity"
                  className={`mt-1.5 w-full rounded-md border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1526] placeholder:text-slate-400 dark:bg-[#070E1A] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                    errors.subject
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(event) =>
                    handleChange('message', event.target.value)
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share details about the role, project or question."
                  className={`mt-1.5 w-full resize-y rounded-md border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1526] placeholder:text-slate-400 dark:bg-[#070E1A] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                    errors.message
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type === 'sent' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium">
                        Message not sent automatically — no email backend is configured yet.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-900/90 dark:text-amber-200/90">
                        Your message passed validation. To send it immediately, open it in your email client below. Site owners can set VITE_CONTACT_FORM_ENDPOINT (documented in .env.example) for direct form delivery.
                      </p>
                      <a
                        href={status.mailtoHref}
                        className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#0F1F3D] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#162C54] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0F1F3D] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#162C54] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                <a
                  href={PERSONAL_INFO.emailHref}
                  className="text-xs font-medium text-slate-600 transition-colors hover:text-[#1D4ED8] hover:underline dark:text-slate-300 dark:hover:text-[#60A5FA]"
                >
                  Or email {PERSONAL_INFO.email} directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
