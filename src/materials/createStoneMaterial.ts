import { createArtMaterial } from './createArtMaterial';
import type { EnvironmentState } from '../animation/environmentMotion';
import type { StoneColors } from './createArtMaterial';

export function createStoneMaterial(colors?: StoneColors, environment?: EnvironmentState) {
  return createArtMaterial('stone', environment, colors);
}
