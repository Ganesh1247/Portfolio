import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData, type SocialLink } from '../../data/portfolio';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import { DecodeText } from '../ui/DecodeText';
import { MagneticButton } from '../ui/MagneticButton';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'leetcode':
      return <Code2 className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
  }
}

function buildFallbackLinks(senderName: string, senderEmail: string, bodyText: string) {
  const subject = `Portfolio Inquiry from ${senderName}`;
  const fullBody = `Hi Koilada Ganesh,\n\n${bodyText}\n\n---\nFrom: ${senderName} (${senderEmail})\nSent via: ${portfolioData.contactForm.siteUrl}`;
  const encodedSub = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(fullBody);
  return {
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      portfolioData.person.email
    )}&su=${encodedSub}&body=${encodedBody}`,
    mailtoUrl: `mailto:${portfolioData.person.email}?subject=${encodedSub}&body=${encodedBody}`,
  };
}

export function ContactSection({ performance }: { performance: PerformanceProfile }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [fallbackLinks, setFallbackLinks] = useState<{
    gmailUrl: string;
    mailtoUrl: string;
  } | null>(null);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [dodgeHint, setDodgeHint] = useState(false);

  const hasValidMailAndMessage =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && message.trim().length > 0;

  useEffect(() => {
    if (hasValidMailAndMessage) {
      setDodgeOffset({ x: 0, y: 0 });
      setDodgeHint(false);
    }
  }, [hasValidMailAndMessage]);

  const dodgeCursor = () => {
    if (hasValidMailAndMessage || performance.prefersReducedMotion || status === 'submitting') {
      return;
    }

    setDodgeHint(true);
    const nextX = dodgeOffset.x >= 0 ? -(110 + Math.random() * 90) : 40 + Math.random() * 70;
    const nextY = dodgeOffset.y >= 0 ? -(28 + Math.random() * 28) : 18 + Math.random() * 24;
    setDodgeOffset({ x: nextX, y: nextY });
  };

  const validate = () => {
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    setFallbackLinks(buildFallbackLinks(trimmedName, trimmedEmail, trimmedMessage));

    const { web3formsAccessKey, formspreeEndpoint, siteUrl } = portfolioData.contactForm;

    try {
      // 1. Vercel Serverless /api/contact (Resend API — live and verified on Vercel)
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      }).catch(() => null);

      const apiData = apiRes
        ? ((await apiRes.json().catch(() => ({}))) as { ok?: boolean })
        : null;

      if (apiRes && apiRes.ok && apiData?.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // 2. Web3Forms (fallback if /api/contact is unavailable, e.g. static preview)
      if (web3formsAccessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsAccessKey,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            subject: `Portfolio Inquiry from ${trimmedName}`,
            from_name: trimmedName,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { success?: boolean };
        if (!res.ok || !data.success) throw new Error('Web3Forms failed');
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // 3. Formspree (optional fallback)
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _replyto: trimmedEmail,
          }),
        });
        if (!res.ok) throw new Error('Formspree failed');
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // 4. FormSubmit direct AJAX endpoint referencing deployed siteUrl
      const fsRes = await fetch(`https://formsubmit.co/ajax/${portfolioData.person.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Portfolio Inquiry from ${trimmedName}`,
          _replyto: trimmedEmail,
          _url: siteUrl,
          _template: 'table',
        }),
      });

      const fsData = (await fsRes.json().catch(() => ({}))) as {
        success?: string | boolean;
      };

      if (!fsRes.ok || fsData.success === 'false' || fsData.success === false) {
        throw new Error('Delivery requires setup or activation');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative z-10 border-t border-[var(--border-hairline)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            04 · Contact
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            <DecodeText text="Let's Connect" disabled={performance.prefersReducedMotion} />
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Open to ML Engineering internships and applied AI collaborations.
            </p>

            <div className="space-y-5 border-t border-[var(--border-hairline)] pt-6">
              <a
                href={`mailto:${portfolioData.person.email}`}
                className="group flex items-center gap-3 text-[var(--ink-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--ink-muted)] transition group-hover:text-[var(--ink-primary)]" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Email
                  </div>
                  <div className="text-sm font-medium underline decoration-[var(--border-strong)] underline-offset-4 group-hover:decoration-[var(--ink-primary)]">
                    {portfolioData.person.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${portfolioData.person.phone.replace(/\s+/g, '')}`}
                className="group flex items-center gap-3 text-[var(--ink-primary)]"
              >
                <Phone className="h-4 w-4 text-[var(--ink-muted)] transition group-hover:text-[var(--ink-primary)]" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Phone
                  </div>
                  <div className="text-sm font-medium underline decoration-[var(--border-strong)] underline-offset-4 group-hover:decoration-[var(--ink-primary)]">
                    {portfolioData.person.phone}
                  </div>
                </div>
              </a>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Social Profiles
              </div>
              <div className="flex flex-wrap gap-5">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:decoration-[var(--ink-primary)]"
                  >
                    <SocialIcon id={social.id} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[280px] flex-col items-start justify-center border-t border-[var(--border-hairline)] pt-8"
              >
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Message Sent</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                  Thanks for reaching out.
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Your message has been delivered directly to{' '}
                  <span className="font-medium text-[var(--ink-primary)]">
                    {portfolioData.person.email}
                  </span>
                  . I&apos;ll get back to you shortly.
                </p>

                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-xs font-semibold text-[var(--ink-primary)] underline underline-offset-4"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[var(--ink-secondary)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      required
                      className="mt-1 w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--ink-primary)]"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[var(--ink-secondary)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.ai"
                      required
                      className="mt-1 w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--ink-primary)]"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the ML role, research collaboration, or AI product you're building..."
                    required
                    className="mt-1 w-full resize-none border-b border-[var(--border-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--ink-primary)]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <div className="space-y-2 border-l-2 border-[var(--ink-primary)] pl-3 text-xs text-[var(--ink-secondary)]">
                    <p className="font-medium text-[var(--ink-primary)]">
                      Could not deliver automatically right now. Send directly via:
                    </p>
                    {fallbackLinks && (
                      <div className="flex flex-wrap gap-4">
                        <a
                          href={fallbackLinks.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--ink-primary)] underline underline-offset-4"
                        >
                          <span>Gmail Web</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={fallbackLinks.mailtoUrl}
                          className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--ink-primary)] underline underline-offset-4"
                        >
                          <span>Mail App</span>
                          <Mail className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="relative flex flex-wrap items-center justify-between gap-4 pt-3">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {dodgeHint && !hasValidMailAndMessage
                      ? 'Enter a valid email and message to unlock Send!'
                      : 'Usually responds within 24 hours'}
                  </span>

                  <motion.div
                    animate={{ x: dodgeOffset.x, y: dodgeOffset.y }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    onMouseEnter={dodgeCursor}
                    onPointerEnter={dodgeCursor}
                    className="relative z-20"
                  >
                    <MagneticButton
                      disabled={performance.prefersReducedMotion || !hasValidMailAndMessage}
                    >
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="pill-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium disabled:opacity-60"
                      >
                        <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                        <Send className="h-4 w-4" />
                      </button>
                    </MagneticButton>
                  </motion.div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
