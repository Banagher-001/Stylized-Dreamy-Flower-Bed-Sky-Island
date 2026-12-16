// node --experimental-strip-types --test tests/scroll-garden/orb_beads.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { orbitingBeads, sampleOrbBead } from '../../src/animation/orbBeads.ts';
import { orbConfig, particleOrbWave } from '../../src/config/orb.ts';
import { layoutConfig } from '../../src/config/layout.ts';

const period = 8.6;
const f = layoutConfig.fountain;
const cap = f.baseHeight + f.pedestalFootHeight + f.pedestalHeight + f.pedestalCapHeight;
const shell = orbConfig.radius + particleOrbWave.primary.amplitude + particleOrbWave.secondary.amplitude;

test('each bead passes both sides of the crown, loops and clears the stone', () => {
  for (const bead of orbitingBeads) {
    const p = {}, next = {};
    let front = false, back = false;
    for (let i = 0; i < 516; i++) {
      const t = i / 60;
      sampleOrbBead(bead, t, p);
      sampleOrbBead(bead, t + period, next);
      const { x, y, z } = p;
      assert.ok(Math.hypot(x - next.x, y - next.y, z - next.z) < 1e-10);
      assert.ok(Math.hypot(x, y, z) - bead.radius > shell);
      assert.ok(orbConfig.centerY - orbConfig.floatAmplitude + y - bead.radius > cap);
      if (Math.hypot(x, .6 * y - .8 * z) - bead.radius < orbConfig.radius) {
        if (.8 * y + .6 * z > 0) front = true;
        else back = true;
      }
    }
    assert.ok(front && back);
  }
});
