import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GodRaysProps {
  reducedMotion: boolean;
}

const RAY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RAY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    float horiz = 1.0 - abs(vUv.x - 0.5) * 2.0;
    horiz = pow(clamp(horiz, 0.0, 1.0), 2.4);

    float vert = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
    float shimmer = 0.85 + 0.15 * sin(uTime * 0.7 + vUv.x * 6.0);

    float alpha = horiz * vert * uOpacity * shimmer;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function GodRays({ reducedMotion }: GodRaysProps) {
  const mat1 = useRef<THREE.ShaderMaterial>(null);
  const mat2 = useRef<THREE.ShaderMaterial>(null);
  const mat3 = useRef<THREE.ShaderMaterial>(null);

  const uniforms1 = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#2dd4bf') },
      uOpacity: { value: 0.14 },
    }),
    []
  );

  const uniforms2 = useMemo(
    () => ({
      uTime: { value: 1.5 },
      uColor: { value: new THREE.Color('#ff9f43') },
      uOpacity: { value: 0.15 },
    }),
    []
  );

  const uniforms3 = useMemo(
    () => ({
      uTime: { value: 3.0 },
      uColor: { value: new THREE.Color('#ffb36b') },
      uOpacity: { value: 0.1 },
    }),
    []
  );

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (mat1.current) mat1.current.uniforms.uTime.value = t;
    if (mat2.current) mat2.current.uniforms.uTime.value = t + 1.5;
    if (mat3.current) mat3.current.uniforms.uTime.value = t + 3.0;
  });

  return (
    <group position={[0.4, 1.4, -2.6]}>
      {/* Left cool teal volumetric beam */}
      <mesh position={[-2.2, 0.4, -0.5]} rotation={[0, 0, -0.38]}>
        <planeGeometry args={[3.4, 11]} />
        <shaderMaterial
          ref={mat1}
          vertexShader={RAY_VERTEX}
          fragmentShader={RAY_FRAGMENT}
          uniforms={uniforms1}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Center-right warm amber god ray */}
      <mesh position={[1.4, 0.8, -0.8]} rotation={[0, 0, 0.34]}>
        <planeGeometry args={[3.8, 12]} />
        <shaderMaterial
          ref={mat2}
          vertexShader={RAY_VERTEX}
          fragmentShader={RAY_FRAGMENT}
          uniforms={uniforms2}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Secondary soft golden shaft */}
      <mesh position={[2.8, 0.2, -1.6]} rotation={[0, 0, 0.48]}>
        <planeGeometry args={[2.4, 10]} />
        <shaderMaterial
          ref={mat3}
          vertexShader={RAY_VERTEX}
          fragmentShader={RAY_FRAGMENT}
          uniforms={uniforms3}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
