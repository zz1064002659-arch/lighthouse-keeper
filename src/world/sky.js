import * as THREE from 'three';

const vert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w;
}
`;

const frag = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform float uStars;
uniform float uTime;
uniform float uMoonSize;
uniform float uMoonDay;
varying vec3 vDir;

uniform vec3 uCloud;

float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return s;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // Three bands of paint, the way a summer sky is laid in on a background: a pale wash along the
  // horizon, clear turquoise above it, cobalt overhead. Kept as separate bands so they never mix to grey.
  float hc = clamp(h, 0.0, 1.0);
  vec3 col = mix(uMid, uTop, smoothstep(0.1, 0.7, hc));
  col = mix(uHorizon, col, smoothstep(0.0, 0.24, hc));
  col = mix(col, uHorizon, exp(-hc * 18.0) * 0.55);
  if (h < 0.0) col = uHorizon;
  // High brush-stroke cirrus, dragged out along the wind: only overhead, the horizon belongs to the cumulus.
  if (h > 0.02) {
    vec2 uv = d.xz / (h + 0.22);
    uv = vec2(uv.x * 0.42 + uv.y * 0.2, uv.y * 1.25 - uv.x * 0.3) + vec2(uTime * 0.004, 0.0);
    float streak = fbm(uv * 1.6) * 0.65 + fbm(uv * 4.3 + 9.0) * 0.35;
    float wisp = smoothstep(0.5, 0.78, streak) * smoothstep(0.3, 0.62, h);
    col = mix(col, uCloud, wisp * 0.5);
  }
  float s = clamp(dot(d, normalize(uSunDir)), 0.0, 1.0);
  col += uSunColor * (pow(s, 600.0) * 4.0 + pow(s, 12.0) * 0.35 + pow(s, 3.0) * 0.07);
  float m = clamp(dot(d, normalize(uMoonDir)), 0.0, 1.0);
  float edge = 1.0 - 0.0007 * uMoonSize * uMoonSize;
  float disc = smoothstep(edge, edge + 0.00025, m);
  float moonVis = max(uStars, uMoonDay);
  vec3 moonCol = mix(vec3(1.0, 0.98, 0.94), vec3(0.85, 0.9, 1.0), uStars);
  col = mix(col, col + moonCol * (0.55 + 1.05 * uStars), disc * moonVis);
  col += moonCol * pow(m, 40.0 / uMoonSize) * 0.25 * uStars;
  col += moonCol * pow(m, 220.0 / uMoonSize) * 0.18 * uMoonDay * (1.0 - uStars);
  if (uStars > 0.01 && h > 0.05) {
    vec3 cell = floor(d * 180.0);
    float r = hash(cell);
    float tw = 0.6 + 0.4 * sin(uTime * 2.0 + r * 40.0);
    // Round points of light, a few of them larger and warmer than the rest.
    float big = step(0.9993, r);
    float dot2 = length(fract(d * 180.0) - 0.5);
    float star = smoothstep(0.3 + 0.18 * big, 0.04, dot2) * step(0.9962, r);
    col += mix(vec3(0.86, 0.92, 1.0), vec3(1.0, 0.93, 0.8), big) * star * (1.0 + big) * tw * uStars * smoothstep(0.05, 0.3, h);
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createSky() {
  const uniforms = {
    uTop: { value: new THREE.Color('#4a90d9') },
    uMid: { value: new THREE.Color('#4aa9ee') },
    uHorizon: { value: new THREE.Color('#cfe6f5') },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color('#fff6e6') },
    uMoonDir: { value: new THREE.Vector3(-0.4, 0.6, -0.7) },
    uStars: { value: 0 },
    uTime: { value: 0 },
    uMoonSize: { value: 1 },
    uMoonDay: { value: 0 },
    uCloud: { value: new THREE.Color('#ffffff') },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: vert,
    fragmentShader: frag,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(450, 32, 16), mat);
  m.frustumCulled = false;
  m.renderOrder = -1;
  return { mesh: m, uniforms };
}
