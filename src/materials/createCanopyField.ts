import { DataTexture, LinearFilter, RedFormat } from 'three';
import { lightingConfig } from '../config/lighting';

// A shared world-space distance field keeps the cost of the canopy independent
// of branch count. Store distances [0, 2], with the branch outline at 1.
export const canopySpan = 32;
export function createCanopyField() {
  const size = 512;
  const data = new Uint8Array(size * size).fill(255);
  const step = canopySpan / size;
  for (const { center: [x, z], radius: [rx, rz], rotation } of lightingConfig.treeShadows.patches) {
    const c = Math.cos(rotation), s = Math.sin(rotation);
    const reach = 2 * Math.max(rx, rz);
    const cell = (p: number) => Math.max(0, Math.min(size, Math.round(p / step + size / 2)));
    const endX = cell(x + reach), endZ = cell(z + reach);
    for (let j = cell(z - reach); j < endZ; j++) {
      const dz = (j + .5 - size / 2) * step - z;
      for (let i = cell(x - reach); i < endX; i++) {
        const dx = (i + .5 - size / 2) * step - x;
        const u = (c * dx + s * dz) / rx, v = (c * dz - s * dx) / rz;
        const index = j * size + i;
        data[index] = Math.min(data[index], Math.round(Math.sqrt(u * u + v * v) * 127.5));
      }
    }
  }
  const field = new DataTexture(data, size, size, RedFormat);
  field.name = 'courtyard-canopy-distance';
  field.minFilter = field.magFilter = LinearFilter;
  field.needsUpdate = true;
  return field;
}
