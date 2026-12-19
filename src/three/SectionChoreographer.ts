import * as THREE from 'three';
import type { SectionId } from '../types/portfolio';
import type { ScrollTelemetryState } from '../hooks/useScrollProgress';
import { SECTION_ORDER } from '../hooks/useScrollProgress';
import { CoreAssembly, KINETIC_BLADE_COUNT } from './CoreAssembly';
import { computeBladeTarget, type BladeTransform } from './KineticFormations';

interface SectionPose {
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  knotScale: number;
  camX: number;
  camY: number;
  camZ: number;
  camFov: number;
}

const SECTION_POSES: Record<SectionId, SectionPose> = {
  hero: {
    posX: 1.95,
    posY: 0.05,
    posZ: 0.25,
    rotX: 0.22,
    rotY: 0.45,
    rotZ: 0.08,
    knotScale: 1.0,
    camX: 0,
    camY: 0.08,
    camZ: 6.9,
    camFov: 40,
  },
  about: {
    posX: -2.05,
    posY: 0.05,
    posZ: -0.1,
    rotX: 0.55,
    rotY: 2.1,
    rotZ: -0.22,
    knotScale: 0.72,
    camX: -0.2,
    camY: 0.12,
    camZ: 7.7,
    camFov: 43,
  },
  projects: {
    posX: 0.0,
    posY: 0.35,
    posZ: -1.45,
    rotX: -0.15,
    rotY: 3.7,
    rotZ: 0.14,
    knotScale: 0.58,
    camX: 0,
    camY: 0.35,
    camZ: 8.3,
    camFov: 46,
  },
  skills: {
    posX: 2.05,
    posY: -0.05,
    posZ: -0.1,
    rotX: 0.32,
    rotY: 5.3,
    rotZ: -0.14,
    knotScale: 0.78,
    camX: 0.2,
    camY: 0.06,
    camZ: 7.5,
    camFov: 42,
  },
  education: {
    posX: -1.95,
    posY: 0.08,
    posZ: -0.15,
    rotX: 0.12,
    rotY: 6.9,
    rotZ: 0.24,
    knotScale: 0.68,
    camX: -0.15,
    camY: -0.12,
    camZ: 7.9,
    camFov: 43,
  },
  contact: {
    posX: 1.8,
    posY: 0.0,
    posZ: 0.1,
    rotX: 0.18,
    rotY: 8.3,
    rotZ: 0.0,
    knotScale: 0.92,
    camX: 0.1,
    camY: 0.04,
    camZ: 7.1,
    camFov: 41,
  },
};

function smoothstep01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerpAngle(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Orchestrates 1:1 scroll-driven mechanical transformations across the CNC chrome knot,
 * 24 articulated blades, optical core, and dynamic studio camera arcs.
 */
export class SectionChoreographer {
  private currentPosX = SECTION_POSES.hero.posX;
  private currentPosY = SECTION_POSES.hero.posY;
  private currentPosZ = SECTION_POSES.hero.posZ;
  private currentRotX = SECTION_POSES.hero.rotX;
  private currentRotY = SECTION_POSES.hero.rotY;
  private currentRotZ = SECTION_POSES.hero.rotZ;
  private currentKnotScale = SECTION_POSES.hero.knotScale;

  private currentCamX = SECTION_POSES.hero.camX;
  private currentCamY = SECTION_POSES.hero.camY;
  private currentCamZ = SECTION_POSES.hero.camZ;
  private currentCamFov = SECTION_POSES.hero.camFov;

  // Pre-allocated scratch structures (zero GC in 60fps loop)
  private readonly bladeState: BladeTransform[] = Array.from(
    { length: KINETIC_BLADE_COUNT },
    () => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, sx: 1, sy: 1, sz: 1 }),
  );
  private readonly scratchFrom: BladeTransform = {
    x: 0,
    y: 0,
    z: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: 1,
    sy: 1,
    sz: 1,
  };
  private readonly scratchTo: BladeTransform = {
    x: 0,
    y: 0,
    z: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    sx: 1,
    sy: 1,
    sz: 1,
  };
  private readonly dummy = new THREE.Object3D();
  private readonly tipDummy = new THREE.Object3D();

  public update(
    dt: number,
    elapsed: number,
    aspect: number,
    viewportWidth: number,
    telemetry: ScrollTelemetryState,
    assembly: CoreAssembly,
    camera: THREE.PerspectiveCamera,
    reducedMotion: boolean,
  ): void {
    const p = telemetry.progress;
    const anchors = telemetry.anchors;

    let fromId: SectionId = SECTION_ORDER[0];
    let toId: SectionId = SECTION_ORDER[1];
    let localT = 0;

    for (let i = 0; i < SECTION_ORDER.length - 1; i += 1) {
      const curr = SECTION_ORDER[i];
      const next = SECTION_ORDER[i + 1];
      const a0 = anchors[curr];
      const a1 = anchors[next];

      if (p <= a0 && i === 0) {
        fromId = curr;
        toId = next;
        localT = 0;
        break;
      }
      if (p >= a0 && p <= a1) {
        fromId = curr;
        toId = next;
        localT = smoothstep01((p - a0) / Math.max(0.001, a1 - a0));
        break;
      }
      if (i === SECTION_ORDER.length - 2 && p >= a1) {
        fromId = curr;
        toId = next;
        localT = 1;
      }
    }

    const fromPose = SECTION_POSES[fromId];
    const toPose = SECTION_POSES[toId];

    const isMobile = viewportWidth < 768;
    const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
    const desktopWeight = isMobile ? 0.08 : isTablet ? 0.55 : 1.0;
    const mobileScaleFactor = isMobile ? 0.68 : isTablet ? 0.84 : 1.0;
    const aspectPullback = aspect < 0.85 ? (0.85 - aspect) * 6.5 : 0;

    const targetPosX =
      THREE.MathUtils.lerp(fromPose.posX, toPose.posX, localT) * desktopWeight;
    const targetPosY =
      THREE.MathUtils.lerp(fromPose.posY, toPose.posY, localT) + (isMobile ? 0.62 : 0);
    const targetPosZ = THREE.MathUtils.lerp(fromPose.posZ, toPose.posZ, localT);

    const targetRotX =
      THREE.MathUtils.lerp(fromPose.rotX, toPose.rotX, localT) +
      telemetry.dragPitch +
      (reducedMotion ? 0 : telemetry.pointerY * 0.24);
    const targetRotY =
      THREE.MathUtils.lerp(fromPose.rotY, toPose.rotY, localT) +
      telemetry.dragYaw +
      (reducedMotion ? 0 : telemetry.pointerX * 0.32 + elapsed * 0.16);
    const targetRotZ = THREE.MathUtils.lerp(fromPose.rotZ, toPose.rotZ, localT);

    const targetKnotScale =
      THREE.MathUtils.lerp(fromPose.knotScale, toPose.knotScale, localT) *
      (1 + telemetry.impulseBoost * 0.1);

    const targetCamX =
      THREE.MathUtils.lerp(fromPose.camX, toPose.camX, localT) * desktopWeight +
      (reducedMotion ? 0 : telemetry.pointerX * 0.24);
    const targetCamY =
      THREE.MathUtils.lerp(fromPose.camY, toPose.camY, localT) +
      (reducedMotion ? 0 : telemetry.pointerY * 0.18);
    const targetCamZ =
      THREE.MathUtils.lerp(fromPose.camZ, toPose.camZ, localT) + aspectPullback;
    const targetCamFov =
      THREE.MathUtils.lerp(fromPose.camFov, toPose.camFov, localT) +
      Math.min(4.5, Math.abs(telemetry.velocity) * 5.0);

    const dampLambda = reducedMotion ? 16 : 6.8;
    this.currentPosX = THREE.MathUtils.damp(this.currentPosX, targetPosX, dampLambda, dt);
    this.currentPosY = THREE.MathUtils.damp(this.currentPosY, targetPosY, dampLambda, dt);
    this.currentPosZ = THREE.MathUtils.damp(this.currentPosZ, targetPosZ, dampLambda, dt);

    this.currentRotX = THREE.MathUtils.damp(this.currentRotX, targetRotX, dampLambda, dt);
    this.currentRotY = THREE.MathUtils.damp(this.currentRotY, targetRotY, dampLambda, dt);
    this.currentRotZ = THREE.MathUtils.damp(this.currentRotZ, targetRotZ, dampLambda, dt);
    this.currentKnotScale = THREE.MathUtils.damp(
      this.currentKnotScale,
      targetKnotScale,
      dampLambda,
      dt,
    );

    this.currentCamX = THREE.MathUtils.damp(this.currentCamX, targetCamX, 5.8, dt);
    this.currentCamY = THREE.MathUtils.damp(this.currentCamY, targetCamY, 5.8, dt);
    this.currentCamZ = THREE.MathUtils.damp(this.currentCamZ, targetCamZ, 5.8, dt);
    this.currentCamFov = THREE.MathUtils.damp(this.currentCamFov, targetCamFov, 5.8, dt);

    const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.06;
    assembly.root.position.set(this.currentPosX, this.currentPosY + bob, this.currentPosZ);
    assembly.root.rotation.set(this.currentRotX, this.currentRotY, this.currentRotZ);
    assembly.root.scale.setScalar(mobileScaleFactor);

    // Twisted chrome knot & inner optical prism counter-rotation
    assembly.knotMesh.scale.setScalar(this.currentKnotScale);
    if (!reducedMotion) {
      assembly.knotMesh.rotation.z = elapsed * 0.22;
      assembly.opticalCore.rotation.set(-elapsed * 0.7, elapsed * 0.9, elapsed * 0.4);
      assembly.opticalWire.rotation.set(elapsed * 0.28, -elapsed * 0.35, 0);
    }

    // Update 24 articulated mechanical blades & tip emitters in single InstancedMesh passes
    for (let i = 0; i < KINETIC_BLADE_COUNT; i += 1) {
      computeBladeTarget(
        fromId,
        i,
        KINETIC_BLADE_COUNT,
        elapsed,
        reducedMotion,
        this.scratchFrom,
      );
      computeBladeTarget(toId, i, KINETIC_BLADE_COUNT, elapsed, reducedMotion, this.scratchTo);

      const state = this.bladeState[i];
      const bladeLambda = reducedMotion ? 18 : 7.5;

      const tx = THREE.MathUtils.lerp(this.scratchFrom.x, this.scratchTo.x, localT);
      const ty = THREE.MathUtils.lerp(this.scratchFrom.y, this.scratchTo.y, localT);
      const tz = THREE.MathUtils.lerp(this.scratchFrom.z, this.scratchTo.z, localT);
      const trx = lerpAngle(this.scratchFrom.rx, this.scratchTo.rx, localT);
      const try_ = lerpAngle(this.scratchFrom.ry, this.scratchTo.ry, localT);
      const trz = lerpAngle(this.scratchFrom.rz, this.scratchTo.rz, localT);
      const tsx = THREE.MathUtils.lerp(this.scratchFrom.sx, this.scratchTo.sx, localT);
      const tsy = THREE.MathUtils.lerp(this.scratchFrom.sy, this.scratchTo.sy, localT);
      const tsz = THREE.MathUtils.lerp(this.scratchFrom.sz, this.scratchTo.sz, localT);

      state.x = THREE.MathUtils.damp(state.x, tx, bladeLambda, dt);
      state.y = THREE.MathUtils.damp(state.y, ty, bladeLambda, dt);
      state.z = THREE.MathUtils.damp(state.z, tz, bladeLambda, dt);
      state.rx = THREE.MathUtils.damp(state.rx, trx, bladeLambda, dt);
      state.ry = THREE.MathUtils.damp(state.ry, try_, bladeLambda, dt);
      state.rz = THREE.MathUtils.damp(state.rz, trz, bladeLambda, dt);
      state.sx = THREE.MathUtils.damp(state.sx, tsx, bladeLambda, dt);
      state.sy = THREE.MathUtils.damp(state.sy, tsy, bladeLambda, dt);
      state.sz = THREE.MathUtils.damp(state.sz, tsz, bladeLambda, dt);

      this.dummy.position.set(state.x, state.y, state.z);
      this.dummy.rotation.set(state.rx, state.ry, state.rz);
      this.dummy.scale.set(state.sx, state.sy, state.sz);
      this.dummy.updateMatrix();
      assembly.bladesMesh.setMatrixAt(i, this.dummy.matrix);

      // Position signal emitter cap cleanly on the outer tip of each mechanical blade
      this.tipDummy.position.set(0, 0.34, 0);
      this.tipDummy.position.applyEuler(this.dummy.rotation);
      this.tipDummy.position.multiplyScalar(state.sy);
      this.tipDummy.position.add(this.dummy.position);
      this.tipDummy.rotation.copy(this.dummy.rotation);
      this.tipDummy.scale.set(state.sx, 1, state.sz);
      this.tipDummy.updateMatrix();
      assembly.tipsMesh.setMatrixAt(i, this.tipDummy.matrix);
    }

    assembly.bladesMesh.instanceMatrix.needsUpdate = true;
    assembly.tipsMesh.instanceMatrix.needsUpdate = true;

    camera.position.set(this.currentCamX, this.currentCamY, this.currentCamZ);
    if (Math.abs(camera.fov - this.currentCamFov) > 0.05) {
      camera.fov = this.currentCamFov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(this.currentPosX * 0.25, this.currentPosY * 0.25, 0);

    // Sync shader uniforms
    assembly.knotMaterial.uniforms.uTime.value = elapsed;
    assembly.knotMaterial.uniforms.uExpand.value = Math.sin(localT * Math.PI);
    assembly.knotMaterial.uniforms.uVelocity.value = telemetry.velocity;
    assembly.knotMaterial.uniforms.uImpulse.value = telemetry.impulseBoost;

    assembly.dustMaterial.uniforms.uTime.value = elapsed;
    assembly.dustMaterial.uniforms.uScrollProgress.value = p;
    assembly.dustMaterial.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
  }
}
