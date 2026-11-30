import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useLeatherBallTexture } from './RealCricketEquipment';
import {
  CricketMatchStage,
  CricketMatchStageHandle,
} from './CricketStadiumField';

interface HeroPortrait3DProps {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const REVEAL_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const REVEAL_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uOpacity;
  uniform vec2 uOrigin;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.04) discard;

    vec2 diff = vUv - uOrigin;
    diff.x *= 0.6667;
    float dist = length(diff);

    float maxRadius = 1.15;
    float radius = uReveal * maxRadius;
    float edgeWidth = 0.095;

    float mask = 1.0 - smoothstep(radius - edgeWidth, radius, dist);
    float ring = smoothstep(radius - edgeWidth * 1.35, radius - edgeWidth * 0.35, dist)
               * (1.0 - smoothstep(radius - edgeWidth * 0.35, radius + 0.02, dist));

    vec3 rimGlow = mix(vec3(0.176, 0.831, 0.749), vec3(1.0, 0.624, 0.263), vUv.x);
    float glowBoost = ring * (1.0 - smoothstep(0.75, 1.0, uReveal)) * 0.95;

    vec3 color = tex.rgb * 0.92 + rimGlow * glowBoost;
    float alpha = tex.a * mask * uOpacity;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

export function HeroPortrait3D({
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: HeroPortrait3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const portraitShaderRef = useRef<THREE.ShaderMaterial>(null);
  const tealRimRef = useRef<THREE.MeshBasicMaterial>(null);
  const amberRimRef = useRef<THREE.MeshBasicMaterial>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const streakMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const streakMeshRef = useRef<THREE.Mesh>(null);

  const stadiumGroupRef = useRef<THREE.Group>(null);
  const stageHandleRef = useRef<CricketMatchStageHandle>(null);
  const ballRef = useRef<THREE.Mesh>(null);
  const ballMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const entranceTimeRef = useRef<number | null>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const { size } = useThree();

  const ballTex = useLeatherBallTexture();

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    const applyTextureSettings = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    };

    loader.load(
      PORTFOLIO_DATA.identity.portraitCutout,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        setUsingFallback(false);
        setTexture(applyTextureSettings(loaded));
      },
      undefined,
      () => {
        loader.load(PORTFOLIO_DATA.identity.portraitFallback, (fallbackTex) => {
          if (!active) {
            fallbackTex.dispose();
            return;
          }
          setUsingFallback(true);
          setTexture(applyTextureSettings(fallbackTex));
        });
      }
    );

    return () => {
      active = false;
    };
  }, []);

  const haloTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
      grad.addColorStop(0, 'rgba(255, 159, 67, 0.45)');
      grad.addColorStop(0.42, 'rgba(45, 212, 191, 0.2)');
      grad.addColorStop(1, 'rgba(2, 11, 15, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const streakTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 32, 512, 32);
      grad.addColorStop(0, 'rgba(45, 212, 191, 0)');
      grad.addColorStop(0.28, 'rgba(45, 212, 191, 0.28)');
      grad.addColorStop(0.5, 'rgba(255, 179, 107, 0.72)');
      grad.addColorStop(0.72, 'rgba(45, 212, 191, 0.28)');
      grad.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 24, 512, 16);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  const deliveryLeg1 = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0.12, 1.05, -2.25),
        new THREE.Vector3(0.08, 0.55, -0.4),
        new THREE.Vector3(0.05, 0.04, 1.05)
      ),
    []
  );
  const deliveryLeg2 = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0.05, 0.04, 1.05),
        new THREE.Vector3(0.08, 0.28, 1.48),
        new THREE.Vector3(0.1, 0.42, 1.92)
      ),
    []
  );
  const sixerCurve = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0.85, -1.1, 1.38),
        new THREE.Vector3(1.35, 1.35, 1.25),
        new THREE.Vector3(1.75, 0.15, 0.35)
      ),
    []
  );

  const portraitUniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uReveal: { value: 0 },
      uOpacity: { value: 1 },
      uOrigin: { value: new THREE.Vector2(0.5, 0.56) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (portraitShaderRef.current && texture) {
      portraitShaderRef.current.uniforms.uMap.value = texture;
    }
  }, [texture]);

  useEffect(() => {
    return () => {
      haloTexture.dispose();
      streakTexture.dispose();
    };
  }, [haloTexture, streakTexture]);

  const isMobile = size.width < 1024;
  const ballPosTmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!texture) return;

    if (entranceTimeRef.current === null) {
      entranceTimeRef.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - entranceTimeRef.current;
    const scrollP = scrollProgressRef.current;
    const scrollOpacity = THREE.MathUtils.clamp(1 - scrollP * 5.2, 0.0, 1.0);

    const runupT = reducedMotion ? 1 : THREE.MathUtils.clamp(elapsed / 1.15, 0, 1);
    const pitchT = reducedMotion
      ? 1
      : THREE.MathUtils.clamp((elapsed - 1.1) / 0.95, 0, 1);
    const swingT = reducedMotion
      ? 1
      : THREE.MathUtils.clamp((elapsed - 1.6) / 0.85, 0, 1);
    const sixerT = reducedMotion
      ? 1
      : THREE.MathUtils.clamp((elapsed - 2.05) / 1.55, 0, 1);
    const sixerEased = 1 - Math.pow(1 - sixerT, 2.2);

    const morphT = reducedMotion
      ? 1
      : THREE.MathUtils.clamp((elapsed - 3.4) / 1.65, 0, 1);
    const morphEased = 1 - Math.pow(1 - morphT, 3.0);

    const stageFadeIn = THREE.MathUtils.smoothstep(elapsed, 0.0, 0.45);
    const stageFadeOut = 1 - THREE.MathUtils.smoothstep(elapsed, 4.4, 5.8);
    const activeStageOp = reducedMotion
      ? 0
      : scrollOpacity * stageFadeIn * stageFadeOut;

    if (stadiumGroupRef.current && stageHandleRef.current) {
      stadiumGroupRef.current.visible = !isMobile && activeStageOp > 0.01;
      stageHandleRef.current.updateFrame(runupT, swingT, activeStageOp);
    }

    if (ballRef.current && ballMatRef.current && stageHandleRef.current) {
      if (elapsed < 1.1) {
        ballPosTmp.set(0.12, 1.05, -2.25);
        stageHandleRef.current.localToWorld(ballPosTmp);
      } else if (elapsed < 2.05) {
        if (pitchT < 0.62) {
          deliveryLeg1.getPoint(pitchT / 0.62, ballPosTmp);
        } else {
          deliveryLeg2.getPoint((pitchT - 0.62) / 0.38, ballPosTmp);
        }
        stageHandleRef.current.localToWorld(ballPosTmp);
      } else {
        sixerCurve.getPoint(sixerEased, ballPosTmp);
      }

      ballRef.current.position.copy(ballPosTmp);
      ballRef.current.rotation.x += delta * 15;
      ballRef.current.rotation.y += delta * 8;

      const ballIn = THREE.MathUtils.smoothstep(elapsed, 0.85, 1.15);
      const ballOut = 1 - THREE.MathUtils.smoothstep(morphT, 0.08, 0.58);
      const scale = elapsed < 2.05 ? 0.075 : 0.085 + morphEased * 0.44;
      ballRef.current.scale.setScalar(scale);
      ballMatRef.current.opacity = reducedMotion
        ? 0
        : scrollOpacity * ballIn * ballOut;
      ballRef.current.visible = !isMobile && ballMatRef.current.opacity > 0.01;
    }

    if (portraitShaderRef.current) {
      portraitShaderRef.current.uniforms.uMap.value = texture;
      portraitShaderRef.current.uniforms.uReveal.value = morphEased;
      portraitShaderRef.current.uniforms.uOpacity.value = scrollOpacity;
    }

    const rimShow = THREE.MathUtils.smoothstep(morphT, 0.25, 1.0);
    const rimFlare = reducedMotion ? 0 : Math.sin(morphT * Math.PI) * 0.3;

    if (tealRimRef.current) {
      tealRimRef.current.opacity = scrollOpacity * (0.45 * rimShow + rimFlare);
    }
    if (amberRimRef.current) {
      amberRimRef.current.opacity = scrollOpacity * (0.42 * rimShow + rimFlare);
    }
    if (haloMatRef.current) {
      haloMatRef.current.opacity = scrollOpacity * (0.72 * rimShow + rimFlare * 0.5);
    }
    if (streakMatRef.current) {
      streakMatRef.current.opacity = scrollOpacity * (0.4 * rimShow + rimFlare * 0.6);
    }
    if (streakMeshRef.current) {
      streakMeshRef.current.scale.x = 0.2 + morphEased * 0.8;
    }

    if (groupRef.current) {
      const baseX = 1.75;
      const baseY = -0.25;
      const targetRotY = reducedMotion ? 0 : pointerRef.current.x * 0.12 * morphEased;
      const targetRotX = reducedMotion ? 0 : -pointerRef.current.y * 0.07 * morphEased;

      const damp = 1 - Math.exp(-delta * 6);
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX + (reducedMotion ? 0 : pointerRef.current.x * 0.12),
        damp
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + (reducedMotion ? 0 : pointerRef.current.y * 0.07),
        damp
      );
      groupRef.current.position.z = 0.35;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        damp
      );
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.86, 1.18, morphEased));
      groupRef.current.visible = !isMobile && scrollOpacity > 0.02 && morphEased > 0.01;
    }
  });

  if (!texture) return null;

  return (
    <>
      <pointLight
        position={[1.5, 2.5, 4.2]}
        intensity={6.5}
        decay={0}
        color="#fff2e0"
      />

      <group
        ref={stadiumGroupRef}
        position={[1.35, -1.55, -0.35]}
        rotation={[0.2, -0.34, 0]}
        scale={0.76}
        visible={false}
      >
        <CricketMatchStage ref={stageHandleRef} />
      </group>

      <mesh ref={ballRef} position={[1.35, -0.5, -1.5]} visible={false}>
        <sphereGeometry args={[1, 28, 28]} />
        <meshStandardMaterial
          ref={ballMatRef}
          map={ballTex}
          roughness={0.22}
          metalness={0.08}
          transparent
          opacity={0}
          fog={false}
        />
      </mesh>

      <group ref={groupRef} position={[1.75, -0.25, 0.35]} scale={1.18} visible={false}>
        <mesh position={[0, 0.3, -0.5]}>
          <planeGeometry args={[5.8, 6.4]} />
          <meshBasicMaterial
            ref={haloMatRef}
            map={haloTexture}
            transparent
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
            opacity={0}
          />
        </mesh>

        <mesh ref={streakMeshRef} position={[0, 0.15, -0.36]}>
          <planeGeometry args={[8.6, 0.44]} />
          <meshBasicMaterial
            ref={streakMatRef}
            map={streakTexture}
            transparent
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
            opacity={0}
          />
        </mesh>

        {!usingFallback && (
          <mesh position={[-0.048, 0.01, -0.09]}>
            <planeGeometry args={[3.2, 4.8]} />
            <meshBasicMaterial
              ref={tealRimRef}
              map={texture}
              color="#2dd4bf"
              transparent
              opacity={0}
              depthWrite={false}
              fog={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}

        {!usingFallback && (
          <mesh position={[0.048, 0.01, -0.08]}>
            <planeGeometry args={[3.2, 4.8]} />
            <meshBasicMaterial
              ref={amberRimRef}
              map={texture}
              color="#ff9f43"
              transparent
              opacity={0}
              depthWrite={false}
              fog={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}

        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[3.2, 4.8]} />
          <shaderMaterial
            ref={portraitShaderRef}
            vertexShader={REVEAL_VERTEX}
            fragmentShader={REVEAL_FRAGMENT}
            uniforms={portraitUniforms}
            transparent
            depthWrite={false}
          />
        </mesh>
      </group>
    </>
  );
}
