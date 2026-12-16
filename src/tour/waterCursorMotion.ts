// CSS pixels and seconds. Limit both the path length and the number of live drops.
export const cursorExtent = 208;
const spacing = 2.5;
const damping = 9;
const frequency = 25;
const impulse = (frequency ** 2 + damping ** 2) / 760;

export function createCursorMotion() {
  const drops = Array.from({ length: 96 }, (_, i) => ({
    x: 0, y: 0, dx: 0, dy: 0, born: -Infinity,
    lifetime: 355 + 65 * Math.sin(i * 17),
    size: i % 3 === 0 ? 2.8 + .55 * Math.cos(i * 11) : 1.35 + .52 * Math.sin(i * 7),
    spread: Math.sin(i * 37) * (i % 3 === 0 ? .32 : 1),
  }));
  let next = 0, carry = 0;
  // q is the sine component, (velocity + damping * displacement) / frequency.
  let time = 0, x = 0, y = 0, qx = 0, qy = 0;

  // Exact damped spring between input samples. A steady gesture pulls the
  // water backwards; stopping lets it overshoot along the last direction.
  function advance(now: number) {
    const dt = (now - time) / 1000;
    if (dt <= 0) return;
    time = now;
    const decay = Math.exp(-damping * dt);
    const c = decay * Math.cos(frequency * dt);
    const s = decay * Math.sin(frequency * dt);
    const previousX = x, previousY = y;
    x = c * x + s * qx;
    y = c * y + s * qy;
    qx = c * qx - s * previousX;
    qy = c * qy - s * previousY;
  }

  function move(px: number, py: number, dx: number, dy: number, now: number) {
    const length = Math.hypot(dx, dy);
    if (!length) return;
    advance(now);
    qx -= impulse * dx / frequency;
    qy -= impulse * dy / frequency;
    // Bound the energy of a single large jump or a very fast flick.
    const limit = Math.max(1, Math.hypot(qx, qy) / 2.4);
    qx /= limit;
    qy /= limit;

    // Keep the residual distance even for subpixel moves. Interpolate along
    // each segment so corners stay in the trail when the pointer turns.
    const tx = dx / length, ty = dy / length;
    const distance = Math.min(length, cursorExtent);
    for (let d = spacing - carry; d <= distance; d += spacing) {
      const drop = drops[next++ % drops.length];
      const side = drop.spread;
      drop.x = px - tx * (distance - d) - ty * side * 4;
      drop.y = py - ty * (distance - d) + tx * side * 4;
      drop.dx = -tx * 16 - ty * side * 22;
      drop.dy = -ty * 16 + tx * side * 22;
      drop.born = now;
    }
    carry = (carry + distance) % spacing;
  }

  return {
    move, drops,
    sample(now: number) {
      advance(now);
      const length = Math.hypot(x, y);
      return { nx: length ? x / length : 0, ny: length ? y / length : 0, amount: Math.tanh(length) };
    },
    reset() {
      time = x = y = qx = qy = carry = next = 0;
      for (const drop of drops) drop.born = -Infinity;
    },
  };
}
