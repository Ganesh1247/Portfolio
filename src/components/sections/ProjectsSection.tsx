import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../../data/portfolio';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import type { PortfolioTheme } from '../../hooks/useTheme';
import { DecodeText } from '../ui/DecodeText';

interface DoorEnterState {
  project: ProjectItem;
  originX: number;
  originY: number;
}

const DARK_DOOR_TINTS: Record<string, string> = {
  qfedautoml: '#162536',
  ecoglance: '#152A21',
  'medizen-ai': '#2D1924',
};

export function ProjectsSection({
  performance,
  theme,
}: {
  performance: PerformanceProfile;
  theme: PortfolioTheme;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [entering, setEntering] = useState<DoorEnterState | null>(null);

  useEffect(() => {
    const resetPortal = () => setEntering(null);
    window.addEventListener('pageshow', resetPortal);
    return () => window.removeEventListener('pageshow', resetPortal);
  }, []);

  const handleOpenDoor = (project: ProjectItem, e: React.MouseEvent<HTMLButtonElement>) => {
    if (entering) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    if (performance.prefersReducedMotion) {
      window.location.href = project.liveUrl;
      return;
    }

    setEntering({ project, originX, originY });

    window.setTimeout(() => {
      window.location.href = project.liveUrl;
    }, 920);
  };

  return (
    <section id="projects" className="relative z-10 border-t border-[var(--border-hairline)] pb-20 pt-14 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              03 · Projects
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              <DecodeText text="Three Doors to Live Systems" disabled={performance.prefersReducedMotion} />
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-secondary)]">
            Click any arched door to swing it open and enter the live deployment.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 md:grid-cols-3 md:gap-10">
          {portfolioData.projects.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            const isEntering = entering?.project.id === project.id;
            const doorRotate = isEntering ? -112 : isHovered && !performance.prefersReducedMotion ? -20 : 0;
            const doorSurface =
              theme === 'black' ? DARK_DOOR_TINTS[project.id] ?? '#1C1C22' : project.doorTint;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex h-full flex-col items-center text-center"
              >
                {/* Aligned heading on top of every door */}
                <div className="mb-5 flex min-h-[84px] flex-col justify-end">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {project.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {project.title}
                  </h3>
                </div>

                {/* Clickable Arched Home Door */}
                <button
                  type="button"
                  onClick={(e) => handleOpenDoor(project, e)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-label={`Open ${project.title} live deployment`}
                  className="group relative mx-auto w-full max-w-[264px] shrink-0 cursor-pointer focus-visible:outline-offset-4"
                  style={{ perspective: '1200px' }}
                >
                  <div
                    className="relative mx-auto h-[368px] w-full overflow-hidden rounded-t-[150px] rounded-b-[6px] border-[3px] border-[var(--ink-primary)] bg-[var(--bubble-bg)] shadow-[0_24px_45px_-22px_rgba(0,0,0,0.45)] transition-transform duration-500"
                    style={{
                      transform: isEntering ? 'scale(1.12)' : 'scale(1)',
                    }}
                  >
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-[var(--bubble-ink)]"
                      style={{
                        background:
                          theme === 'black'
                            ? 'radial-gradient(circle at 50% 45%, #E7E5DF, #FCFBF9 76%)'
                            : `radial-gradient(circle at 50% 45%, ${project.doorTint}38, #141416 74%)`,
                      }}
                    >
                      <ArrowUpRight className="mb-2 h-6 w-6" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-90">
                        Enter Live App
                      </span>
                    </div>

                    {/* 3D Swinging Home Door Leaf */}
                    <motion.div
                      animate={{ rotateY: doorRotate }}
                      transition={{
                        duration: isEntering ? 0.55 : 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                        backgroundColor: doorSurface,
                      }}
                      className="relative flex h-full w-full flex-col items-center justify-between rounded-t-[146px] rounded-b-[4px] border-r border-[var(--border-hairline)] p-4 shadow-inner"
                    >
                      <div
                        className="mt-2 flex h-[126px] w-full flex-col items-center justify-center rounded-t-[116px] rounded-b-[6px] border px-4"
                        style={{
                          borderColor:
                            theme === 'black' ? 'rgba(245,245,243,0.18)' : 'rgba(23,23,23,0.2)',
                          backgroundColor:
                            theme === 'black' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.45)',
                        }}
                      >
                        <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
                          {project.title}
                        </span>
                      </div>

                      <div
                        className="absolute right-3.5 top-[48%] flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-black/30 bg-[#D97706] shadow-sm"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FEF3C7]" />
                      </div>

                      <div
                        className="mb-1.5 flex h-[170px] w-full items-center justify-center rounded-[6px] border px-3.5 py-3"
                        style={{
                          borderColor:
                            theme === 'black' ? 'rgba(245,245,243,0.18)' : 'rgba(23,23,23,0.2)',
                          backgroundColor:
                            theme === 'black' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)',
                        }}
                      >
                        <p className="text-[11.5px] leading-relaxed text-[var(--ink-primary)] opacity-90">
                          {project.summary}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <div
                    className="mx-auto h-2 w-[92%] rounded-b-sm bg-[var(--ink-primary)] opacity-85"
                    aria-hidden="true"
                  />
                </button>

                <p className="mt-5 font-mono text-[11px] text-[var(--ink-muted)]">
                  {project.tech.slice(0, 5).join(' · ')}
                </p>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:decoration-[var(--ink-primary)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-screen Portal Zoom Transition */}
      <AnimatePresence>
        {entering && (
          <motion.div
            key="door-portal-zoom"
            initial={{
              clipPath: `ellipse(110px 150px at ${entering.originX}px ${entering.originY}px)`,
              opacity: 0.92,
            }}
            animate={{
              clipPath: `ellipse(170vmax 170vmax at ${entering.originX}px ${entering.originY}px)`,
              opacity: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[var(--bubble-bg)] px-6 text-center text-[var(--bubble-ink)]"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1.04, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.26em] opacity-70">
                Entering Doorway
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {entering.project.title}
              </h3>
              <p className="mt-3 font-mono text-xs opacity-70">{entering.project.liveUrl}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
