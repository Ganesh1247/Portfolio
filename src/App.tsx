import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BubbleReveal, type BubbleTransitionState } from './components/ui/BubbleReveal';
import { CustomCursor } from './components/ui/CustomCursor';
import { JilebiThemeWipe, type JilebiWipeState } from './components/ui/JilebiThemeWipe';
import { Navbar, type NavigateOrigin } from './components/ui/Navbar';
import { Preloader } from './components/ui/Preloader';
import { PullCordToggle } from './components/ui/PullCordToggle';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { usePerformanceMode } from './hooks/usePerformanceMode';
import { useTheme } from './hooks/useTheme';
import { useAnimatedFavicon } from './hooks/useAnimatedFavicon';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const performance = usePerformanceMode();
  const { theme, setTheme } = useTheme();
  const [preloaderDone, setPreloaderDone] = useState(performance.prefersReducedMotion);

  useAnimatedFavicon(!preloaderDone, performance.prefersReducedMotion);
  const [bubbleState, setBubbleState] = useState<BubbleTransitionState>({
    phase: 'idle',
    label: '',
  });
  const [jilebiState, setJilebiState] = useState<JilebiWipeState>({
    phase: 'idle',
    targetTheme: theme,
  });

  const lenisRef = useRef<Lenis | null>(null);
  const timersRef = useRef<number[]>([]);
  const jilebiTimersRef = useRef<number[]>([]);

  useEffect(() => {
    if (performance.prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [performance.prefersReducedMotion]);

  const scrollToTarget = (sectionId: string, immediate: boolean) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current && !performance.prefersReducedMotion) {
      lenisRef.current.scrollTo(target, { offset: -64, immediate });
    } else {
      target.scrollIntoView({
        behavior: immediate || performance.prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleNavigate = (sectionId: string, origin?: NavigateOrigin) => {
    if (!origin || performance.prefersReducedMotion) {
      scrollToTarget(sectionId, false);
      return;
    }

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setBubbleState({
      phase: 'cover',
      label: origin.label,
    });

    const jumpTimer = window.setTimeout(() => {
      scrollToTarget(sectionId, true);
      setBubbleState((prev) => ({ ...prev, phase: 'reveal' }));
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setBubbleState({ phase: 'idle', label: '' });
    }, 1880);

    timersRef.current = [jumpTimer, doneTimer];
  };

  const handlePullCordThemeToggle = () => {
    if (jilebiState.phase !== 'idle') return;

    const nextTheme = theme === 'light' ? 'black' : 'light';
    if (performance.prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    jilebiTimersRef.current.forEach((id) => window.clearTimeout(id));
    jilebiTimersRef.current = [];

    setJilebiState({ phase: 'swirl', targetTheme: nextTheme });

    // Flip theme colors right as the jilebi spiral coats the screen
    const swapTimer = window.setTimeout(() => {
      setTheme(nextTheme);
      setJilebiState({ phase: 'settle', targetTheme: nextTheme });
    }, 700);

    const endTimer = window.setTimeout(() => {
      setJilebiState({ phase: 'idle', targetTheme: nextTheme });
    }, 1080);

    jilebiTimersRef.current = [swapTimer, endTimer];
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-paper)] text-[var(--ink-primary)] transition-colors duration-300">
      <Preloader
        skipImmediate={performance.prefersReducedMotion}
        onComplete={() => setPreloaderDone(true)}
      />

      <BubbleReveal state={bubbleState} />
      <JilebiThemeWipe state={jilebiState} />

      {/* Hanging knotted thread toggle at top-right */}
      <PullCordToggle
        theme={theme}
        onPull={handlePullCordThemeToggle}
        disabled={jilebiState.phase !== 'idle'}
      />

      {/* Soft warm top corner ambient washes */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--wash-left), transparent 72%)' }}
        />
        <div
          className="absolute -right-20 -top-20 h-[560px] w-[560px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, var(--wash-right), transparent 72%)' }}
        />
      </div>

      <CustomCursor disabled={performance.prefersReducedMotion || performance.isMobile} theme={theme} />
      <div className="paper-grain" aria-hidden="true" />

      <Navbar onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection
          performance={performance}
          theme={theme}
          ready={preloaderDone}
          onNavigate={handleNavigate}
        />
        <AboutSection performance={performance} />
        <SkillsSection performance={performance} theme={theme} />
        <ProjectsSection performance={performance} theme={theme} />
        <ContactSection performance={performance} />
      </main>

      <Footer
        theme={theme}
        reducedMotion={performance.prefersReducedMotion}
        onNavigate={handleNavigate}
        onBackToTop={() => handleNavigate('hero')}
      />
    </div>
  );
}

export default App;
