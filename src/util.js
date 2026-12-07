import * as THREE from 'three';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function pickWeighted(weights) {
  let total = 0;
  for (const k in weights) total += weights[k];
  let r = Math.random() * total;
  for (const k in weights) {
    r -= weights[k];
    if (r <= 0) return k;
  }
  return Object.keys(weights)[0];
}

export function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function angleDamp(a, b, lambda, dt) {
  let d = b - a;
  d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * (1 - Math.exp(-lambda * dt));
}

export function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, flatShading: true, ...opts });
}

// Smooth-shaded material for organic shapes.
export function smooth(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.78, ...opts });
}

// Lathe from [x, y] pairs (or Vector2s). The profile is re-ordered so faces always point outward.
export function lathe(pts, seg = 28) {
  let v = pts.map((p) => (p.isVector2 ? p : new THREE.Vector2(p[0], p[1])));
  // Signed area of the profile closed through the axis: counter-clockwise means outward normals.
  const loop = [...v, new THREE.Vector2(0, v[v.length - 1].y), new THREE.Vector2(0, v[0].y)];
  let area = 0;
  for (let i = 0; i < loop.length; i++) {
    const a = loop[i];
    const b = loop[(i + 1) % loop.length];
    area += a.x * b.y - b.x * a.y;
  }
  if (area < 0) v = v.slice().reverse();
  return new THREE.LatheGeometry(v, seg);
}

// Inverted-hull ink outline, the same line weight language as the UI icons.
const outlineMats = new Map();
function outlineMat(thick, color) {
  const key = `${thick}|${color}`;
  if (!outlineMats.has(key)) {
    const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\ntransformed += normalize(normal) * ${thick.toFixed(4)};`,
      );
    };
    m.customProgramCacheKey = () => `outline${key}`;
    // The hull is pushed out along the normal by a fixed amount: it does not care which mesh it is on.
    m.userData.bakeOk = true;
    outlineMats.set(key, m);
  }
  return outlineMats.get(key);
}

export function addOutline(root, thick = 0.018, color = '#3a2a24') {
  const targets = [];
  root.traverse((o) => {
    if (!o.isMesh || o.userData.noOutline) return;
    const m = o.material;
    if (!m.isMeshStandardMaterial || m.transparent || m.side === THREE.DoubleSide) return;
    targets.push(o);
  });
  for (const o of targets) {
    const hull = new THREE.Mesh(o.geometry, outlineMat(thick, color));
    hull.userData.noOutline = true;
    hull.userData.isOutline = true;
    o.add(hull);
  }
  return root;
}

export function mesh(geo, mat, x = 0, y = 0, z = 0, parent = null) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}

export function textTexture(text, opts = {}) {
  const {
    w = 256, h = 256, font = 'bold 150px "Noto Serif SC","Songti SC","SimSun",serif',
    color = '#ffffff', bg = null, vertical = false, lineGap = 1.05,
  } = opts;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (bg) {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
  }
  g.fillStyle = color;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (vertical) {
    const chars = [...text];
    const size = parseInt(font.match(/(\d+)px/)[1], 10) * lineGap;
    const start = h / 2 - ((chars.length - 1) * size) / 2;
    chars.forEach((ch, i) => g.fillText(ch, w / 2, start + i * size));
  } else {
    g.fillText(text, w / 2, h / 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
