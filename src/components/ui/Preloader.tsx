import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
  skipImmediate?: boolean;
}

export function Preloader({ onComplete, skipImmediate = false }: PreloaderProps) {
  const [progress, setProgress] = useState(skipImmediate ? 100 : 0);
  const [visible, setVisible] = useState(!skipImmediate);

  useEffect(() => {
    if (skipImmediate) {
      onComplete();
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current += Math.random() * 12 + 7;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 240);
      } else {
        setProgress(Math.floor(current));
      }
    }, 65);

    return () => window.clearInterval(timer);
  }, [onComplete, skipImmediate]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-paper)] px-6 text-[var(--ink-primary)]"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="flex w-full max-w-xs flex-col items-center">
            {/* Orbital KG Loader Emblem mirroring the animated tab favicon */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.svg
                viewBox="0 0 80 80"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth="2"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#F6BE5C"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="78 140"
                />
                <circle cx="40" cy="6" r="3.5" fill="#F8DF7B" stroke="#171717" strokeWidth="1" />
              </motion.svg>

              <motion.svg
                viewBox="0 0 80 80"
                className="absolute inset-2 h-16 w-16"
                animate={{ rotate: -360 }}
                transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  fill="none"
                  stroke="#9CC8F8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="44 132"
                />
              </motion.svg>

              <span className="font-display text-lg font-bold tracking-[0.14em] text-[var(--ink-primary)]">
                KG
              </span>
            </div>

            <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
              <motion.div
                className="h-full bg-[var(--ink-primary)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Loading · {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
