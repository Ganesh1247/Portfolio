import { useEffect } from 'react';

/**
 * Animates the browser tab favicon with a high-end orbital dual-ring loader
 * while the page is loading, then restores the crisp vector /favicon.svg.
 */
export function useAnimatedFavicon(isLoading: boolean, reducedMotion: boolean) {
  useEffect(() => {
    const link =
      (document.querySelector('link[rel="icon"]') as HTMLLinkElement | null) ||
      (() => {
        const el = document.createElement('link');
        el.rel = 'icon';
        document.head.appendChild(el);
        return el;
      })();

    if (!isLoading || reducedMotion) {
      link.type = 'image/svg+xml';
      link.href = '/favicon.svg';
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let angle = 0;
    let rafId = 0;
    let lastDraw = 0;

    const drawFrame = (now: number) => {
      if (now - lastDraw >= 45) {
        lastDraw = now;
        angle += 0.24;

        ctx.clearRect(0, 0, 64, 64);

        // Rounded obsidian badge background
        ctx.fillStyle = '#141416';
        ctx.beginPath();
        ctx.roundRect(2, 2, 60, 60, 16);
        ctx.fill();

        // Subtle inner ring track
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(32, 32, 23, 0, Math.PI * 2);
        ctx.stroke();

        // Sweeping golden orbital progress arc
        ctx.strokeStyle = '#F8DF7B';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(32, 32, 23, angle, angle + Math.PI * 1.15);
        ctx.stroke();

        // Counter-rotating sky highlight arc
        ctx.strokeStyle = '#9CC8F8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(32, 32, 17, -angle * 1.3, -angle * 1.3 + Math.PI * 0.75);
        ctx.stroke();

        // Orbiting bright dot
        const dotX = 32 + Math.cos(angle + Math.PI * 1.15) * 23;
        const dotY = 32 + Math.sin(angle + Math.PI * 1.15) * 23;
        ctx.fillStyle = '#F8DF7B';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Center KG monogram
        ctx.fillStyle = '#FCFBF9';
        ctx.font = '700 18px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KG', 32, 33.5);

        link.type = 'image/png';
        link.href = canvas.toDataURL('image/png');
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      link.type = 'image/svg+xml';
      link.href = '/favicon.svg';
    };
  }, [isLoading, reducedMotion]);
}
