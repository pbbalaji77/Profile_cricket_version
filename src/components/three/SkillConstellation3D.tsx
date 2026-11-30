import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SkillConstellation3DProps {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const ORBIT_NODES = [
  { pos: [-3.2, 1.3, 0.5], color: '#ff9f43', size: 0.18 },
  { pos: [-2.1, -1.4, 1.2], color: '#ff9f43', size: 0.14 },
  { pos: [2.9, 1.6, -0.4], color: '#38bdf8', size: 0.18 },
  { pos: [3.4, -0.8, 0.8], color: '#38bdf8', size: 0.15 },
  { pos: [0.2, 2.4, -1.1], color: '#ffb36b', size: 0.16 },
  { pos: [-0.8, -2.2, -0.6], color: '#2dd4bf', size: 0.16 },
  { pos: [1.6, -2.0, 1.4], color: '#2dd4bf', size: 0.13 },
] as const;

export function SkillConstellation3D({
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: SkillConstellation3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const lineGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < ORBIT_NODES.length; i++) {
      const a = ORBIT_NODES[i].pos;
      pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(a[0], a[1], a[2]));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const p = scrollProgressRef.current;
    // Show constellation only as user leaves Hero and enters About/Skills/Experience
    const visibility = THREE.MathUtils.clamp((p - 0.14) * 5.0, 0, 1);
    groupRef.current.visible = visibility > 0.02;
    groupRef.current.scale.setScalar(0.55 + visibility * 0.45);

    if (!reducedMotion && groupRef.current.visible) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerRef.current.y * 0.14,
        delta * 2.5
      );
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.16;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.12;
      groupRef.current.position.y =
        -1.0 + Math.sin(state.clock.elapsedTime * 0.6) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.0, -9.5]} visible={false}>
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0.2, 0]}>
        <torusGeometry args={[3.1, 0.012, 12, 96]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.26} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.28, -0.3, 0.5]}>
        <torusGeometry args={[2.2, 0.01, 12, 80]} />
        <meshBasicMaterial color="#ff9f43" transparent opacity={0.3} />
      </mesh>

      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#2dd4bf" transparent opacity={0.16} />
      </lineSegments>

      <mesh>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial
          color="#0a1f2b"
          emissive="#ff9f43"
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
          wireframe
        />
      </mesh>

      {ORBIT_NODES.map((node, idx) => (
        <mesh key={idx} position={[node.pos[0], node.pos[1], node.pos[2]]}>
          <octahedronGeometry args={[node.size, 0]} />
          <meshStandardMaterial
            color="#0e2a38"
            emissive={node.color}
            emissiveIntensity={0.6}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}
