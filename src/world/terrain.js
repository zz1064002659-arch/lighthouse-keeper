import * as THREE from 'three';
import { mulberry32 } from '../util.js';

export const PLATEAU_R = 14;
export const SLOPE_R = 17;
export const BEACH_R = 29;
export const TOP_H = 1.2;
export const SLOPE_BOTTOM = 0.4;
export const BEACH_BOTTOM = -1.8;
export const TIDE_LOW = -0.9;
export const TIDE_HIGH = 0.05;

export const DECK = { cx: 2, cz: 2, cols: 7, rows: 5, cell: 1.7, h: 1.45 };
DECK.w = DECK.cols * DECK.cell;
DECK.d = DECK.rows * DECK.cell;
DECK.x0 = DECK.cx - DECK.w / 2;
DECK.z0 = DECK.cz - DECK.d / 2;

export const DOCK = { z: 9, x0: 10.5, x1: 31, w: 2.4, h: 1.1 };
export const LIGHTHOUSE_POS = new THREE.Vector3(-8.5, TOP_H, -3.5);
export const SHOP_POS = new THREE.Vector3(2, TOP_H, -5.4);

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
  return Math.max(-5, BEACH_BOTTOM - (r - BEACH_R) * 0.25);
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

export function groundAt(x, z) {
  if (onDeck(x, z)) return DECK.h;
  const h = heightAt(x, z);
  if (onDock(x, z)) return Math.max(h, DOCK.h);
  return h;
}

// Point on the beach strip that is exposed only at low tide.
export function beachPoint(angle, t) {
  const mod = shoreMod(Math.cos(angle), Math.sin(angle));
  const rHigh = SLOPE_R + ((SLOPE_BOTTOM - TIDE_HIGH) / (SLOPE_BOTTOM - BEACH_BOTTOM)) * (BEACH_R - SLOPE_R);
  const rLow = SLOPE_R + ((SLOPE_BOTTOM - TIDE_LOW) / (SLOPE_BOTTOM - BEACH_BOTTOM)) * (BEACH_R - SLOPE_R);
  const r = (rHigh + 0.5 + (rLow - rHigh - 1) * t) * mod;
  return new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r);
}

export function createTerrain() {
  const size = 100;
  const seg = 200;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const rnd = mulberry32(11);
  const grass = new THREE.Color('#8cbc62');
  const grass2 = new THREE.Color('#6fa152');
  const dirt = new THREE.Color('#b58d62');
  const sand = new THREE.Color('#f0dcaa');
  const wet = new THREE.Color('#cfb585');
  const deep = new THREE.Color('#9c8b6a');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h);
    const r = radial(x, z);
    if (r < PLATEAU_R - 0.8) {
      c.copy(grass).lerp(grass2, (Math.sin(x * 0.35) * Math.cos(z * 0.41) + 1) * 0.35 + rnd() * 0.15);
    } else if (r < PLATEAU_R + 0.4) {
      c.copy(grass2).lerp(dirt, (r - (PLATEAU_R - 0.8)) / 1.2);
    } else if (r < SLOPE_R - 0.4) {
      c.copy(dirt).lerp(sand, (r - PLATEAU_R - 0.4) / (SLOPE_R - PLATEAU_R - 0.8));
    } else if (h > TIDE_HIGH + 0.05) {
      c.copy(sand);
    } else if (h > TIDE_LOW - 0.1) {
      c.copy(sand).lerp(wet, 0.55 + 0.45 * ((TIDE_HIGH - h) / (TIDE_HIGH - TIDE_LOW)));
    } else {
      c.copy(wet).lerp(deep, Math.min(1, (TIDE_LOW - h) / 1.5));
    }
    const j = (rnd() - 0.5) * 0.04;
    colors[i * 3] = c.r + j;
    colors[i * 3 + 1] = c.g + j;
    colors[i * 3 + 2] = c.b + j;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 });
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true;
  return m;
}
