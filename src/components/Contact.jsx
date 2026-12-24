import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CONTACT_CONFIG, PERSONAL_INFO } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'ready' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSocialPlaceholder = (name) => {
    setSocialNotice(`${name} profile URL is a placeholder — replace it inside src/data/portfolio.js.`);
    window.setTimeout(() => setSocialNotice(''), 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error' || status === 'ready' || status === 'sent') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    const endpoint = CONTACT_CONFIG.formEndpoint?.trim();

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!response.ok) throw new Error('Submission failed');

        setStatus('sent');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
        setStatusMessage(
          `Unable to send right now. Please email me directly at ${PERSONAL_INFO.email}.`
        );
      }
      return;
    }

    window.setTimeout(() => {
      setStatus('ready');
      setStatusMessage(
        'Your inputs passed validation, but no backend email service is connected yet — so no message was sent automatically. Use the button below to send directly via your email app.'
      );
    }, 500);
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Hello Diya!'
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  const inputClass = (hasError) =>
    `w-full rounded-2xl border bg-white/80 px-4 py-3 text-sm text-[#111118] placeholder:text-neutral-400 backdrop-blur-xs transition-all focus:outline-none focus:ring-2 dark:bg-[#0D0D16]/85 dark:text-[#F4F3F8] dark:placeholder:text-neutral-500 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
        : 'border-purple-500/20 focus:border-purple-500 focus:ring-purple-500/20 dark:border-purple-400/20 dark:focus:border-purple-400'
    }`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-purple-600/12 blur-[130px] dark:bg-purple-600/20"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Have an opportunity, idea, or just want to connect? Feel free to reach out!"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Email & Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Direct Email Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_8px_22px_-6px_rgba(147,51,234,0.65)]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                      Email Me
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-1 block break-all font-display text-base font-semibold text-[#111118] transition-colors hover:text-purple-600 dark:text-[#F4F3F8] dark:hover:text-purple-300"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? 'Email copied' : 'Copy email address'}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/[0.06] text-purple-700 transition-colors hover:border-purple-500/50 dark:border-purple-400/25 dark:text-purple-300"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              {copiedEmail && (
                <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Copied email address to clipboard!
                </p>
              )}
            </div>

            {/* Social Media Section */}
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                Social Media
              </p>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                Connect across platforms — profile URLs can be updated anytime in one file.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {CONTACT_CONFIG.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.key] || Mail;
                  const isLive =
                    typeof social.url === 'string' &&
                    (social.url.startsWith('http') || social.url.startsWith('mailto:'));

                  if (isLive) {
                    return (
                      <a
                        key={social.key}
                        href={social.url}
                        target={social.url.startsWith('http') ? '_blank' : undefined}
                        rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] px-4 py-3 text-sm font-medium text-[#111118] transition-all hover:-translate-y-0.5 hover:border-purple-500/50 hover:bg-purple-500/15 hover:text-purple-700 dark:border-purple-400/20 dark:bg-purple-500/[0.07] dark:text-[#F4F3F8] dark:hover:text-purple-200"
                      >
                        <Icon className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <span>{social.name}</span>
                      </a>
                    );
                  }

                  return (
                    <button
                      key={social.key}
                      type="button"
                      onClick={() => handleSocialPlaceholder(social.name)}
                      title={`${social.name} placeholder — add URL in src/data/portfolio.js`}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-purple-500/25 bg-transparent px-4 py-3 text-sm font-medium text-neutral-600 transition-colors hover:border-purple-500/50 hover:text-purple-700 dark:border-purple-400/25 dark:text-neutral-400 dark:hover:text-purple-300"
                    >
                      <Icon className="h-4 w-4 opacity-75" />
                      <span>{social.name}</span>
                    </button>
                  );
                })}
              </div>

              {socialNotice && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-purple-500/20 bg-purple-500/10 px-3.5 py-2 text-xs text-purple-700 dark:text-purple-200"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-300"
                  >
                    Full Name <span className="text-purple-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={inputClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-300"
                  >
                    Email Address <span className="text-purple-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-300"
                >
                  Subject <span className="text-purple-500">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-300"
                >
                  Message <span className="text-purple-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status !== 'idle' && status !== 'submitting' && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl border p-4 text-sm leading-relaxed ${
                    status === 'sent'
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                      : status === 'ready'
                      ? 'border-purple-500/30 bg-purple-500/10 text-[#111118] dark:text-purple-100'
                      : 'border-red-400/40 bg-red-500/10 text-red-700 dark:text-red-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'sent' || status === 'ready' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-500 dark:text-purple-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div className="space-y-2">
                      <p>{statusMessage}</p>
                      {status === 'ready' && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-purple-700 underline underline-offset-4 hover:opacity-80 dark:text-purple-300"
                        >
                          <Mail className="h-4 w-4" />
                          Open pre-filled email
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {CONTACT_CONFIG.formEndpoint
                    ? 'Delivered directly via configured endpoint.'
                    : 'Validated client-side & ready for email service integration.'}
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(147,51,234,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(168,85,247,0.75)] disabled:cursor-wait disabled:opacity-75"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
