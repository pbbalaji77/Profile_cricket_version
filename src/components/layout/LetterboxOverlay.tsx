import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SceneMeta } from '../../data/portfolio';

interface LetterboxOverlayProps {
  introDone: boolean;
  activeScene: SceneMeta;
  reducedMotion: boolean;
}

export function LetterboxOverlay({
  introDone,
  activeScene,
  reducedMotion,
}: LetterboxOverlayProps) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const barHeight = introDone ? 'h-0' : 'h-14 sm:h-20';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
      {/* Retracting 2.39:1 intro letterbox bars — retract to full-screen 0px after intro */}
      <div
        className={`fixed inset-x-0 top-0 bg-[#01070a] transition-[height] ${
          reducedMotion ? 'duration-0' : 'duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${barHeight}`}
      />
      <div
        className={`fixed inset-x-0 bottom-0 bg-[#01070a] transition-[height] ${
          reducedMotion ? 'duration-0' : 'duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${barHeight}`}
      />

      {/* Floating Scene Title Card HUD (bottom-left) */}
      <div className="fixed bottom-4 left-5 hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#020b0f]/75 px-3.5 py-1.5 backdrop-blur-md sm:flex lg:left-10">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff9f43] shadow-[0_0_8px_#ff9f43]" />
        <AnimatePresence mode="wait">
          <motion.span
            key={activeScene.code}
            initial={reducedMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: 0.25 }}
            className="font-mono text-xs tracking-[0.24em] text-[#ffb36b] uppercase"
          >
            {activeScene.code} — {activeScene.label} · {activeScene.shotLabel}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Bottom full-width cinema reel progress hairline */}
      <div className="fixed inset-x-0 bottom-0 h-[2px] bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-[#2dd4bf] via-[#ff9f43] to-[#ffb36b] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </div>
  );
}
