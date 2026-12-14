import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData, type StatCounter } from '../../data/portfolio';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import { DecodeText } from '../ui/DecodeText';

function AnimatedCounter({
  stat,
  reducedMotion,
}: {
  stat: StatCounter;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (stat.textValue || stat.value === undefined) return;

    const checkPastViewport = () => {
      if (!ref.current) return false;
      const rect = ref.current.getBoundingClientRect();
      return rect.top < window.innerHeight;
    };

    if (!isInView && !checkPastViewport()) return;
    if (reducedMotion) {
      setDisplay(stat.value);
      return;
    }

    const targetValue = stat.value;
    const duration = 1000;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(targetValue * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(targetValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, reducedMotion, stat.textValue, stat.value]);

  const formatted = stat.textValue
    ? stat.textValue
    : stat.decimals
      ? display.toFixed(stat.decimals)
      : Math.round(display).toString();

  return (
    <div ref={ref} className="border-t border-[var(--border-hairline)] pt-4">
      <div
        className={`font-display font-bold tracking-tight text-[var(--ink-primary)] ${
          stat.textValue ? 'text-xl leading-snug sm:text-2xl' : 'text-3xl sm:text-4xl'
        }`}
      >
        {formatted}
        {!stat.textValue && stat.suffix}
      </div>
      <div className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">{stat.label}</div>
    </div>
  );
}

export function AboutSection({ performance }: { performance: PerformanceProfile }) {
  return (
    <section id="about" className="relative z-10 border-t border-[var(--border-hairline)] pb-14 pt-16 sm:pb-16 sm:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            01 · About
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            <DecodeText text="Engineering Intelligent Systems" disabled={performance.prefersReducedMotion} />
          </h2>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-2 lg:col-span-4"
          >
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {portfolioData.person.education.degree}
            </h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              {portfolioData.person.education.institution}
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              CGPA {portfolioData.person.education.cgpa} ({portfolioData.person.education.cgpaNote})
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="space-y-8 lg:col-span-8"
          >
            <p className="text-base leading-relaxed text-[var(--ink-primary)] sm:text-lg">
              {portfolioData.person.summary}
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {portfolioData.stats.map((stat) => (
                <AnimatedCounter
                  key={stat.id}
                  stat={stat}
                  reducedMotion={performance.prefersReducedMotion}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
