import * as THREE from 'three';
import { smoothstep, clamp } from '../util.js';
import { glowMats } from './props.js';

// clock: 0..1 over a day. Keyframes interpolate sky, light and fog.
// The look is a painted summer: a deep clean blue overhead, a pale turquoise horizon, and shadows
// that stay light and cool (amb = sky fill from above, gnd = bounce from below) rather than going brown.
// Each sky is three colours: top overhead, mid for the broad band above the horizon, hor for the wash on it.
const KEYS = [
  { t: 0.18, top: '#2e3c8c', mid: '#8f7cc0', hor: '#f8ac9c', sun: '#ffb08a', si: 1.3, amb: '#a094c8', gnd: '#6c6282', ai: 0.8, fog: '#dcaeb0' },
  { t: 0.235, top: '#2674e0', mid: '#78b8f0', hor: '#fbe2be', sun: '#ffdcae', si: 2.1, amb: '#c2ccf0', gnd: '#8e93ac', ai: 1.05, fog: '#e2e0de' },
  { t: 0.3, top: '#1668dc', mid: '#48aef0', hor: '#cdf2f2', sun: '#fff0d2', si: 2.4, amb: '#c6d8f6', gnd: '#93a2ba', ai: 1.15, fog: '#cfecf3' },
  { t: 0.5, top: '#0e5cd4', mid: '#38a4ee', hor: '#bdf0f2', sun: '#fff8ea', si: 2.5, amb: '#d0e2fa', gnd: '#98aac0', ai: 1.2, fog: '#c4e8f5' },
  { t: 0.68, top: '#2468d2', mid: '#7ab0e8', hor: '#f9daa8', sun: '#ffd096', si: 2.15, amb: '#ccc2e2', gnd: '#9a909e', ai: 1.05, fog: '#e8dcc4' },
  { t: 0.77, top: '#28307c', mid: '#9a62a0', hor: '#f88c5a', sun: '#ff9a5e', si: 1.5, amb: '#b89cc8', gnd: '#7c6888', ai: 0.95, fog: '#c88c7e' },
  { t: 0.85, top: '#0a1030', mid: '#161e4c', hor: '#2b3160', sun: '#a9bcff', si: 0.55, amb: '#4a5a98', gnd: '#2c3252', ai: 0.62, fog: '#1f2650' },
  { t: 1.0, top: '#080d2a', mid: '#131a44', hor: '#262c58', sun: '#a9bcff', si: 0.5, amb: '#4a5a98', gnd: '#2c3252', ai: 0.62, fog: '#1c2349' },
];
const COLS = ['top', 'mid', 'hor', 'sun', 'amb', 'gnd', 'fog'];
const parsed = KEYS.map((k) => {
  const out = { ...k };
  for (const c of COLS) out[c] = new THREE.Color(k[c]);
  return out;
});

const EXPOSURE = 1.0;
const WHITE = new THREE.Color('#ffffff');
const CLOUD_MOONLIT = new THREE.Color('#5a6aa4');
const CLOUD_NIGHT = new THREE.Color('#1a2250');
const CLOUD_MOONRIM = new THREE.Color('#6f84c8');
// Clear tropical shallows over the sand, a strong blue where the bottom drops away.
const SHALLOW = new THREE.Color('#58e0cf');
const DEEP = new THREE.Color('#2478c6');
const SHALLOW_NIGHT = new THREE.Color('#1a4763');
const DEEP_NIGHT = new THREE.Color('#07142e');

function sample(clock) {
  const c = clamp(clock, parsed[0].t, 1);
  let i = 0;
  while (i < parsed.length - 2 && parsed[i + 1].t < c) i++;
  const a = parsed[i];
  const b = parsed[i + 1];
  const f = clamp((c - a.t) / (b.t - a.t), 0, 1);
  const out = {};
  for (const k of COLS) out[k] = a[k].clone().lerp(b[k], f);
  out.si = a.si + (b.si - a.si) * f;
  out.ai = a.ai + (b.ai - a.ai) * f;
  return out;
}

export function createEnvironment(scene, renderer) {
  const sun = new THREE.DirectionalLight('#ffffff', 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const sc = sun.shadow.camera;
  sc.left = -50; sc.right = 50; sc.top = 50; sc.bottom = -50; sc.near = 1; sc.far = 190;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#d0e2fa', '#98aac0', 1.2);
  scene.add(hemi);
  scene.fog = new THREE.FogExp2('#d3e5ef', 0.0065);

  const sunDir = new THREE.Vector3();
  const moonDir = new THREE.Vector3(-0.35, 0.62, -0.7).normalize();

  return {
    sun, hemi, sunDir, night: 0,
    // The colour of the light right now, for whatever wants to pick it up (the clouds do).
    tint: new THREE.Color('#ffffff'),
    update(clock, world, cameraPos, time) {
      const s = sample(clock);
      const night = smoothstep(0.74, 0.86, clock);
      this.night = night;
      const dayT = clamp((clock - 0.18) / (0.8 - 0.18), 0, 1);
      const elev = Math.sin(dayT * Math.PI) * 0.8 + 0.32;
      // The sun travels through the southern sky (toward the default camera) so faces and shopfronts are lit.
      const az = 0.5 + dayT * 2.14;
      sunDir.set(Math.cos(az) * Math.cos(elev), Math.sin(elev), Math.sin(az) * Math.cos(elev)).normalize();
      const lightDir = sunDir.clone().lerp(moonDir, night).normalize();
      sun.position.copy(lightDir).multiplyScalar(95);
      sun.target.position.set(0, 0, 0);
      sun.color.copy(s.sun);
      sun.intensity = s.si;
      hemi.color.copy(s.amb);
      hemi.groundColor.copy(s.gnd);
      hemi.intensity = s.ai;
      scene.fog.color.copy(s.fog);
      scene.fog.density = 0.005 + night * 0.0045;
      renderer.toneMappingExposure = EXPOSURE + night * 0.25;
      this.tint.copy(s.sun).lerp(s.hor, 0.35);

      const sky = world.sky.uniforms;
      sky.uTop.value.copy(s.top);
      sky.uMid.value.copy(s.mid);
      sky.uHorizon.value.copy(s.hor).lerp(s.fog, 0.2);
      // The clouds take the light's colour on their bright side and the sky's own on their shadow side.
      sky.uCloudLit.value.copy(this.tint).lerp(WHITE, 0.5).lerp(CLOUD_MOONLIT, night);
      sky.uCloudShade.value.copy(s.mid).lerp(WHITE, 0.4).lerp(CLOUD_NIGHT, night);
      sky.uRim.value.copy(s.sun).multiplyScalar(1 - night).lerp(CLOUD_MOONRIM, night);
      sky.uLightDir.value.copy(lightDir);
      sky.uSunDir.value.copy(sunDir);
      sky.uSunColor.value.copy(s.sun).multiplyScalar(1 - night);
      sky.uMoonDir.value.copy(moonDir);
      sky.uStars.value = night;
      sky.uTime.value = time;
      world.sky.mesh.position.copy(cameraPos);

      const w = world.water.uniforms;
      w.uSky.value.copy(s.hor).lerp(s.mid, 0.3);
      w.uSkyTop.value.copy(s.mid).lerp(s.top, 0.35);
      w.uSunDir.value.copy(lightDir);
      w.uSunColor.value.copy(s.sun).multiplyScalar(0.8);
      // The far sea fades toward the sky's blue rather than the warm haze, and keeps its colour further out.
      w.uFogColor.value.copy(s.hor).lerp(s.top, 0.22);
      w.uFogDensity.value = scene.fog.density * 0.95;
      w.uShallow.value.copy(SHALLOW).lerp(SHALLOW_NIGHT, night * 0.93);
      w.uDeep.value.copy(DEEP).lerp(DEEP_NIGHT, night * 0.9);
      w.uFoam.value.setScalar(1 - night * 0.7);
      w.uNight.value = night;

      for (const g of glowMats) g.mat.emissiveIntensity = g.day + (g.night - g.day) * night;
      return night;
    },
  };
}
