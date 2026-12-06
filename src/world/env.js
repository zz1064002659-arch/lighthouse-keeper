import * as THREE from 'three';
import { smoothstep, clamp } from '../util.js';
import { glowMats } from './props.js';

// clock: 0..1 over a day. Keyframes interpolate sky, light and fog.
const KEYS = [
  { t: 0.18, top: '#2e3a6e', hor: '#f0a29a', sun: '#ffb08a', si: 1.3, amb: '#8a7fb0', ai: 0.6, fog: '#d9a8a8' },
  { t: 0.235, top: '#4f8ad6', hor: '#fbdcb8', sun: '#ffdcae', si: 2.3, amb: '#b4bfe2', ai: 0.85, fog: '#e6dcd6' },
  { t: 0.3, top: '#4f96e0', hor: '#f4e6d0', sun: '#ffe6c0', si: 2.6, amb: '#b9c8e6', ai: 0.9, fog: '#dce6ea' },
  { t: 0.5, top: '#3f8ee0', hor: '#d2e9f6', sun: '#fff5e4', si: 2.8, amb: '#c8daf0', ai: 0.95, fog: '#d3e5ef' },
  { t: 0.68, top: '#4f82d0', hor: '#f6d6a6', sun: '#ffd096', si: 2.3, amb: '#c4b9d6', ai: 0.85, fog: '#e6d8c0' },
  { t: 0.77, top: '#2c3470', hor: '#f08a5c', sun: '#ff8a4e', si: 1.4, amb: '#9a7aa8', ai: 0.65, fog: '#c48878' },
  { t: 0.85, top: '#0c1232', hor: '#2b3160', sun: '#a9bcff', si: 0.55, amb: '#4a5a98', ai: 0.6, fog: '#1f2650' },
  { t: 1.0, top: '#0a0f2c', hor: '#262c58', sun: '#a9bcff', si: 0.5, amb: '#4a5a98', ai: 0.6, fog: '#1c2349' },
];
const parsed = KEYS.map((k) => ({
  ...k,
  top: new THREE.Color(k.top), hor: new THREE.Color(k.hor), sun: new THREE.Color(k.sun),
  amb: new THREE.Color(k.amb), fog: new THREE.Color(k.fog),
}));

function sample(clock) {
  const c = clamp(clock, parsed[0].t, 1);
  let i = 0;
  while (i < parsed.length - 2 && parsed[i + 1].t < c) i++;
  const a = parsed[i];
  const b = parsed[i + 1];
  const f = clamp((c - a.t) / (b.t - a.t), 0, 1);
  const out = {};
  for (const k of ['top', 'hor', 'sun', 'amb', 'fog']) out[k] = a[k].clone().lerp(b[k], f);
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
  const hemi = new THREE.HemisphereLight('#c8daf0', '#6b5a40', 0.9);
  scene.add(hemi);
  scene.fog = new THREE.FogExp2('#d3e5ef', 0.0065);

  const sunDir = new THREE.Vector3();
  const moonDir = new THREE.Vector3(-0.35, 0.62, -0.7).normalize();

  return {
    sun, hemi, sunDir, night: 0,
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
      hemi.intensity = s.ai;
      scene.fog.color.copy(s.fog);
      scene.fog.density = 0.0055 + night * 0.004;
      renderer.toneMappingExposure = 1.0 + night * 0.25;

      const sky = world.sky.uniforms;
      sky.uTop.value.copy(s.top);
      sky.uHorizon.value.copy(s.hor).lerp(s.fog, 0.35);
      sky.uSunDir.value.copy(sunDir);
      sky.uSunColor.value.copy(s.sun).multiplyScalar(1 - night);
      sky.uMoonDir.value.copy(moonDir);
      sky.uStars.value = night;
      sky.uTime.value = time;
      world.sky.mesh.position.copy(cameraPos);

      const w = world.water.uniforms;
      w.uSky.value.copy(s.hor).lerp(s.top, 0.3);
      w.uSunDir.value.copy(lightDir);
      w.uSunColor.value.copy(s.sun).multiplyScalar(0.8);
      // The far sea fades toward the sky's blue rather than the warm haze, and keeps its colour further out.
      w.uFogColor.value.copy(s.fog).lerp(s.top, 0.4);
      w.uFogDensity.value = scene.fog.density * 0.7;
      w.uShallow.value.set('#5fd0c6').lerp(new THREE.Color('#1f4f6e'), night * 0.85);
      w.uDeep.value.set('#1d5f8a').lerp(new THREE.Color('#07142e'), night * 0.9);
      w.uFoam.value.setScalar(1 - night * 0.7);
      w.uNight.value = night;

      for (const g of glowMats) g.mat.emissiveIntensity = g.day + (g.night - g.day) * night;
      return night;
    },
  };
}
