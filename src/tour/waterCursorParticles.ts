import { orbitingBeads, sampleOrbBead } from '../animation/orbBeads';
import { orbCel, orbConfig, particleOrbColors, particleOrbFlow, particleOrbWave } from '../config/orb';
import { createCursorMotion, cursorExtent } from './waterCursorMotion';

const tau = Math.PI * 2;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const shellCount = 600;
const { primary, secondary } = particleOrbWave;
const { light, body, shade } = particleOrbColors;
const { crest } = particleOrbFlow.colors;

// Fibonacci points on the same two-wave surface as the pond. Precompute the
// phase at rest so each frame needs no mesh, texture, or per-point allocation.
const shell = Array.from({ length: shellCount }, (_, i) => {
  const y = 1 - 2 * (i + .5) / shellCount;
  const latitude = Math.sqrt(1 - y * y);
  const longitude = i * goldenAngle + .048 * Math.sin(i * 17);
  const x = latitude * Math.cos(longitude), z = latitude * Math.sin(longitude);
  const phase = ({ direction: [a, b, c] }: typeof primary | typeof secondary) => a * x + b * y + c * z;
  return {
    latitude, longitude, y, main: phase(primary), detail: phase(secondary),
    speed: .64 + .24 * y, size: .85 + .33 * Math.sin(i * 41),
  };
});

export type CursorState = 'free' | 'hover' | 'pressed';

export function createCursorParticles(ctx: CanvasRenderingContext2D) {
  const motion = createCursorMotion();
  const beadCenter = { x: 0, y: 0, z: 0 };
  let clickTime = -Infinity, clickX = 0, clickY = 0;
  let clearRadius = 40;

  function dot(x: number, y: number, radius: number, color: string, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.fill();
  }

  function sphere(now: number, rx: number, ry: number) {
    const t = now / 1000;
    const wave = t * tau / primary.period, ripple = t * tau / secondary.period;
    const scale = rx / 14;
    const { nx, ny, amount } = motion.sample(now);
    const sway = amount * rx * scale;
    const roll = .15 * Math.sin(t * 16);
    const stretch = .26 + .08 * Math.cos(t * 19);

    // The trailing side stretches farther than the leading edge. Vary the
    // slosh with depth, leaving the actual click marker fixed at the origin.
    function waterPoint(u: number, v: number, z: number, size: number, color: string, alpha: number) {
      const along = (u * nx + v * ny) / rx;
      const across = (v * nx - u * ny) / rx;
      const pull = sway * (.23 + stretch * along + .14 * along * along - .07 * z);
      const tilt = sway * (roll * (.72 + along + .4 * z) - .17 * across);
      dot(u + nx * pull - ny * tilt, v + ny * pull + nx * tilt, size, color, alpha);
    }

    // Project the pond's tilted orbits at the water camera's elevation.
    // Paint the far beads before the shell, then the near ones over it.
    function beads(front: boolean) {
      for (const bead of orbitingBeads) {
        sampleOrbBead(bead, t, beadCenter);
        const { x, y, z } = beadCenter;
        const depth = .8 * y + .6 * z;
        if ((depth >= 0) !== front) continue;
        const u = x * rx / orbConfig.radius;
        const v = (.8 * z - .6 * y) * ry / orbConfig.radius;
        const size = Math.max(1, bead.radius * rx / orbConfig.radius);
        const w = depth / orbConfig.radius;
        waterPoint(u, v, w, size + .55, shade, .85);
        waterPoint(u, v, w, size, orbCel.crest, 1);
        waterPoint(u, v, w, size * .71, orbCel.body, 1);
        waterPoint(u + size * .29, v - size * .37, w, size * .31, orbCel.crest, 1);
      }
    }

    beads(false);
    for (const front of [false, true]) {
      for (const p of shell) {
        const angle = p.longitude + t * p.speed;
        const z = p.latitude * Math.sin(angle);
        if ((z >= 0) !== front) continue;
        const x = p.latitude * Math.cos(angle);
        const y = p.y + .052 * p.latitude * Math.sin(p.detail + ripple);
        const r = 1 + (primary.amplitude * Math.cos(p.main + wave)
          + secondary.amplitude * Math.sin(p.detail + ripple)) / orbConfig.radius;
        const u = x * r * rx, v = -y * r * ry;
        const size = p.size * scale;
        if (!front) {
          waterPoint(u, v, z, size * 1.32, shade, .68);
          continue;
        }
        const flow = Math.sin(y * 5 + x * 2 + wave + .95 * Math.sin(3 * x + ripple));
        const glint = Math.sin(p.main * 8 - ripple) * Math.cos(p.detail * 4 + wave);
        const sky = y + .1 * flow + .055 * glint;
        const rim = z < .45 - .09 * y + .09 * glint;
        const bright = rim || y * .73 + x * .25 + z * .64 > .95 || (flow > .91 && glint > .15);
        const tint = bright ? orbCel.crest : sky > .61 ? orbCel.light : sky > .28 ? orbCel.sky
          : sky < -.5 ? orbCel.shade : orbCel.body;
        waterPoint(u, v, z, size * (bright ? 1.18 : 1.09), tint, .98);
      }
    }
    beads(true);
    dot(0, 0, 1.85, shade);
    dot(0, 0, 1.05, crest);
  }

  function trail(x: number, y: number, now: number) {
    for (const drop of motion.drops) {
      const age = (now - drop.born) / drop.lifetime;
      if (age < 0 || age >= 1) continue;
      const u = drop.x - x + drop.dx * age;
      const v = drop.y - y + drop.dy * age + 14 * age * age;
      const distance = Math.hypot(u, v);
      if (distance >= cursorExtent - 4) {
        drop.born = -Infinity;
        continue;
      }
      const fade = (1 - age) * Math.min(1, (cursorExtent - 4 - distance) / 72);
      const size = drop.size * (1 - .64 * age);
      dot(u, v, size, shade, .82 * fade);
      dot(u, v - size * .12, size * .78, light, .95 * fade);
      dot(u + size * .2, v - size * .43, size * .42, crest, fade);
      clearRadius = cursorExtent;
    }
  }

  function splash(x: number, y: number, age: number) {
    const fade = 1 - age;
    for (let i = 0; i < 72; i++) {
      const a = i * tau / 72;
      const distance = 10 + 27 * (1 - fade * fade) + 1.6 * Math.sin(5 * a + age * 8);
      const u = x + distance * Math.cos(a), v = y + distance * Math.sin(a);
      dot(u, v, 1.35, body, fade * .8);
      dot(u, v - .5, .86, crest, fade);
      if (i % 4 === 0) {
        const travel = 9 + age * (32 + 13 * Math.cos(i));
        const px = x + travel * Math.cos(a), py = y + travel * Math.sin(a) - 25 * age * fade;
        dot(px, py, 2 * fade, body, fade);
        dot(px, py - .6, 1.35 * fade, crest, fade);
      }
    }
  }

  return {
    move: motion.move,
    press(x: number, y: number, now: number) {
      clickX = x; clickY = y; clickTime = now;
    },
    reset() {
      clickTime = -Infinity;
      motion.reset();
    },
    draw(x: number, y: number, now: number, state: CursorState, reduced: boolean) {
      // Only clear the larger wake surface while drops are actually present.
      ctx.clearRect(-clearRadius, -clearRadius, clearRadius * 2, clearRadius * 2);
      clearRadius = 40;
      if (!reduced) {
        trail(x, y, now);
        const age = (now - clickTime) / 470;
        if (age >= 0 && age < 1) {
          splash(clickX - x, clickY - y, age);
          clearRadius = cursorExtent;
        }
      }
      const radius = state === 'free' ? 14 : 9;
      sphere(reduced ? 0 : now, radius, state === 'pressed' ? 6 : radius * orbConfig.shape.yRatio);
    },
  };
}
