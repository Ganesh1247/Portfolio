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
      current += Math.random() * 22 + 12;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 200);
      } else {
        setProgress(Math.floor(current));
      }
    }, 55);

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
            <span className="font-display text-2xl font-bold tracking-[0.16em]">
              KG
            </span>
            <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
              <motion.div
                className="h-full bg-[var(--ink-primary)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Portfolio · {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
