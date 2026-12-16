// These suspended beads travel with the crown, independently of falling drops.
// Two larger beads flank the sphere at the garden's opening pose (t = 2s).
export const orbitingBeads = [
  { radius: .084, phase: 3.70, height: -.06, distance: .504 },
  { radius: .072, phase: .615, height: -.11, distance: .525 },
  { radius: .039, phase: 2.03, height: .082, distance: .472 },
  { radius: .025, phase: 5.51, height: -.024, distance: .49 },
] as const;

/** In the vertical frame of the water view, +x is right and +z is toward the camera. */
export function sampleOrbBead(bead: typeof orbitingBeads[number], time: number, out: { x: number; y: number; z: number }) {
  const turn = (time - 2) * Math.PI * 2 / 8.6;
  const a = turn + bead.phase + .12 * Math.sin(2 * turn + bead.phase);
  const reach = bead.distance + .014 * Math.sin(3 * a);
  out.x = reach * Math.cos(a);
  out.y = bead.height + .158 * Math.sin(a) + .033 * Math.sin(4 * turn + bead.phase);
  out.z = reach * .96 * Math.sin(a);
}
