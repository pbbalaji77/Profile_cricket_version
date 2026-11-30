import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DustParticlesProps {
  count: number;
  reducedMotion: boolean;
}

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
  isAmber: boolean;
}

export function DustParticles({ count, reducedMotion }: DustParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<ParticleSeed[]>(() => {
    const arr: ParticleSeed[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 18,
        y: (Math.random() - 0.5) * 11,
        z: 5 - Math.random() * 32,
        speed: 0.12 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        scale: 0.014 + Math.random() * 0.032,
        isAmber: i % 3 !== 0,
      });
    }
    return arr;
  }, [count]);

  useEffect(() => {
    if (!meshRef.current) return;
    const amber = new THREE.Color('#ffb36b');
    const teal = new THREE.Color('#5eead4');
    for (let i = 0; i < count; i++) {
      const seed = seeds[i];
      meshRef.current.setColorAt(i, seed.isAmber ? amber : teal);
      dummy.position.set(seed.x, seed.y, seed.z);
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [count, seeds, dummy]);

  useFrame((state) => {
    if (reducedMotion || !meshRef.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const dx = Math.sin(t * s.speed + s.phase) * 0.28;
      const dy = Math.cos(t * s.speed * 0.8 + s.phase) * 0.22;
      dummy.position.set(s.x + dx, s.y + dy, s.z);
      dummy.scale.setScalar(s.scale * (0.85 + 0.25 * Math.sin(t * 1.4 + s.phase)));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </instancedMesh>
  );
}
