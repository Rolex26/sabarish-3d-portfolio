import { describe, expect, it } from 'vitest';
import { portfolioConfig } from '../data/portfolio';
import { detectRenderCapabilities } from '../three/capabilities';
import { computeBladeTarget } from '../three/KineticFormations';
import { KINETIC_BLADE_COUNT } from '../three/CoreAssembly';

describe('portfolioConfig integrity', () => {
  it('defines essential student details and all 4 engineering projects', () => {
    expect(portfolioConfig.student.name.length).toBeGreaterThan(1);
    expect(portfolioConfig.student.email).toMatch(/@/);
    expect(portfolioConfig.projectsSection.items.length).toBeGreaterThanOrEqual(4);
    expect(portfolioConfig.educationSection.milestones.length).toBeGreaterThanOrEqual(3);
  });

  it('keeps project IDs unique and valid for every skill cross-reference', () => {
    const projectIds = new Set(portfolioConfig.projectsSection.items.map((p) => p.id));
    expect(projectIds.size).toBe(portfolioConfig.projectsSection.items.length);

    for (const skill of portfolioConfig.skillsSection.items) {
      expect(skill.proficiency).toBeGreaterThan(0);
      expect(skill.proficiency).toBeLessThanOrEqual(100);
      for (const linkedId of skill.projectIds) {
        expect(projectIds.has(linkedId)).toBe(true);
      }
    }
  });

  it('gracefully reports non-throwing render capabilities in non-WebGL jsdom', () => {
    const caps = detectRenderCapabilities();
    expect(typeof caps.webglSupported).toBe('boolean');
    expect(caps.recommendedDpr).toBeGreaterThanOrEqual(1);
    expect(caps.particleCount).toBeGreaterThan(0);
  });

  it('computes finite 3D transforms for all 24 kinetic blades across every section', () => {
    const out = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, sx: 1, sy: 1, sz: 1 };
    for (const section of ['hero', 'about', 'projects', 'skills', 'education', 'contact'] as const) {
      for (let i = 0; i < KINETIC_BLADE_COUNT; i += 1) {
        computeBladeTarget(section, i, KINETIC_BLADE_COUNT, 1.25, false, out);
        expect(Object.values(out).every((v) => Number.isFinite(v))).toBe(true);
      }
    }
  });
});
