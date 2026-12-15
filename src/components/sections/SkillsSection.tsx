import { lazy, Suspense, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { portfolioData, type SkillCategory } from '../../data/portfolio';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import type { PortfolioTheme } from '../../hooks/useTheme';
import { DecodeText } from '../ui/DecodeText';

const SkillSphereCanvas = lazy(() =>
  import('../three/SkillSphereCanvas').then((m) => ({ default: m.SkillSphereCanvas }))
);

const SKILL_TABS = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'ml-dl-automl', label: 'ML & AutoML' },
  { id: 'federated-quantum', label: 'Quantum & Privacy' },
  { id: 'data-xai', label: 'Data & XAI' },
  { id: 'viz-reporting', label: 'Visualization' },
  { id: 'languages', label: 'Languages' },
  { id: 'deployment-tools', label: 'APIs & Web' },
];

const TARGET_ACCENTS_LIGHT = ['#0284C7', '#D97706', '#DB2777', '#059669'];
const TARGET_ACCENTS_BLACK = ['#38BDF8', '#FBBF24', '#F472B6', '#34D399'];
const HIGHLIGHT_LIGHT = ['#DCEEFF', '#FEF3C7', '#FCE2ED', '#DDF6E8'];
const HIGHLIGHT_BLACK = ['#1E3A5F', '#4A3912', '#522238', '#173E2B'];

/**
 * Slow, weighted scroll-linked alternating skill row:
 * - Low-stiffness spring smoothing makes the side-to-side glide slow and unmistakably visible.
 * - Even rows enter slowly from LEFT (-280px) and exit back LEFT as you scroll past.
 * - Odd rows enter slowly from RIGHT (+280px) and exit back RIGHT as you scroll past.
 */
function BidirectionalSkillRow({
  cat,
  catIdx,
  accent,
  highlight,
  hoveredSkill,
  setHoveredSkill,
  reducedMotion,
}: {
  cat: SkillCategory;
  catIdx: number;
  accent: string;
  highlight: string;
  hoveredSkill: string | null;
  setHoveredSkill: (val: string | null) => void;
  reducedMotion: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fromLeft = catIdx % 2 === 0;
  const edgeOffset = fromLeft ? -280 : 280;
  const tiltOffset = fromLeft ? -2.5 : 2.5;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 98%', 'end 2%'],
  });

  const rawX = useTransform(scrollYProgress, [0, 0.36, 0.64, 1], [edgeOffset, 0, 0, edgeOffset]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0, 1, 1, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 0.36, 0.64, 1], [0.88, 1, 1, 0.88]);
  const rawRotate = useTransform(scrollYProgress, [0, 0.36, 0.64, 1], [tiltOffset, 0, 0, tiltOffset]);
  const rawBar = useTransform(scrollYProgress, [0.05, 0.38, 0.64, 0.95], [0, cat.proficiency, cat.proficiency, 0]);

  // Low-stiffness spring inertia slows the glide so users clearly watch each row travel
  const x = useSpring(rawX, { stiffness: 55, damping: 16, mass: 1.2 });
  const opacity = useSpring(rawOpacity, { stiffness: 70, damping: 18 });
  const scale = useSpring(rawScale, { stiffness: 65, damping: 18 });
  const rotate = useSpring(rawRotate, { stiffness: 60, damping: 18 });
  const smoothBar = useSpring(rawBar, { stiffness: 55, damping: 16 });
  const barWidth = useTransform(smoothBar, (v) => `${Math.max(0, Math.min(100, v))}%`);

  return (
    <div ref={rowRef} className="overflow-x-clip py-7">
      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                x,
                opacity,
                scale,
                rotate,
                willChange: 'transform, opacity',
              }
        }
        className="grid items-center gap-6 md:grid-cols-12"
      >
        {/* Left: Category + Slow Scroll-driven Progress Bar */}
        <div className="space-y-2.5 md:col-span-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {cat.title}
            </h3>
            <span className="font-mono text-xs font-bold tabular-nums" style={{ color: accent }}>
              {cat.proficiency}%
            </span>
          </div>

          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
            <motion.div
              style={{
                width: reducedMotion ? `${cat.proficiency}%` : barWidth,
                backgroundColor: accent,
              }}
              className="h-full rounded-full"
            />
          </div>
        </div>

        {/* Right: Skill Pills */}
        <div className="flex flex-wrap gap-x-3 gap-y-2.5 md:col-span-8">
          {cat.skills.map((skill) => {
            const isHovered = hoveredSkill === `${cat.id}-${skill}`;
            return (
              <motion.span
                key={skill}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                onMouseEnter={() => setHoveredSkill(`${cat.id}-${skill}`)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="relative inline-flex cursor-default items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleX: isHovered ? 1 : 0,
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.18 }}
                  style={{ backgroundColor: highlight }}
                  className="absolute inset-0 -z-10 origin-left rounded-md"
                />
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-150"
                  style={{
                    backgroundColor: accent,
                    transform: isHovered ? 'scale(1.35)' : 'scale(1)',
                  }}
                  aria-hidden="true"
                />
                <span>{skill}</span>
              </motion.span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

export function SkillsSection({
  performance,
  theme,
}: {
  performance: PerformanceProfile;
  theme: PortfolioTheme;
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [sectionHovered, setSectionHovered] = useState(false);

  const visibleCategories =
    activeTab === 'all'
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.id === activeTab);

  const accents = theme === 'black' ? TARGET_ACCENTS_BLACK : TARGET_ACCENTS_LIGHT;
  const highlights = theme === 'black' ? HIGHLIGHT_BLACK : HIGHLIGHT_LIGHT;
  const marqueeItems = [...portfolioData.marqueeLogos, ...portfolioData.marqueeLogos];

  return (
    <section
      id="skills"
      onMouseEnter={() => setSectionHovered(true)}
      onMouseLeave={() => setSectionHovered(false)}
      className="relative z-10 border-t border-[var(--border-hairline)] pb-12 pt-14 sm:pb-14 sm:pt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>02 · Skills</span>
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              <DecodeText text="ML, Quantum & Full-Stack" disabled={performance.prefersReducedMotion} />
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              Scroll slowly to glide each capability set in from opposite sides, or point at the
              closed 3D skill ball to split every tile apart.
            </p>

            {/* Interactive Tab Filter */}
            <div className="mt-7 flex flex-wrap items-center gap-2" role="tablist" aria-label="Skill categories">
              {SKILL_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      isSelected
                        ? 'text-[var(--bg-paper)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skills-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--ink-primary)]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Closed 3D Ball with Split-Apart Square Skill Tiles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="flex h-[380px] items-center justify-center font-mono text-xs text-[var(--ink-muted)]">
                  Loading 3D skill ball...
                </div>
              }
            >
              <SkillSphereCanvas
                tags={portfolioData.sphereSkillTags}
                performance={performance}
                theme={theme}
                sectionHovered={sectionHovered}
              />
            </Suspense>
          </motion.div>
        </div>

        {/* Slow Weighted Scroll-Scrubbed Alternating Side-Entry / Exit Skill Matrix */}
        <div className="mt-12 divide-y divide-[var(--border-hairline)] overflow-x-clip border-t border-[var(--border-hairline)]">
          {visibleCategories.map((cat, catIdx) => (
            <BidirectionalSkillRow
              key={cat.id}
              cat={cat}
              catIdx={catIdx}
              accent={accents[catIdx % accents.length]}
              highlight={highlights[catIdx % highlights.length]}
              hoveredSkill={hoveredSkill}
              setHoveredSkill={setHoveredSkill}
              reducedMotion={performance.prefersReducedMotion}
            />
          ))}
        </div>

        {/* Single Clean Tech Marquee Ticker */}
        <div className="mt-8 overflow-hidden border-y border-[var(--border-hairline)] py-3">
          <div className="flex w-max animate-marquee gap-7 hover:[animation-play-state:paused]">
            {marqueeItems.map((item, idx) => (
              <span
                key={`marquee-${item}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-xs text-[var(--ink-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
