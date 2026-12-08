import { AlertCircle, Check, Copy, ExternalLink, Send } from 'lucide-react';
import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { SocialIcon } from '../components/SocialIcon';
import { useLanguage } from '../hooks/useLanguage';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<ContactFormState | null>(null);
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const emailLink = SOCIAL_LINKS.find((item) => item.name === 'Email' && item.href);

  const validate = (values: ContactFormState): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = t.contact.form.errors.nameRequired;
    }
    if (!values.email.trim()) {
      nextErrors.email = t.contact.form.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = t.contact.form.errors.emailInvalid;
    }
    if (!values.subject.trim()) {
      nextErrors.subject = t.contact.form.errors.subjectRequired;
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = t.contact.form.errors.messageMin;
    }
    return nextErrors;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedDraft({ ...form });
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    const text = `${t.contact.form.subjectLabel}: ${submittedDraft.subject}\n${t.contact.form.nameLabel}: ${submittedDraft.name}\n${t.contact.form.emailLabel}: ${submittedDraft.email}\n\n${submittedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    submittedDraft && emailLink?.href
      ? `${emailLink.href}?subject=${encodeURIComponent(
          submittedDraft.subject
        )}&body=${encodeURIComponent(
          `${t.contact.form.draftGreeting}\n\n${t.contact.form.nameLabel}: ${submittedDraft.name}\n${t.contact.form.emailLabel}: ${submittedDraft.email}\n\n${submittedDraft.message}`
        )}`
      : undefined;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--space-text-primary)] sm:text-3xl">
                {t.contact.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--space-text-secondary)] sm:text-base">
                {t.contact.description}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {SOCIAL_LINKS.map((social) => {
                if (social.href) {
                  return (
                    <a
                      key={social.handle ?? social.label}
                      href={social.href}
                      target={social.name === 'Email' ? undefined : '_blank'}
                      rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                      className="flex items-center justify-between rounded-2xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3.5 transition-all hover:border-[var(--space-border-strong)] hover:bg-[var(--space-surface)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--space-pill-bg)] text-[var(--space-accent-cyan)]">
                          <SocialIcon name={social.name} className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-medium text-[var(--space-text-secondary)]">
                            {social.label}
                          </p>
                          <p className="text-sm font-semibold text-[var(--space-text-primary)]">
                            {social.handle ?? social.label}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[var(--space-text-secondary)]" />
                    </a>
                  );
                }

                return (
                  <div
                    key={social.handle ?? social.label}
                    className="flex items-center justify-between rounded-2xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3.5 opacity-80"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--space-pill-bg)] text-[var(--space-text-secondary)]">
                        <SocialIcon name={social.name} className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-[var(--space-text-secondary)]">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-[var(--space-text-secondary)]">
                          {t.contact.unlinkedStatus}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Validated Form */}
          <div className="space-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--space-text-primary)]"
                  >
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3 text-sm text-[var(--space-text-primary)] placeholder-[var(--space-text-secondary)]/60 transition-colors focus:border-[var(--space-accent-cyan)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--space-text-primary)]"
                  >
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3 text-sm text-[var(--space-text-primary)] placeholder-[var(--space-text-secondary)]/60 transition-colors focus:border-[var(--space-accent-cyan)] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--space-text-primary)]"
                >
                  {t.contact.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={t.contact.form.subjectPlaceholder}
                  className="w-full rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3 text-sm text-[var(--space-text-primary)] placeholder-[var(--space-text-secondary)]/60 transition-colors focus:border-[var(--space-accent-cyan)] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--space-text-primary)]"
                >
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full resize-y rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-4 py-3 text-sm text-[var(--space-text-primary)] placeholder-[var(--space-text-secondary)]/60 transition-colors focus:border-[var(--space-accent-cyan)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              {submittedDraft && (
                <div
                  role="status"
                  className="rounded-2xl border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] p-4 text-sm text-[var(--space-text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--space-accent-cyan)]" />
                    <div>
                      <p className="font-medium">{t.contact.form.statusTitle}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--space-text-secondary)]">
                        {t.contact.form.statusDescription}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]"
                          >
                            <span>{t.contact.form.sendEmailButton}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--space-accent-cyan)] transition-colors hover:bg-[var(--space-surface-muted)]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{t.contact.form.copiedButton}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t.contact.form.copyDraftButton}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="glow-blue inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:bg-[#3B82F6] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{t.contact.form.submitButton}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
