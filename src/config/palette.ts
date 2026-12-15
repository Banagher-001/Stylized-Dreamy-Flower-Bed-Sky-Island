/** Step 3 art direction; colors are chosen, not exact samples of the reference. */
export const palette = {
  grassBase: '#C9E16B',
  grassLight: '#DBED87',
  grassDark: '#A4C556',
  stoneLight: '#FFF1CB',
  stoneSide: '#E7D6B9',
  stoneShade: '#42687A',
  treeShadow: '#107A55',
  waterBase: '#B8D7E5',
  waterShade: '#86AFC8',
  waterDeep: '#356A91',
  highlight: '#F8FCED',
  flower: '#DDA2F1',
  flowerLight: '#FFE2F8',
  flowerShade: '#BC86BF',
  flowerCenter: '#F2E4B0',
  grassBlade: '#96B852',
  grassBladeLight: '#C7DB79',
  plantStem: '#7DA35B',
  plantShade: '#266E53',
} as const;

export const pagePalette = {
  paper: '#F7F7EF',
  ink: '#2E4336',
  muted: '#58664F',
  rule: '#DDE2D1',
  surface: '#FFFFFF',
} as const;

/** Swatches describe the planned palette, including materials added in later steps. */
export const paletteSwatches = [
  { name: '草地', color: palette.grassBase },
  { name: '石面', color: palette.stoneLight },
  { name: '背光', color: palette.stoneShade },
  { name: '树影', color: palette.treeShadow },
  { name: '水色', color: palette.waterBase },
  { name: '花朵', color: palette.flower },
] as const;
