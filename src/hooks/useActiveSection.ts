import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, SceneMeta } from '../data/portfolio';

export function useActiveSection(): SceneMeta {
  const [active, setActive] = useState<SceneMeta>(PORTFOLIO_DATA.scenes[0]);

  useEffect(() => {
    const sections = PORTFOLIO_DATA.scenes
      .map((scene) => ({
        scene,
        el: document.getElementById(scene.id),
      }))
      .filter((item): item is { scene: SceneMeta; el: HTMLElement } => item.el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActive(sections[sections.length - 1].scene);
        return;
      }

      const mid = window.innerHeight * 0.42;
      let current = sections[0].scene;
      for (const item of sections) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= mid) {
          current = item.scene;
        }
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return active;
}
