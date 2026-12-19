/**
 * Studio-lit anodized chrome & brushed titanium GLSL shaders.
 * Computes crisp strip-light reflections, micro-machined radial grain,
 * and Fresnel rim accents without noisy polygon spiking.
 */

export const CHROME_KNOT_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uExpand;
uniform float uVelocity;
uniform float uImpulse;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;
varying vec2 vUv;

void main() {
  vUv = uv;

  // Subtle breathing expansion along smooth surface normals (no jagged spikes)
  float wave = sin(uv.x * 18.8495 - uTime * 2.1) * (0.015 + abs(uVelocity) * 0.035 + uImpulse * 0.045);
  vec3 displaced = position + normal * (wave + uExpand * 0.04);

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const CHROME_KNOT_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uChromeBase;
uniform vec3 uChromeShadow;
uniform vec3 uAccentPrimary;
uniform vec3 uAccentChrome;
uniform float uTime;
uniform float uIsDark;
uniform float uImpulse;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;
varying vec2 vUv;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 R = reflect(-V, N);

  float NdotV = max(dot(N, V), 0.0);
  float fresnel = pow(1.0 - NdotV, 3.0);

  // Studio linear softbox strip-light reflection bands
  float strip1 = smoothstep(0.62, 0.92, dot(R, normalize(vec3(0.55, 0.78, 0.4))));
  float strip2 = smoothstep(0.70, 0.96, dot(R, normalize(vec3(-0.75, -0.35, 0.55))));
  float horizonBand = smoothstep(0.18, 0.0, abs(R.y + 0.12)) * 0.55;

  // Fine CNC radial machined micro-grooves along tubular UV
  float grooves = 0.92 + 0.08 * sin(vUv.y * 88.0);

  vec3 envTint = mix(uChromeShadow, uChromeBase, smoothstep(-0.6, 0.8, R.y)) * grooves;
  vec3 highlight = uAccentChrome * (strip1 * 0.95 + strip2 * 0.52 + horizonBand * (0.5 + uIsDark * 0.35));

  // Surgical Signal Vermilion rim & traveling specular pulse
  float pulse = 0.5 + 0.5 * sin(vUv.x * 12.5663 - uTime * 2.4);
  vec3 rimGlow = uAccentPrimary * (fresnel * (0.72 + pulse * 0.35 + uImpulse * 0.45));

  vec3 finalColor = envTint + highlight + rimGlow;
  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export const DUST_VERTEX_SHADER = /* glsl */ `
attribute vec3 aSeed;

uniform float uTime;
uniform float uScrollProgress;
uniform float uPixelRatio;
uniform float uReducedMotion;

varying float vAlpha;

void main() {
  vec3 pos = position;
  float drift = (1.0 - uReducedMotion);
  pos.y += mod(uScrollProgress * 4.5 + aSeed.y * 8.0, 10.0) - 5.0;
  pos.x += sin(uTime * 0.35 + aSeed.x * 6.2831) * 0.18 * drift;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float depthDist = max(2.0, -mvPosition.z);
  gl_PointSize = clamp((16.0 * (0.6 + aSeed.z * 0.7) * uPixelRatio) / depthDist, 1.2, 4.2);
  vAlpha = smoothstep(18.0, 3.0, depthDist) * (0.28 + aSeed.x * 0.35);
}
`;

export const DUST_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.1, r);
  gl_FragColor = vec4(uColor, soft * vAlpha);
}
`;
