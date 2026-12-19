import type { SectionId } from '../types/portfolio';

export interface BladeTransform {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  sx: number;
  sy: number;
  sz: number;
}

/**
 * Computes exact 3D position, rotation, and scale targets for each of the N
 * kinetic mechanical fins across all 6 scroll sections so every chapter presents
 * an unmistakable geometric transformation.
 */
export function computeBladeTarget(
  section: SectionId,
  index: number,
  total: number,
  elapsed: number,
  reducedMotion: boolean,
  out: BladeTransform,
): void {
  const t = index / total;
  const angle = t * Math.PI * 2;
  const waveTime = reducedMotion ? 0 : elapsed;

  if (section === 'hero') {
    // Tight radial turbine iris framing the twisted chrome knot
    const r = 1.82;
    out.x = Math.cos(angle) * r;
    out.y = Math.sin(angle) * r;
    out.z = Math.sin(angle * 3 + waveTime * 0.8) * 0.14;
    out.rx = 0.25;
    out.ry = 0.35;
    out.rz = angle + Math.PI * 0.28;
    out.sx = 1.0;
    out.sy = 1.0;
    out.sz = 1.0;
    return;
  }

  if (section === 'about') {
    // 3-Axis Exploded CAD Assembly separating blades along depth & elevation
    const tier = (index % 3) - 1;
    const r = 2.15 + Math.abs(tier) * 0.55;
    out.x = Math.cos(angle) * r;
    out.y = Math.sin(angle) * r + tier * 0.25;
    out.z = tier * 1.15;
    out.rx = tier * 0.45;
    out.ry = Math.cos(angle) * 0.4;
    out.rz = angle + Math.PI * 0.5;
    out.sx = 1.25;
    out.sy = 0.85;
    out.sz = 1.1;
    return;
  }

  if (section === 'projects') {
    // Sweeping horizontal architectural wave wall behind project gallery
    const norm = index / Math.max(1, total - 1) - 0.5;
    out.x = norm * 6.8;
    out.y = Math.sin(norm * Math.PI * 2.2 + waveTime * 1.1) * 0.65 - 0.85;
    out.z = -1.2 + Math.cos(norm * Math.PI * 2.0 + waveTime * 0.9) * 0.55;
    out.rx = Math.sin(norm * 3.0 + waveTime) * 0.25;
    out.ry = norm * 0.6;
    out.rz = 0.08 * Math.cos(norm * 4.0);
    out.sx = 0.9;
    out.sy = 1.45;
    out.sz = 1.2;
    return;
  }

  if (section === 'skills') {
    // Double-helix spiral staircase steps rotating upright
    const spiralAngle = t * Math.PI * 4 + waveTime * 0.35;
    const r = 1.52;
    out.x = Math.cos(spiralAngle) * r;
    out.y = (t - 0.5) * 3.4;
    out.z = Math.sin(spiralAngle) * r;
    out.rx = Math.PI * 0.5;
    out.ry = -spiralAngle;
    out.rz = 0;
    out.sx = 1.35;
    out.sy = 0.72;
    out.sz = 1.05;
    return;
  }

  if (section === 'education') {
    // Ascending monolith column steps climbing along Y
    const stairAngle = t * Math.PI * 3.0;
    const r = 1.2 + (1 - t) * 0.85;
    out.x = Math.cos(stairAngle) * r;
    out.y = (t - 0.5) * 3.8;
    out.z = Math.sin(stairAngle) * r;
    out.rx = 0;
    out.ry = -stairAngle + Math.PI * 0.5;
    out.rz = 0.15;
    out.sx = 0.95;
    out.sy = 1.55;
    out.sz = 0.95;
    return;
  }

  // Contact: Calm balanced camera aperture ring
  const r = 1.72;
  out.x = Math.cos(angle) * r;
  out.y = Math.sin(angle) * r;
  out.z = 0;
  out.rx = 0;
  out.ry = 0;
  out.rz = angle + Math.PI * 0.16;
  out.sx = 1.1;
  out.sy = 0.9;
  out.sz = 1.0;
}
