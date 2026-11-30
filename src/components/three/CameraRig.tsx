import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CameraRigProps {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

interface CameraKeyframe {
  t: number;
  pos: readonly [number, number, number];
  look: readonly [number, number, number];
}

const KEYFRAMES: readonly CameraKeyframe[] = [
  { t: 0.0, pos: [0.0, 0.35, 6.2], look: [0.35, 0.2, 0.0] },
  { t: 0.17, pos: [-1.7, 0.55, 8.8], look: [0.0, 0.25, -2.5] },
  { t: 0.34, pos: [0.2, -0.45, 11.8], look: [0.0, -0.8, -7.5] },
  { t: 0.52, pos: [2.2, 0.2, 14.4], look: [0.0, 0.0, -11.5] },
  { t: 0.69, pos: [-1.4, -0.1, 17.2], look: [0.0, -0.1, -15.0] },
  { t: 0.85, pos: [0.0, 0.85, 20.4], look: [0.0, 0.3, -18.5] },
  { t: 1.0, pos: [0.0, 1.35, 24.5], look: [0.0, 0.25, -10.0] },
];

export function CameraRig({
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: CameraRigProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.35, 6.2));
  const targetLook = useRef(new THREE.Vector3(0.35, 0.2, 0));
  const currentLook = useRef(new THREE.Vector3(0.35, 0.2, 0));

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    const onScrollFallback = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        scrollProgressRef.current = Math.min(
          1,
          Math.max(0, window.scrollY / maxScroll)
        );
      }
    };

    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      trigger.kill();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, [scrollProgressRef]);

  useFrame((state, delta) => {
    const p = reducedMotion ? 0 : scrollProgressRef.current;

    // Sample piecewise-linear keyframe track with smoothstep easing
    let k0 = KEYFRAMES[0];
    let k1 = KEYFRAMES[KEYFRAMES.length - 1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (p >= KEYFRAMES[i].t && p <= KEYFRAMES[i + 1].t) {
        k0 = KEYFRAMES[i];
        k1 = KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, k1.t - k0.t);
    const raw = THREE.MathUtils.clamp((p - k0.t) / span, 0, 1);
    const alpha = raw * raw * (3 - 2 * raw);

    const px = THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], alpha);
    const py = THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], alpha);
    const pz = THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], alpha);

    const lx = THREE.MathUtils.lerp(k0.look[0], k1.look[0], alpha);
    const ly = THREE.MathUtils.lerp(k0.look[1], k1.look[1], alpha);
    const lz = THREE.MathUtils.lerp(k0.look[2], k1.look[2], alpha);

    const elapsed = state.clock.elapsedTime;
    const swayX = reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.06;
    const swayY = reducedMotion ? 0 : Math.cos(elapsed * 0.35) * 0.04;
    const ptrX = reducedMotion ? 0 : pointerRef.current.x * 0.28;
    const ptrY = reducedMotion ? 0 : pointerRef.current.y * 0.16;

    targetPos.current.set(px + swayX + ptrX, py + swayY + ptrY, pz);
    targetLook.current.set(lx + ptrX * 0.35, ly + ptrY * 0.25, lz);

    const damp = 1 - Math.exp(-delta * 4.5);
    camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}
