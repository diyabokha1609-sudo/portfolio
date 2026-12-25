import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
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
import MagneticButton from './MagneticButton';
import { CONTACT_CONFIG, PERSONAL } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errs = {};
  if (!values.name.trim()) errs.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errs.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) errs.subject = 'Please add a short subject.';
  if (!values.message.trim()) {
    errs.message = 'Please write your message.';
  } else if (values.message.trim().length < 10) {
    errs.message = 'Message should be at least 10 characters.';
  }
  return errs;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'ready' | 'error'
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  // Only show social links when REAL https:// URLs are provided
  const realSocials = CONTACT_CONFIG.socials.filter(
    (s) => typeof s.url === 'string' && s.url.trim().startsWith('https://')
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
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
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus('error');
      setFeedback('Please check the highlighted fields above.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback('');

    const endpoint = CONTACT_CONFIG.formEndpoint?.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setFeedback('Thank you — your message has been sent.');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
        setFeedback(`Could not send automatically. Please email ${PERSONAL.email} directly.`);
      }
      return;
    }

    window.setTimeout(() => {
      setStatus('ready');
      setFeedback(
        'Your message is validated! No email backend is connected yet, so nothing was sent automatically. Click below to open it directly in your email app.'
      );
    }, 450);
  };

  const mailtoHref = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Hello Diya'
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  const fieldClass = (hasErr) =>
    `w-full rounded-2xl border bg-[#040712]/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none focus:ring-2 ${
      hasErr
        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20'
        : 'border-white/10 focus:border-purple-400 focus:ring-purple-500/25'
    }`;

  return (
    <section id="contact" className="section-navy relative overflow-hidden py-28 sm:py-36">
      <div className="glow-divider absolute top-0 left-0" aria-hidden="true" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-6 select-none font-editorial text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.025] sm:text-[15rem]"
      >
        06
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="06"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{' '}
              <span className="grad-text">meaningful.</span>
            </>
          }
          subtitle="Have a question, idea, or learning opportunity? Feel free to reach out directly."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Email & Real Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="lux-glass rounded-[2rem] p-7 sm:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sky-400">
                Direct Channel
              </p>

              <a
                href={`mailto:${PERSONAL.email}`}
                className="group mt-5 inline-flex flex-wrap items-center gap-2 font-editorial text-xl font-bold tracking-tight text-white transition-colors hover:text-purple-300 sm:text-2xl"
              >
                <span className="break-all">{PERSONAL.email}</span>
                <ArrowUpRight className="h-5 w-5 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton>
                  <a
                    href={`mailto:${PERSONAL.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-purple-500/25"
                  >
                    <Mail className="h-3.5 w-3.5 text-purple-300" />
                    Email Directly
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-sky-400" />
                        Copy Email
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>

              {realSocials.length > 0 && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    Elsewhere
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {realSocials.map((social) => {
                      const Icon = SOCIAL_ICONS[social.key] || Mail;
                      return (
                        <a
                          key={social.key}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-purple-400/60 hover:text-white"
                        >
                          <Icon className="h-3.5 w-3.5 text-purple-300" />
                          {social.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Modern Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lux-glass rounded-[2rem] p-7 sm:p-9 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
                  >
                    Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-err' : undefined}
                    className={fieldClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="name-err" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
                  >
                    Email <span className="text-purple-400">*</span>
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
                    aria-describedby={errors.email ? 'email-err' : undefined}
                    className={fieldClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="email-err" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
                >
                  Subject <span className="text-purple-400">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to talk about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-err' : undefined}
                  className={fieldClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p id="subject-err" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
                >
                  Message <span className="text-purple-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-err' : undefined}
                  className={`${fieldClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && (
                  <p id="message-err" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status !== 'idle' && status !== 'submitting' && feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl border p-4 text-sm leading-relaxed ${
                    status === 'sent'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : status === 'ready'
                      ? 'border-purple-400/35 bg-purple-500/10 text-purple-100'
                      : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    )}
                    <div className="space-y-2">
                      <p>{feedback}</p>
                      {status === 'ready' && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 font-medium text-sky-300 underline underline-offset-4 hover:text-white"
                        >
                          <Mail className="h-4 w-4" />
                          Open pre-filled email
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-400">
                  {CONTACT_CONFIG.formEndpoint
                    ? 'Delivered directly via configured endpoint.'
                    : 'Client-side validated & ready for email service integration.'}
                </p>

                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-sky-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-8px_rgba(124,58,237,0.7)] transition-all hover:shadow-[0_16px_44px_-6px_rgba(56,189,248,0.55)] disabled:opacity-70"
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
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
