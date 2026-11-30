import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(reducedMotion ? 1 : 0);
  const words = PORTFOLIO_DATA.about.summary.split(' ');

  useEffect(() => {
    if (reducedMotion) {
      setRevealProgress(1);
      return;
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setRevealProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  const activeWordCount = Math.round(revealProgress * words.length);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="cinema-glass rounded-3xl p-7 sm:p-12 lg:p-16">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
            <h2
              id="about-heading"
              className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
            >
              Scene 02 — Professional Summary
            </h2>
          </div>

          <p className="mt-7 max-w-6xl font-serif text-2xl leading-relaxed sm:text-3xl lg:text-[2.45rem] lg:leading-[1.48]">
            {words.map((word, idx) => {
              const lit = idx <= activeWordCount;
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`inline-block transition-colors duration-300 ${
                    lit ? 'text-[#eef4f6]' : 'text-[#98b1bc]/25'
                  }`}
                >
                  {word}&nbsp;
                </span>
              );
            })}
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {PORTFOLIO_DATA.about.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-[#2dd4bf]/25 bg-[#020b0f]/80 p-5 text-center shadow-inner transition hover:border-[#ff9f43]/50"
              >
                <div className="font-display text-5xl tracking-wider text-[#ff9f43] sm:text-6xl lg:text-7xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-medium tracking-wider text-[#d0dfe5] uppercase sm:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
