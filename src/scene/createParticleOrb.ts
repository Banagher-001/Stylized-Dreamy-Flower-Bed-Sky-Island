import { BufferGeometry, Color, Float32BufferAttribute, Matrix3, Points, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';
import { sampleOrbPose } from '../animation/orbMotion';
import { orbitingBeads, sampleOrbBead } from '../animation/orbBeads';
import { samplePeriodicPhase } from '../animation/orbSurface';
import { lightingConfig } from '../config/lighting';
import { layoutConfig } from '../config/layout';
import { orbCel, orbConfig, particleOrbColors, particleOrbFlow, particleOrbWave, type ParticleOrbStyle } from '../config/orb';

const shellCount = 1700;
const interiorCount = Math.round(shellCount * .18);
const referenceTime = 2.6001;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
// Point sprites extend past their centers, so the shell sits inside the nominal radius.
const shellRadius = orbConfig.radius - .013;
const minimumPointSize = 1.30;
const diameter = [.043, .055] as const;

/** Rest positions stay in local space so the same radial field can be sampled each frame. */
export function createParticleOrb(style: ParticleOrbStyle) {
  const waves = style !== 'particles';
  const flow = style === 'particle-flow' || style === 'particle-drops';
  const cel = style === 'particle-drops';
  const colors = cel ? orbCel : particleOrbColors;
  const orbits = cel ? orbitingBeads.map(() => new Vector3()) : [];
  const count = shellCount + interiorCount + orbits.length;
  const positions = new Float32Array(count * 3);
  const directions = new Float32Array(count * 3);
  const layers = new Float32Array(count);
  const diameters = new Float32Array(count);

  function fillLayer(start: number, size: number, inside: boolean) {
    for (let i = 0; i < size; i++) {
      const id = start + i;
      const index = id * 3;
      const y = 2 * (i + .5) / size - 1;
      const turn = i * goldenAngle + (inside ? .7 : 0);
      const ring = Math.sqrt(1 - y * y);
      const x = ring * Math.cos(turn);
      const z = ring * Math.sin(turn);
      const radius = inside
        ? shellRadius * .81 * Math.cbrt((.27 + i * .754877666) % 1)
        : shellRadius + .0028 * Math.sin(i * 2.17);
      positions[index] = x * radius;
      positions[index + 1] = y * radius * orbConfig.shape.yRatio;
      positions[index + 2] = z * radius;
      directions[index] = x;
      directions[index + 1] = y;
      directions[index + 2] = z;
      layers[id] = Number(inside);
      diameters[id] = (diameter[0] + (diameter[1] - diameter[0]) * ((.31 + i * .618033989) % 1)) * (inside ? .86 : 1);
    }
  }
  fillLayer(0, shellCount, false);
  fillLayer(shellCount, interiorCount, true);
  // A bead is a shaded point in the same depth buffer and draw as the shell.
  // Its center moves via a uniform, keeping the particle buffers immutable.
  orbits.forEach((_, index) => {
    const id = shellCount + interiorCount + index;
    layers[id] = 2 + index;
    diameters[id] = orbitingBeads[index]!.radius * 2;
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('orbDirection', new Float32BufferAttribute(directions, 3));
  geometry.setAttribute('orbLayer', new Float32BufferAttribute(layers, 1));
  geometry.setAttribute('orbDiameter', new Float32BufferAttribute(diameters, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const { primary, secondary, stemFade, interiorFollow } = particleOrbWave;
  const centerY = sampleOrbPose(referenceTime).y;
  const bottomY = centerY + geometry.boundingBox!.min.y;
  const maximumDisplacement = waves ? primary.amplitude + secondary.amplitude : 0;
  geometry.boundingSphere!.radius += diameter[1] / 2 + maximumDisplacement;
  geometry.boundingBox!.expandByScalar(maximumDisplacement);
  if (cel) {
    // Include the largest tilted orbit, its bob and the bead's own radius.
    geometry.boundingSphere!.radius = .72;
    geometry.boundingBox!.min.setScalar(-.72);
    geometry.boundingBox!.max.setScalar(.72);
  }
  const wavePhase = waves ? new Vector2() : undefined;
  let flowBasis: Matrix3 | undefined;
  if (flow) {
    const axis = new Vector3(...particleOrbFlow.axis).normalize();
    const front = new Vector3(...particleOrbFlow.front).projectOnPlane(axis).normalize();
    const tangent = new Vector3().crossVectors(axis, front);
    flowBasis = new Matrix3().set(front.x, front.y, front.z, tangent.x, tangent.y, tangent.z, axis.x, axis.y, axis.z);
  }

  const material = new ShaderMaterial({
    name: 'courtyard-particle-orb',
    transparent: !cel,
    depthTest: true,
    depthWrite: cel,
    toneMapped: false,
    defines: { ...(waves && { ORB_WAVE: 1 }), ...(flow && { ORB_FLOW: 1 }), ...(cel && { ORB_BEADS: orbits.length }) },
    uniforms: {
      uSampleHeight: { value: 1 },
      uMinimumPointSize: { value: minimumPointSize },
      uSunDirection: { value: new Vector3(...lightingConfig.sun.position).normalize() },
      uBody: { value: new Color(colors.body) },
      uShade: { value: new Color(colors.shade) },
      uLight: { value: new Color(colors.light) },
      ...(cel && {
        uBeads: { value: orbits },
        uSky: { value: new Color(orbCel.sky) },
      }),
      ...(wavePhase && {
        uWavePhase: { value: wavePhase },
        uPrimaryWave: { value: new Vector4(...primary.direction, primary.amplitude) },
        uSecondaryWave: { value: new Vector4(...secondary.direction, secondary.amplitude) },
        uStemFade: { value: new Vector2(...stemFade) },
        uInteriorFollow: { value: interiorFollow },
        uOrbYRatio: { value: orbConfig.shape.yRatio },
      }),
      ...(flowBasis && {
        uFlowBasis: { value: flowBasis },
        uFlowOffset: { value: particleOrbFlow.offset },
        uFlowFrontPhase: { value: samplePeriodicPhase(particleOrbFlow.frontTime, primary.period) },
        uFlowCrestWidth: { value: new Vector2(...particleOrbFlow.crestWidth) },
        uFlowBackWeight: { value: particleOrbFlow.backWeight },
        uFlowLight: { value: new Color(cel ? orbCel.crest : particleOrbFlow.colors.crest) },
        uFlowShade: { value: new Color(particleOrbFlow.colors.shade) },
      }),
    },
    vertexShader: /* glsl */`
      attribute vec3 orbDirection;
      attribute float orbLayer;
      attribute float orbDiameter;
      uniform float uSampleHeight;
      uniform float uMinimumPointSize;
      uniform vec3 uSunDirection;
      uniform vec3 uBody;
      uniform vec3 uShade;
      uniform vec3 uLight;
      varying vec3 vColor;
      varying float vOpacity;
      #ifdef ORB_BEADS
        uniform vec3 uBeads[ORB_BEADS];
        uniform vec3 uSky;
        varying float vBead;
      #endif

      #ifdef ORB_WAVE
        uniform vec2 uWavePhase;
        uniform vec4 uPrimaryWave;
        uniform vec4 uSecondaryWave;
        uniform vec2 uStemFade;
        uniform float uInteriorFollow;
        uniform float uOrbYRatio;

        vec3 displaceOrbPoint(vec3 rest, vec3 direction, float layer) {
          float primary = uPrimaryWave.w * cos(dot(direction, uPrimaryWave.xyz) + uWavePhase.x);
          float secondary = uSecondaryWave.w * sin(dot(direction, uSecondaryWave.xyz) + uWavePhase.y);
          // Keep the lower cap attached to the pedestal's water column.
          float weight = smoothstep(uStemFade.x, uStemFade.y, direction.y) * mix(1.0, uInteriorFollow, layer);
          vec3 ellipticalDirection = direction * vec3(1.0, uOrbYRatio, 1.0);
          return rest + ellipticalDirection * ((primary + secondary) * weight);
        }
      #endif

      #ifdef ORB_FLOW
        uniform mat3 uFlowBasis;
        uniform float uFlowOffset;
        uniform float uFlowFrontPhase;
        uniform vec2 uFlowCrestWidth;
        uniform float uFlowBackWeight;
        uniform vec3 uFlowLight;
        uniform vec3 uFlowShade;

        vec2 sampleOrbFlow(vec3 direction, float facing, float lift, float layer) {
          vec3 orbit = uFlowBasis * direction;
          vec2 around = orbit.xy * inversesqrt(max(dot(orbit.xy, orbit.xy), 0.000001));
          float across = orbit.z - uFlowOffset;
          // The highlight slows through the front arc, then continues around the back.
          float phase = uWavePhase.x - uFlowFrontPhase;
          float travel = phase - .26 * sin(phase) + .24 * (1.0 - cos(phase));
          vec2 heading = vec2(cos(travel - .04), sin(travel - .04));
          float lengthMask = smoothstep(.63, .928, dot(around, heading));
          float taper = mix(.64, 1.0, lengthMask);
          float crest = 1.0 - smoothstep(uFlowCrestWidth.x * taper, uFlowCrestWidth.y * taper, abs(across));
          float trough = 1.0 - smoothstep(.024, .104, abs(across - .172));
          float visibility = mix(uFlowBackWeight, 1.0, smoothstep(-.29, .66, facing));
          float surface = mix(1.0, .14, layer);
          float strength = lengthMask * visibility * surface;
          float liftLight = mix(.58, 1.0, smoothstep(-.028, .030, lift));
          return vec2(.36 * strength * trough, .97 * strength * crest * liftLight);
        }
      #endif

      void main() {
        float pointSize = .5 * abs(projectionMatrix[1][1]) * uSampleHeight * orbDiameter;
        #ifdef ORB_BEADS
          vBead = step(2., orbLayer);
          if (vBead > .5) {
            vec3 center = uBeads[int(orbLayer) - 2];
            gl_Position = projectionMatrix * modelViewMatrix * vec4(center, 1.);
            gl_PointSize = max(pointSize, max(2., 25. * orbDiameter));
            vOpacity = 1.;
            vColor = uBody;
            return;
          }
        #endif
        vec3 direction = normalize(mat3(modelMatrix) * orbDirection);
        vec3 viewDirection = normalize(normalMatrix * orbDirection);
        float facing = viewDirection.z;
        vec3 localPosition = position;
        #ifdef ORB_WAVE
          localPosition = displaceOrbPoint(position, orbDirection, orbLayer);
        #endif
        #ifdef ORB_FLOW
          float lift = dot(localPosition - position, orbDirection);
          vec2 band = sampleOrbFlow(orbDirection, facing, lift, orbLayer);
        #endif
        #ifdef ORB_BEADS
          // Quantize the sky reflection, travelling crest and irregular rim.
          // Depth selects the frontmost particle instead of averaging both faces.
          float bend = sin(dot(orbDirection, vec3(-4., 9., 5.)) - uWavePhase.x);
          float facet = sin(dot(orbDirection, vec3(13., 6., -12.)) + uWavePhase.y + bend * 1.7);
          float sky = viewDirection.y + .105 * bend + .058 * facet + lift * 1.5;
          float sun = dot(direction, uSunDirection);
          float edge = .515 - .086 * viewDirection.y + .047 * facet + .064 * bend;
          vColor = sky < -.50 || band.x > .19 ? uShade : uBody;
          if (sky > .28) vColor = uSky;
          if (sky > .61 || band.y > .25) vColor = uLight;
          vec2 sparkle = viewDirection.xy - vec2(.29 + .12 * sin(uWavePhase.y), .08 + .08 * cos(uWavePhase.x));
          if (facing < edge || band.y > .52 || (sun > .94 && sky > .24)
              || length(sparkle) < .078 || length(sparkle - vec2(.18, .06)) < .051
              || (facet > .91 && bend > .49 && sky > .04)) vColor = uFlowLight;
          if (orbLayer > .5) vColor = uBody;
          vOpacity = 1.;
        #else
          float front = smoothstep(-.52, .76, facing);
          float sun = max(dot(direction, uSunDirection), 0.0);
          float rim = 1.0 - smoothstep(.34, .65, abs(facing));
          vec3 blue = mix(uShade, uBody, .18 + .64 * front + .16 * sun);
          vec3 viewLight = mat3(viewMatrix) * uSunDirection;
          vec3 halfDirection = normalize(viewLight + vec3(0.0, 0.0, 1.0));
          float directGleam = smoothstep(.91, .998, dot(viewDirection, halfDirection));
          float rimGleam = rim * pow(sun, 3.0);
          float gleam = min(.94 * directGleam + .28 * rimGleam, 1.0);
          #ifdef ORB_FLOW
            gleam *= .42;
          #endif
          vColor = mix(blue, uLight, gleam * mix(1.0, .35, orbLayer));
          vOpacity = (.15 + .74 * front + .13 * rim) * mix(1.0, .24, orbLayer);
          #ifdef ORB_FLOW
            vColor = mix(mix(vColor, uFlowShade, band.x), uFlowLight, band.y);
          #endif
          // Backlit droplets trace a broken Fresnel rim around a deeper blue core.
          vec2 phase = vec2(0.);
          #ifdef ORB_WAVE
            phase = uWavePhase;
          #endif
          float bend = sin(dot(orbDirection, vec3(-4., 11., 6.)) - phase.x);
          float facet = sin(dot(orbDirection, vec3(16., 8., -14.)) + phase.y + bend * 2.);
          float edge = 1.0 - smoothstep(.30, .52, abs(facing) + facet * .13);
          float glint = smoothstep(.86, .99, facet) * smoothstep(-.31, .48, bend) * smoothstep(.56, .77, facing)
            * smoothstep(.66, .91, dot(viewDirection, halfDirection));
          float sky = smoothstep(.06, .55, viewDirection.y + .12 * facet);
          vColor = mix(vColor, uLight, sky * .40);
          float flare = max(edge * (.97 - .18 * viewDirection.y + facet * .28), glint);
          vColor = mix(vColor, vec3(.94, 1., 1.), clamp(flare, 0., 1.) * (1. - orbLayer));
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * vec4(localPosition, 1.0);
        gl_PointSize = max(uMinimumPointSize, pointSize);
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vColor;
      varying float vOpacity;
      #ifdef ORB_BEADS
        varying float vBead;
        uniform vec3 uSky;
        uniform vec3 uShade;
        uniform vec3 uFlowLight;
      #endif
      void main() {
        #ifdef ORB_BEADS
          vec2 uv = 2. * gl_PointCoord - 1.;
          float r2 = dot(uv, uv);
          if (r2 > 1.) discard;
          vec3 color = vColor;
          if (vBead > .5) {
            // Reconstruct the tiny sphere's normal; no texture or extra mesh.
            vec3 n = vec3(uv.x, -uv.y, sqrt(1. - r2));
            if (n.y < -.24) color = uShade;
            if (n.y > .26) color = uSky;
            if (n.z < .66 - .10 * n.y || dot(n, vec3(.36, .52, .77)) > .93) color = uFlowLight;
          }
          gl_FragColor = vec4(color, 1.);
        #else
          float distanceToCenter = length(2.0 * gl_PointCoord - 1.0);
          float coverage = 1.0 - smoothstep(.60, 1.0, distanceToCenter);
          if (coverage < .015) discard;
          gl_FragColor = vec4(vColor, vOpacity * coverage);
        #endif
        #include <colorspace_fragment>
      }
    `,
  });

  const object = new Points(geometry, material);
  const up = new Vector3(0, 1, 0);
  // Keep the orbit fixed in world space at the water stop's azimuth.
  const orbitYaw = Math.atan2(2.2, 7.5) - layoutConfig.fountain.rotationY;
  object.name = 'fountain-water-crown';
  object.position.y = centerY;
  // Size against the active surface so the orthographic cameras agree in pixel and native modes.
  object.onBeforeRender = (renderer) => {
    material.uniforms.uSampleHeight!.value = renderer.getRenderTarget()?.height ?? renderer.domElement.height;
  };

  return {
    object,
    metadata: {
      radius: orbConfig.radius,
      centerY,
      amplitude: 0,
      period: 0,
      referenceTime,
      shellCount,
      interiorCount,
      ...(cel && { orbitingBeads: orbits.length }),
      vertices: count,
      triangles: 0,
      shellRadius,
      minimumPointSize,
      diameter,
      colors,
      addedTextures: 0,
      addedPasses: 0,
      ...(waves && { wave: particleOrbWave, maximumDisplacement }),
      ...(flow && { surfaceFlow: particleOrbFlow }),
    },
    update(time: number) {
      wavePhase?.set(samplePeriodicPhase(time, primary.period), samplePeriodicPhase(time, secondary.period));
      for (let i = 0; i < orbits.length; i++) {
        const point = orbits[i]!;
        sampleOrbBead(orbitingBeads[i]!, time, point);
        point.applyAxisAngle(up, orbitYaw);
      }
      return bottomY;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
