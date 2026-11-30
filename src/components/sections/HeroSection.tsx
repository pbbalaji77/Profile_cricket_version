import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Download, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface HeroSectionProps {
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

const EASE_CINEMA = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ reducedMotion, onNavigate }: HeroSectionProps) {
  const roles = PORTFOLIO_DATA.identity.rotatingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>(PORTFOLIO_DATA.identity.portraitCutout);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeoutId = 0;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const step = isDeleting ? -1 : 1;
      const delay = isDeleting ? 34 : 62;
      timeoutId = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + step));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex, roles, reducedMotion]);

  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="relative flex min-h-screen items-center px-5 pt-20 pb-10 sm:px-10 lg:px-16 xl:px-24"
    >
      {/* Giant subtle background display watermark */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.045, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE_CINEMA }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <p className="font-display text-[22vw] leading-none tracking-[0.06em] text-[#eef4f6] whitespace-nowrap">
          {PORTFOLIO_DATA.identity.name}
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1520px] items-center gap-8 lg:grid-cols-12">
        {/* Left Profile Column: Synchronized to reveal alongside ball -> portrait morph (3.4s - 6.0s) */}
        <div className="lg:col-span-7">
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 12, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.35, ease: EASE_CINEMA }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#2dd4bf]/40 bg-[#071922]/85 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-[#ff9f43]" aria-hidden="true" />
            <span className="font-mono text-sm tracking-[0.2em] text-[#d0dfe5] uppercase sm:text-base">
              {PORTFOLIO_DATA.identity.location}
            </span>
          </motion.div>

          {/* Masked vertical shutter wipe + large viewport-fitted display name */}
          <h1 className="mt-5 font-display text-[clamp(4.6rem,9.8vw,10rem)] leading-[0.86] text-[#eef4f6]">
            <span className="block overflow-hidden">
              <motion.span
                className="block text-[#eef4f6]"
                initial={
                  reducedMotion
                    ? false
                    : { y: '105%', letterSpacing: '0.18em', opacity: 0 }
                }
                animate={{ y: '0%', letterSpacing: '0.04em', opacity: 1 }}
                transition={{ duration: 1.05, delay: 3.45, ease: EASE_CINEMA }}
              >
                P B
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block bg-gradient-to-r from-[#ff9f43] via-[#ffb36b] to-[#eef4f6] bg-clip-text text-transparent drop-shadow-[0_6px_30px_rgba(255,159,67,0.28)]"
                initial={
                  reducedMotion
                    ? false
                    : { y: '105%', letterSpacing: '0.2em', opacity: 0 }
                }
                animate={{ y: '0%', letterSpacing: '0.04em', opacity: 1 }}
                transition={{ duration: 1.1, delay: 3.7, ease: EASE_CINEMA }}
              >
                BALAJI
              </motion.span>
            </span>
          </h1>

          {/* Enlarged Role Line */}
          <motion.p
            initial={
              reducedMotion ? false : { opacity: 0, x: -18, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 4.35, ease: EASE_CINEMA }}
            className="mt-5 text-xl font-medium tracking-wide text-[#e0ecf0] sm:text-2xl lg:text-[1.85rem]"
          >
            Software Developer <span className="text-[#ff9f43]">|</span> Frontend{' '}
            <span className="text-[#ff9f43]">|</span> Python
          </motion.p>

          {/* Typewriter rotating roles */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 4.7 }}
            className="mt-3 flex min-h-[2.4rem] items-center gap-2 font-mono text-lg text-[#2dd4bf] sm:text-2xl"
            aria-live="polite"
          >
            <span className="text-[#ff9f43]" aria-hidden="true">
              &gt;
            </span>
            <span>{typedText}</span>
            {!reducedMotion && (
              <span
                aria-hidden="true"
                className="inline-block h-6 w-[2px] animate-pulse bg-[#ff9f43]"
              />
            )}
          </motion.div>

          {/* Anamorphic flare divider */}
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.85 }}
            transition={{ duration: 0.9, delay: 4.85, ease: EASE_CINEMA }}
            className="anamorphic-streak my-5 h-[1px] w-full max-w-xl origin-left"
          />

          {/* Primary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 5.15, ease: EASE_CINEMA }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff9f43] to-[#ffb36b] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#020b0f] uppercase shadow-[0_0_32px_rgba(255,159,67,0.42)] transition hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(255,159,67,0.62)] sm:text-base lg:text-[17px]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PORTFOLIO_DATA.identity.resumePdf}
              download={PORTFOLIO_DATA.identity.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/45 bg-[#071922]/85 px-6 py-3.5 text-sm font-medium tracking-wider text-[#eef4f6] uppercase backdrop-blur-md transition hover:border-[#ff9f43] hover:text-[#ffb36b] sm:text-base lg:text-[17px]"
            >
              <Download className="h-4 w-4 text-[#ff9f43]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-medium tracking-wider text-[#d8e5ea] uppercase backdrop-blur-md transition hover:border-white/45 hover:text-white sm:text-base lg:text-[17px]"
            >
              <Mail className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Right Portrait Frame (Mobile/Tablet): Lofted Ball -> Radial Photo Morph fallback */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative flex w-64 items-end justify-center sm:w-80 lg:hidden">
            {/* Mobile lofted cricket ball trajectory synced to 6s timeline */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ x: -95, y: 140, scale: 0.45, opacity: 0 }}
                animate={{
                  x: [-95, -95, -30, 0],
                  y: [140, 140, -55, 0],
                  scale: [0.45, 0.45, 0.75, 0.1],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3.3,
                  times: [0, 0.25, 0.7, 1],
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute z-20 h-9 w-9 rounded-full bg-gradient-to-br from-[#d63031] to-[#6d0912] shadow-[0_0_24px_#ff9f43]"
              />
            )}

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, scale: 0.72, clipPath: 'circle(0% at 50% 45%)' }
              }
              animate={{
                opacity: 1,
                scale: 1,
                clipPath: 'circle(95% at 50% 50%)',
              }}
              transition={{ duration: 1.75, delay: reducedMotion ? 0 : 3.15, ease: EASE_CINEMA }}
              className="relative w-full"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,159,67,0.34)_0%,rgba(45,212,191,0.22)_52%,transparent_74%)] blur-2xl"
              />
              <img
                src={imgSrc}
                alt="Portrait of P B Balaji wearing a black suit and tie"
                onError={() => {
                  if (imgSrc !== PORTFOLIO_DATA.identity.portraitFallback) {
                    setImgSrc(PORTFOLIO_DATA.identity.portraitFallback);
                  }
                }}
                className="h-auto w-full rounded-2xl object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          </div>
          <span className="sr-only">
            Portrait of P B Balaji in a black suit and tie lit with teal and amber rim lighting.
          </span>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.button
        type="button"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 5.5 }}
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 right-6 hidden items-center gap-2 font-mono text-xs tracking-[0.26em] text-[#98b1bc] uppercase transition hover:text-[#ffb36b] sm:inline-flex lg:right-14"
      >
        <span>Scroll Reel</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#ff9f43]" />
      </motion.button>
    </section>
  );
}
