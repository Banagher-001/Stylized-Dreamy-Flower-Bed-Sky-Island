import { Color, Vector4 } from 'three';
import { createStoneMaterial } from './createStoneMaterial';
import { layoutConfig } from '../config/layout';
import { fountainConfig as config } from '../config/fountain';

/** Bound only to pool stones, never to the shared courtyard stone material. */
export function createFountainStoneMaterial(finishKind: 'rim' | 'damp' | 'shelf' = 'rim') {
  const wetDetail = finishKind === 'damp';
  const shelf = finishKind === 'shelf';
  const material = createStoneMaterial(shelf
    ? { top: config.colors.shelfTop, side: config.colors.shelfSide, shade: config.colors.shelfShade }
    : { top: config.colors.stoneTop, side: config.colors.stoneSide, shade: config.colors.stoneShade });
  material.name = shelf ? 'courtyard-pool-shelf-stone' : wetDetail ? 'courtyard-pool-damp-stone' : 'courtyard-pool-stone';
  material.customProgramCacheKey = () => `${material.name}-v4`;
  const baseCompile = material.onBeforeCompile.bind(material);
  material.onBeforeCompile = (shader, renderer) => {
    baseCompile(shader, renderer);
    const f = layoutConfig.fountain;
    Object.assign(shader.uniforms, {
      uPoolStoneOrigin: { value: new Vector4(f.position[0], f.position[2], Math.cos(f.rotationY), Math.sin(f.rotationY)) },
      uPoolStoneLevels: { value: new Vector4(f.position[1], f.waterHeight, f.baseHeight, f.innerRadius) },
      uPoolStoneWet: { value: new Color(config.colors.wetStone) }, uPoolStoneOld: { value: new Color(config.colors.weathering) },
    });
    const declarations = /* glsl */`
      uniform vec4 uPoolStoneOrigin; uniform vec4 uPoolStoneLevels;
      uniform vec3 uPoolStoneWet; uniform vec3 uPoolStoneOld;
    `;
    const dampBand = /* glsl */`
      float aboveWater = poolY - uPoolStoneLevels.y;
      float tideEdge = .045 + .025 * wetNoise;
      float dampBand = (1.0 - smoothstep(.013, tideEdge + .033, aboveWater)) * side;
      vec3 soakedStone = mix(outgoingLight * .60, uPoolStoneWet * vec3(.73, .86, 1.02), .21);
      outgoingLight = mix(outgoingLight, soakedStone, dampBand * .82);
      float dryStone = smoothstep(.05, .14, aboveWater) * pedestal * side;
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.14, 1.04, .90), dryStone * .81);
      float seamContact = (1.0 - smoothstep(.006, .032, aboveWater)) * (1.0 - pedestal) * innerFace * side;
      outgoingLight = mix(outgoingLight, uPoolStoneWet * .62, seamContact * .26);
    `;
    const shelfDamp = /* glsl */`
      float atWater = 1.0 - smoothstep(.004, .027, abs(poolY - uPoolStoneLevels.y));
      outgoingLight = mix(outgoingLight, uPoolStoneWet, .09 + .23 * atWater);
    `;
    const finish = /* glsl */`
      vec2 poolDelta = vArtWorldPosition.xz - uPoolStoneOrigin.xy;
      vec2 poolP = vec2(uPoolStoneOrigin.z * poolDelta.x - uPoolStoneOrigin.w * poolDelta.y,
                       uPoolStoneOrigin.w * poolDelta.x + uPoolStoneOrigin.z * poolDelta.y);
      vec2 poolN = vec2(uPoolStoneOrigin.z * worldNormal.x - uPoolStoneOrigin.w * worldNormal.z,
                       uPoolStoneOrigin.w * worldNormal.x + uPoolStoneOrigin.z * worldNormal.z);
      float poolY = vArtWorldPosition.y - uPoolStoneLevels.x;
      float side = 1.0 - smoothstep(.35, .85, worldNormal.y);
      float innerFace = 1.0 - smoothstep(-.08, .05, dot(poolN, poolP));
      float pedestal = 1.0 - smoothstep(.44, .58, max(abs(poolP.x), abs(poolP.y)));
      float wetNoise = artNoise(poolP * 13.0 + vec2(5.4, 8.1));
      float wetLine = 1.0 - smoothstep(uPoolStoneLevels.y + .018, uPoolStoneLevels.y + .065 + wetNoise * .025, poolY);
      float wet = wetLine * side * max(innerFace, pedestal);
      outgoingLight = mix(outgoingLight, mix(outgoingLight * .73, uPoolStoneWet, .22), wet * .72);
      ${wetDetail ? dampBand : ''}
      ${shelf ? shelfDamp : ''}
      // Cool recess under the coping and chipped, dappled shade over the sun-facing stones.
      vec2 bank = vec2(dot(poolDelta, vec2(.96, -.28)), dot(poolDelta, vec2(.28, .96)));
      float grit = artNoise(poolP * 33. + vec2(7.2, 3.3));
      float cluster = artNoise(poolP * 5.8 + vec2(.7, 4.4));
      float broken = .38 * (wetNoise - .5) + .54 * (cluster - .5) + .25 * (grit - .5);
      float east = length((bank - vec2(2.48, -.87)) / vec2(.85, 1.30));
      float front = length((bank - vec2(.29, 2.67)) / vec2(.70, .32));
      float canopy = 1. - smoothstep(.94, 1.03, min(east, front) + broken);
      float gaps = smoothstep(.57, .77, cluster * .61 + grit * .39);
      canopy *= 1. - gaps * smoothstep(.56, .92, min(east, front));
      float underLip = (1. - smoothstep(.419, .468, poolY)) * innerFace;
      float seam = 1. - smoothstep(.006, .018, abs(poolY - .439 + (wetNoise - .5) * .009));
      vec3 slate = uPoolStoneWet * (.76 + .23 * wetNoise);
      outgoingLight = mix(outgoingLight, slate, (1. - pedestal) * max(.92 * canopy, max(.78 * underLip, seam * .91)));
      // The particle shell doesn't cast into the opaque depth atlas. Project its
      // soft footprint onto the top stone, leaving a warm sliver on the east side.
      vec2 underOrb = poolDelta - vec2(-.32, .045);
      float capShade = 1. - smoothstep(.345, .391, length(underOrb * vec2(.86, 1.)) + .046 * (grit - .5));
      outgoingLight = mix(outgoingLight, slate, capShade * pedestal * (1. - side) * .99);
      float contact = (1.0 - smoothstep(.005, .062 + .012 * wetNoise, poolY)) * side;
      outgoingLight *= mix(vec3(1.0), vec3(.76, .82, .68), contact);
      float capStep = (1.0 - smoothstep(.004, .018, abs(poolY - .44))) * side;
      outgoingLight *= 1.0 - capStep * .10;
      float chips = max(1.0 - smoothstep(.08, .28, length(poolP - vec2(.935, -2.259))),
                        1.0 - smoothstep(.08, .28, length(poolP + vec2(.935, -2.259))));
      float weather = chips * smoothstep(.48, .72, wetNoise) * smoothstep(.48, .56, poolY);
      outgoingLight = mix(outgoingLight, uPoolStoneOld, weather * .35);
    `;
    const anchor = 'outgoingLight *= 1.0 + vArtStoneTint * uArtStoneVariation;';
    if (!shader.fragmentShader.includes(anchor)) throw new Error('Pool stone extension anchor changed.');
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `${declarations}\nvoid main() {`).replace(anchor, `${anchor}\n${finish}`);
  };
  return material;
}
