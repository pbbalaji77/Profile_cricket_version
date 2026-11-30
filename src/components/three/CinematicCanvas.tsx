import { Component, ReactNode, Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { DeviceTier } from '../../hooks/useDeviceTier';
import { CameraRig } from './CameraRig';
import { HeroPortrait3D } from './HeroPortrait3D';
import { GodRays } from './GodRays';
import { DustParticles } from './DustParticles';
import { SkillConstellation3D } from './SkillConstellation3D';
import { SectionCricketEffects } from './SectionCricketEffects';
import { PostEffects } from './PostEffects';

interface CinematicCanvasProps {
  tier: DeviceTier;
  reducedMotion: boolean;
  activeSceneId: string;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_72%_38%,rgba(255,159,67,0.18),transparent_46%),radial-gradient(circle_at_24%_28%,rgba(45,212,191,0.18),transparent_52%),#020b0f]"
        />
      );
    }
    return this.props.children;
  }
}

export function CinematicCanvas({
  tier,
  reducedMotion,
  activeSceneId,
}: CinematicCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <CanvasErrorBoundary>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <Canvas
          dpr={tier.dpr}
          camera={{ position: [0, 0.35, 6.2], fov: 42, near: 0.1, far: 90 }}
          gl={{
            antialias: !tier.isMobile,
            powerPreference: 'high-performance',
            alpha: false,
          }}
        >
          <color attach="background" args={['#020b0f']} />
          <fog attach="fog" args={['#020b0f', 16, 48]} />

          {/* Balanced Teal & Orange Lighting Rig (for 3D orbital meshes) */}
          <ambientLight intensity={0.45} color="#09242f" />
          <spotLight
            position={[-6, 3, -2]}
            angle={0.55}
            penumbra={0.9}
            intensity={18}
            decay={1.4}
            color="#2dd4bf"
          />
          <spotLight
            position={[5.5, 3.5, 4]}
            angle={0.5}
            penumbra={0.85}
            intensity={20}
            decay={1.4}
            color="#ff9f43"
          />
          <pointLight position={[0, 1.2, -8]} intensity={10} color="#ffb36b" />

          <CameraRig
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />

          <Suspense fallback={null}>
            <HeroPortrait3D
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
            <GodRays reducedMotion={reducedMotion} />
            <DustParticles
              count={tier.particleCount}
              reducedMotion={reducedMotion}
            />
            <SkillConstellation3D
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
            <SectionCricketEffects
              activeSceneId={activeSceneId}
              reducedMotion={reducedMotion}
            />
            {tier.enablePostprocessing && !reducedMotion && <PostEffects />}
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
