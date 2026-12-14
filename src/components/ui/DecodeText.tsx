import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

interface DecodeTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
}

export function DecodeText({ text, className = '', disabled = false }: DecodeTextProps) {
  const [displayed, setDisplayed] = useState(text);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (disabled) {
      setDisplayed(text);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [disabled, text, triggered]);

  useEffect(() => {
    if (!triggered || disabled) return;
    let frame = 0;
    const totalFrames = Math.max(18, text.length * 1.4);

    const interval = window.setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setDisplayed(next);

      if (frame >= totalFrames) {
        setDisplayed(text);
        window.clearInterval(interval);
      }
    }, 26);

    return () => window.clearInterval(interval);
  }, [triggered, disabled, text]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}
