import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export function useWillowWoodTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Natural warm English Willow base
      const baseGrad = ctx.createLinearGradient(0, 0, 256, 0);
      baseGrad.addColorStop(0, '#c69f68');
      baseGrad.addColorStop(0.25, '#e2c593');
      baseGrad.addColorStop(0.5, '#ebd3a7');
      baseGrad.addColorStop(0.75, '#dfc08c');
      baseGrad.addColorStop(1, '#bd945d');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 256, 512);

      // Subtle vertical wood grain lines
      for (let i = 0; i < 42; i++) {
        const x = 6 + (i / 42) * 244;
        ctx.strokeStyle =
          i % 3 === 0 ? 'rgba(135, 92, 42, 0.22)' : 'rgba(168, 122, 64, 0.14)';
        ctx.lineWidth = 1 + (i % 2);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        for (let y = 0; y <= 512; y += 32) {
          ctx.lineTo(x + Math.sin(y * 0.02 + i) * 2.2, y);
        }
        ctx.stroke();
      }

      // Subtle sweet-spot seasoning & brand-free clean sticker band
      ctx.fillStyle = 'rgba(20, 40, 48, 0.85)';
      ctx.fillRect(18, 120, 220, 48);
      ctx.fillStyle = 'rgba(212, 148, 72, 0.85)';
      ctx.fillRect(18, 168, 220, 6);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return texture;
}

export function useGripTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#141a1f';
      ctx.fillRect(0, 0, 128, 256);
      // Chevron rubber grip bands
      ctx.strokeStyle = '#9e1c24';
      ctx.lineWidth = 5;
      for (let y = 12; y < 256; y += 22) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(64, y + 10);
        ctx.lineTo(128, y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let y = 6; y < 256; y += 11) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(128, y);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return texture;
}

export function useLeatherBallTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep polished cherry/crimson cricket ball leather
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#5a0910');
      grad.addColorStop(0.3, '#88111b');
      grad.addColorStop(0.5, '#760c15');
      grad.addColorStop(0.75, '#8f131e');
      grad.addColorStop(1, '#4c070c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      // Subtle leather grain speckles
      for (let i = 0; i < 900; i++) {
        const x = (i * 73) % 512;
        const y = (i * 137) % 256;
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(0,0,0,0.14)' : 'rgba(255,180,170,0.06)';
        ctx.fillRect(x, y, 2, 2);
      }

      // Authentic primary & outer stitched white linen seam around equator
      ctx.fillStyle = '#3d0509';
      ctx.fillRect(0, 118, 512, 20);

      ctx.fillStyle = '#f2eadc';
      for (let x = 4; x < 512; x += 12) {
        ctx.fillRect(x, 121, 7, 2.5);
        ctx.fillRect(x + 2, 126, 7, 2.5);
        ctx.fillRect(x + 2, 129.5, 7, 2.5);
        ctx.fillRect(x, 134, 7, 2.5);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return texture;
}

/**
 * 3D English Willow Cricket Bat centered near the grip top (y = 0)
 * extending downward to y = -1.75 so rotations feel like real wrist/shoulder swings.
 */
export function RealCricketBat({ opacity = 1 }: { opacity?: number }) {
  const woodTex = useWillowWoodTexture();
  const gripTex = useGripTexture();
  const transparent = opacity < 0.99;

  return (
    <group>
      {/* Rubber-gripped handle */}
      <mesh position={[0, -0.26, 0]}>
        <cylinderGeometry args={[0.036, 0.04, 0.54, 16]} />
        <meshStandardMaterial
          map={gripTex}
          roughness={0.78}
          metalness={0.05}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Handle top knob */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.045, 0.038, 0.035, 16]} />
        <meshStandardMaterial
          color="#161d24"
          roughness={0.65}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Shoulder splice */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[0.14, 0.14, 0.068]} />
        <meshStandardMaterial
          map={woodTex}
          roughness={0.42}
          metalness={0.05}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Main willow blade */}
      <mesh position={[0, -1.16, 0]}>
        <boxGeometry args={[0.24, 1.06, 0.072]} />
        <meshStandardMaterial
          map={woodTex}
          roughness={0.38}
          metalness={0.06}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Raised back spine ridge for authentic 3D profile */}
      <mesh position={[0, -1.12, -0.038]}>
        <boxGeometry args={[0.085, 0.96, 0.045]} />
        <meshStandardMaterial
          map={woodTex}
          roughness={0.38}
          metalness={0.06}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Rounded toe guard */}
      <mesh position={[0, -1.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.036, 0.036, 0.24, 12]} />
        <meshStandardMaterial
          color="#1b2229"
          roughness={0.75}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}
