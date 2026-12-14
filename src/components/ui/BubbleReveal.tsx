import { AnimatePresence, motion } from 'framer-motion';

export interface BubbleTransitionState {
  phase: 'idle' | 'cover' | 'reveal';
  label: string;
}

export function BubbleReveal({ state }: { state: BubbleTransitionState }) {
  if (state.phase === 'idle') return null;

  return (
    <AnimatePresence>
      <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
        <svg className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <mask id="center-iris-mask">
              <rect x="0" y="0" width="100%" height="100%" fill="black" />
              {state.phase === 'cover' ? (
                <motion.circle
                  key="iris-cover"
                  cx="50%"
                  cy="50%"
                  initial={{ r: '0%' }}
                  animate={{ r: '150%' }}
                  transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
                  fill="white"
                />
              ) : (
                <>
                  <rect x="0" y="0" width="100%" height="100%" fill="white" />
                  <motion.circle
                    key="iris-reveal"
                    cx="50%"
                    cy="50%"
                    initial={{ r: '0%' }}
                    animate={{ r: '150%' }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    fill="black"
                  />
                </>
              )}
            </mask>
          </defs>

          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="var(--bubble-bg)"
            mask="url(#center-iris-mask)"
          />
        </svg>

        {state.phase === 'cover' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.28 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          >
            <span className="font-mono text-sm uppercase tracking-[0.32em] text-[var(--bubble-ink)]">
              {state.label}
            </span>
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[var(--bubble-ink)] opacity-80" />
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
}
