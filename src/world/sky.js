import * as THREE from 'three';
import { mulberry32 } from '../util.js';

const vert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w;
}
`;

// The clouds are painted, not modelled: three washes laid over the sky's gradient, each with soft
// feathered edges and no more shading than a light side and a shadow side.
//   - a pale bank standing far off along the horizon, half lost in the haze;
//   - thin bars lying low in the distance, and broad drifting bands above them;
//   - feathery cirrus dragged out high overhead.
// The same function paints the sky dome and the strip the sea mirrors.
const cloudGLSL = /* glsl */ `
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uHorizon;
uniform vec3 uLightDir;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform vec3 uRim;

float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return texture2D(uNoise, (i + f + 0.5) / 256.0).r;
}
float fbm3(vec2 p) { return vnoise(p) * 0.57 + vnoise(p * 2.07 + 13.1) * 0.29 + vnoise(p * 4.19 + 31.7) * 0.14; }
float fbm5(vec2 p) {
  float a = 0.516; float s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return s;
}
float bands(vec2 q) { return fbm3(q * 0.5) * 0.6 + fbm5(q * 1.7) * 0.4; }
vec2 bandSpace(vec3 d) {
  vec2 p = d.xz / (max(d.y, 0.0) + 0.16) * 1.25;
  return vec2(p.x * 0.62 - p.y * 0.14, p.y + p.x * 0.1) + vec2(uTime * 0.007, uTime * 0.002);
}
vec4 over(vec4 under, vec3 c, float a) { return vec4(under.rgb * (1.0 - a) + c * a, under.a * (1.0 - a) + a); }

// Premultiplied colour and cover of the clouds in direction d.
vec4 cloudscape(vec3 d) {
  vec4 acc = vec4(0.0);
  float h = d.y;
  if (h <= 0.0) return acc;
  vec3 L = normalize(uLightDir);
  float s = max(dot(d, L), 0.0);
  float haze = smoothstep(0.0, 0.32, h);

  // The far bank.
  vec2 c = normalize(d.xz + vec2(1e-5));
  float ca = cos(uTime * 0.0012); float sa = sin(uTime * 0.0012);
  c = vec2(c.x * ca - c.y * sa, c.x * sa + c.y * ca);
  float prof = vnoise(c * 1.9 + 7.3) * 0.62 + vnoise(c * 4.7 + 1.3) * 0.38;
  float top = 0.012 + 0.135 * smoothstep(0.42, 0.8, prof);
  float frill = (vnoise(c * 15.0 + vec2(h * 19.0, -h * 13.0)) - 0.5) * 0.06 + (vnoise(c * 37.0 + vec2(-h * 37.0, h * 29.0)) - 0.5) * 0.022;
  float hb = h + frill * smoothstep(0.0, 0.05, top - 0.012);
  float bank = smoothstep(top, top - 0.014, hb);
  float crest = smoothstep(top - 0.085, top - 0.008, hb);
  vec3 bc = mix(uCloudShade, uCloudLit, crest * 0.9 + 0.06);
  bc += uRim * pow(s, 5.0) * crest * 0.3;
  bc = mix(uHorizon, bc, 0.4 + 0.5 * smoothstep(0.0, 0.14, h));
  acc = over(acc, bc, bank * 0.95);

  // Cirrus.
  vec2 u = d.xz / (h + 0.3);
  u = vec2(u.x * 0.34 + u.y * 0.2, u.y * 1.3 - u.x * 0.45) + vec2(uTime * 0.003, 0.0);
  float ci = fbm3(u * 1.5) * 0.6 + fbm3(u * 4.1 + 9.0) * 0.4;
  float wisp = smoothstep(0.54, 0.7, ci) * smoothstep(0.16, 0.46, h) * 0.6;
  acc = over(acc, uCloudLit + uRim * pow(s, 6.0) * 0.35, wisp);

  // Long thin bars of cloud lying low in the distance, the first thing to take the colour of the evening.
  vec2 t = d.xz / (h + 0.06) * 0.8;
  t = vec2(t.x * 0.22 + t.y * 0.05, t.y - t.x * 0.08) + vec2(uTime * 0.004, 31.0);
  float bar = fbm3(t) * 0.7 + vnoise(t * vec2(3.0, 5.0) + 7.0) * 0.3;
  float ba = smoothstep(0.565, 0.635, bar) * smoothstep(0.02, 0.07, h) * smoothstep(0.42, 0.18, h) * 0.85;
  vec3 tc = mix(uCloudShade, uCloudLit, 0.8) + uRim * (0.12 + pow(s, 4.0) * 0.5);
  acc = over(acc, mix(uHorizon, tc, 0.45 + 0.55 * haze), ba);

  // The drifting bands: bright where they thin out toward the light, shadowed where they are thick.
  vec2 p = bandSpace(d);
  vec2 q = p + (vec2(fbm3(p * 0.8 + 3.1), fbm3(p * 0.8 + 21.7)) - 0.5) * 0.8;
  float f = bands(q);
  vec2 toSun = normalize(bandSpace(L) - p + vec2(1e-4));
  float f2 = bands(q + toSun * 0.3);
  float a = smoothstep(0.538, 0.59, f) * smoothstep(0.05, 0.2, h);
  float edge = clamp((f - f2) * 7.0 + 0.45, 0.0, 1.0);
  float body = smoothstep(0.58, 0.72, f);
  float tone = clamp(edge * (1.0 - body * 0.5) + (1.0 - body) * 0.3, 0.0, 1.0);
  vec3 mc = mix(uCloudShade, uCloudLit, smoothstep(0.25, 0.6, tone));
  mc += uRim * pow(s, 5.0) * (1.0 - body) * 0.45;
  mc = mix(uHorizon, mc, 0.6 + 0.4 * haze);
  acc = over(acc, mc, a * 0.96);
  return acc;
}
`;

const frag = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform float uStars;
uniform float uMoonSize;
uniform float uMoonDay;
varying vec3 vDir;
${cloudGLSL}

float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }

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
  // The wash is not perfectly even: broad, barely visible pools of lighter and deeper colour.
  col *= 0.96 + 0.08 * vnoise(d.xz / (hc + 0.5) * 1.3 + 40.0);

  if (uStars > 0.01 && h > 0.03) {
    // The river of heaven: a band of soft light across the night, thick with small stars.
    float bd = dot(d, normalize(vec3(0.42, 0.5, -0.76)));
    float river = exp(-bd * bd * 11.0);
    vec2 rp = d.xz / (h + 0.45) * 2.6;
    float dust = fbm3(rp + 5.0) * 0.6 + fbm3(rp * 3.1) * 0.4;
    float rise = smoothstep(0.03, 0.3, h) * uStars;
    col += vec3(0.3, 0.38, 0.72) * river * smoothstep(0.3, 0.75, dust) * 0.2 * rise;
    col += vec3(0.5, 0.3, 0.6) * river * smoothstep(0.55, 0.85, dust) * 0.06 * rise;
    for (int k = 0; k < 2; k++) {
      float grid = k == 0 ? 180.0 : 310.0;
      vec3 cell = floor(d * grid);
      float r = hash(cell + float(k) * 7.0);
      float tw = 0.6 + 0.4 * sin(uTime * 2.0 + r * 40.0);
      // Round points of light, a few of them larger and warmer than the rest.
      float big = k == 0 ? step(0.9993, r) : 0.0;
      float cut = k == 0 ? 0.9962 : 0.9975 - river * 0.006;
      float dot2 = length(fract(d * grid) - 0.5);
      float star = smoothstep(0.3 + 0.18 * big, 0.04, dot2) * step(cut, r);
      col += mix(vec3(0.86, 0.92, 1.0), vec3(1.0, 0.93, 0.8), big) * star * (k == 0 ? 1.0 + big : 0.55) * tw * rise;
    }
  }

  vec4 cl = cloudscape(d);
  col = col * (1.0 - cl.a) + cl.rgb;

  // The sun burns through thin cloud and is only dimmed by thick; its glow lies over everything.
  float s = clamp(dot(d, normalize(uSunDir)), 0.0, 1.0);
  col += uSunColor * (pow(s, 600.0) * 4.0 * (1.0 - cl.a * 0.7) + pow(s, 12.0) * 0.35 + pow(s, 3.0) * 0.09);
  float m = clamp(dot(d, normalize(uMoonDir)), 0.0, 1.0);
  float edge = 1.0 - 0.0007 * uMoonSize * uMoonSize;
  float disc = smoothstep(edge, edge + 0.00025, m);
  float moonVis = max(uStars, uMoonDay);
  vec3 moonCol = mix(vec3(1.0, 0.98, 0.94), vec3(0.85, 0.9, 1.0), uStars);
  col = mix(col, col + moonCol * (0.55 + 1.05 * uStars), disc * moonVis * (1.0 - cl.a * 0.45));
  col += moonCol * pow(m, 40.0 / uMoonSize) * 0.25 * uStars;
  col += moonCol * pow(m, 6.0) * 0.07 * uStars;
  col += moonCol * pow(m, 220.0 / uMoonSize) * 0.18 * uMoonDay * (1.0 - uStars);
  gl_FragColor = vec4(col, 1.0);
}
`;

// The cloudscape unrolled into a strip for the sea: compass bearing across, height above the horizon up.
export const PANO_TOP = 0.9;
const panoVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
const panoFrag = /* glsl */ `
varying vec2 vUv;
${cloudGLSL}
void main() {
  float a = vUv.x * 6.2831853;
  gl_FragColor = cloudscape(normalize(vec3(cos(a), vUv.y * ${PANO_TOP.toFixed(2)}, sin(a))));
}
`;

function noiseTexture() {
  const rnd = mulberry32(1234);
  const data = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < 256 * 256; i++) {
    const v = Math.floor(rnd() * 256);
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, 256, 256, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

// water: given the strip of cloud to mirror.
export function createSky(water = null) {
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
    uNoise: { value: noiseTexture() },
    uLightDir: { value: new THREE.Vector3(0, 1, 0) },
    uCloudLit: { value: new THREE.Color('#ffffff') },
    uCloudShade: { value: new THREE.Color('#a8c8f0') },
    uRim: { value: new THREE.Color('#fff6e6') },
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
  // Drawn after everything solid (it sits at the far plane), so only the sky that shows gets painted.
  m.renderOrder = 10;

  const pano = new THREE.WebGLRenderTarget(1024, 256, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: false,
  });
  const panoScene = new THREE.Scene();
  const panoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ uniforms, vertexShader: panoVert, fragmentShader: panoFrag, depthTest: false, depthWrite: false }),
  );
  quad.frustumCulled = false;
  panoScene.add(quad);
  if (water) water.uniforms.uClouds.value = pano.texture;

  return {
    mesh: m,
    uniforms,
    // Repaint the strip the sea reflects. Cheap enough to do every frame.
    renderPano(renderer) {
      const prev = renderer.getRenderTarget();
      renderer.setRenderTarget(pano);
      renderer.render(panoScene, panoCam);
      renderer.setRenderTarget(prev);
    },
  };
}
