import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useLeatherBallTexture } from './RealCricketEquipment';
import {
  CricketMatchStage,
  CricketMatchStageHandle,
} from './CricketStadiumField';

interface SectionCricketEffectsProps {
  activeSceneId: string;
  reducedMotion: boolean;
}

interface StadiumSceneAngle {
  worldPos: [number, number, number];
  angleRot: [number, number, number];
  scale: number;
  sixerTarget: [number, number, number];
  duration: number;
}

const STADIUM_ANGLES: Record<string, StadiumSceneAngle> = {
  about: {
    worldPos: [2.2, -1.35, -2.5],
    angleRot: [0.18, -0.55, 0.0],
    scale: 1.05,
    sixerTarget: [-4.5, 3.6, -2.5],
    duration: 3.2,
  },
  skills: {
    worldPos: [0.0, -2.1, -7.5],
    angleRot: [0.42, 0.35, 0.0],
    scale: 1.75,
    sixerTarget: [4.2, 4.2, -1.8],
    duration: 3.3,
  },
  experience: {
    worldPos: [-2.8, -1.6, -11.5],
    angleRot: [0.16, 1.15, 0.0],
    scale: 2.3,
    sixerTarget: [4.8, 3.8, 1.5],
    duration: 3.1,
  },
  projects: {
    worldPos: [2.8, -1.7, -15.0],
    angleRot: [0.24, -1.05, 0.0],
    scale: 2.8,
    sixerTarget: [-4.6, 3.5, 1.2],
    duration: 3.0,
  },
  education: {
    worldPos: [0.0, -2.4, -18.5],
    angleRot: [0.48, -0.18, 0.0],
    scale: 3.35,
    sixerTarget: [2.4, 4.4, 3.2],
    duration: 3.3,
  },
  contact: {
    worldPos: [0.0, -2.1, -10.0],
    angleRot: [0.16, 0.14, 0.0],
    scale: 2.95,
    sixerTarget: [3.8, 4.6, -2.2],
    duration: 3.5,
  },
};

export function SectionCricketEffects({
  activeSceneId,
  reducedMotion,
}: SectionCricketEffectsProps) {
  const groupRef = useRef<THREE.Group>(null);
  const stageHandleRef = useRef<CricketMatchStageHandle>(null);
  const ballRef = useRef<THREE.Mesh>(null);
  const ballMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const shotStartTimeRef = useRef<number>(-1);
  const ballTex = useLeatherBallTexture();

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
        new THREE.Vector3(0.1, 0.42, 1.92),
        new THREE.Vector3(0.8, 3.2, 0.2),
        new THREE.Vector3(3.8, 4.2, -2.2)
      ),
    []
  );

  const tmpVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (activeSceneId === 'hero') return;
    const cfg = STADIUM_ANGLES[activeSceneId];
    if (!cfg) return;
    sixerCurve.v2.set(...cfg.sixerTarget);
    sixerCurve.v1.set(
      cfg.sixerTarget[0] * 0.42,
      Math.max(2.9, cfg.sixerTarget[1] * 0.88),
      cfg.sixerTarget[2] * 0.35
    );
    shotStartTimeRef.current = -1;
  }, [activeSceneId, sixerCurve]);

  useFrame((state, delta) => {
    if (!groupRef.current || !stageHandleRef.current) return;

    if (reducedMotion || activeSceneId === 'hero') {
      groupRef.current.visible = false;
      return;
    }

    const cfg = STADIUM_ANGLES[activeSceneId];
    if (!cfg) {
      groupRef.current.visible = false;
      return;
    }

    if (shotStartTimeRef.current < 0) {
      shotStartTimeRef.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - shotStartTimeRef.current;
    const cycleLen = cfg.duration + 2.2;
    const localT = elapsed % cycleLen;
    const p = THREE.MathUtils.clamp(localT / cfg.duration, 0, 1);

    groupRef.current.visible = true;
    groupRef.current.position.set(...cfg.worldPos);
    groupRef.current.rotation.set(...cfg.angleRot);
    groupRef.current.scale.setScalar(cfg.scale);

    const fadeIn = THREE.MathUtils.smoothstep(p, 0.0, 0.12);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.82, 1.0);
    const opacity = fadeIn * fadeOut * 0.85;

    const runup = THREE.MathUtils.clamp(p / 0.3, 0, 1);
    const pitch = THREE.MathUtils.clamp((p - 0.28) / 0.24, 0, 1);
    const swing = THREE.MathUtils.clamp((p - 0.4) / 0.25, 0, 1);
    const sixer = THREE.MathUtils.clamp((p - 0.52) / 0.48, 0, 1);
    const sixerEase = 1 - Math.pow(1 - sixer, 2.0);

    stageHandleRef.current.updateFrame(runup, swing, opacity);

    if (ballRef.current && ballMatRef.current) {
      if (p < 0.28) {
        tmpVec.set(0.12, 1.05, -2.25);
      } else if (p < 0.52) {
        if (pitch < 0.62) {
          deliveryLeg1.getPoint(pitch / 0.62, tmpVec);
        } else {
          deliveryLeg2.getPoint((pitch - 0.62) / 0.38, tmpVec);
        }
      } else {
        sixerCurve.getPoint(sixerEase, tmpVec);
      }

      ballRef.current.position.copy(tmpVec);
      ballRef.current.rotation.x += delta * 16;
      ballRef.current.rotation.y += delta * 9;
      ballMatRef.current.opacity =
        p < 0.22 ? 0 : opacity * THREE.MathUtils.smoothstep(p, 0.22, 0.3);
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      <pointLight position={[1.5, 3.8, 2.5]} intensity={6} decay={0} color="#fff1df" />
      <CricketMatchStage ref={stageHandleRef} />

      <mesh ref={ballRef} scale={0.075}>
        <sphereGeometry args={[1, 22, 22]} />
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
    </group>
  );
}
