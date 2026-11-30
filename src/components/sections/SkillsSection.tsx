import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Orbit } from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../../data/portfolio';

interface SkillsSectionProps {
  reducedMotion: boolean;
}

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  const [viewMode, setViewMode] = useState<'orbit' | 'list'>('orbit');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory['id']>('frontend');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeCat =
    PORTFOLIO_DATA.skillOrbitCategories.find((c) => c.id === selectedCategory) ||
    PORTFOLIO_DATA.skillOrbitCategories[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: -ny * 8, y: nx * 10 });
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
              <h2
                id="skills-heading"
                className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
              >
                Scene 03 — Technical Constellation
              </h2>
            </div>
            <h3 className="mt-2 font-display text-5xl tracking-wider text-[#eef4f6] sm:text-6xl lg:text-[5rem]">
              SKILL ORBIT &amp; STACK
            </h3>
          </div>

          <div
            role="group"
            aria-label="Skills view mode"
            className="inline-flex rounded-full border border-white/15 bg-[#071922]/85 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setViewMode('orbit')}
              aria-pressed={viewMode === 'orbit'}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium tracking-wider uppercase transition ${
                viewMode === 'orbit'
                  ? 'bg-[#ff9f43] text-[#020b0f]'
                  : 'text-[#98b1bc] hover:text-[#eef4f6]'
              }`}
            >
              <Orbit className="h-4 w-4" aria-hidden="true" />
              <span>3D Orbit</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium tracking-wider uppercase transition ${
                viewMode === 'list'
                  ? 'bg-[#ff9f43] text-[#020b0f]'
                  : 'text-[#98b1bc] hover:text-[#eef4f6]'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>2D Matrix</span>
            </button>
          </div>
        </div>

        {viewMode === 'orbit' ? (
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            {/* Category Selector */}
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:flex-col">
              {PORTFOLIO_DATA.skillOrbitCategories.map((cat) => {
                const active = cat.id === selectedCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setHoveredSkill(null);
                    }}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${
                      active
                        ? 'cinema-glass border-[#ff9f43]/65 shadow-[0_0_28px_rgba(255,159,67,0.2)]'
                        : 'border-white/10 bg-[#020b0f]/75 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <span className="block text-base font-semibold tracking-wider text-[#eef4f6] uppercase sm:text-lg">
                        {cat.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs text-[#98b1bc] sm:text-sm">
                        {cat.items.length} capabilities
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: cat.accent,
                        boxShadow: active ? `0 0 14px ${cat.accent}` : 'none',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Interactive 3D Perspective Orbital Cluster */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="cinema-glass relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-3xl p-8 lg:col-span-8 sm:min-h-[460px]"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative flex w-full max-w-2xl flex-col items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-72 w-72 rounded-full border border-[#2dd4bf]/20 sm:h-96 sm:w-96"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-48 w-48 rounded-full border border-[#ff9f43]/25 sm:h-60 sm:w-60"
                />

                <div
                  className="mb-7 rounded-full border px-6 py-2.5 text-center backdrop-blur-md"
                  style={{
                    borderColor: `${activeCat.accent}66`,
                    backgroundColor: 'rgba(2, 11, 15, 0.9)',
                    boxShadow: `0 0 32px ${activeCat.accent}28`,
                  }}
                >
                  <p
                    className="font-mono text-sm tracking-[0.22em] uppercase sm:text-base"
                    style={{ color: activeCat.accent }}
                  >
                    {activeCat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#98b1bc] sm:text-sm">
                    {hoveredSkill ? `Focused: ${hoveredSkill}` : 'Hover or focus a node'}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
                  {activeCat.items.map((skill, idx) => {
                    const isHovered = hoveredSkill === skill;
                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onFocus={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide backdrop-blur-md transition sm:text-base"
                        style={{
                          borderColor: isHovered
                            ? activeCat.accent
                            : 'rgba(255,255,255,0.16)',
                          backgroundColor: isHovered
                            ? 'rgba(255, 159, 67, 0.18)'
                            : 'rgba(7, 25, 34, 0.85)',
                          color: isHovered ? '#ffffff' : '#d8e5ea',
                          transform: isHovered ? 'translateZ(24px) scale(1.07)' : 'translateZ(0)',
                          boxShadow: isHovered
                            ? `0 0 24px ${activeCat.accent}48`
                            : '0 6px 18px rgba(0,0,0,0.4)',
                        }}
                      >
                        {skill}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PORTFOLIO_DATA.skillsFullMatrix.map((cat) => (
              <div key={cat.group} className="cinema-glass rounded-2xl p-6">
                <h4 className="font-mono text-sm tracking-[0.2em] text-[#ff9f43] uppercase sm:text-base">
                  {cat.group}
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-[#020b0f]/80 px-3.5 py-1.5 text-sm text-[#d8e5ea]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
