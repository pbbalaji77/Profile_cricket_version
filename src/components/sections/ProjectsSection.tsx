import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/portfolio';

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

function ProjectPosterCard({
  project,
  reducedMotion,
  onSelect,
}: {
  project: ProjectItem;
  reducedMotion: boolean;
  onSelect: (p: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="poster-sheen cinema-glass group flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#ff9f43]/60 hover:shadow-[0_26px_65px_rgba(0,0,0,0.7),0_0_32px_rgba(255,159,67,0.18)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-[0.22em] text-[#ff9f43] uppercase">
            {project.reelCode}
          </span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect details for ${project.title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#98b1bc] transition hover:border-[#2dd4bf]/60 hover:text-[#eef4f6]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="mt-5 block text-left"
        >
          <h4 className="font-serif text-2xl font-bold leading-snug text-[#eef4f6] transition group-hover:text-[#ffb36b] sm:text-[1.7rem]">
            {project.title}
          </h4>
        </button>

        <p className="mt-4 text-base leading-relaxed text-[#b9ccd3] sm:text-[17px]">
          {project.shortDesc}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[#2dd4bf]/25 bg-[#020b0f]/85 px-3.5 py-1 font-mono text-xs text-[#5eead4]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff9f43] to-[#ffb36b] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#020b0f] uppercase transition hover:brightness-110 sm:text-sm"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium tracking-wider text-[#eef4f6] uppercase transition hover:border-[#2dd4bf]/60 hover:text-[#5eead4] sm:text-sm"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const modal = (
    <AnimatePresence>
      {selected && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#01070a]/85 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="cinema-glass relative w-full max-w-2xl rounded-3xl border-[#ff9f43]/45 p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#eef4f6] transition hover:border-[#ff9f43]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs tracking-[0.24em] text-[#ff9f43] uppercase">
              {selected.reelCode}
            </span>
            <h4
              id="modal-project-title"
              className="mt-2 pr-10 font-serif text-2xl font-bold text-[#eef4f6] sm:text-3xl"
            >
              {selected.title}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-[#c6d6dc] sm:text-base">
              {selected.fullDesc}
            </p>

            <ul className="mt-5 space-y-2 text-sm text-[#eef4f6]">
              {selected.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2dd4bf]" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#2dd4bf]/30 bg-[#020b0f] px-3 py-1 font-mono text-xs text-[#5eead4]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff9f43] to-[#ffb36b] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#020b0f] uppercase"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-medium tracking-wider text-[#eef4f6] uppercase hover:border-[#2dd4bf]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
          <h2
            id="projects-heading"
            className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
          >
            Scene 05 — Featured Releases
          </h2>
        </div>
        <h3 className="mt-2 font-display text-5xl tracking-wider text-[#eef4f6] sm:text-6xl lg:text-[5rem]">
          PROJECTS
        </h3>
        <p className="mt-2 max-w-3xl text-base text-[#98b1bc] sm:text-xl">
          Three end-to-end engineering builds—including two live web applications deployed on Streamlit. Select any poster to inspect highlights.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.projects.map((project) => (
            <ProjectPosterCard
              key={project.id}
              project={project}
              reducedMotion={reducedMotion}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' ? createPortal(modal, document.body) : modal}
    </section>
  );
}
