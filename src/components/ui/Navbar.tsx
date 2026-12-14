import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export interface NavigateOrigin {
  x: number;
  y: number;
  label: string;
}

interface NavbarProps {
  onNavigate: (sectionId: string, origin?: NavigateOrigin) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    ['hero', ...NAV_ITEMS.map((i) => i.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (
    id: string,
    label: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMobileOpen(false);
    onNavigate(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      label,
    });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--ink-primary)]"
        aria-hidden="true"
      />

      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-hairline)] bg-[var(--nav-glass)] py-3.5 backdrop-blur-md'
            : 'bg-transparent py-6'
        }`}
      >
        {/* Extra right padding keeps nav links well clear of the top-right knotted thread */}
        <div className="mx-auto max-w-6xl pl-5 pr-14 sm:pl-8 sm:pr-20">
          <nav aria-label="Primary navigation" className="flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => handleLinkClick('hero', 'Home', e)}
              className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-opacity hover:opacity-70"
            >
              Koilada Ganesh
            </button>

            <ul className="hidden items-center gap-7 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={(e) => handleLinkClick(item.id, item.label, e)}
                      className={`relative py-1 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="editorial-nav-dot"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[var(--ink-primary)]"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </nav>

          {mobileOpen && (
            <div className="mt-3 border-t border-[var(--border-hairline)] bg-[var(--nav-glass)] py-3 backdrop-blur-md md:hidden">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={(e) => handleLinkClick(item.id, item.label, e)}
                      className={`w-full px-2 py-2.5 text-left text-sm font-medium transition ${
                        activeId === item.id
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
