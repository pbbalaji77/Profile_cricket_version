import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useGripTexture, useWillowWoodTexture } from './RealCricketEquipment';

export function useStadiumTurfTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0c3b22';
      ctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 16; i++) {
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(26, 98, 56, 0.45)' : 'rgba(6, 36, 20, 0.35)';
        ctx.fillRect(0, i * 32, 512, 32);
      }

      ctx.strokeStyle = 'rgba(232, 240, 236, 0.38)';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.ellipse(256, 256, 150, 175, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255, 179, 107, 0.72)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(256, 256, 236, 236, 0, 0, Math.PI * 2);
      ctx.stroke();

      const rad = ctx.createRadialGradient(256, 256, 155, 256, 256, 256);
      rad.addColorStop(0, 'rgba(2, 11, 15, 0)');
      rad.addColorStop(0.85, 'rgba(2, 11, 15, 0.16)');
      rad.addColorStop(1, 'rgba(2, 11, 15, 0.65)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, 512, 512);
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

export function usePitchClayTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 256, 0);
      grad.addColorStop(0, '#8d734b');
      grad.addColorStop(0.2, '#b69868');
      grad.addColorStop(0.5, '#c2a675');
      grad.addColorStop(0.8, '#b69868');
      grad.addColorStop(1, '#8d734b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 512);

      ctx.fillStyle = 'rgba(92, 68, 38, 0.24)';
      ctx.beginPath();
      ctx.ellipse(158, 130, 22, 38, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(98, 382, 22, 38, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(245, 248, 250, 0.92)';
      ctx.lineWidth = 4;

      ctx.beginPath();
      ctx.moveTo(22, 46);
      ctx.lineTo(234, 46);
      ctx.moveTo(10, 72);
      ctx.lineTo(246, 72);
      ctx.moveTo(46, 30);
      ctx.lineTo(46, 72);
      ctx.moveTo(210, 30);
      ctx.lineTo(210, 72);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(22, 466);
      ctx.lineTo(234, 466);
      ctx.moveTo(10, 440);
      ctx.lineTo(246, 440);
      ctx.moveTo(46, 440);
      ctx.lineTo(46, 482);
      ctx.moveTo(210, 440);
      ctx.lineTo(210, 482);
      ctx.stroke();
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

function useCricketKitTextures() {
  const jerseyTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#f4f7f8');
      grad.addColorStop(0.6, '#e5ecef');
      grad.addColorStop(1, '#d3dde2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = 'rgba(130, 150, 165, 0.16)';
      ctx.lineWidth = 2;
      for (let y = 18; y < 256; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.quadraticCurveTo(128, y + 6, 256, y - 3);
        ctx.stroke();
      }

      ctx.fillStyle = '#0d3b4c';
      ctx.fillRect(0, 0, 22, 256);
      ctx.fillRect(234, 0, 22, 256);
      ctx.fillStyle = '#d9822b';
      ctx.fillRect(22, 0, 5, 256);
      ctx.fillRect(229, 0, 5, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const padTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#edf2f5';
      ctx.fillRect(0, 0, 128, 256);
      ctx.strokeStyle = 'rgba(140, 158, 168, 0.45)';
      ctx.lineWidth = 2;
      for (let x = 18; x < 120; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 256);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(160, 175, 184, 0.35)';
      ctx.fillRect(0, 32, 128, 34);
      ctx.fillStyle = '#183642';
      ctx.fillRect(0, 96, 128, 10);
      ctx.fillRect(0, 176, 128, 10);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      jerseyTex.dispose();
      padTex.dispose();
    };
  }, [jerseyTex, padTex]);

  return { jerseyTex, padTex };
}

function StumpsSet({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {[-0.075, 0, 0.075].map((x, idx) => (
        <mesh key={idx} position={[x, 0.22, 0]}>
          <cylinderGeometry args={[0.013, 0.014, 0.44, 10]} />
          <meshStandardMaterial color="#e2c288" roughness={0.45} transparent fog={false} />
        </mesh>
      ))}
      {[-0.037, 0.037].map((x, idx) => (
        <mesh key={idx} position={[x, 0.448, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.068, 8]} />
          <meshStandardMaterial color="#f0d9ab" roughness={0.4} transparent fog={false} />
        </mesh>
      ))}
    </group>
  );
}

interface FielderPlacement {
  pos: [number, number, number];
  rotY: number;
  crouch: number;
  isKeeper?: boolean;
}

const FIELDERS: readonly FielderPlacement[] = [
  // Wicketkeeper crouched behind striker's stumps
  { pos: [0.04, 0, 2.95], rotY: Math.PI, crouch: 0.45, isKeeper: true },
  // First Slip
  { pos: [-0.72, 0, 2.75], rotY: Math.PI - 0.18, crouch: 0.35 },
  // Cover
  { pos: [-2.6, 0, 0.45], rotY: Math.PI / 2 - 0.25, crouch: 0.16 },
  // Mid-off
  { pos: [-1.75, 0, -1.7], rotY: 0.45, crouch: 0.15 },
  // Mid-on
  { pos: [1.85, 0, -1.55], rotY: -0.45, crouch: 0.15 },
  // Deep Square Leg
  { pos: [3.65, 0, 1.45], rotY: -Math.PI / 2 + 0.18, crouch: 0.12 },
  // Long-on boundary rider
  { pos: [2.4, 0, -4.15], rotY: -0.35, crouch: 0.1 },
];

interface CrowdSeed {
  x: number;
  y: number;
  z: number;
  rotY: number;
  phase: number;
  scale: number;
  colorHex: string;
}

const CROWD_COLORS = [
  '#eef4f6',
  '#ff9f43',
  '#2dd4bf',
  '#0d3b4c',
  '#c84b31',
  '#98b1bc',
  '#ffb36b',
];

export interface CricketMatchStageHandle {
  updateFrame: (bowlerPhase: number, batsmanSwing: number, opacity: number) => void;
  localToWorld: (vec: THREE.Vector3) => void;
}

export const CricketMatchStage = forwardRef<CricketMatchStageHandle>(
  function CricketMatchStage(_props, ref) {
    const rootRef = useRef<THREE.Group>(null);

    // Articulated Bowler Refs
    const bowlerRef = useRef<THREE.Group>(null);
    const bowlerHipLRef = useRef<THREE.Group>(null);
    const bowlerKneeLRef = useRef<THREE.Group>(null);
    const bowlerHipRRef = useRef<THREE.Group>(null);
    const bowlerKneeRRef = useRef<THREE.Group>(null);
    const bowlerTorsoRef = useRef<THREE.Group>(null);
    const bowlerArmRRef = useRef<THREE.Group>(null);
    const bowlerElbowRRef = useRef<THREE.Group>(null);
    const bowlerArmLRef = useRef<THREE.Group>(null);

    // Articulated Batsman Refs
    const batsmanGroupRef = useRef<THREE.Group>(null);
    const batsmanFrontHipRef = useRef<THREE.Group>(null);
    const batsmanFrontKneeRef = useRef<THREE.Group>(null);
    const batsmanBackHipRef = useRef<THREE.Group>(null);
    const batsmanTorsoRef = useRef<THREE.Group>(null);
    const batsmanArmRRef = useRef<THREE.Group>(null);
    const batsmanElbowRRef = useRef<THREE.Group>(null);
    const batsmanArmLRef = useRef<THREE.Group>(null);

    // Fielder Arm Refs for watching/reacting to the six
    const fielderArmRefs = useRef<(THREE.Group | null)[]>([]);

    // Instanced Stadium Audience
    const crowdBodyRef = useRef<THREE.InstancedMesh>(null);
    const crowdHeadRef = useRef<THREE.InstancedMesh>(null);
    const crowdDummy = useMemo(() => new THREE.Object3D(), []);

    const crowdSeeds = useMemo<CrowdSeed[]>(() => {
      const seeds: CrowdSeed[] = [];
      const tiers = [
        { radius: 7.55, y: 0.36, count: 160 },
        { radius: 8.35, y: 0.78, count: 190 },
        { radius: 9.2, y: 1.24, count: 220 },
      ];
      let idx = 0;
      for (const tier of tiers) {
        for (let i = 0; i < tier.count; i++) {
          const angle = (i / tier.count) * Math.PI * 2 + (idx % 5) * 0.012;
          const rJitter = tier.radius + ((idx * 17) % 10 - 5) * 0.025;
          const x = Math.cos(angle) * rJitter;
          const z = Math.sin(angle) * rJitter;
          seeds.push({
            x,
            y: tier.y,
            z,
            rotY: Math.atan2(-x, -z),
            phase: (idx * 0.618) % (Math.PI * 2),
            scale: 0.88 + ((idx * 13) % 7) * 0.04,
            colorHex: CROWD_COLORS[idx % CROWD_COLORS.length],
          });
          idx++;
        }
      }
      return seeds;
    }, []);

    useEffect(() => {
      if (!crowdBodyRef.current || !crowdHeadRef.current) return;
      const tmpColor = new THREE.Color();
      const skinColor = new THREE.Color('#b68663');
      for (let i = 0; i < crowdSeeds.length; i++) {
        const s = crowdSeeds[i];
        tmpColor.set(s.colorHex);
        crowdBodyRef.current.setColorAt(i, tmpColor);
        crowdHeadRef.current.setColorAt(i, skinColor);

        crowdDummy.position.set(s.x, s.y + 0.14 * s.scale, s.z);
        crowdDummy.rotation.set(0, s.rotY, 0);
        crowdDummy.scale.setScalar(s.scale);
        crowdDummy.updateMatrix();
        crowdBodyRef.current.setMatrixAt(i, crowdDummy.matrix);

        crowdDummy.position.set(s.x, s.y + 0.34 * s.scale, s.z);
        crowdDummy.updateMatrix();
        crowdHeadRef.current.setMatrixAt(i, crowdDummy.matrix);
      }
      crowdBodyRef.current.instanceMatrix.needsUpdate = true;
      crowdHeadRef.current.instanceMatrix.needsUpdate = true;
      if (crowdBodyRef.current.instanceColor) {
        crowdBodyRef.current.instanceColor.needsUpdate = true;
      }
      if (crowdHeadRef.current.instanceColor) {
        crowdHeadRef.current.instanceColor.needsUpdate = true;
      }
    }, [crowdSeeds, crowdDummy]);

    const turfTex = useStadiumTurfTexture();
    const pitchTex = usePitchClayTexture();
    const woodTex = useWillowWoodTexture();
    const gripTex = useGripTexture();
    const { jerseyTex, padTex } = useCricketKitTextures();

    useImperativeHandle(ref, () => ({
      updateFrame(bowlerPhase: number, batsmanSwing: number, opacity: number) {
        if (!rootRef.current) return;

        // 1. Bowler Run-up & Over-Arm Delivery
        if (bowlerRef.current) {
          bowlerRef.current.position.z = THREE.MathUtils.lerp(-3.4, -2.25, bowlerPhase);
          const jump =
            bowlerPhase > 0.72 && bowlerPhase < 0.94
              ? Math.sin(((bowlerPhase - 0.72) / 0.22) * Math.PI) * 0.08
              : 0;
          bowlerRef.current.position.y = jump;
        }

        const stride = Math.sin(bowlerPhase * Math.PI * 5) * 0.55;
        if (bowlerHipLRef.current) bowlerHipLRef.current.rotation.x = stride;
        if (bowlerKneeLRef.current) {
          bowlerKneeLRef.current.rotation.x = Math.max(0, -stride * 0.85);
        }
        if (bowlerHipRRef.current) bowlerHipRRef.current.rotation.x = -stride;
        if (bowlerKneeRRef.current) {
          bowlerKneeRRef.current.rotation.x = Math.max(0, stride * 0.85);
        }

        if (bowlerTorsoRef.current) {
          bowlerTorsoRef.current.rotation.x = THREE.MathUtils.lerp(0.16, 0.32, bowlerPhase);
          bowlerTorsoRef.current.rotation.y = Math.sin(bowlerPhase * Math.PI) * -0.45;
        }

        const armSwing =
          bowlerPhase < 0.6
            ? Math.sin(bowlerPhase * Math.PI * 5) * 0.4
            : THREE.MathUtils.lerp(-1.1, 3.35, (bowlerPhase - 0.6) / 0.4);
        if (bowlerArmRRef.current) bowlerArmRRef.current.rotation.x = armSwing;
        if (bowlerElbowRRef.current) {
          bowlerElbowRRef.current.rotation.x = bowlerPhase < 0.6 ? -0.9 : -0.1;
        }
        if (bowlerArmLRef.current) {
          bowlerArmLRef.current.rotation.x =
            bowlerPhase < 0.6
              ? -Math.sin(bowlerPhase * Math.PI * 5) * 0.4
              : THREE.MathUtils.lerp(0.95, -0.5, (bowlerPhase - 0.6) / 0.4);
        }

        // 2. Batsman Stride & Lofted Six Swing
        const strideP = THREE.MathUtils.clamp(batsmanSwing / 0.4, 0, 1);
        const swingP = THREE.MathUtils.clamp((batsmanSwing - 0.2) / 0.8, 0, 1);

        if (batsmanGroupRef.current) {
          batsmanGroupRef.current.position.z = THREE.MathUtils.lerp(2.02, 1.88, strideP);
        }
        if (batsmanFrontHipRef.current) {
          batsmanFrontHipRef.current.rotation.x = THREE.MathUtils.lerp(0.18, 0.48, strideP);
        }
        if (batsmanFrontKneeRef.current) {
          batsmanFrontKneeRef.current.rotation.x = THREE.MathUtils.lerp(-0.22, -0.52, strideP);
        }
        if (batsmanBackHipRef.current) {
          batsmanBackHipRef.current.rotation.x = THREE.MathUtils.lerp(-0.15, -0.35, strideP);
        }

        if (batsmanTorsoRef.current) {
          const lean =
            batsmanSwing < 0.35
              ? THREE.MathUtils.lerp(0.24, 0.32, batsmanSwing / 0.35)
              : THREE.MathUtils.lerp(0.32, -0.16, (batsmanSwing - 0.35) / 0.65);
          batsmanTorsoRef.current.rotation.x = lean;
          batsmanTorsoRef.current.rotation.y = THREE.MathUtils.lerp(-0.32, 0.48, swingP);
        }

        const batPitch =
          batsmanSwing < 0.35
            ? THREE.MathUtils.lerp(-0.45, 0.35, batsmanSwing / 0.35)
            : THREE.MathUtils.lerp(0.35, -1.75, (batsmanSwing - 0.35) / 0.65);
        if (batsmanArmRRef.current) batsmanArmRRef.current.rotation.x = batPitch;
        if (batsmanElbowRRef.current) {
          batsmanElbowRRef.current.rotation.x = batsmanSwing < 0.35 ? -0.65 : -0.22;
        }
        if (batsmanArmLRef.current) {
          batsmanArmLRef.current.rotation.x = batPitch * 0.92;
        }

        // 3. Fielders watch the ball & raise arm/look skyward on the Six
        const watchSix = THREE.MathUtils.clamp((batsmanSwing - 0.38) / 0.45, 0, 1);
        for (let i = 0; i < fielderArmRefs.current.length; i++) {
          const arm = fielderArmRefs.current[i];
          if (arm) {
            arm.rotation.x = THREE.MathUtils.lerp(0.2, -1.45, watchSix);
          }
        }

        // 4. Audience stands & cheers in wave when ball is hit for SIX
        if (crowdBodyRef.current && crowdHeadRef.current && watchSix > 0.01) {
          for (let i = 0; i < crowdSeeds.length; i++) {
            const s = crowdSeeds[i];
            const cheer =
              Math.abs(Math.sin(watchSix * Math.PI * 3 + s.phase)) * 0.14 * watchSix;
            crowdDummy.position.set(s.x, s.y + 0.14 * s.scale + cheer, s.z);
            crowdDummy.rotation.set(0, s.rotY, 0);
            crowdDummy.scale.setScalar(s.scale);
            crowdDummy.updateMatrix();
            crowdBodyRef.current.setMatrixAt(i, crowdDummy.matrix);

            crowdDummy.position.set(s.x, s.y + 0.34 * s.scale + cheer, s.z);
            crowdDummy.updateMatrix();
            crowdHeadRef.current.setMatrixAt(i, crowdDummy.matrix);
          }
          crowdBodyRef.current.instanceMatrix.needsUpdate = true;
          crowdHeadRef.current.instanceMatrix.needsUpdate = true;
        }

        // 5. Apply opacity uniformly
        rootRef.current.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.material) {
            const mat = mesh.material as THREE.Material & {
              opacity: number;
              userData: { baseOpacity?: number };
            };
            const base = mat.userData.baseOpacity ?? 1;
            mat.opacity = opacity * base;
          }
        });
      },
      localToWorld(vec: THREE.Vector3) {
        if (rootRef.current) {
          rootRef.current.localToWorld(vec);
        }
      },
    }));

    return (
      <group ref={rootRef}>
        {/* Stadium Outfield Grass */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <circleGeometry args={[7.25, 48]} />
          <meshStandardMaterial
            map={turfTex}
            roughness={0.85}
            metalness={0.02}
            transparent
            fog={false}
          />
        </mesh>

        {/* 22-Yard Pitch Strip */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]}>
          <planeGeometry args={[1.18, 5.2]} />
          <meshStandardMaterial
            map={pitchTex}
            roughness={0.9}
            metalness={0.02}
            transparent
            fog={false}
          />
        </mesh>

        {/* Striker's Stumps & Non-Striker's Stumps */}
        <StumpsSet position={[0, 0, 2.28]} />
        <StumpsSet position={[0, 0, -2.28]} />

        {/* === STADIUM BOWL TIERS & PERIMETER === */}
        {/* Perimeter LED Boundary Cushion */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <ringGeometry args={[7.18, 7.36, 64]} />
          <meshBasicMaterial
            color="#0b3b4c"
            transparent
            userData={{ baseOpacity: 0.9 }}
            fog={false}
          />
        </mesh>

        {/* 3 Stepped Circular Stadium Seating Tiers */}
        {[
          { inner: 7.36, outer: 8.15, y: 0.28 },
          { inner: 8.12, outer: 8.95, y: 0.72 },
          { inner: 8.92, outer: 9.85, y: 1.18 },
        ].map((tier, idx) => (
          <mesh
            key={idx}
            position={[0, tier.y, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry
              args={[tier.outer, tier.inner, 0.42, 48, 1, true]}
            />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#091f2a' : '#06151d'}
              roughness={0.9}
              side={THREE.DoubleSide}
              transparent
              userData={{ baseOpacity: 0.88 }}
              fog={false}
            />
          </mesh>
        ))}

        {/* === INSTANCED STADIUM AUDIENCE (570 Spectators in 2 Draw Calls) === */}
        <instancedMesh
          ref={crowdBodyRef}
          args={[undefined, undefined, crowdSeeds.length]}
        >
          <capsuleGeometry args={[0.09, 0.14, 4, 6]} />
          <meshStandardMaterial
            roughness={0.75}
            transparent
            userData={{ baseOpacity: 0.92 }}
            fog={false}
          />
        </instancedMesh>
        <instancedMesh
          ref={crowdHeadRef}
          args={[undefined, undefined, crowdSeeds.length]}
        >
          <sphereGeometry args={[0.068, 8, 8]} />
          <meshStandardMaterial
            roughness={0.65}
            transparent
            userData={{ baseOpacity: 0.92 }}
            fog={false}
          />
        </instancedMesh>

        {/* 4 Stadium Floodlight Towers around the Ground */}
        {[
          [-6.4, -7.2],
          [6.4, -7.2],
          [-7.6, 5.4],
          [7.6, 5.4],
        ].map(([tx, tz], idx) => (
          <group key={idx} position={[tx, 0, tz]} rotation={[0, Math.atan2(-tx, -tz), 0]}>
            <mesh position={[0, 2.3, 0]}>
              <cylinderGeometry args={[0.05, 0.08, 4.6, 8]} />
              <meshStandardMaterial
                color="#1b2b34"
                roughness={0.7}
                transparent
                userData={{ baseOpacity: 0.8 }}
                fog={false}
              />
            </mesh>
            <mesh position={[0, 4.65, 0.06]}>
              <boxGeometry args={[1.05, 0.34, 0.08]} />
              <meshBasicMaterial
                color="#ffe7c7"
                transparent
                userData={{ baseOpacity: 0.8 }}
                fog={false}
              />
            </mesh>
          </group>
        ))}

        {/* === WICKETKEEPER & 6 FIELDERS AROUND THE GROUND === */}
        {FIELDERS.map((f, idx) => (
          <group
            key={idx}
            position={f.pos}
            rotation={[0, f.rotY, 0]}
          >
            {/* Legs */}
            <mesh position={[-0.075, 0.27, 0]} rotation={[f.crouch * 0.5, 0, 0]}>
              <cylinderGeometry args={[0.048, 0.036, 0.52, 8]} />
              <meshStandardMaterial
                color={f.isKeeper ? '#e6eef2' : '#d8e1e6'}
                roughness={0.68}
                transparent
                fog={false}
              />
            </mesh>
            <mesh position={[0.075, 0.27, 0]} rotation={[f.crouch * 0.5, 0, 0]}>
              <cylinderGeometry args={[0.048, 0.036, 0.52, 8]} />
              <meshStandardMaterial
                color={f.isKeeper ? '#e6eef2' : '#dfe7ec'}
                roughness={0.68}
                transparent
                fog={false}
              />
            </mesh>

            {/* Torso leaning in ready fielding crouch */}
            <group position={[0, 0.54 - f.crouch * 0.14, 0]} rotation={[f.crouch, 0, 0]}>
              <mesh position={[0, 0.17, 0]}>
                <cylinderGeometry args={[0.115, 0.092, 0.32, 10]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>
              <mesh position={[0, 0.41, 0.02]}>
                <sphereGeometry args={[0.074, 10, 10]} />
                <meshStandardMaterial
                  color={f.isKeeper ? '#0a2f3d' : '#b98a67'}
                  roughness={0.55}
                  transparent
                  fog={false}
                />
              </mesh>
              {!f.isKeeper && (
                <mesh position={[0, 0.44, -0.01]} scale={[1.02, 0.85, 1.04]}>
                  <sphereGeometry args={[0.074, 10, 10]} />
                  <meshStandardMaterial color="#181c20" roughness={0.8} transparent fog={false} />
                </mesh>
              )}

              {/* Left ready arm */}
              <mesh position={[-0.13, 0.2, 0.06]} rotation={[0.45, 0, 0.15]}>
                <cylinderGeometry args={[0.032, 0.026, 0.32, 8]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>

              {/* Right watching/signaling arm */}
              <group
                ref={(el) => {
                  fielderArmRefs.current[idx] = el;
                }}
                position={[0.13, 0.28, 0.02]}
              >
                <mesh position={[0, -0.14, 0.04]} rotation={[0.35, 0, -0.1]}>
                  <cylinderGeometry args={[0.032, 0.026, 0.32, 8]} />
                  <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
                </mesh>
                {f.isKeeper && (
                  <mesh position={[0, -0.3, 0.08]}>
                    <boxGeometry args={[0.065, 0.08, 0.06]} />
                    <meshStandardMaterial color="#0d3b4c" roughness={0.5} transparent fog={false} />
                  </mesh>
                )}
              </group>
            </group>
          </group>
        ))}

        {/* === REALISTIC ARTICULATED BATSMAN (In front of Striker's Stumps) === */}
        <group ref={batsmanGroupRef} position={[0.16, 0, 2.02]} rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.105, 0.115, 0.14, 12]} />
            <meshStandardMaterial map={jerseyTex} roughness={0.68} transparent fog={false} />
          </mesh>

          <group ref={batsmanFrontHipRef} position={[-0.085, 0.54, 0]}>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.056, 0.048, 0.28, 10]} />
              <meshStandardMaterial color="#e3eaee" roughness={0.7} transparent fog={false} />
            </mesh>
            <group ref={batsmanFrontKneeRef} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.13, 0.015]}>
                <cylinderGeometry args={[0.056, 0.044, 0.3, 12]} />
                <meshStandardMaterial map={padTex} roughness={0.58} transparent fog={false} />
              </mesh>
              <mesh position={[0, -0.27, 0.04]}>
                <boxGeometry args={[0.07, 0.05, 0.14]} />
                <meshStandardMaterial color="#f2f6f8" roughness={0.5} transparent fog={false} />
              </mesh>
            </group>
          </group>

          <group ref={batsmanBackHipRef} position={[0.085, 0.54, 0]}>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.056, 0.048, 0.28, 10]} />
              <meshStandardMaterial color="#d8e1e6" roughness={0.7} transparent fog={false} />
            </mesh>
            <group position={[0, -0.28, 0]} rotation={[-0.14, 0, 0]}>
              <mesh position={[0, -0.13, 0.015]}>
                <cylinderGeometry args={[0.056, 0.044, 0.3, 12]} />
                <meshStandardMaterial map={padTex} roughness={0.58} transparent fog={false} />
              </mesh>
              <mesh position={[0, -0.27, 0.04]}>
                <boxGeometry args={[0.07, 0.05, 0.14]} />
                <meshStandardMaterial color="#e8eef1" roughness={0.5} transparent fog={false} />
              </mesh>
            </group>
          </group>

          <group ref={batsmanTorsoRef} position={[0, 0.6, 0]}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.135, 0.105, 0.34, 14]} />
              <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
            </mesh>
            <mesh position={[0, 0.33, 0]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.055, 0.2, 6, 10]} />
              <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
            </mesh>
            <mesh position={[0, 0.39, 0.01]}>
              <cylinderGeometry args={[0.042, 0.048, 0.09, 10]} />
              <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
            </mesh>

            <group position={[0, 0.49, 0.02]}>
              <mesh position={[0, -0.01, 0.01]}>
                <sphereGeometry args={[0.078, 14, 14]} />
                <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
              </mesh>
              <mesh position={[0, 0.02, -0.01]} scale={[1.08, 1.05, 1.15]}>
                <sphereGeometry args={[0.088, 16, 16]} />
                <meshStandardMaterial
                  color="#0a2f3d"
                  roughness={0.32}
                  metalness={0.28}
                  transparent
                  fog={false}
                />
              </mesh>
              <mesh position={[0, 0.03, 0.092]} rotation={[0.25, 0, 0]}>
                <boxGeometry args={[0.13, 0.016, 0.07]} />
                <meshStandardMaterial color="#0d3b4c" roughness={0.35} transparent fog={false} />
              </mesh>
              {[-0.012, -0.032, -0.052].map((gy, i) => (
                <mesh key={i} position={[0, gy, 0.092]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.004, 0.004, 0.115, 6]} />
                  <meshStandardMaterial
                    color="#c8d3d8"
                    metalness={0.8}
                    roughness={0.25}
                    transparent
                    fog={false}
                  />
                </mesh>
              ))}
            </group>

            <group ref={batsmanArmRRef} position={[0.145, 0.31, 0.02]}>
              <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[0.038, 0.034, 0.2, 10]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>
              <group ref={batsmanElbowRRef} position={[0, -0.2, 0]}>
                <mesh position={[0, -0.09, 0.04]} rotation={[0.45, 0, 0]}>
                  <cylinderGeometry args={[0.032, 0.028, 0.18, 10]} />
                  <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
                </mesh>
                <mesh position={[-0.02, -0.17, 0.09]}>
                  <boxGeometry args={[0.06, 0.075, 0.065]} />
                  <meshStandardMaterial color="#edf2f5" roughness={0.5} transparent fog={false} />
                </mesh>

                <group position={[-0.03, -0.18, 0.12]} rotation={[0.55, 0, 0.12]} scale={0.54}>
                  <mesh position={[0, -0.25, 0]}>
                    <cylinderGeometry args={[0.036, 0.04, 0.52, 12]} />
                    <meshStandardMaterial map={gripTex} roughness={0.78} transparent fog={false} />
                  </mesh>
                  <mesh position={[0, -1.12, 0]}>
                    <boxGeometry args={[0.24, 1.08, 0.072]} />
                    <meshStandardMaterial map={woodTex} roughness={0.38} transparent fog={false} />
                  </mesh>
                </group>
              </group>
            </group>

            <group ref={batsmanArmLRef} position={[-0.145, 0.31, 0.02]}>
              <mesh position={[0.03, -0.1, 0.04]} rotation={[0.3, 0, -0.25]}>
                <cylinderGeometry args={[0.038, 0.034, 0.2, 10]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>
              <mesh position={[0.08, -0.21, 0.1]} rotation={[0.65, 0, -0.4]}>
                <cylinderGeometry args={[0.032, 0.028, 0.19, 10]} />
                <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
              </mesh>
              <mesh position={[0.11, -0.29, 0.16]}>
                <boxGeometry args={[0.06, 0.075, 0.065]} />
                <meshStandardMaterial color="#edf2f5" roughness={0.5} transparent fog={false} />
              </mesh>
            </group>
          </group>
        </group>

        {/* === REALISTIC ARTICULATED BOWLER (At the Non-Striker's End) === */}
        <group ref={bowlerRef} position={[-0.12, 0, -3.4]}>
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.1, 0.11, 0.13, 12]} />
            <meshStandardMaterial map={jerseyTex} roughness={0.68} transparent fog={false} />
          </mesh>

          <group ref={bowlerHipLRef} position={[-0.078, 0.54, 0]}>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.052, 0.044, 0.28, 10]} />
              <meshStandardMaterial color="#dce4e8" roughness={0.68} transparent fog={false} />
            </mesh>
            <group ref={bowlerKneeLRef} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.13, 0]}>
                <cylinderGeometry args={[0.042, 0.034, 0.27, 10]} />
                <meshStandardMaterial color="#d2dce1" roughness={0.68} transparent fog={false} />
              </mesh>
              <mesh position={[0, -0.26, 0.035]}>
                <boxGeometry args={[0.068, 0.048, 0.13]} />
                <meshStandardMaterial color="#f2f6f8" roughness={0.5} transparent fog={false} />
              </mesh>
            </group>
          </group>

          <group ref={bowlerHipRRef} position={[0.078, 0.54, 0]}>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.052, 0.044, 0.28, 10]} />
              <meshStandardMaterial color="#e3eaee" roughness={0.68} transparent fog={false} />
            </mesh>
            <group ref={bowlerKneeRRef} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.13, 0]}>
                <cylinderGeometry args={[0.042, 0.034, 0.27, 10]} />
                <meshStandardMaterial color="#dce4e8" roughness={0.68} transparent fog={false} />
              </mesh>
              <mesh position={[0, -0.26, 0.035]}>
                <boxGeometry args={[0.068, 0.048, 0.13]} />
                <meshStandardMaterial color="#f2f6f8" roughness={0.5} transparent fog={false} />
              </mesh>
            </group>
          </group>

          <group ref={bowlerTorsoRef} position={[0, 0.6, 0]}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.13, 0.1, 0.34, 14]} />
              <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
            </mesh>
            <mesh position={[0, 0.33, 0]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.052, 0.19, 6, 10]} />
              <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
            </mesh>
            <mesh position={[0, 0.39, 0.01]}>
              <cylinderGeometry args={[0.04, 0.046, 0.09, 10]} />
              <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
            </mesh>

            <group position={[0, 0.48, 0.02]}>
              <mesh>
                <sphereGeometry args={[0.078, 14, 14]} />
                <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
              </mesh>
              <mesh position={[0, 0.032, -0.012]} scale={[1.03, 0.85, 1.05]}>
                <sphereGeometry args={[0.078, 12, 12]} />
                <meshStandardMaterial color="#181c20" roughness={0.8} transparent fog={false} />
              </mesh>
            </group>

            <group ref={bowlerArmRRef} position={[0.145, 0.32, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <cylinderGeometry args={[0.036, 0.032, 0.21, 10]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>
              <group ref={bowlerElbowRRef} position={[0, 0.2, 0]}>
                <mesh position={[0, 0.1, 0]}>
                  <cylinderGeometry args={[0.03, 0.025, 0.2, 10]} />
                  <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
                </mesh>
                <mesh position={[0, 0.21, 0]}>
                  <sphereGeometry args={[0.032, 8, 8]} />
                  <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
                </mesh>
              </group>
            </group>

            <group ref={bowlerArmLRef} position={[-0.145, 0.32, 0]}>
              <mesh position={[0, -0.1, 0.03]} rotation={[0.35, 0, 0]}>
                <cylinderGeometry args={[0.036, 0.032, 0.21, 10]} />
                <meshStandardMaterial map={jerseyTex} roughness={0.65} transparent fog={false} />
              </mesh>
              <mesh position={[0, -0.22, 0.12]} rotation={[0.9, 0, 0]}>
                <cylinderGeometry args={[0.03, 0.025, 0.19, 10]} />
                <meshStandardMaterial color="#b98a67" roughness={0.55} transparent fog={false} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    );
  }
);
