import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioTheme } from '../../hooks/useTheme';

export interface JilebiWipeState {
  phase: 'idle' | 'swirl' | 'settle';
  targetTheme: PortfolioTheme;
}

/**
 * Generates an organic swirling jilebi / jalebi coil SVG path centered around (500, 500)
 * in a 1000x1000 viewBox so it spirals smoothly from center outward across the viewport.
 */
function buildJilebiSpiralPath(): string {
  const cx = 500;
  const cy = 500;
  const maxTurns = 5.5;
  const steps = 260;
  let d = `M ${cx} ${cy}`;

  for (let i = 1; i <= steps; i++) {
    const progress = i / steps;
    const angle = progress * maxTurns * Math.PI * 2;
    const baseRadius = progress * 760;
    // Characteristic jilebi wavy loop ripple
    const loopWobble = Math.sin(angle * 3.5) * (16 + progress * 22);
    const r = Math.max(0, baseRadius + loopWobble);
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return d;
}

export function JilebiThemeWipe({ state }: { state: JilebiWipeState }) {
  const spiralPath = useMemo(() => buildJilebiSpiralPath(), []);

  if (state.phase === 'idle') return null;

  const fillBg = state.targetTheme === 'black' ? '#0B0B0D' : '#FCFBF9';
  const swirlAccent = state.targetTheme === 'black' ? '#27272F' : '#F3EFE4';

  return (
    <AnimatePresence>
      <motion.div
        key="jilebi-theme-wipe"
        initial={{ opacity: 1 }}
        animate={{ opacity: state.phase === 'settle' ? 0 : 1 }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className="pointer-events-none fixed inset-0 z-[98] overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Outer rim of the jilebi batter swirl for crisp spiral visibility */}
          <motion.path
            d={spiralPath}
            fill="none"
            stroke={swirlAccent}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={15000}
            initial={{ strokeDashoffset: 15000, strokeWidth: 46 }}
            animate={{ strokeDashoffset: 0, strokeWidth: 165 }}
            transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
          />
          {/* Core incoming theme color flooding inside the spiral */}
          <motion.path
            d={spiralPath}
            fill="none"
            stroke={fillBg}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={15000}
            initial={{ strokeDashoffset: 15000, strokeWidth: 32 }}
            animate={{ strokeDashoffset: 0, strokeWidth: 148 }}
            transition={{ duration: 0.72, delay: 0.03, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>

        {/* Full-bleed solid lock once the spiral fills the viewport */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: state.phase === 'swirl' ? 1 : 0 }}
          transition={{ duration: 0.2, delay: 0.56 }}
          style={{ backgroundColor: fillBg }}
          className="absolute inset-0"
        />
      </motion.div>
    </AnimatePresence>
  );
}
