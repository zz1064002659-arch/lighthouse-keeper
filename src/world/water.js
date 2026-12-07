import * as THREE from 'three';

const vert = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uWave;
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float wave = sin(w.x * 0.22 + uTime * 1.1) * 0.11
             + sin(w.z * 0.29 + uTime * 0.85) * 0.09
             + sin((w.x + w.z) * 0.55 + uTime * 1.9) * 0.035;
  float d = length(w.xz);
  // Swell that rolls toward the island; much stronger on spring tides.
  wave += (uWave - 1.0) * 0.16 * sin(d * 0.42 + uTime * 1.5 + sin(atan(w.z, w.x) * 3.0));
  wave *= (smoothstep(16.0, 34.0, d) * 0.75 + 0.25) * (0.7 + 0.3 * uWave);
  w.y = uLevel + wave;
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const frag = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uWave;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uNight;
uniform vec3 uBeamDir;
uniform float uBeam;
uniform sampler2D uClouds;
uniform float uCloudTurn;
uniform vec3 uCloudTint;
uniform vec3 uSkyTop;
varying vec3 vWorld;

float shoreMod(vec2 p) {
  float a = atan(p.y, p.x);
  return 1.0 + 0.1 * sin(3.0 * a + 0.5) + 0.06 * sin(5.0 * a + 2.0) + 0.04 * sin(7.0 * a + 4.1);
}
float baseH(vec2 p) {
  float r = length(p) / shoreMod(p);
  if (r < 16.0) return 1.2;
  if (r < 19.5) { float t = clamp((r - 16.0) / 3.5, 0.0, 1.0); t = t * t * (3.0 - 2.0 * t); return 1.2 - 0.75 * t; }
  if (r < 33.0) return 0.45 - 1.45 * ((r - 19.5) / 13.5);
  if (r < 46.0) return -1.0 - 1.2 * ((r - 33.0) / 13.0);
  return max(-7.0, -2.2 - (r - 46.0) * 0.35);
}

void main() {
  float h = baseH(vWorld.xz);
  float depth = uLevel - h;
  // Glass-clear aqua over the sand, deepening through turquoise to a strong blue past the flats.
  vec3 col = mix(uShallow, uDeep, smoothstep(0.2, 5.0, depth));
  col = mix(col, uShallow * 1.06 + vec3(0.05, 0.07, 0.04), smoothstep(1.5, 0.15, depth) * 0.4);
  vec2 p = vWorld.xz;
  // A net of light on the sandy bottom where the water is shallow.
  float ca = sin(p.x * 2.1 + uTime * 1.1 + sin(p.y * 1.3 + uTime * 0.9) * 1.4) * sin(p.y * 2.4 - uTime * 0.9 + sin(p.x * 1.7 - uTime * 0.7) * 1.4);
  float net = smoothstep(0.16, 0.0, abs(ca));
  col += vec3(0.85, 1.0, 0.9) * net * smoothstep(1.7, 0.2, depth) * smoothstep(0.02, 0.2, depth) * 0.09 * (1.0 - uNight);

  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (n.y < 0.0) n = -n;
  // Small ripples riding the swell: they break the sky's reflection up and make the sun glitter.
  // Five wave trains on unrelated headings over a slow warp, so no grid shows in the highlights.
  vec2 q = p + 0.7 * vec2(sin(p.y * 0.31 + uTime * 0.3), sin(p.x * 0.27 - uTime * 0.25));
  vec2 rip = vec2(0.92, 0.39) * cos(dot(q, vec2(0.92, 0.39)) * 1.3 + uTime * 1.2) * 0.5
           + vec2(-0.45, 0.89) * cos(dot(q, vec2(-0.45, 0.89)) * 2.3 + uTime * 1.7) * 0.4
           + vec2(0.31, -0.95) * cos(dot(q, vec2(0.31, -0.95)) * 3.7 + uTime * 2.3) * 0.3
           + vec2(-0.86, -0.5) * cos(dot(q, vec2(-0.86, -0.5)) * 5.9 + uTime * 2.9) * 0.22
           + vec2(0.7, 0.71) * cos(dot(q, vec2(0.7, 0.71)) * 8.3 - uTime * 3.4) * 0.15;
  float calm = smoothstep(260.0, 40.0, length(vWorld - cameraPosition));
  n = normalize(n + vec3(rip.x, 0.0, rip.y) * 0.05 * calm);
  vec3 v = normalize(cameraPosition - vWorld);
  float fres = pow(clamp(1.0 - dot(n, v), 0.0, 1.0), 3.0);
  // What the sea mirrors: the sky's own gradient, and the cumulus standing round the horizon.
  vec3 rd = reflect(-v, n);
  float rise = max(rd.y, 0.0) / max(length(rd.xz), 0.001);
  vec3 refl = mix(uSky, uSkyTop, smoothstep(0.0, 1.1, rise));
  vec4 cl = texture2D(uClouds, vec2((atan(rd.z, rd.x) + uCloudTurn) / 6.2831853, min(rise / 0.9, 1.0)));
  float ck = 0.9 * step(rise, 0.9);
  refl = refl * (1.0 - cl.a * ck) + cl.rgb * uCloudTint * ck;
  col = mix(col, refl, fres * 0.68);
  vec3 hv = normalize(uSunDir + v);
  float nh = clamp(dot(n, hv), 0.0, 1.0);
  // Moonlight lays a soft path on the water rather than a white sheet.
  col += uSunColor * (pow(nh, 260.0) * 2.4 + pow(nh, 36.0) * 0.16) * (1.0 - uNight * 0.72);

  float reach = 0.34 + 0.12 * uWave;
  float f = smoothstep(reach, 0.0, depth);
  float stripes = sin(depth * 22.0 / (0.6 + 0.4 * uWave) - uTime * 2.2 + sin(vWorld.x * 0.7 + vWorld.z * 0.5) * 1.6) * 0.5 + 0.5;
  // A crisp line at the very edge, then lacy bands that thin out with depth.
  float foam = f * f * (0.2 + 0.8 * smoothstep(0.35, 0.75, stripes)) + smoothstep(0.07, 0.0, depth);
  // Whitecaps on the open swell during spring tides.
  float crest = smoothstep(0.18, 0.36, vWorld.y - uLevel) * (uWave - 1.0) * 0.7;
  foam += crest * (0.5 + 0.5 * sin(vWorld.x * 1.3 + vWorld.z * 1.1 + uTime));
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * 0.8);

  vec2 bd = normalize(uBeamDir.xz);
  vec2 rel = vWorld.xz - vec2(-8.5, -3.5);
  float along = dot(rel, bd);
  float side = abs(rel.x * bd.y - rel.y * bd.x);
  float beam = uBeam * step(0.0, along) * smoothstep(along * 0.12 + 1.2, 0.0, side) * smoothstep(70.0, 10.0, along);
  col += vec3(1.0, 0.86, 0.55) * beam * 0.3;

  float alpha = clamp(0.36 + depth * 0.46, 0.36, 0.96);
  float dist = length(vWorld - cameraPosition);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(col, alpha);
}
`;

export function createWater() {
  const geo = new THREE.PlaneGeometry(700, 700, 220, 220);
  geo.rotateX(-Math.PI / 2);
  const uniforms = {
    uTime: { value: 0 },
    uLevel: { value: 0 },
    uWave: { value: 1 },
    uShallow: { value: new THREE.Color('#5fd0c6') },
    uDeep: { value: new THREE.Color('#1d5f8a') },
    uFoam: { value: new THREE.Color('#ffffff') },
    uSky: { value: new THREE.Color('#bfe3f5') },
    uSunDir: { value: new THREE.Vector3(0.3, 0.8, 0.2) },
    uSunColor: { value: new THREE.Color('#fff2d6') },
    uFogColor: { value: new THREE.Color('#d6e6f0') },
    uFogDensity: { value: 0.006 },
    uNight: { value: 0 },
    uBeamDir: { value: new THREE.Vector3(1, 0, 0) },
    uBeam: { value: 0 },
    uClouds: { value: null },
    uCloudTurn: { value: 0 },
    uCloudTint: { value: new THREE.Color('#ffffff') },
    uSkyTop: { value: new THREE.Color('#4aa9ee') },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
  });
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = 1;
  m.frustumCulled = false;
  return { mesh: m, uniforms };
}
