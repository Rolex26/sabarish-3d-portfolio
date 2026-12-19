import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { MutableRefObject } from 'react';
import type { MotionMode, ThemeMode } from '../types/portfolio';
import type { ScrollTelemetryState } from '../hooks/useScrollProgress';
import { detectRenderCapabilities } from './capabilities';
import { getPaletteForTheme } from './materials';
import { CoreAssembly } from './CoreAssembly';
import { SectionChoreographer } from './SectionChoreographer';

export interface SceneEngineOptions {
  canvas: HTMLCanvasElement;
  telemetryRef: MutableRefObject<ScrollTelemetryState>;
  initialTheme: ThemeMode;
  initialMotionMode: MotionMode;
  onReady?: () => void;
  onContextLost?: () => void;
  onContextRestored?: () => void;
}

/**
 * Self-contained 60fps Three.js engine managing studio strip-light chrome shaders,
 * 24 articulated mechanical fins, procedural RoomEnvironment IBL reflections,
 * and dynamic theme/scroll synchronization.
 */
export class SceneEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly telemetryRef: MutableRefObject<ScrollTelemetryState>;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly assembly: CoreAssembly;
  private readonly choreographer = new SectionChoreographer();
  private readonly envRenderTarget: THREE.WebGLRenderTarget;
  private readonly fog: THREE.FogExp2;

  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.PointLight;

  private readonly scratchAccent = new THREE.Color();
  private readonly scratchBg = new THREE.Color();
  private readonly scratchChrome = new THREE.Color();
  private readonly scratchShadow = new THREE.Color();
  private readonly scratchHighlight = new THREE.Color();

  private theme: ThemeMode;
  private motionMode: MotionMode;
  private rafId = 0;
  private lastTimestamp = 0;
  private elapsed = 0;
  private isDisposed = false;
  private isPaused = false;
  private firstFrameRendered = false;
  private baseDpr: number;

  private readonly onReady?: () => void;
  private readonly onContextLostCallback?: () => void;
  private readonly onContextRestoredCallback?: () => void;

  constructor(options: SceneEngineOptions) {
    this.canvas = options.canvas;
    this.telemetryRef = options.telemetryRef;
    this.theme = options.initialTheme;
    this.motionMode = options.initialMotionMode;
    this.onReady = options.onReady;
    this.onContextLostCallback = options.onContextLost;
    this.onContextRestoredCallback = options.onContextRestored;

    const capabilities = detectRenderCapabilities();
    if (!capabilities.webglSupported) {
      throw new Error('WebGL is not supported in this browser environment.');
    }

    this.baseDpr = capabilities.recommendedDpr;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !capabilities.isLowPowerOrMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });

    const dpr = this.getEffectiveDpr();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    const palette = getPaletteForTheme(this.theme);
    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2(palette.background.getHex(), palette.fogDensity);
    this.scene.fog = this.fog;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const aspect = Math.max(0.5, window.innerWidth / Math.max(1, window.innerHeight));
    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    this.camera.position.set(0, 0.08, 6.9);

    const hemiLight = new THREE.HemisphereLight(0xf4f4f0, 0x18181b, 0.9);
    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    this.keyLight.position.set(5, 7, 6);

    this.rimLight = new THREE.PointLight(palette.accentPrimary, 6.5, 22, 1.6);
    this.rimLight.position.set(-4.5, 2.5, -2.5);

    this.scene.add(hemiLight, this.keyLight, this.rimLight);

    const dustBudget = capabilities.isLowPowerOrMobile ? 160 : 380;
    this.assembly = new CoreAssembly(dustBudget, this.theme, dpr);
    this.scene.add(this.assembly.root);

    this.bindLifecycleEvents();
    this.lastTimestamp = performance.now();
    this.startLoop();
  }

  private getEffectiveDpr(): number {
    if (this.motionMode === 'eco') {
      return Math.min(this.baseDpr, 1.25);
    }
    return this.baseDpr;
  }

  public setTheme(theme: ThemeMode): void {
    this.theme = theme;
    this.assembly.knotMaterial.uniforms.uIsDark.value = theme === 'dark' ? 1.0 : 0.0;
    this.assembly.opticalMaterial.emissiveIntensity = theme === 'dark' ? 0.52 : 0.3;
    this.assembly.tipMaterial.emissiveIntensity = theme === 'dark' ? 0.48 : 0.25;
    this.assembly.wireMaterial.opacity = theme === 'dark' ? 0.35 : 0.28;
  }

  public setMotionMode(mode: MotionMode): void {
    this.motionMode = mode;
    const dpr = this.getEffectiveDpr();
    this.renderer.setPixelRatio(dpr);
    this.assembly.dustMaterial.uniforms.uPixelRatio.value = dpr;
    if (mode === 'reduced') {
      this.renderFrame(0.016);
    }
  }

  private bindLifecycleEvents(): void {
    window.addEventListener('resize', this.handleResize, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);
  }

  private readonly handleResize = (): void => {
    if (this.isDisposed) return;
    const width = window.innerWidth;
    const height = Math.max(1, window.innerHeight);
    const dpr = this.getEffectiveDpr();
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.assembly.dustMaterial.uniforms.uPixelRatio.value = dpr;
  };

  private readonly handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.isPaused = true;
      if (this.rafId) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else {
      this.isPaused = false;
      this.lastTimestamp = performance.now();
      if (!this.rafId && !this.isDisposed) {
        this.startLoop();
      }
    }
  };

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.isPaused = true;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.onContextLostCallback?.();
  };

  private readonly handleContextRestored = (): void => {
    this.isPaused = false;
    this.lastTimestamp = performance.now();
    this.onContextRestoredCallback?.();
    this.startLoop();
  };

  private startLoop(): void {
    const tick = (now: number) => {
      if (this.isDisposed || this.isPaused) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTimestamp) / 1000));
      this.lastTimestamp = now;

      this.renderFrame(dt);
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private renderFrame(dt: number): void {
    const reduced = this.motionMode === 'reduced';
    if (!reduced) {
      this.elapsed += dt * (this.motionMode === 'eco' ? 0.72 : 1.0);
    }

    const telemetry = this.telemetryRef.current;
    const palette = getPaletteForTheme(this.theme);
    const colorStep = Math.min(1, dt * 6);

    this.scratchBg.copy(palette.background);
    this.fog.color.lerp(this.scratchBg, colorStep);
    this.fog.density = THREE.MathUtils.lerp(this.fog.density, palette.fogDensity, colorStep);

    this.scratchChrome.copy(palette.chromeBase);
    this.scratchShadow.copy(palette.chromeShadow);
    this.scratchHighlight.copy(palette.accentChrome);

    if (telemetry.accentOverrideHex) {
      this.scratchAccent.set(telemetry.accentOverrideHex);
    } else {
      this.scratchAccent.copy(palette.accentPrimary);
    }

    (this.assembly.knotMaterial.uniforms.uChromeBase.value as THREE.Color).lerp(
      this.scratchChrome,
      colorStep,
    );
    (this.assembly.knotMaterial.uniforms.uChromeShadow.value as THREE.Color).lerp(
      this.scratchShadow,
      colorStep,
    );
    (this.assembly.knotMaterial.uniforms.uAccentPrimary.value as THREE.Color).lerp(
      this.scratchAccent,
      colorStep,
    );
    (this.assembly.knotMaterial.uniforms.uAccentChrome.value as THREE.Color).lerp(
      this.scratchHighlight,
      colorStep,
    );

    this.assembly.bladeMaterial.color.lerp(this.scratchChrome, colorStep);
    this.assembly.tipMaterial.color.lerp(this.scratchAccent, colorStep);
    this.assembly.tipMaterial.emissive.lerp(this.scratchAccent, colorStep);
    this.assembly.opticalMaterial.color.lerp(this.scratchAccent, colorStep);
    this.assembly.opticalMaterial.emissive.lerp(this.scratchAccent, colorStep);
    this.assembly.wireMaterial.color.lerp(this.scratchHighlight, colorStep);
    (this.assembly.dustMaterial.uniforms.uColor.value as THREE.Color).lerp(
      this.scratchHighlight,
      colorStep,
    );
    this.rimLight.color.lerp(this.scratchAccent, colorStep);

    this.choreographer.update(
      dt,
      this.elapsed,
      this.camera.aspect,
      window.innerWidth,
      telemetry,
      this.assembly,
      this.camera,
      reduced,
    );

    this.renderer.render(this.scene, this.camera);

    if (!this.firstFrameRendered) {
      this.firstFrameRendered = true;
      this.onReady?.();
    }
  }

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.assembly.dispose();
    this.envRenderTarget.dispose();
    this.renderer.dispose();
  }
}
