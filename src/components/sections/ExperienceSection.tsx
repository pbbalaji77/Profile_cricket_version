import { useState } from 'react';
import { ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const items = PORTFOLIO_DATA.experience;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
              <h2
                id="experience-heading"
                className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
              >
                Scene 04 — Film-Reel Timeline
              </h2>
            </div>
            <h3 className="mt-2 font-display text-5xl tracking-wider text-[#eef4f6] sm:text-6xl lg:text-[5rem]">
              EXPERIENCE REEL
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
              disabled={activeIdx === 0}
              aria-label="Previous experience frame"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#071922]/85 text-[#eef4f6] transition hover:border-[#ff9f43] disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-mono text-sm tracking-widest text-[#98b1bc]">
              0{activeIdx + 1} / 0{items.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => Math.min(items.length - 1, prev + 1))}
              disabled={activeIdx === items.length - 1}
              aria-label="Next experience frame"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#071922]/85 text-[#eef4f6] transition hover:border-[#ff9f43] disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Film Reel Strip Container */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#020b0f]/80 p-5 backdrop-blur-xl sm:p-8">
          <div aria-hidden="true" className="mb-5 flex justify-between gap-2 overflow-hidden opacity-45">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 shrink-0 rounded-sm border border-white/10 bg-[#0c2530]" />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`cursor-pointer rounded-2xl border p-7 transition ${
                    reducedMotion ? 'duration-0' : 'duration-500'
                  } ${
                    isActive
                      ? 'cinema-glass border-[#ff9f43]/70 shadow-[0_0_40px_rgba(255,159,67,0.18)] lg:scale-[1.02]'
                      : 'border-white/10 bg-[#020b0f]/70 opacity-65 hover:opacity-95 lg:blur-[0.6px] hover:lg:blur-0'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.2em] text-[#2dd4bf] uppercase">
                      <Film className="h-3.5 w-3.5 text-[#ff9f43]" aria-hidden="true" />
                      {item.frameCode}
                    </span>
                    <span className="rounded-full border border-[#ff9f43]/35 bg-[#ff9f43]/12 px-3 py-1 font-mono text-xs text-[#ffb36b]">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-4 text-2xl font-bold text-[#eef4f6]">
                    {item.role}
                  </h4>
                  <p className="mt-1 text-base font-medium text-[#ffb36b] sm:text-lg">
                    {item.company}
                  </p>

                  <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#c6d6dc] sm:text-[17px]">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff9f43]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#98b1bc]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div aria-hidden="true" className="mt-5 flex justify-between gap-2 overflow-hidden opacity-45">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 shrink-0 rounded-sm border border-white/10 bg-[#0c2530]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
