import * as THREE from 'three';
import type { ThemeMode } from '../types/portfolio';

export interface ScenePalette {
  background: THREE.Color;
  chromeBase: THREE.Color;
  chromeShadow: THREE.Color;
  accentPrimary: THREE.Color;
  accentChrome: THREE.Color;
  fogDensity: number;
}

const DARK_PALETTE: ScenePalette = {
  background: new THREE.Color('#09090B'),
  chromeBase: new THREE.Color('#27272A'),
  chromeShadow: new THREE.Color('#141418'),
  accentPrimary: new THREE.Color('#FF4D1C'),
  accentChrome: new THREE.Color('#F4F4F0'),
  fogDensity: 0.036,
};

const LIGHT_PALETTE: ScenePalette = {
  background: new THREE.Color('#F3F2EE'),
  chromeBase: new THREE.Color('#D4D4D8'),
  chromeShadow: new THREE.Color('#71717A'),
  accentPrimary: new THREE.Color('#E03E14'),
  accentChrome: new THREE.Color('#18181B'),
  fogDensity: 0.028,
};

export function getPaletteForTheme(theme: ThemeMode): ScenePalette {
  return theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
}
