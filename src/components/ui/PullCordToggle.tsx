import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PortfolioTheme } from '../../hooks/useTheme';

interface PullCordToggleProps {
  theme: PortfolioTheme;
  onPull: () => void;
  disabled?: boolean;
}

export function PullCordToggle({ theme, onPull, disabled = false }: PullCordToggleProps) {
  const [pullDistance, setPullDistance] = useState(0);
  const [hovered, setHovered] = useState(false);
  const startYRef = useRef<number | null>(null);
  const draggedRef = useRef(false);

  const threadColor = theme === 'black' ? '#E4E4E7' : '#27272A';
  const knotFill = theme === 'black' ? '#F8DF7B' : '#171717';
  const knotStroke = theme === 'black' ? '#171717' : '#FCFBF9';

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    draggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startYRef.current === null || disabled) return;
    const dy = Math.max(0, Math.min(76, e.clientY - startYRef.current));
    if (dy > 6) draggedRef.current = true;
    setPullDistance(dy);
  };

  const handlePointerUp = () => {
    if (startYRef.current === null) return;
    const pulledEnough = pullDistance >= 26 || !draggedRef.current;
    startYRef.current = null;
    setPullDistance(0);
    if (pulledEnough && !disabled) {
      onPull();
    }
  };

  const cordLength = 74 + pullDistance;

  return (
    <div className="fixed right-3 top-0 z-[75] flex flex-col items-center sm:right-6">
      <motion.button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Pull knotted thread to switch to ${theme === 'light' ? 'black' : 'light'} theme`}
        title={`Pull cord for ${theme === 'light' ? 'Black' : 'Light'} theme`}
        animate={{
          rotate: pullDistance > 0 ? 0 : hovered ? [0, -3, 3, -1.5, 0] : [0, 1.2, -1.2, 0],
        }}
        transition={{
          duration: hovered ? 0.8 : 5,
          repeat: hovered || pullDistance > 0 ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: 'top center' }}
        className="group relative flex cursor-grab flex-col items-center focus:outline-none active:cursor-grabbing"
      >
        <svg
          width="34"
          height={cordLength + 34}
          viewBox={`0 0 34 ${cordLength + 34}`}
          fill="none"
          className="overflow-visible drop-shadow-sm"
        >
          {/* Main hanging cotton thread */}
          <path
            d={`M17 0 Q${17 + (pullDistance > 0 ? 0 : 1.5)} ${cordLength * 0.5} 17 ${cordLength}`}
            stroke={threadColor}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Three decorative tied knots along the thread */}
          <circle cx="17" cy={cordLength * 0.34} r="2.7" fill={threadColor} />
          <circle cx="17" cy={cordLength * 0.62} r="2.7" fill={threadColor} />
          <circle cx="17" cy={cordLength * 0.84} r="2.5" fill={threadColor} />

          {/* Bottom knotted pull loop / bead */}
          <g transform={`translate(17, ${cordLength + 10})`}>
            <circle
              r="9"
              fill={knotFill}
              stroke={threadColor}
              strokeWidth="2"
            />
            {/* Crossed thread knot lines inside the pull bead */}
            <path
              d="M-4 -3 L4 3 M-4 3 L4 -3"
              stroke={knotStroke}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Short tassel tails */}
            <path
              d="M-2 9 L-4 18 M2 9 L4 18"
              stroke={threadColor}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>

        <span
          className={`pointer-events-none mt-0.5 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-opacity ${
            hovered || pullDistance > 0 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            border: '1px solid var(--border-hairline)',
          }}
        >
          {pullDistance > 26 ? 'Release!' : 'Pull'}
        </span>
      </motion.button>
    </div>
  );
}
