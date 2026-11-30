import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const batRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currX = targetX;
    let currY = targetY;
    let isInteractive = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;

      const el = e.target as HTMLElement | null;
      isInteractive = Boolean(el?.closest('a, button, input, textarea, [role="button"]'));

      if (batRef.current) {
        const rot = isInteractive ? -12 : -35;
        const scale = isInteractive ? 1.15 : 0.92;
        batRef.current.style.transform = `translate3d(${targetX + 8}px, ${targetY + 8}px, 0) rotate(${rot}deg) scale(${scale})`;
        batRef.current.style.opacity = isInteractive ? '0.95' : '0.65';
      }
    };

    const animate = () => {
      currX += (targetX - currX) * 0.14;
      currY += (targetY - currY) * 0.14;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        ref={glowRef}
        className="fixed -left-24 -top-24 h-48 w-48 rounded-full opacity-45 blur-xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,159,67,0.28) 0%, rgba(45,212,191,0.12) 45%, transparent 75%)',
        }}
      />
      {/* Thicker, Larger Cricket Bat Pointer Follower */}
      <div
        ref={batRef}
        className="fixed left-0 top-0 -ml-6 -mt-6 transition-[opacity] duration-150"
      >
        <svg
          viewBox="0 0 36 36"
          className="h-14 w-14 drop-shadow-[0_0_12px_rgba(255,159,67,0.65)]"
          fill="none"
        >
          <rect
            x="15"
            y="1.5"
            width="6"
            height="8.5"
            rx="2"
            fill="#2dd4bf"
            stroke="#020b0f"
            strokeWidth="1.4"
          />
          <path
            d="M14.5 10 L21.5 10 L24.5 13.5 L24.5 31 C24.5 33 22.5 34.5 18 34.5 C13.5 34.5 11.5 33 11.5 31 L11.5 13.5 Z"
            fill="#ff9f43"
            stroke="#020b0f"
            strokeWidth="1.5"
          />
          <line
            x1="18"
            y1="13"
            x2="18"
            y2="32"
            stroke="#020b0f"
            strokeWidth="1.8"
            strokeOpacity="0.6"
          />
        </svg>
      </div>
    </div>
  );
}
