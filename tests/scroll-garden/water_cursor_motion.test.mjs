// node --experimental-strip-types --test tests/scroll-garden/water_cursor_motion.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { createCursorMotion, cursorExtent } from '../../src/tour/waterCursorMotion.ts';

function sweep(dx, dy, step = 16) {
  const motion = createCursorMotion();
  for (let t = 0; t < 320; t += step) {
    motion.move((t + step) * dx / 16, (t + step) * dy / 16, dx * step / 16, dy * step / 16, t);
  }
  return motion;
}

test('sway trails the gesture, rebounds past center and damps out', () => {
  for (const [dx, dy] of [[12, 0], [0, -12], [-9, 9]]) {
    const motion = sweep(dx, dy);
    const lean = motion.sample(320);
    assert.ok(lean.amount > .6 && lean.nx * dx + lean.ny * dy < 0);
    assert.ok(Math.abs(lean.nx * dy - lean.ny * dx) < 1e-8);
    const rebound = motion.sample(432);
    assert.ok(rebound.amount < lean.amount && rebound.nx * dx + rebound.ny * dy > 0);
    assert.ok(motion.sample(1000).amount < .005);
  }
  assert.ok(sweep(1, 0).sample(320).amount < .15);
});

test('a U-turn reverses sway and extra render frames do not change the response', () => {
  const a = sweep(12, 0), b = sweep(12, 0), fast = sweep(12, 0, 8);
  for (let t = 320; t < 480; t += 16) {
    const x = 240 - (t - 304) * .75;
    a.move(x, 0, -12, 0, t);
    b.move(x, 0, -12, 0, t);
    b.sample(t + 8);
    fast.move(x + 6, 0, -6, 0, t);
    fast.move(x, 0, -6, 0, t + 8);
  }
  const turn = a.sample(480);
  assert.ok(turn.nx > 0 && turn.amount > .6);
  assert.ok(Math.abs(turn.amount - b.sample(480).amount) < 1e-8);
  assert.ok(Math.abs(turn.amount - fast.sample(480).amount) < .03);
});

test('small steps accumulate and turns leave both legs of the path in place', () => {
  const motion = createCursorMotion();
  for (let i = 1; i <= 80; i++) motion.move(i / 2, 0, .5, 0, i);
  motion.move(40, 60, 0, 60, 96);
  const drops = motion.drops.filter(d => Number.isFinite(d.born));
  assert.ok(drops.some(d => d.x < 20 && Math.abs(d.y) < 5));
  assert.ok(drops.some(d => d.y > 40 && Math.abs(d.x - 40) < 5));
  assert.ok(drops.every(d => Math.abs(d.y) < 5 || Math.abs(d.x - 40) < 5));
  motion.reset();
  assert.equal(motion.sample(120).amount, 0);
  assert.ok(drops.every(d => !Number.isFinite(d.born)));
  motion.move(5000, 0, 5000, 0, 200);
  assert.ok(motion.drops.every(d => !Number.isFinite(d.born) || d.x >= 5000 - cursorExtent));
});
