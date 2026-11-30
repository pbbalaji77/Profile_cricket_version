import { useState } from 'react';
import { PORTFOLIO_DATA, SceneMeta } from '../../data/portfolio';

interface NavbarProps {
  activeScene: SceneMeta;
  onNavigate: (sectionId: string) => void;
}

function CricketBatToggleIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 transition-transform duration-300"
        fill="none"
        aria-hidden="true"
      >
        <g transform="rotate(45 16 16)">
          <rect x="13.8" y="2" width="4.4" height="7.5" rx="1.4" fill="#2dd4bf" stroke="#020b0f" strokeWidth="1" />
          <rect x="11.5" y="9.5" width="9" height="19.5" rx="2.4" fill="#ff9f43" stroke="#020b0f" strokeWidth="1" />
          <line x1="16" y1="11" x2="16" y2="27" stroke="#04141a" strokeWidth="1.5" strokeOpacity="0.6" />
        </g>
        <g transform="rotate(-45 16 16)">
          <rect x="13.8" y="2" width="4.4" height="7.5" rx="1.4" fill="#2dd4bf" stroke="#020b0f" strokeWidth="1" />
          <rect x="11.5" y="9.5" width="9" height="19.5" rx="2.4" fill="#ffb36b" stroke="#020b0f" strokeWidth="1" />
          <line x1="16" y1="11" x2="16" y2="27" stroke="#04141a" strokeWidth="1.5" strokeOpacity="0.6" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-12deg]"
      fill="none"
      aria-hidden="true"
    >
      <g transform="rotate(38 16 16)">
        <rect x="13.5" y="1.8" width="5" height="7.6" rx="1.6" fill="#2dd4bf" stroke="#020b0f" strokeWidth="1" />
        <line x1="13.5" y1="4.4" x2="18.5" y2="4.4" stroke="#020b0f" strokeWidth="1.2" />
        <line x1="13.5" y1="7" x2="18.5" y2="7" stroke="#020b0f" strokeWidth="1.2" />
        <path
          d="M13.5 9.4 L18.5 9.4 L21 12.2 L21 27.6 C21 29.2 19.6 30.2 16 30.2 C12.4 30.2 11 29.2 11 27.6 L11 12.2 Z"
          fill="#ff9f43"
          stroke="#020b0f"
          strokeWidth="1.1"
        />
        <line x1="16" y1="11.8" x2="16" y2="28.2" stroke="#04141a" strokeWidth="1.6" strokeOpacity="0.6" />
      </g>
    </svg>
  );
}

export function Navbar({ activeScene, onNavigate }: NavbarProps) {
  const [desktopNavOpen, setDesktopNavOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navScenes = PORTFOLIO_DATA.scenes.filter((s) => Boolean(s.navLabel));

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-8 lg:px-14">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1520px] items-center justify-between rounded-full border border-white/15 bg-[#020b0f]/80 px-5 py-3 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:px-7"
      >
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-3 text-left"
          aria-label="Scroll to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ff9f43]/60 bg-[#071922] font-serif text-base font-bold text-[#ff9f43] transition group-hover:border-[#ff9f43] group-hover:shadow-[0_0_16px_rgba(255,159,67,0.45)]">
            {PORTFOLIO_DATA.identity.shortMonogram}
          </span>
          <span className="hidden font-mono text-sm font-semibold tracking-[0.22em] text-[#eef4f6] uppercase sm:inline lg:text-base">
            {PORTFOLIO_DATA.identity.name}
          </span>
        </button>

        {/* Desktop links (collapsible via the Cricket Bat toggle) */}
        <ul
          className={`hidden items-center gap-1.5 transition-all duration-300 md:flex ${
            desktopNavOpen
              ? 'opacity-100 translate-x-0'
              : 'pointer-events-none opacity-0 translate-x-4'
          }`}
        >
          {navScenes.map((scene) => {
            const isActive = activeScene.id === scene.id;
            return (
              <li key={scene.id}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(scene.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold tracking-[0.14em] uppercase transition lg:px-5 lg:text-[15px] ${
                    isActive
                      ? 'text-[#ffb36b]'
                      : 'text-[#b5c9d1] hover:text-[#eef4f6]'
                  }`}
                >
                  {isActive && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-[#ff9f43]/45 bg-[#ff9f43]/14"
                      />
                      <svg
                        viewBox="0 0 48 12"
                        className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3 w-12 -translate-x-1/2"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect x="1" y="3.5" width="12" height="5" rx="1.8" fill="#2dd4bf" stroke="#020b0f" strokeWidth="1" />
                        <path
                          d="M13 3.4 L17 1.2 L44.5 1.2 C46.2 1.2 47 2.8 47 6 C47 9.2 46.2 10.8 44.5 10.8 L17 10.8 L13 8.6 Z"
                          fill="#ff9f43"
                          stroke="#020b0f"
                          strokeWidth="1"
                        />
                      </svg>
                    </>
                  )}
                  {scene.navLabel}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Desktop Cricket Bat Navigation Toggle */}
          <button
            type="button"
            onClick={() => setDesktopNavOpen((prev) => !prev)}
            aria-label={desktopNavOpen ? 'Collapse navigation menu' : 'Expand navigation menu'}
            aria-expanded={desktopNavOpen}
            title={desktopNavOpen ? 'Hide Navigation Links' : 'Show Navigation Links'}
            className="group hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#ff9f43]/55 bg-[#071922]/95 text-[#eef4f6] shadow-[0_0_20px_rgba(255,159,67,0.28)] transition hover:border-[#ff9f43] md:flex"
          >
            <CricketBatToggleIcon open={desktopNavOpen} />
          </button>

          {/* Mobile Cricket Bat Navigation Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="group flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#ff9f43]/55 bg-[#071922]/95 text-[#eef4f6] shadow-[0_0_20px_rgba(255,159,67,0.28)] transition hover:border-[#ff9f43] md:hidden"
          >
            <CricketBatToggleIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-auto mt-2 w-full max-w-[1520px] rounded-2xl border border-white/15 bg-[#020b0f]/95 p-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1.5">
            {navScenes.map((scene) => {
              const isActive = activeScene.id === scene.id;
              return (
                <li key={scene.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(scene.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium tracking-wider uppercase transition ${
                      isActive
                        ? 'bg-[#ff9f43]/15 text-[#ffb36b]'
                        : 'text-[#b5c9d1] hover:bg-white/5 hover:text-[#eef4f6]'
                    }`}
                  >
                    <span>{scene.navLabel}</span>
                    <span className="font-mono text-xs opacity-65">
                      {scene.code}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
