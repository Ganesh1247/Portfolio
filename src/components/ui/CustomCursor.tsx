import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { PortfolioTheme } from '../../hooks/useTheme';

export function CustomCursor({ disabled, theme }: { disabled: boolean; theme: PortfolioTheme }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (disabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [data-cursor="hover"], input, textarea');
      setHovered(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, disabled, visible]);

  if (disabled) return null;

  const borderNormal = theme === 'black' ? 'rgba(245, 245, 243, 0.38)' : 'rgba(23, 23, 23, 0.35)';
  const borderHover = theme === 'black' ? 'rgba(245, 245, 243, 0.85)' : 'rgba(23, 23, 23, 0.78)';
  const fillHover = theme === 'black' ? 'rgba(245, 245, 243, 0.08)' : 'rgba(23, 23, 23, 0.06)';

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-50" aria-hidden="true">
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hovered ? 42 : 22,
          height: hovered ? 42 : 22,
          borderColor: hovered ? borderHover : borderNormal,
          backgroundColor: hovered ? fillHover : 'rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 rounded-full border"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 0.5 : 1,
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]"
      />
    </div>
  );
}
