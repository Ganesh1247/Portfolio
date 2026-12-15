import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Code2, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData, type SocialLink } from '../../data/portfolio';
import type { PortfolioTheme } from '../../hooks/useTheme';
import type { NavigateOrigin } from '../ui/Navbar';

const FOOTER_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function FooterSocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="h-3.5 w-3.5" />;
    case 'github':
      return <Github className="h-3.5 w-3.5" />;
    case 'leetcode':
      return <Code2 className="h-3.5 w-3.5" />;
    case 'email':
      return <Mail className="h-3.5 w-3.5" />;
  }
}

/**
 * Full-width all-caps wordmark in unique Syne display font with the interactive
 * spotlight + CAD vector anchor-box & coordinate triangulation effect from the reference video.
 */
function FooterVectorWordmark({
  theme,
  reducedMotion,
}: {
  theme: PortfolioTheme;
  reducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 280,
    y: 52,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const p1 = { x: cursor.x - 54, y: cursor.y - 44 };
  const p2 = { x: cursor.x - 48, y: cursor.y + 42 };
  const p3 = { x: cursor.x + 62, y: cursor.y + 8 };

  const coord = (val: number) => Math.max(0, Math.round(val / 4));
  const strokeColor = theme === 'black' ? 'rgba(255, 255, 255, 0.56)' : 'rgba(23, 23, 23, 0.54)';
  const boxStroke = theme === 'black' ? 'rgba(255, 255, 255, 0.34)' : 'rgba(23, 23, 23, 0.34)';
  const labelColor = theme === 'black' ? 'rgba(255, 255, 255, 0.78)' : 'rgba(23, 23, 23, 0.78)';

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="relative mt-6 select-none overflow-visible py-4 text-center"
    >
      <div className="relative inline-block w-full overflow-visible">
        <p
          aria-label="KOILADA GANESH"
          className="font-wordmark text-[clamp(2.15rem,7.8vw,6.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em]"
          style={{
            backgroundImage:
              theme === 'black'
                ? 'linear-gradient(180deg, #FFFFFF 14%, #9CA3AF 72%, #3F3F46 100%)'
                : 'linear-gradient(180deg, #171717 14%, #52525B 74%, #A1A1AA 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          KOILADA GANESH
        </p>

        {/* Radial spotlight wireframe reveal on hover */}
        {cursor.active && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              WebkitMaskImage: `radial-gradient(145px circle at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.35) 58%, transparent 100%)`,
              maskImage: `radial-gradient(145px circle at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.35) 58%, transparent 100%)`,
            }}
          >
            <p
              className="font-wordmark text-[clamp(2.15rem,7.8vw,6.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em]"
              style={{
                color: theme === 'black' ? '#0B0B0D' : '#FCFBF9',
                WebkitTextStroke:
                  theme === 'black'
                    ? '1.4px rgba(255,255,255,0.75)'
                    : '1.4px rgba(23,23,23,0.75)',
              }}
            >
              KOILADA GANESH
            </p>
          </div>
        )}

        {/* Vector Anchor Boxes, Dashed Triangulation & Live Coordinates */}
        {!reducedMotion && (
          <motion.svg
            aria-hidden="true"
            initial={false}
            animate={{ opacity: cursor.active ? 1 : 0 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)] overflow-visible"
          >
            <g transform="translate(24, 24)">
              <polygon
                points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.2"
                strokeDasharray="3.5 3.5"
              />

              <rect x={p1.x - 20} y={p1.y - 20} width="40" height="40" fill="none" stroke={boxStroke} strokeWidth="1" />
              <circle cx={p1.x} cy={p1.y} r="2.3" fill={strokeColor} />
              <text x={p1.x - 18} y={p1.y - 25} fill={labelColor} fontFamily="'JetBrains Mono', monospace" fontSize="10">
                {coord(p1.x)}, {coord(p1.y)}
              </text>

              <rect x={p2.x - 18} y={p2.y - 18} width="36" height="36" fill="none" stroke={boxStroke} strokeWidth="1" />
              <circle cx={p2.x} cy={p2.y} r="2.3" fill={strokeColor} />
              <text x={p2.x - 16} y={p2.y + 30} fill={labelColor} fontFamily="'JetBrains Mono', monospace" fontSize="10">
                {coord(p2.x)}, {coord(p2.y)}
              </text>

              <rect x={p3.x - 21} y={p3.y - 21} width="42" height="42" fill="none" stroke={boxStroke} strokeWidth="1" />
              <circle cx={p3.x} cy={p3.y} r="2.3" fill={strokeColor} />
              <text x={p3.x + 26} y={p3.y + 4} fill={labelColor} fontFamily="'JetBrains Mono', monospace" fontSize="10">
                {coord(p3.x)}, {coord(p3.y)}
              </text>
            </g>
          </motion.svg>
        )}
      </div>
    </div>
  );
}

interface FooterProps {
  theme: PortfolioTheme;
  reducedMotion: boolean;
  onNavigate: (sectionId: string, origin?: NavigateOrigin) => void;
  onBackToTop: () => void;
}

export function Footer({ theme, reducedMotion, onNavigate, onBackToTop }: FooterProps) {
  const handleNavClick = (id: string, label: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onNavigate(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      label,
    });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] pb-10 pt-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          {/* Brand / Summary */}
          <div className="space-y-3 md:col-span-5">
            <div className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              {portfolioData.person.name}
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              {portfolioData.person.tagline}
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              {portfolioData.person.education.degree} · {portfolioData.person.education.institution}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3 md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Explore
            </div>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={(e) => handleNavClick(item.id, item.label, e)}
                    className="text-sm text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={portfolioData.person.resumeUrl}
                  download="Koilada_Ganesh_ML_Engineer_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="space-y-3 md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Connect
            </div>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${portfolioData.person.email}`}
                className="flex items-center gap-2 text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{portfolioData.person.email}</span>
              </a>
              <a
                href={`tel:${portfolioData.person.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{portfolioData.person.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap gap-4">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:decoration-[var(--ink-primary)]"
                  >
                    <FooterSocialIcon id={social.id} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Back to Top divider row */}
        <div className="flex justify-end border-t border-[var(--border-hairline)] pt-6">
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Monumental All-Caps Animated Vector Wordmark below Footer */}
        <FooterVectorWordmark theme={theme} reducedMotion={reducedMotion} />
      </div>
    </footer>
  );
}
