import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
} from '@react-three/postprocessing';
import { Vector2 } from 'three';

const CHROMA_OFFSET = new Vector2(0.00035, 0.00035);

export function PostEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.32}
        luminanceThreshold={0.84}
        luminanceSmoothing={0.38}
        mipmapBlur
      />
      <ChromaticAberration
        offset={CHROMA_OFFSET}
        radialModulation
        modulationOffset={0.65}
      />
    </EffectComposer>
  );
}
