import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, Code2, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData, type SocialLink } from '../../data/portfolio';
import type { PortfolioTheme } from '../../hooks/useTheme';
import type { NavigateOrigin } from '../ui/Navbar';

const FOOTER_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function FooterSocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="h-3.5 w-3.5" />;
    case 'github':
      return <Github className="h-3.5 w-3.5" />;
    case 'leetcode':
      return <Code2 className="h-3.5 w-3.5" />;
    case 'email':
      return <Mail className="h-3.5 w-3.5" />;
  }
}

const FINALE_ACCENTS_LIGHT = ['#0284C7', '#D97706', '#DB2777', '#059669'];
const FINALE_ACCENTS_BLACK = ['#38BDF8', '#FBBF24', '#F472B6', '#34D399'];

/**
 * Show-stopping Finale Wordmark below the Footer:
 * - Sweeping horizon beam + masked staggered rise-in when scrolled into view
 * - Continuous subtle metallic light sheen across KOILADA GANESH
 * - Interactive magnetic wave + warm ambient glow + per-letter color pulse on cursor hover
 */
function FooterFinaleWordmark({
  theme,
  reducedMotion,
}: {
  theme: PortfolioTheme;
  reducedMotion: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const inView = useInView(wrapperRef, { once: true, amount: 0.2 });

  const [pointer, setPointer] = useState<{
    x: number;
    y: number;
    localX: number;
    localY: number;
    active: boolean;
  }>({ x: 0, y: 0, localX: 300, localY: 60, active: false });

  const [letterEffects, setLetterEffects] = useState<
    { y: number; scale: number; rotate: number; intensity: number }[]
  >([]);

  const letters = 'KOILADA GANESH'.split('');
  const accents = theme === 'black' ? FINALE_ACCENTS_BLACK : FINALE_ACCENTS_LIGHT;

  useEffect(() => {
    if (!pointer.active || reducedMotion) {
      setLetterEffects([]);
      return;
    }

    const next = letters.map((_, idx) => {
      const el = letterRefs.current[idx];
      if (!el) return { y: 0, scale: 1, rotate: 0, intensity: 0 };
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - pointer.x;
      const dy = cy - pointer.y;
      const dist = Math.hypot(dx, dy);
      const radius = 175;
      const force = Math.max(0, 1 - dist / radius);
      const eased = force * force;
      return {
        y: -eased * 22,
        scale: 1 + eased * 0.22,
        rotate: (dx / radius) * eased * 12,
        intensity: eased,
      };
    });

    setLetterEffects(next);
  }, [pointer, reducedMotion, letters.length]);

  return (
    <div
      ref={wrapperRef}
      onPointerMove={(e) => {
        if (!wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        setPointer({
          x: e.clientX,
          y: e.clientY,
          localX: e.clientX - rect.left,
          localY: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      className="relative mt-8 cursor-default select-none overflow-hidden py-8 text-center"
    >
      {/* Dynamic cursor-following ambient aura behind wordmark */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: pointer.active ? 0.85 : 0 }}
          transition={{ duration: 0.28 }}
          style={{
            left: pointer.localX,
            top: pointer.localY,
            transform: 'translate(-50%, -50%)',
            background:
              theme === 'black'
                ? 'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(251,191,36,0.18) 45%, transparent 72%)'
                : 'radial-gradient(circle, rgba(253,230,138,0.68) 0%, rgba(246,184,208,0.36) 45%, transparent 72%)',
          }}
          className="pointer-events-none absolute h-64 w-64 rounded-full blur-2xl"
        />
      )}

      {/* Horizon sweep line */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: reducedMotion ? 1 : 0 }}
        animate={inView || reducedMotion ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-6 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />

      {/* Monumental All-Caps Kinetic Wordmark (strictly single-line across all screen sizes) */}
      <div
        aria-label="KOILADA GANESH"
        className="relative flex w-full flex-nowrap items-center justify-center whitespace-nowrap font-wordmark text-[clamp(1.15rem,5.4vw,4.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[var(--ink-primary)]"
      >
        {letters.map((char, idx) => {
          const isSpace = char === ' ';
          const effect = letterEffects[idx];
          const activeColor =
            effect && effect.intensity > 0.22 ? accents[idx % accents.length] : undefined;

          return (
            <span key={`${char}-${idx}`} className="inline-block shrink-0 overflow-hidden py-3">
              <motion.span
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                initial={reducedMotion ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                animate={
                  inView || reducedMotion
                    ? {
                        y: effect ? effect.y : 0,
                        opacity: 1,
                        scale: effect ? effect.scale : 1,
                        rotate: effect ? effect.rotate : 0,
                      }
                    : undefined
                }
                transition={
                  effect
                    ? { type: 'spring', stiffness: 360, damping: 18, mass: 0.55 }
                    : {
                        duration: 0.65,
                        delay: idx * 0.038,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                style={{
                  color: activeColor,
                  transition: 'color 0.18s ease',
                }}
                className={`inline-block ${isSpace ? 'w-[0.3em]' : ''}`}
              >
                {isSpace ? '\u00A0' : char}
              </motion.span>
            </span>
          );
        })}

        {/* Subtle automatic light-sheen sweep every few seconds */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[var(--bg-paper)]/35 to-transparent"
          />
        )}
      </div>

      {/* Subtle animated coordinates / role strip under the wordmark */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={inView || reducedMotion ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--ink-muted)]"
      >
        AI · Machine Learning · Data Science · Visakhapatnam
      </motion.p>
    </div>
  );
}

interface FooterProps {
  theme: PortfolioTheme;
  reducedMotion: boolean;
  onNavigate: (sectionId: string, origin?: NavigateOrigin) => void;
  onBackToTop: () => void;
}

export function Footer({ theme, reducedMotion, onNavigate, onBackToTop }: FooterProps) {
  const handleNavClick = (id: string, label: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onNavigate(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      label,
    });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] pb-10 pt-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          {/* Brand / Summary */}
          <div className="space-y-3 md:col-span-5">
            <div className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              {portfolioData.person.name}
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              {portfolioData.person.tagline}
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              {portfolioData.person.education.degree} · {portfolioData.person.education.institution}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3 md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Explore
            </div>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={(e) => handleNavClick(item.id, item.label, e)}
                    className="text-sm text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={portfolioData.person.resumeUrl}
                  download="Koilada_Ganesh_ML_Engineer_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="space-y-3 md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Connect
            </div>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${portfolioData.person.email}`}
                className="flex items-center gap-2 text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{portfolioData.person.email}</span>
              </a>
              <a
                href={`tel:${portfolioData.person.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{portfolioData.person.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              {portfolioData.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:decoration-[var(--ink-primary)]"
                >
                  <FooterSocialIcon id={social.id} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Back to Top divider row */}
        <div className="flex justify-end border-t border-[var(--border-hairline)] pt-6">
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Finale Animated Wordmark below Footer */}
        <FooterFinaleWordmark theme={theme} reducedMotion={reducedMotion} />
      </div>
    </footer>
  );
}
