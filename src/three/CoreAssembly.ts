import * as THREE from 'three';
import type { ThemeMode } from '../types/portfolio';
import { getPaletteForTheme } from './materials';
import {
  CHROME_KNOT_FRAGMENT_SHADER,
  CHROME_KNOT_VERTEX_SHADER,
  DUST_FRAGMENT_SHADER,
  DUST_VERTEX_SHADER,
} from './shaders';

export const KINETIC_BLADE_COUNT = 24;

/**
 * Precision CNC-Machined Kinetic 3D Assembly:
 * 1. Smooth high-res twisted chrome knot with studio strip-light GLSL shader
 * 2. 24 articulated mechanical fins + glowing tip indicators (2 InstancedMesh draw calls)
 * 3. Inner faceted optical prism + crisp wireframe cage revealed during Exploded View
 * 4. Minimal spatial depth dust (sharp 2px reference coordinates for parallax depth)
 */
export class CoreAssembly {
  public readonly root = new THREE.Group();
  public readonly knotMesh: THREE.Mesh;
  public readonly opticalCore: THREE.Mesh;
  public readonly opticalWire: THREE.LineSegments;
  public readonly bladesMesh: THREE.InstancedMesh;
  public readonly tipsMesh: THREE.InstancedMesh;
  public readonly dustPoints: THREE.Points;

  public readonly knotMaterial: THREE.ShaderMaterial;
  public readonly opticalMaterial: THREE.MeshStandardMaterial;
  public readonly wireMaterial: THREE.LineBasicMaterial;
  public readonly bladeMaterial: THREE.MeshStandardMaterial;
  public readonly tipMaterial: THREE.MeshStandardMaterial;
  public readonly dustMaterial: THREE.ShaderMaterial;

  private readonly geometries: THREE.BufferGeometry[] = [];

  constructor(dustCount: number, initialTheme: ThemeMode, pixelRatio: number) {
    const palette = getPaletteForTheme(initialTheme);
    const isDark = initialTheme === 'dark' ? 1.0 : 0.0;

    // 1. Smooth Sculpted Chrome Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(0.84, 0.21, 220, 40, 2, 3);
    this.geometries.push(knotGeo);

    this.knotMaterial = new THREE.ShaderMaterial({
      vertexShader: CHROME_KNOT_VERTEX_SHADER,
      fragmentShader: CHROME_KNOT_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uExpand: { value: 0 },
        uVelocity: { value: 0 },
        uImpulse: { value: 0 },
        uChromeBase: { value: palette.chromeBase.clone() },
        uChromeShadow: { value: palette.chromeShadow.clone() },
        uAccentPrimary: { value: palette.accentPrimary.clone() },
        uAccentChrome: { value: palette.accentChrome.clone() },
        uIsDark: { value: isDark },
      },
    });
    this.knotMesh = new THREE.Mesh(knotGeo, this.knotMaterial);
    this.root.add(this.knotMesh);

    // 2. Inner Optical Prism Core + Wireframe Lattice
    const prismGeo = new THREE.OctahedronGeometry(0.42, 0);
    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.62, 1));
    this.geometries.push(prismGeo, wireGeo);

    this.opticalMaterial = new THREE.MeshStandardMaterial({
      color: palette.accentPrimary.clone(),
      emissive: palette.accentPrimary.clone(),
      emissiveIntensity: initialTheme === 'dark' ? 0.52 : 0.3,
      metalness: 0.4,
      roughness: 0.25,
      flatShading: true,
    });
    this.opticalCore = new THREE.Mesh(prismGeo, this.opticalMaterial);
    this.root.add(this.opticalCore);

    this.wireMaterial = new THREE.LineBasicMaterial({
      color: palette.accentChrome.clone(),
      transparent: true,
      opacity: initialTheme === 'dark' ? 0.35 : 0.28,
    });
    this.opticalWire = new THREE.LineSegments(wireGeo, this.wireMaterial);
    this.root.add(this.opticalWire);

    // 3. 24 Articulated Mechanical Blades + Signal Tip Strips
    const bladeGeo = new THREE.BoxGeometry(0.08, 0.62, 0.16);
    const tipGeo = new THREE.BoxGeometry(0.085, 0.08, 0.165);
    this.geometries.push(bladeGeo, tipGeo);

    this.bladeMaterial = new THREE.MeshStandardMaterial({
      color: palette.chromeBase.clone(),
      metalness: 0.85,
      roughness: 0.22,
    });
    this.tipMaterial = new THREE.MeshStandardMaterial({
      color: palette.accentPrimary.clone(),
      emissive: palette.accentPrimary.clone(),
      emissiveIntensity: initialTheme === 'dark' ? 0.48 : 0.25,
      metalness: 0.35,
      roughness: 0.35,
    });

    this.bladesMesh = new THREE.InstancedMesh(
      bladeGeo,
      this.bladeMaterial,
      KINETIC_BLADE_COUNT,
    );
    this.tipsMesh = new THREE.InstancedMesh(tipGeo, this.tipMaterial, KINETIC_BLADE_COUNT);
    this.bladesMesh.frustumCulled = false;
    this.tipsMesh.frustumCulled = false;
    this.root.add(this.bladesMesh, this.tipsMesh);

    // 4. Minimal Crisp Spatial Reference Dust
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSeeds = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const i3 = i * 3;
      const r1 = (Math.sin(i * 19.31) * 43758.5453) % 1;
      const r2 = (Math.sin(i * 47.17) * 43758.5453) % 1;
      const r3 = (Math.sin(i * 83.41) * 43758.5453) % 1;
      const n1 = r1 < 0 ? r1 + 1 : r1;
      const n2 = r2 < 0 ? r2 + 1 : r2;
      const n3 = r3 < 0 ? r3 + 1 : r3;

      dustPositions[i3] = (n1 - 0.5) * 18;
      dustPositions[i3 + 1] = (n2 - 0.5) * 10;
      dustPositions[i3 + 2] = -10 + n3 * 12;

      dustSeeds[i3] = n1;
      dustSeeds[i3 + 1] = n2;
      dustSeeds[i3 + 2] = n3;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeeds, 3));
    this.geometries.push(dustGeo);

    this.dustMaterial = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uScrollProgress: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uReducedMotion: { value: 0 },
        uColor: { value: palette.accentChrome.clone() },
      },
    });
    this.dustPoints = new THREE.Points(dustGeo, this.dustMaterial);
    this.dustPoints.frustumCulled = false;
    this.root.add(this.dustPoints);
  }

  public dispose(): void {
    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.knotMaterial.dispose();
    this.opticalMaterial.dispose();
    this.wireMaterial.dispose();
    this.bladeMaterial.dispose();
    this.tipMaterial.dispose();
    this.dustMaterial.dispose();
  }
}
