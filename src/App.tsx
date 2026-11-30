import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useDeviceTier } from './hooks/useDeviceTier';
import { useActiveSection } from './hooks/useActiveSection';
import { LetterboxOverlay } from './components/layout/LetterboxOverlay';
import { Navbar } from './components/layout/Navbar';
import { CustomCursor } from './components/layout/CustomCursor';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const CinematicCanvas = lazy(() =>
  import('./components/three/CinematicCanvas').then((m) => ({
    default: m.CinematicCanvas,
  }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const tier = useDeviceTier();
  const activeScene = useActiveSection();
  const [introDone, setIntroDone] = useState(reducedMotion);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 120);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#020b0f] text-[#eef4f6]">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#ff9f43] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#020b0f]"
      >
        Skip to main content
      </a>

      {/* Persistent 3D WebGL Scene */}
      <Suspense fallback={null}>
        <CinematicCanvas
          tier={tier}
          reducedMotion={reducedMotion}
          activeSceneId={activeScene.id}
        />
      </Suspense>

      {/* Atmospheric vignette overlay */}
      <div
        aria-hidden="true"
        className="cinema-vignette pointer-events-none fixed inset-0 z-10"
      />

      <LetterboxOverlay
        introDone={introDone}
        activeScene={activeScene}
        reducedMotion={reducedMotion}
      />

      <Navbar activeScene={activeScene} onNavigate={scrollToSection} />
      <CustomCursor reducedMotion={reducedMotion} />

      <main className="relative z-20">
        <HeroSection reducedMotion={reducedMotion} onNavigate={scrollToSection} />
        <AboutSection reducedMotion={reducedMotion} />
        <SkillsSection reducedMotion={reducedMotion} />
        <ExperienceSection reducedMotion={reducedMotion} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <EducationSection reducedMotion={reducedMotion} />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
