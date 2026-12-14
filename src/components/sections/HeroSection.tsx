import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import type { PortfolioTheme } from '../../hooks/useTheme';
import { MagneticButton } from '../ui/MagneticButton';
import { TiltCard } from '../ui/TiltCard';

interface StickerTagProps {
  label: string;
  bgColor: string;
  rotateClass: string;
  positionClass: string;
  delay?: number;
}

function PinnedSticker({ label, bgColor, rotateClass, positionClass, delay = 0 }: StickerTagProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      className={`pointer-events-auto absolute z-20 hidden w-max select-none items-center whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.3)] lg:inline-flex ${rotateClass} ${positionClass}`}
      style={{ backgroundColor: bgColor }}
    >
      <span>{label}</span>
      <span
        className="ml-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-black/15 bg-[#EA580C] shadow-[2px_3px_4px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      />
    </motion.div>
  );
}

function MinimalDoodleMascot({ theme }: { theme: PortfolioTheme }) {
  const stroke = theme === 'black' ? '#F5F5F3' : '#171717';
  const eyeFill = theme === 'black' ? '#141417' : '#FFFFFF';
  return (
    <motion.svg
      width="68"
      height="68"
      viewBox="0 0 84 84"
      fill="none"
      initial={{ rotate: -4, y: 4, opacity: 0 }}
      animate={{ rotate: 0, y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mb-4"
      aria-hidden="true"
    >
      <path d="M35 20 C33 13, 30 11, 29 10" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="28" cy="10" r="2.2" fill={stroke} />
      <path d="M44 19 C45 12, 49 10, 51 9" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="52" cy="9" r="2.2" fill={stroke} />
      <ellipse cx="42" cy="43" rx="22" ry="20" fill="#F6BE5C" stroke={stroke} strokeWidth="2" />
      <ellipse cx="36" cy="36" rx="3.2" ry="4" fill={eyeFill} stroke={stroke} strokeWidth="1.4" />
      <ellipse cx="46" cy="36" rx="3.2" ry="4" fill={eyeFill} stroke={stroke} strokeWidth="1.4" />
      <circle cx="36.5" cy="36.5" r="1.4" fill={stroke} />
      <circle cx="46.5" cy="36.5" r="1.4" fill={stroke} />
      <path d="M36 46 Q41.5 50 47 45.5" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 42 C14 44, 13 50, 17 52" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M64 41 C70 39, 72 33, 68 29" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="68" cy="28" r="2.6" fill="#6366F1" stroke={stroke} strokeWidth="1.3" />
      <path d="M35 63 L33 73" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M49 63 L51 73" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="32" cy="75" rx="4.5" ry="2.6" fill="#F472B6" stroke={stroke} strokeWidth="1.4" />
      <ellipse cx="52" cy="75" rx="4.5" ry="2.6" fill="#F472B6" stroke={stroke} strokeWidth="1.4" />
    </motion.svg>
  );
}

const LETTER_ACCENTS_LIGHT = ['#0284C7', '#D97706', '#DB2777', '#059669'];
const LETTER_ACCENTS_BLACK = ['#60A5FA', '#FBBF24', '#F472B6', '#34D399'];

function KineticInteractiveName({
  ready,
  reducedMotion,
  theme,
}: {
  ready: boolean;
  reducedMotion: boolean;
  theme: PortfolioTheme;
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [transforms, setTransforms] = useState<
    { y: number; scale: number; rotate: number; intensity: number }[]
  >([]);

  const fullText = 'Koilada Ganesh';
  const letters = fullText.split('');

  useEffect(() => {
    if (!pointer.active || reducedMotion) {
      setTransforms([]);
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
      const radius = 140;
      const force = Math.max(0, 1 - dist / radius);
      const eased = force * force;
      return {
        y: -eased * 16,
        scale: 1 + eased * 0.18,
        rotate: (dx / radius) * eased * 14,
        intensity: eased,
      };
    });

    setTransforms(next);
  }, [pointer, reducedMotion, letters.length]);

  const accents = theme === 'black' ? LETTER_ACCENTS_BLACK : LETTER_ACCENTS_LIGHT;

  return (
    <div>
      <span className="mb-1.5 block font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)]">
        Hi, I&apos;m
      </span>

      <h1
        ref={containerRef}
        onPointerMove={(e) => setPointer({ x: e.clientX, y: e.clientY, active: true })}
        onPointerLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
        aria-label="Hi, I'm Koilada Ganesh"
        className="relative inline-block cursor-default select-none font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.65rem]"
      >
        {letters.map((char, idx) => {
          const state = transforms[idx];
          const isSpace = char === ' ';
          const activeColor =
            state && state.intensity > 0.25 ? accents[idx % accents.length] : undefined;

          return (
            <motion.span
              key={`${char}-${idx}`}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={
                ready || reducedMotion
                  ? {
                      opacity: 1,
                      y: state ? state.y : 0,
                      scale: state ? state.scale : 1,
                      rotate: state ? state.rotate : 0,
                    }
                  : { opacity: 0, y: 20 }
              }
              transition={
                state
                  ? { type: 'spring', stiffness: 420, damping: 20, mass: 0.5 }
                  : { duration: 0.5, delay: idx * 0.025, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                color: activeColor,
                transition: 'color 0.18s ease',
              }}
              className={`inline-block ${isSpace ? 'w-[0.28em]' : ''}`}
            >
              {isSpace ? '\u00A0' : char}
            </motion.span>
          );
        })}

        <motion.span
          aria-hidden="true"
          animate={{
            scaleX: pointer.active && !reducedMotion ? 1 : 0.22,
            opacity: pointer.active ? 1 : 0.35,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="mt-2 block h-[2.5px] w-full origin-left rounded-full bg-[var(--ink-primary)]"
        />
      </h1>
    </div>
  );
}

interface HeroSectionProps {
  performance: PerformanceProfile;
  theme: PortfolioTheme;
  ready: boolean;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ performance, theme, ready, onNavigate }: HeroSectionProps) {
  const roles = portfolioData.person.roles;
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [swingCount, setSwingCount] = useState(0);

  useEffect(() => {
    if (performance.prefersReducedMotion) {
      setTypedText(roles[0]);
      return;
    }

    const fullRole = roles[roleIdx];
    const speed = isDeleting ? 34 : 60;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < fullRole.length) {
          setTypedText(fullRole.slice(0, typedText.length + 1));
        } else {
          window.setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(fullRole.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx, roles, performance.prefersReducedMotion]);

  const handleCardSwing = () => {
    if (!performance.prefersReducedMotion) {
      setSwingCount((c) => c + 1);
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <PinnedSticker
          label={portfolioData.heroChips[0]}
          bgColor="#9CC8F8"
          rotateClass="-rotate-[10deg]"
          positionClass="left-[42%] top-[6%]"
          delay={0.35}
        />
        <PinnedSticker
          label={portfolioData.heroChips[1]}
          bgColor="#F6B8D0"
          rotateClass="rotate-[10deg]"
          positionClass="left-[4%] -bottom-[10%]"
          delay={0.5}
        />
        <PinnedSticker
          label={portfolioData.heroChips[2]}
          bgColor="#F8DF7B"
          rotateClass="-rotate-[5deg]"
          positionClass="right-[10%] -bottom-[8%]"
          delay={0.65}
        />

        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Doodle, Kinetic Proximity-Wave Name, Role, Tagline, CTAs */}
          <div className="lg:col-span-7">
            <MinimalDoodleMascot theme={theme} />

            <KineticInteractiveName
              ready={ready}
              reducedMotion={performance.prefersReducedMotion}
              theme={theme}
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-4 flex min-h-[1.9rem] items-center gap-2 font-mono text-base font-medium text-[var(--ink-secondary)] sm:text-lg"
            >
              <span>{typedText}</span>
              <span
                className="inline-block h-5 w-[1.5px] animate-pulse bg-[var(--ink-primary)]"
                aria-hidden="true"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ink-secondary)]"
            >
              {portfolioData.person.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton disabled={performance.prefersReducedMotion}>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="pill-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              <MagneticButton disabled={performance.prefersReducedMotion}>
                <a
                  href={portfolioData.person.resumeUrl}
                  download="Koilada_Ganesh_ML_Engineer_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] shadow-sm transition hover:border-[var(--ink-primary)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <MagneticButton disabled={performance.prefersReducedMotion}>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </button>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Hanging ID Badge Card with Yellow Lanyard Tag (exact same position) */}
          <motion.div
            initial={{ opacity: 0, rotate: 6, y: 20 }}
            animate={ready ? { opacity: 1, rotate: 3.5, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[330px] lg:col-span-5 lg:max-w-[360px]"
          >
            {/* Interactive Swing Pivot Wrapper (pivoted at lanyard top) */}
            <motion.div
              key={swingCount}
              onClick={handleCardSwing}
              initial={
                swingCount > 0
                  ? { rotate: 0, y: 0 }
                  : false
              }
              animate={
                swingCount > 0
                  ? {
                      rotate: [0, -10, 8, -5, 3, -1.5, 0],
                      y: [0, 10, -3, 3, -1, 0],
                    }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% -64px' }}
              className="relative cursor-pointer select-none"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardSwing();
                }
              }}
              aria-label="Koilada Ganesh hanging ID card — click to swing"
            >
              {/* Yellow Lanyard Strap + Metal Clasp matching landing page yellow (#F8DF7B / #F6BE5C) */}
              <motion.div
                aria-hidden="true"
                animate={
                  swingCount > 0
                    ? { scaleY: [1, 1.14, 0.96, 1.03, 1], rotate: [0, 4, -3, 1.5, 0] }
                    : { scaleY: 1, rotate: 0 }
                }
                transition={{ duration: 0.85, ease: 'easeOut' }}
                style={{ transformOrigin: 'top center' }}
                className="pointer-events-none absolute -top-20 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
              >
                {/* Yellow lanyard ribbon tag */}
                <div className="relative flex h-16 w-8 flex-col items-center justify-end rounded-t-sm border-x border-black/15 bg-gradient-to-b from-[#F8DF7B] via-[#F6BE5C] to-[#EAB308] pb-1.5 shadow-sm">
                  <span className="h-full w-[1px] border-l border-dashed border-[#171717]/25" />
                  <span className="absolute bottom-2 font-mono text-[7px] font-bold uppercase tracking-widest text-[#171717]/80">
                    ID
                  </span>
                </div>
                {/* Metal swivel clasp */}
                <div className="h-3 w-5 rounded-sm border border-[#171717]/40 bg-gradient-to-b from-[#E4E4E7] to-[#A1A1AA] shadow-sm" />
                <div className="-mt-0.5 h-3.5 w-3 rounded-full border-2 border-[#71717A] bg-transparent" />
              </motion.div>

              <TiltCard
                disabled={performance.prefersReducedMotion}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 pb-5 pt-6 shadow-[0_28px_50px_-22px_rgba(0,0,0,0.35)]"
              >
                {/* ID Card Punched Slot */}
                <div
                  className="mx-auto mb-3 h-2 w-12 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] shadow-inner"
                  aria-hidden="true"
                />

                <div
                  className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl"
                  style={{
                    background:
                      theme === 'black'
                        ? 'radial-gradient(circle at 78% 18%, #E7C39B 0%, #CFA37B 45%, #8D6A52 100%)'
                        : 'radial-gradient(circle at 78% 18%, #FFF4D6 0%, #F8DFBE 48%, #E5C2A4 100%)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-72 w-48 rotate-[26deg] bg-gradient-to-b from-white/35 via-amber-200/20 to-transparent blur-[2px]"
                  />
                  <img
                    src={portfolioData.person.avatarUrl || '/images/ganesh-portrait.jpg'}
                    alt={`${portfolioData.person.name} portrait`}
                    className="relative z-10 h-full w-full object-cover object-[50%_44%] mix-blend-multiply"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_42px_rgba(23,16,12,0.18)]"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between px-1">
                  <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                    Koilada Ganesh
                  </span>
                  <span className="rounded-full bg-[#F8DF7B] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#171717]">
                    AI &amp; ML Enthusiast
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] transition hover:text-[var(--ink-primary)]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--ink-primary)]" />
      </button>
    </section>
  );
}
