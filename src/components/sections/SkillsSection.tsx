import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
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

const HIGHLIGHT_LIGHT = ['#DCEEFF', '#FEF3C7', '#FCE2ED', '#DDF6E8'];
const HIGHLIGHT_BLACK = ['#1E3A5F', '#4A3912', '#522238', '#173E2B'];

function AnimatedPercent({ value, reducedMotion }: { value: number; reducedMotion: boolean }) {
  const [count, setCount] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCount(value);
      return;
    }
    let start = 0;
    const step = Math.max(1, Math.ceil(value / 24));
    const timer = window.setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        window.clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [value, reducedMotion]);

  return <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">{count}%</span>;
}

export function SkillsSection({
  performance,
  theme,
}: {
  performance: PerformanceProfile;
  theme: PortfolioTheme;
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [dropEpoch, setDropEpoch] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [sectionHovered, setSectionHovered] = useState(false);

  const visibleCategories =
    activeTab === 'all'
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.id === activeTab);

  const handleTabSelect = (tabId: string) => {
    setActiveTab(tabId);
    setDropEpoch((prev) => prev + 1);
  };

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
              Point at the closed 3D skill ball to split every tile apart, or filter capabilities
              below to trigger kinetic drops.
            </p>

            {/* Interactive Tab Filter + Replay Drop button */}
            <div className="mt-7 flex flex-wrap items-center gap-2" role="tablist" aria-label="Skill categories">
              {SKILL_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleTabSelect(tab.id)}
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

              <button
                type="button"
                onClick={() => setDropEpoch((prev) => prev + 1)}
                aria-label="Replay falling skills animation"
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] transition hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Drop</span>
              </button>
            </div>
          </motion.div>

          {/* Closed 3D Ball with Split-Apart Square Skill Tiles on Hover */}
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

        {/* High-End Kinetic Falling Skill Strings + Sweeping Ink Gauges */}
        <div className="mt-12 divide-y divide-[var(--border-hairline)] overflow-x-clip border-t border-[var(--border-hairline)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${dropEpoch}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="divide-y divide-[var(--border-hairline)]"
            >
              {visibleCategories.map((cat, catIdx) => {
                const highlight = highlights[catIdx % highlights.length];
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: catIdx * 0.05 }}
                    className="grid items-center gap-5 py-6 md:grid-cols-12"
                  >
                    <div className="md:col-span-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                          {cat.title}
                        </h3>
                        <AnimatedPercent
                          value={cat.proficiency}
                          reducedMotion={performance.prefersReducedMotion}
                        />
                      </div>
                      <div className="mt-2 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: cat.proficiency / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full origin-left bg-[var(--ink-primary)]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2.5 md:col-span-8">
                      {cat.skills.map((skill, skillIdx) => {
                        const isHovered = hoveredSkill === `${cat.id}-${skill}`;
                        const tilt = ((skillIdx % 5) - 2) * 5;
                        return (
                          <motion.span
                            key={skill}
                            initial={
                              performance.prefersReducedMotion
                                ? { opacity: 1 }
                                : { y: -82 - (skillIdx % 3) * 28, opacity: 0, rotate: tilt, scale: 0.9 }
                            }
                            whileInView={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={
                              performance.prefersReducedMotion
                                ? undefined
                                : { y: -3, scale: 1.07 }
                            }
                            transition={{
                              type: 'spring',
                              stiffness: 240,
                              damping: 14,
                              mass: 0.82,
                              delay: catIdx * 0.05 + skillIdx * 0.05,
                            }}
                            onMouseEnter={() => setHoveredSkill(`${cat.id}-${skill}`)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className="relative inline-block cursor-default px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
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
                            {skill}
                          </motion.span>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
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
