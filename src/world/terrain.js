import * as THREE from 'three';
import { mulberry32 } from '../util.js';

// Radial profile (before shoreline wobble):
//   plateau -> grassy slope -> everyday beach -> spring-tide flats -> drop-off
export const PLATEAU_R = 16;
export const SLOPE_R = 19.5;
export const BEACH_R = 33;
export const FLAT_R = 46;
export const TOP_H = 1.2;
export const SLOPE_BOTTOM = 0.45;
export const BEACH_BOTTOM = -1.0;
export const FLAT_BOTTOM = -2.2;

// Neap tide barely moves; spring tide drains the flats and then floods the whole beach.
export const TIDES = {
  neap: { low: -0.85, high: 0.0, wave: 1.0 },
  spring: { low: -2.02, high: 0.36, wave: 1.9 },
};
export const TIDE_LOW = TIDES.neap.low;
export const TIDE_HIGH = TIDES.neap.high;

// The deck grows east and south when the hall is enlarged; its north-west corner never moves,
// so a cell keeps its column and row for good.
const DECK_SIZES = { 1: [7, 5], 2: [8, 6], 3: [9, 7] };
export const DECK = { x0: -3.95, z0: -2.25, cell: 1.7, h: 1.45, level: 1 };
// Centre of the first deck: what the lighthouse door and the old paths were laid out around.
export const DECK_HOME = { x: 2, z: 2 };
export function deckSize(level) {
  const [cols, rows] = DECK_SIZES[level] || DECK_SIZES[1];
  return { cols, rows, w: cols * DECK.cell, d: rows * DECK.cell };
}
export function setDeckLevel(level) {
  const s = deckSize(level);
  DECK.level = DECK_SIZES[level] ? level : 1;
  Object.assign(DECK, s);
  DECK.cx = DECK.x0 + DECK.w / 2;
  DECK.cz = DECK.z0 + DECK.d / 2;
}
setDeckLevel(1);

export const DOCK = { z: 9, x0: 14, x1: 38, w: 2.4, h: 1.1 };
export const LIGHTHOUSE_POS = new THREE.Vector3(-8.5, TOP_H, -3.5);
export const SHOP_POS = new THREE.Vector3(2, TOP_H, -5.4);
export const WRECK_POS = new THREE.Vector3(-25.5, 0, 36);

export function shoreMod(x, z) {
  const a = Math.atan2(z, x);
  return 1 + 0.1 * Math.sin(3 * a + 0.5) + 0.06 * Math.sin(5 * a + 2.0) + 0.04 * Math.sin(7 * a + 4.1);
}

const sm = (t) => {
  t = Math.min(1, Math.max(0, t));
  return t * t * (3 - 2 * t);
};

export function radial(x, z) {
  return Math.hypot(x, z) / shoreMod(x, z);
}

export function baseHeight(x, z) {
  const r = radial(x, z);
  if (r < PLATEAU_R) return TOP_H;
  if (r < SLOPE_R) return TOP_H - (TOP_H - SLOPE_BOTTOM) * sm((r - PLATEAU_R) / (SLOPE_R - PLATEAU_R));
  if (r < BEACH_R) return SLOPE_BOTTOM + (BEACH_BOTTOM - SLOPE_BOTTOM) * ((r - SLOPE_R) / (BEACH_R - SLOPE_R));
  if (r < FLAT_R) return BEACH_BOTTOM + (FLAT_BOTTOM - BEACH_BOTTOM) * ((r - BEACH_R) / (FLAT_R - BEACH_R));
  return Math.max(-7, FLAT_BOTTOM - (r - FLAT_R) * 0.35);
}

// Inverse of the beach profile: how far out the waterline sits for a given level.
export function radiusAtHeight(h) {
  if (h >= BEACH_BOTTOM) return SLOPE_R + ((SLOPE_BOTTOM - h) / (SLOPE_BOTTOM - BEACH_BOTTOM)) * (BEACH_R - SLOPE_R);
  return BEACH_R + ((BEACH_BOTTOM - h) / (BEACH_BOTTOM - FLAT_BOTTOM)) * (FLAT_R - BEACH_R);
}

export function heightAt(x, z) {
  const r = radial(x, z);
  const fade = 1 - sm((r - PLATEAU_R + 3) / 3);
  return baseHeight(x, z) + fade * (0.12 * Math.sin(x * 0.7) * Math.cos(z * 0.6) + 0.06 * Math.sin(x * 1.7 + z * 1.3));
}

export function onDeck(x, z, pad = 0.15) {
  return x > DECK.x0 - pad && x < DECK.x0 + DECK.w + pad && z > DECK.z0 - pad && z < DECK.z0 + DECK.d + pad;
}

export function onDock(x, z) {
  return x > DOCK.x0 - 1 && x < DOCK.x1 + 0.6 && Math.abs(z - DOCK.z) < DOCK.w / 2;
}

// The deck only exists once the keeper has raised the hall.
DECK.built = true;

export function groundAt(x, z) {
  if (DECK.built && onDeck(x, z)) return DECK.h;
  const h = heightAt(x, z);
  if (onDock(x, z)) return Math.max(h, DOCK.h);
  return h;
}

// Trodden paths: lighthouse door -> deck, deck -> dock, deck -> south beach.
const PATHS = [
  [-5.7, -2.0, -3.9, 0.6],
  [8.0, 3.2, 14.0, 9.0],
  [2.0, 6.3, 2.6, 13.0],
  [2.6, 13.0, 4.2, 21.5],
];
export function pathDist(x, z) {
  let best = Infinity;
  for (const [ax, az, bx, bz] of PATHS) {
    const dx = bx - ax;
    const dz = bz - az;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}

// Point on the strip between two water levels. t=0 near the high line, t=1 near the low line.
export function beachPoint(angle, t, low = TIDE_LOW, high = TIDE_HIGH) {
  const mod = shoreMod(Math.cos(angle), Math.sin(angle));
  const rHigh = radiusAtHeight(high) + 0.6;
  const rLow = radiusAtHeight(low) - 0.9;
  const r = (rHigh + (rLow - rHigh) * t) * mod;
  return new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r);
}

export function createTerrain() {
  const size = 150;
  const seg = 300;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const rnd = mulberry32(11);
  // The turf is the colour of the grass blades' feet, so bare ground and meadow read as one lawn.
  const grass = new THREE.Color('#66b444');
  const grass2 = new THREE.Color('#4f9f3c');
  const dirt = new THREE.Color('#c49a66');
  const path = new THREE.Color('#dcbb86');
  const sand = new THREE.Color('#fbeab6');
  const damp = new THREE.Color('#eed8a2');
  const flat = new THREE.Color('#c6b48e');
  const flat2 = new THREE.Color('#a4b4a2');
  const deep = new THREE.Color('#7f8c8a');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h);
    const r = radial(x, z);
    if (r < PLATEAU_R - 0.8) {
      c.copy(grass).lerp(grass2, (Math.sin(x * 0.35) * Math.cos(z * 0.41) + 1) * 0.35 + rnd() * 0.15);
    } else if (r < PLATEAU_R + 0.6) {
      c.copy(grass2).lerp(dirt, (r - (PLATEAU_R - 0.8)) / 1.4);
    } else if (r < SLOPE_R - 0.4) {
      c.copy(dirt).lerp(sand, (r - PLATEAU_R - 0.6) / (SLOPE_R - PLATEAU_R - 1.0));
    } else if (h > TIDES.spring.high) {
      c.copy(sand);
    } else if (h > TIDES.neap.low) {
      c.copy(sand).lerp(damp, 0.25 + 0.75 * sm((TIDES.spring.high - h) / (TIDES.spring.high - TIDES.neap.low)));
    } else if (h > FLAT_BOTTOM) {
      // Spring-tide flats: darker, rippled, with a seaweed tint.
      const k = (TIDES.neap.low - h) / (TIDES.neap.low - FLAT_BOTTOM);
      const ripple = Math.sin(r * 2.6 + Math.sin(x * 0.4) * 2 + Math.cos(z * 0.37) * 2) * 0.5 + 0.5;
      c.copy(damp).lerp(flat, sm(k * 2.2)).lerp(flat2, ripple * 0.45 * sm(k * 1.5));
    } else {
      c.copy(flat2).lerp(deep, Math.min(1, (FLAT_BOTTOM - h) / 2));
    }
    if (r < SLOPE_R + 1.5) {
      const pd = pathDist(x, z);
      if (pd < 1.1) c.lerp(path, (1 - sm((pd - 0.45) / 0.65)) * 0.85);
    }
    const j = (rnd() - 0.5) * 0.035;
    colors[i * 3] = c.r + j;
    colors[i * 3 + 1] = c.g + j;
    colors[i * 3 + 2] = c.b + j;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  // Sand the tide has just left stays dark and glossy for a while, so the waterline's travel reads at a glance.
  const wet = { value: TIDE_HIGH };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWet = wet;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uWet;\nvarying float vH;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float wetK = smoothstep(uWet + 0.16, uWet - 0.06, vH);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.83, 0.86), wetK);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= mix(1.0, 0.32, wetK);');
  };
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true;
  m.userData.wet = wet;
  return m;
}
