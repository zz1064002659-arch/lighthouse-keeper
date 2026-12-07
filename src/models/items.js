import * as THREE from 'three';
import { mesh, smooth, lathe, addOutline } from '../util.js';
import { glow } from '../world/props.js';
import { ITEMS } from '../data.js';
import { bakeInPlace, instance } from '../bake.js';

// ---------- helpers ----------
const S = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
const cyl = (r0, r1, h, seg = 12) => new THREE.CylinderGeometry(r0, r1, h, seg);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function part(geo, mat, x, y, z, parent, sx = 1, sy = sx, sz = sx) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

// Detail that should not get an ink outline (eyes, glaze, decals).
function deco(geo, mat, x, y, z, parent, sx = 1, sy = sx, sz = sx) {
  const m = part(geo, mat, x, y, z, parent, sx, sy, sz);
  m.userData.noOutline = true;
  m.castShadow = false;
  return m;
}

// Flat cut-out (fins, tails, tags) from 2D points, centred on its thickness.
function flat(pts, depth, mat, parent, x = 0, y = 0, z = 0) {
  const sh = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  return mesh(geo, mat, x, y, z, parent);
}

function tube(points, r, mat, parent, seg = 20, radial = 8) {
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), seg, r, radial), mat, 0, 0, 0, parent);
}

function roundRect(w, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// Soft-edged slab lying on the ground plane: w × d footprint, hgt tall, bottom at y = 0.
function slabGeo(w, d, hgt, r = 0.06, bevel = 0.02) {
  const geo = new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, d - bevel * 2, r), {
    depth: hgt - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 8,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, bevel, 0);
  return geo;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const cache = {};
const once = (key, make) => cache[key] || (cache[key] = make());

const INK = () => once('ink', () => smooth('#2a1c16', { roughness: 0.35 }));
const WHITE = () => once('white', () => smooth('#fffaf0', { roughness: 0.4 }));

function eye(parent, x, y, z, r = 0.03) {
  deco(S(r, 10, 8), WHITE(), x, y, z, parent);
  deco(S(r * 0.62, 8, 6), INK(), x + r * 0.25, y, z + Math.sign(z || 1) * r * 0.5, parent);
}

// ---------- tide finds ----------
function fishModel(color, belly, glowing = false) {
  const g = new THREE.Group();
  const f = new THREE.Group();
  g.add(f);
  const mat = glowing
    ? glow(smooth(color, { roughness: 0.3, emissive: '#9fc8ff', emissiveIntensity: 0.5 }), 1.5, 0.45)
    : smooth(color, { roughness: 0.32, metalness: 0.2 });
  const fin = glowing ? glow(smooth('#bfe0ff', { emissive: '#9fc8ff', emissiveIntensity: 0.6 }), 1.8, 0.5) : smooth(new THREE.Color(color).multiplyScalar(0.72));
  if (glowing) {
    // Moonfish: a round, moon-pale disc with long trailing fins.
    part(S(0.19, 20, 14), mat, 0, 0, 0, f, 1.08, 1, 0.34);
    flat([[0, 0], [-0.2, 0.17], [-0.13, 0], [-0.2, -0.17]], 0.02, fin, f, -0.17, 0, 0);
    flat([[-0.1, 0], [0.07, 0], [-0.16, 0.2]], 0.02, fin, f, 0, 0.16, 0);
    flat([[-0.1, 0], [0.07, 0], [-0.16, -0.2]], 0.02, fin, f, 0, -0.16, 0);
    deco(S(0.07, 12, 8), smooth('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.5 }), -0.02, 0.03, 0.045, f, 1, 1, 0.3);
    eye(f, 0.13, 0.03, 0.05, 0.032);
    eye(f, 0.13, 0.03, -0.05, 0.032);
  } else {
    part(S(0.2, 20, 14), mat, 0, 0, 0, f, 1.5, 0.72, 0.42);
    deco(S(0.19, 18, 12), smooth(belly, { roughness: 0.4 }), 0.01, -0.035, 0, f, 1.42, 0.6, 0.45);
    flat([[0, 0], [-0.17, 0.13], [-0.11, 0], [-0.17, -0.13]], 0.022, fin, f, -0.27, 0, 0);
    flat([[-0.1, 0], [0.09, 0], [-0.06, 0.09]], 0.02, fin, f, -0.02, 0.135, 0);
    flat([[0, 0], [-0.1, -0.02], [-0.06, -0.09]], 0.016, fin, f, 0.1, -0.06, 0.085).rotation.x = 0.5;
    eye(f, 0.2, 0.035, 0.062);
    eye(f, 0.2, 0.035, -0.062);
  }
  f.rotation.x = -Math.PI / 2 * 0.92;
  f.rotation.z = 0.12;
  f.position.y = 0.09;
  return g;
}

function scallopGeo(r) {
  const geo = new THREE.SphereGeometry(r, 30, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const a = Math.atan2(z, x);
    const rim = 1 - y / r;
    // Ribs fan out from the hinge at -x; the shell is a little narrower there.
    const k = (1 + 0.075 * Math.cos(a * 11) * rim) * (1 - 0.16 * Math.max(0, -Math.cos(a)) * rim);
    p.setXYZ(i, x * k, y, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

// Growth rings and ribs: sphere UVs put v across the rings and u around the fan.
function clamTexture() {
  return canvasTex(256, 128, (c, w, hh) => {
    c.fillStyle = '#f6e2c0';
    c.fillRect(0, 0, w, hh);
    [[0.52, 10, '#d9a06a'], [0.66, 7, '#c98a58'], [0.78, 9, '#b9784a'], [0.9, 6, '#d9a06a']].forEach(([v, t, col]) => {
      c.fillStyle = col;
      c.fillRect(0, hh * v, w, t);
    });
    c.strokeStyle = 'rgba(150,96,56,0.35)';
    c.lineWidth = 2;
    for (let i = 0; i < 22; i++) {
      c.beginPath();
      c.moveTo((i + 0.5) * (w / 22), hh * 0.5);
      c.lineTo((i + 0.5) * (w / 22), hh);
      c.stroke();
    }
  });
}

function clamShell(parent, r, color, inner) {
  const sh = new THREE.Group();
  parent.add(sh);
  part(once(`scallop${r}`, () => scallopGeo(r)), color, 0, 0, 0, sh, 1, 0.42, 1);
  const disc = deco(new THREE.CircleGeometry(r * 0.97, 24), inner, 0, 0.002, 0, sh);
  disc.rotation.x = Math.PI / 2;
  return sh;
}

function starShellTexture() {
  return canvasTex(256, 256, (c, w, hh) => {
    const gr = c.createLinearGradient(0, 0, 0, hh);
    gr.addColorStop(0, '#ffe2a8');
    gr.addColorStop(0.5, '#f3b566');
    gr.addColorStop(1, '#d9823f');
    c.fillStyle = gr;
    c.fillRect(0, 0, w, hh);
    c.strokeStyle = 'rgba(160,80,30,0.45)';
    c.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.moveTo(0, 20 + i * 36);
      c.lineTo(w, 34 + i * 36);
      c.stroke();
    }
    c.fillStyle = '#fffbe8';
    for (let i = 0; i < 12; i++) {
      const x = (i * 71 + 20) % w;
      const y = (i * 47 + 30) % hh;
      const s = 9 + (i % 3) * 3;
      c.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const rr = k % 2 ? s * 0.32 : s;
        c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      c.fill();
    }
  });
}

const SPIRE = [[0, 0.4], [0.035, 0.36], [0.03, 0.335], [0.075, 0.28], [0.065, 0.25], [0.125, 0.18], [0.11, 0.145], [0.185, 0.05], [0.19, 0], [0.15, -0.07], [0.07, -0.12], [0, -0.13]];
function starShell(parent, s = 1) {
  const g = new THREE.Group();
  parent.add(g);
  const mat = once('starShellMat', () => smooth('#ffffff', { map: starShellTexture(), roughness: 0.35 }));
  part(once('spire', () => lathe(SPIRE, 24)), mat, 0, 0, 0, g);
  // The mouth of the shell, glazed pink inside.
  const lip = part(S(0.1, 14, 10), once('lip', () => smooth('#ffd9c8', { roughness: 0.3 })), 0.12, -0.04, 0.07, g, 1, 1.15, 0.7);
  lip.rotation.y = -0.5;
  deco(S(0.07, 12, 8), once('mouth', () => smooth('#c9605e', { roughness: 0.5 })), 0.15, -0.045, 0.1, g, 0.9, 1.1, 0.5).rotation.y = -0.5;
  g.scale.setScalar(s);
  return g;
}

function gearGeo(R = 0.17, r = 0.128, teeth = 8, hole = 0.055, depth = 0.05) {
  const sh = new THREE.Shape();
  const pitch = (Math.PI * 2) / teeth;
  for (let k = 0; k < teeth; k++) {
    [[0, r], [0.14, R], [0.42, R], [0.56, r]].forEach(([f, rad], i) => {
      const a = (k + f) * pitch;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (k === 0 && i === 0) sh.moveTo(x, y);
      else sh.lineTo(x, y);
    });
  }
  sh.closePath();
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  sh.holes.push(h);
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 16 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function barkTexture() {
  return canvasTex(128, 128, (c, w, hh) => {
    c.fillStyle = '#b58f62';
    c.fillRect(0, 0, w, hh);
    for (let i = 0; i < 46; i++) {
      c.strokeStyle = i % 3 ? 'rgba(110,78,48,0.35)' : 'rgba(236,214,176,0.4)';
      c.lineWidth = 1 + (i % 3);
      const x = (i * 37) % w;
      c.beginPath();
      c.moveTo(x, 0);
      c.bezierCurveTo(x + 6, hh * 0.3, x - 6, hh * 0.6, x + 3, hh);
      c.stroke();
    }
  });
}

function ringsTexture() {
  return canvasTex(64, 64, (c) => {
    c.fillStyle = '#ecd6ae';
    c.fillRect(0, 0, 64, 64);
    c.strokeStyle = 'rgba(150,104,60,0.6)';
    c.lineWidth = 2;
    for (const r of [6, 13, 20, 27]) {
      c.beginPath();
      c.arc(33, 31, r, 0, Math.PI * 2);
      c.stroke();
    }
  });
}

const BUILDERS = {
  fish: () => fishModel(ITEMS.fish.color, '#f4fbff'),
  moonfish: () => fishModel(ITEMS.moonfish.color, '#ffffff', true),

  kelp: () => {
    const g = new THREE.Group();
    const mats = [smooth('#4f8f4a', { roughness: 0.45 }), smooth('#6fae5a', { roughness: 0.45 }), smooth('#3f7a44', { roughness: 0.45 })];
    // Broad ruffled fronds fanning out from one holdfast.
    for (let i = 0; i < 3; i++) {
      const len = 0.62 - i * 0.07;
      const wid = 0.1 - i * 0.012;
      const left = [];
      const right = [];
      for (let j = 0; j <= 14; j++) {
        const s = j / 14;
        const w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, s * 0.92 + 0.08)), 0.55);
        const bend = Math.sin(s * 3.2 + i * 1.7) * 0.06 * s;
        const rf = Math.min(1, w / 0.03) * 0.014;
        left.push([s * len, bend + w + 0.003 + Math.sin(s * 22 + i) * rf]);
        right.push([s * len, bend - w - 0.003 + Math.sin(s * 19 + i * 2) * rf]);
      }
      const sh = new THREE.Shape([...left, ...right.reverse()].map(([x, y]) => new THREE.Vector2(x, y)));
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.022, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
      geo.rotateX(-Math.PI / 2);
      const leaf = mesh(geo, mats[i], 0, 0.02 + i * 0.022, 0, g);
      leaf.rotation.set(0, (i - 1) * 0.85 + 0.2, 0.06 + i * 0.05);
      // Midrib.
      deco(new THREE.BoxGeometry(len * 0.8, 0.006, 0.012), mats[(i + 1) % 3], len * 0.45, 0.034, 0, leaf);
    }
    part(S(0.075, 12, 10), mats[2], 0, 0.04, 0, g, 1, 0.6, 1);
    return g;
  },

  clam: () => {
    const g = new THREE.Group();
    const tex = once('clamTex', clamTexture);
    const shell = once('clamA', () => smooth('#ffffff', { map: tex, roughness: 0.45 }));
    const shell2 = once('clamB', () => smooth('#e8cfae', { map: tex, roughness: 0.45 }));
    const pearl = once('nacre', () => smooth('#fff3ea', { roughness: 0.2, metalness: 0.1 }));
    const bottom = clamShell(g, 0.17, shell2, pearl);
    bottom.rotation.x = Math.PI;
    bottom.position.y = 0.075;
    const top = clamShell(g, 0.17, shell, pearl);
    top.position.set(-0.155, 0.085, 0);
    top.children.forEach((c) => (c.position.x += 0.155));
    top.rotation.z = 0.5;
    part(S(0.085, 12, 10), smooth('#f6b99a', { roughness: 0.6 }), 0.02, 0.09, 0, g, 1.2, 0.5, 1);
    return g;
  },

  shrimp: () => {
    const g = new THREE.Group();
    const sgroup = new THREE.Group();
    g.add(sgroup);
    const a = smooth(ITEMS.shrimp.color, { roughness: 0.4 });
    const b = smooth('#f7a184', { roughness: 0.4 });
    let last = null;
    for (let i = 0; i < 7; i++) {
      const s = i / 6;
      const ang = 2.5 - s * 3.3;
      const r = 0.15;
      const size = 0.092 - s * 0.05;
      last = V(Math.cos(ang) * r, Math.sin(ang) * r, 0);
      part(S(size, 12, 10), i % 2 ? b : a, last.x, last.y, last.z, sgroup, 1, 1, 0.8);
    }
    // Head: eyes on stalks and long whiskers.
    const head = V(Math.cos(2.5) * 0.15, Math.sin(2.5) * 0.15, 0);
    for (const side of [-1, 1]) {
      deco(S(0.022, 8, 6), INK(), head.x - 0.07, head.y + 0.045, side * 0.05, sgroup);
      tube([V(head.x - 0.06, head.y + 0.02, side * 0.03), V(head.x - 0.2, head.y + 0.12, side * 0.08), V(head.x - 0.3, head.y + 0.06, side * 0.14)], 0.009, a, sgroup, 10, 5).userData.noOutline = true;
    }
    for (const t of [-0.5, 0, 0.5]) {
      const fan = flat([[0, -0.03], [0.11, -0.045], [0.13, 0], [0.11, 0.045], [0, 0.03]], 0.018, a, sgroup, last.x, last.y, 0);
      fan.rotation.z = -0.8 + t * 0.9 - Math.PI / 2;
    }
    sgroup.rotation.x = -Math.PI / 2 * 0.9;
    sgroup.position.y = 0.075;
    return g;
  },

  grape: () => {
    const g = new THREE.Group();
    const bead = smooth(ITEMS.grape.color, { roughness: 0.12, emissive: '#2f7a2a', emissiveIntensity: 0.35 });
    const stem = smooth('#4f8a44');
    for (let b = 0; b < 3; b++) {
      const a = b * 2.1 + 0.3;
      const len = 0.3 - b * 0.04;
      const tip = V(Math.cos(a) * len, 0.05, Math.sin(a) * len);
      tube([V(0, 0.04, 0), V(tip.x * 0.5, 0.11, tip.z * 0.5), tip], 0.016, stem, g, 10, 6);
      for (let i = 0; i < 7; i++) {
        const s = 0.25 + (i / 6) * 0.75;
        const side = i % 2 ? 1 : -1;
        const px = tip.x * s - Math.sin(a) * side * 0.04;
        const pz = tip.z * s + Math.cos(a) * side * 0.04;
        const r = 0.05 - (i % 3) * 0.006;
        part(S(r, 12, 10), bead, px, 0.06 + Math.sin(s * Math.PI) * 0.06 + (i % 3) * 0.012, pz, g);
        deco(S(r * 0.28, 6, 5), WHITE(), px - r * 0.4, 0.06 + Math.sin(s * Math.PI) * 0.06 + (i % 3) * 0.012 + r * 0.55, pz + r * 0.3, g);
      }
    }
    return g;
  },

  snail: () => {
    const g = new THREE.Group();
    const s = starShell(g, 1);
    s.rotation.z = 1.25;
    s.rotation.y = 0.4;
    s.position.set(0.08, 0.17, 0);
    return g;
  },

  wood: () => {
    const g = new THREE.Group();
    const bark = once('bark', () => smooth('#ffffff', { map: barkTexture(), roughness: 0.9 }));
    const cut = once('cut', () => smooth('#ffffff', { map: ringsTexture(), roughness: 0.8 }));
    const log = part(cyl(0.095, 0.115, 0.9, 14), bark, 0, 0.115, 0, g);
    log.rotation.z = Math.PI / 2;
    for (const [x, r] of [[0.452, 0.1], [-0.452, 0.082]]) {
      const d = deco(new THREE.CircleGeometry(r, 16), cut, x, 0.115, 0, g);
      d.rotation.y = Math.sign(x) * Math.PI / 2;
    }
    const br = part(cyl(0.04, 0.055, 0.26, 10), bark, 0.12, 0.2, 0.1, g);
    br.rotation.set(0.9, 0, -0.4);
    deco(new THREE.CircleGeometry(0.038, 12), cut, 0, 0.131, 0, br).rotation.x = -Math.PI / 2;
    part(S(0.05, 10, 8), bark, -0.2, 0.2, 0.02, g, 1, 0.5, 1);
    // A sprig that somehow survived the sea.
    const leaf = smooth('#7fbf6a');
    flat([[0, 0], [0.05, 0.035], [0.11, 0], [0.05, -0.035]], 0.012, leaf, g, -0.2, 0.24, 0.02).rotation.set(0, 0.5, 0.9);
    return g;
  },

  iron: () => {
    const g = new THREE.Group();
    const steel = smooth(ITEMS.iron.color, { metalness: 0.65, roughness: 0.38 });
    const rust = smooth('#a8643c', { metalness: 0.35, roughness: 0.7 });
    const gear = part(once('gear', () => gearGeo()), steel, 0, 0.12, 0, g);
    gear.rotation.set(-1.15, 0, 0.3);
    const link = part(new THREE.TorusGeometry(0.085, 0.028, 10, 20), rust, 0.17, 0.035, 0.12, g, 1.25, 1, 1);
    link.rotation.x = Math.PI / 2;
    const link2 = part(new THREE.TorusGeometry(0.075, 0.026, 10, 20), rust, 0.28, 0.08, 0.2, g, 1.25, 1, 1);
    link2.rotation.set(0.5, 0.8, 0.4);
    const bolt = part(cyl(0.028, 0.028, 0.2, 8), rust, -0.2, 0.03, 0.12, g);
    bolt.rotation.set(Math.PI / 2, 0, 0.6);
    part(cyl(0.05, 0.05, 0.035, 6), steel, -0.257, 0.03, 0.203, g).rotation.set(Math.PI / 2, 0, 0.6);
    return g;
  },

  algae: () => {
    const g = new THREE.Group();
    const m = once('algaeMat', () => glow(smooth(ITEMS.algae.color, { emissive: '#5ff0c0', emissiveIntensity: 0.6, roughness: 0.3 }), 2.4, 0.75));
    const core = once('algaeCore', () => glow(smooth('#eafff8', { emissive: '#bffff0', emissiveIntensity: 1 }), 3, 1.1));
    for (let i = 0; i < 6; i++) {
      const a = i * 1.25;
      const r = i ? 0.08 + (i % 2) * 0.05 : 0;
      const sz = 0.1 - i * 0.008;
      part(S(sz, 12, 10), m, Math.cos(a) * r, sz * 0.75, Math.sin(a) * r, g, 1, 0.85, 1);
    }
    for (let i = 0; i < 4; i++) deco(S(0.022, 8, 6), core, Math.cos(i * 1.9) * 0.13, 0.2 + i * 0.05, Math.sin(i * 1.9) * 0.13, g);
    return g;
  },

  gift: () => {
    const g = new THREE.Group();
    const cloth = smooth('#e06b86', { roughness: 0.7 });
    const cloth2 = smooth('#f6a5b8', { roughness: 0.7 });
    part(S(0.22, 18, 14), cloth, 0, 0.17, 0, g, 1, 0.8, 1);
    for (let i = 0; i < 6; i++) deco(S(0.03, 8, 6), cloth2, Math.cos(i * 1.05) * 0.2, 0.2 + (i % 2) * 0.05, Math.sin(i * 1.05) * 0.2, g);
    part(S(0.06, 10, 8), cloth, 0, 0.36, 0, g);
    for (const s of [-1, 1]) {
      const ear = part(new THREE.ConeGeometry(0.07, 0.2, 10), cloth, s * 0.1, 0.43, 0, g, 1, 1, 0.5);
      ear.rotation.z = -s * 0.75;
    }
    const tag = flat([[-0.07, -0.045], [0.07, -0.045], [0.07, 0.045], [-0.07, 0.045]], 0.012, WHITE(), g, 0.17, 0.3, 0.12);
    tag.rotation.set(-0.5, 0.6, 0.2);
    return g;
  },

  crate: () => {
    const g = new THREE.Group();
    const wood = smooth('#b98d5c', { roughness: 0.85 });
    const dark = smooth('#7a5534', { roughness: 0.85 });
    part(slabGeo(0.52, 0.42, 0.38, 0.03, 0.012), wood, 0, 0, 0, g);
    for (const y of [0.04, 0.34]) part(slabGeo(0.56, 0.46, 0.06, 0.03, 0.01), dark, 0, y - 0.03, 0, g);
    for (const [x, z] of [[-0.26, -0.21], [0.26, -0.21], [-0.26, 0.21], [0.26, 0.21]]) part(new THREE.BoxGeometry(0.05, 0.36, 0.05), dark, x, 0.19, z, g);
    const rope = part(new THREE.TorusGeometry(0.1, 0.022, 8, 18), smooth('#e2c891'), 0.05, 0.4, 0.02, g);
    rope.rotation.x = Math.PI / 2;
    return g;
  },
};

const QUALITY_COLORS = [null, '#ffd36a', '#d79bff'];

function beamGeo() {
  const geo = new THREE.CylinderGeometry(0.03, 0.17, 2.2, 16, 1, true);
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) col.fill(p.getY(i) < 0 ? 1 : 0, i * 3, i * 3 + 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.translate(0, 1.1, 0);
  return geo;
}

function ringGeo() {
  const geo = new THREE.RingGeometry(0.3, 0.36, 28);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.03, 0);
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3));
  return geo;
}

// Every find, dish and piece of furniture is modelled once and welded (see bake.js); what goes into
// the scene is a copy that shares the welded geometry.
const welded = {};

export function makeTideItem(id, quality = 0) {
  const g = new THREE.Group();
  const key = BUILDERS[id] ? id : 'crate';
  const tpl = welded[`tide:${key}`] || (welded[`tide:${key}`] = bakeInPlace(addOutline(BUILDERS[key](), 0.011)));
  g.add(instance(tpl));
  if (quality > 0) {
    const beamMat = new THREE.MeshBasicMaterial({
      color: QUALITY_COLORS[quality], transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexColors: true, side: THREE.DoubleSide, fog: false,
    });
    const beam = new THREE.Mesh(once('beamGeo', beamGeo), beamMat);
    beam.add(new THREE.Mesh(once('ringGeo', ringGeo), beamMat));
    g.add(beam);
    g.userData.beam = beam;
  }
  return g;
}

// ---------- dishes ----------
const PLATE = [[0, 0], [0.13, 0], [0.235, 0.04], [0.245, 0.052], [0.235, 0.058], [0.13, 0.024], [0, 0.024]];
const BOWL = [[0, 0], [0.085, 0], [0.095, 0.022], [0.115, 0.03], [0.2, 0.135], [0.205, 0.155], [0.19, 0.155], [0.17, 0.125], [0.1, 0.05], [0, 0.05]];

function plate(g, color = '#f6f1e6', rim = null) {
  part(once('plateGeo', () => lathe(PLATE, 28)), smooth(color, { roughness: 0.3 }), 0, 0, 0, g);
  if (rim) deco(new THREE.TorusGeometry(0.236, 0.007, 6, 36), smooth(rim, { roughness: 0.4 }), 0, 0.056, 0, g).rotation.x = Math.PI / 2;
}

function bowl(g, outer, liquid, opts = {}) {
  part(once('bowlGeo', () => lathe(BOWL, 28)), smooth(outer, { roughness: 0.3 }), 0, 0, 0, g);
  deco(new THREE.TorusGeometry(0.197, 0.008, 6, 36), smooth(opts.rim || '#e8c06a', { roughness: 0.35, metalness: 0.3 }), 0, 0.155, 0, g).rotation.x = Math.PI / 2;
  const d = deco(new THREE.CircleGeometry(0.178, 28), smooth(liquid, { roughness: 0.12, ...opts.liquid }), 0, 0.128, 0, g);
  d.rotation.x = -Math.PI / 2;
}

const DISHES = {
  skewer: (g) => {
    plate(g, '#3f4a5a', '#e8c06a');
    const stick = smooth('#ecd9a8');
    const skin = smooth('#d99a5b', { roughness: 0.45 });
    const char = smooth('#7a4a2a', { roughness: 0.6 });
    for (const [z, rot] of [[-0.07, 0.12], [0.07, -0.1]]) {
      const s = new THREE.Group();
      s.position.set(0, 0.07, z);
      s.rotation.y = rot;
      g.add(s);
      part(cyl(0.008, 0.008, 0.56, 6), stick, 0, 0, 0, s).rotation.z = Math.PI / 2;
      part(S(0.085, 14, 10), skin, 0, 0.012, 0, s, 1.75, 0.55, 0.62);
      flat([[0, 0], [-0.09, 0.07], [-0.06, 0], [-0.09, -0.07]], 0.014, char, s, -0.14, 0.012, 0).rotation.x = Math.PI / 2;
      for (const x of [-0.05, 0.01, 0.07]) deco(new THREE.BoxGeometry(0.012, 0.01, 0.085), char, x, 0.058, 0, s).rotation.y = 0.5;
      deco(S(0.012, 6, 5), INK(), 0.11, 0.035, 0.03, s);
    }
    const lemon = part(cyl(0.05, 0.05, 0.014, 14), smooth('#f6e27a', { roughness: 0.4 }), 0.14, 0.05, 0.13, g);
    lemon.rotation.x = 0.25;
  },

  soup: (g) => {
    bowl(g, '#b23a2c', '#e9e2b4');
    const kelp = smooth('#4f8f4a', { roughness: 0.4 });
    for (const [x, z, r] of [[-0.07, 0.04, 0.4], [0.05, -0.08, 1.6], [0.09, 0.06, 2.6]]) {
      const k = part(new THREE.TorusGeometry(0.035, 0.014, 8, 14), kelp, x, 0.135, z, g, 1, 1, 0.6);
      k.rotation.set(Math.PI / 2, 0, r);
    }
    const shell = smooth('#e6cda8', { roughness: 0.5 });
    const pearl = once('nacre', () => smooth('#fff3ea', { roughness: 0.2, metalness: 0.1 }));
    for (const [x, z, r] of [[-0.02, -0.06, 0.5], [0.0, 0.09, 2.2], [-0.11, -0.03, 4]]) {
      const c = new THREE.Group();
      c.position.set(x, 0.13, z);
      c.rotation.y = r;
      g.add(c);
      const a = clamShell(c, 0.05, shell, pearl);
      a.rotation.x = Math.PI;
      a.position.y = 0.02;
      const b = clamShell(c, 0.05, shell, pearl);
      b.rotation.z = 0.9;
      b.position.set(-0.04, 0.03, 0);
      part(S(0.026, 8, 6), smooth('#f6b99a'), 0, 0.024, 0, c, 1, 0.6, 1);
    }
    for (const [x, z] of [[0.1, -0.02], [-0.06, 0.1], [0.02, 0.01]]) deco(cyl(0.012, 0.012, 0.006, 8), smooth('#7fbf6a'), x, 0.131, z, g);
  },

  tempura: (g) => {
    plate(g, '#f6f1e6', '#c8402f');
    const paper = part(new THREE.BoxGeometry(0.3, 0.006, 0.3), smooth('#fffdf6'), 0, 0.045, 0, g);
    paper.rotation.y = 0.6;
    const batter = smooth('#f0c460', { roughness: 0.75 });
    const crumb = smooth('#f8dc8c', { roughness: 0.8 });
    const tail = smooth('#ef6a4a', { roughness: 0.4 });
    [[-0.05, 0.085, 0.03, 0.3, 0.12], [0.04, 0.09, -0.03, -0.5, 0.2], [0, 0.135, 0.01, 1.3, 0.3]].forEach(([x, y, z, ry, rz], i) => {
      const s = new THREE.Group();
      s.position.set(x, y, z);
      s.rotation.set(0, ry, rz);
      g.add(s);
      part(S(0.05, 12, 10), batter, 0, 0, 0, s, 2.5, 0.85, 0.95);
      for (let k = 0; k < 7; k++) deco(S(0.02, 6, 5), crumb, -0.09 + k * 0.03, 0.03 * Math.sin(k * 2 + i), 0.035 * Math.cos(k * 2.6 + i), s);
      for (const t of [-0.45, 0.45]) flat([[0, -0.015], [0.07, -0.035], [0.085, 0], [0.07, 0.035], [0, 0.015]], 0.014, tail, s, 0.115, 0, 0).rotation.set(Math.PI / 2, 0, t);
    });
    part(S(0.04, 10, 8), smooth('#ffffff', { roughness: 0.6 }), -0.15, 0.065, -0.1, g, 1, 0.75, 1);
    deco(S(0.016, 6, 5), smooth('#7fbf6a'), -0.15, 0.095, -0.1, g);
  },

  bowl: (g) => {
    bowl(g, '#2f5f8a', '#fbf8ee', { liquid: { roughness: 0.9 } });
    const rice = smooth('#fffdf6', { roughness: 0.9 });
    part(S(0.165, 18, 12), rice, 0, 0.115, 0, g, 1, 0.5, 1);
    const fishM = smooth('#f6a58a', { roughness: 0.35 });
    const stripe = smooth('#fff0e6');
    for (let i = 0; i < 3; i++) {
      const s = part(slabGeo(0.1, 0.055, 0.022, 0.02, 0.008), fishM, -0.07 + i * 0.035, 0.185 - i * 0.008, 0.045 + i * 0.012, g);
      s.rotation.set(0.25, 0.5, 0.25);
      deco(new THREE.BoxGeometry(0.08, 0.004, 0.006), stripe, 0, 0.024, 0, s);
    }
    const bead = smooth('#86cf72', { roughness: 0.12, emissive: '#2f7a2a', emissiveIntensity: 0.35 });
    for (let i = 0; i < 9; i++) part(S(0.024, 8, 6), bead, 0.07 + Math.cos(i * 2.4) * 0.04, 0.185 + (i % 3) * 0.014, -0.05 + Math.sin(i * 2.4) * 0.04, g);
    const kelp = smooth('#3f7a44', { roughness: 0.5 });
    for (const [x, z, r] of [[-0.05, -0.08, 0.3], [-0.02, -0.1, -0.2]]) part(new THREE.BoxGeometry(0.1, 0.008, 0.022), kelp, x, 0.19, z, g).rotation.y = r;
    deco(S(0.022, 8, 6), smooth('#c8402f', { roughness: 0.4 }), 0.0, 0.2, 0.0, g, 1, 0.7, 1);
  },

  snailyaki: (g) => {
    plate(g, '#4a3a34', '#e8c06a');
    const sauce = glow(smooth('#ffcf6a', { roughness: 0.15, emissive: '#ff9a3a', emissiveIntensity: 0.35 }), 0.9, 0.3);
    for (const [x, z, r] of [[-0.085, 0.03, 0.4], [0.09, -0.03, 2.4]]) {
      const s = starShell(g, 0.62);
      s.position.set(x, 0.12, z);
      s.rotation.set(0.2, r, 0.5);
      deco(S(0.045, 10, 8), sauce, 0.14, -0.05, 0.1, s, 1, 1, 0.6).rotation.y = -0.5;
    }
    const leaf = smooth('#5f9a55');
    flat([[0, 0], [0.07, 0.045], [0.16, 0], [0.07, -0.045]], 0.008, leaf, g, -0.05, 0.05, -0.12).rotation.set(Math.PI / 2, 0, 0.4);
    part(S(0.03, 8, 6), smooth('#c8402f', { roughness: 0.4 }), 0.02, 0.07, 0.13, g);
  },

  chazuke: (g) => {
    bowl(g, '#e9eef8', '#cfe6c0', { rim: '#8fb0e6', liquid: { emissive: '#bfe6ff', emissiveIntensity: 0.25 } });
    part(S(0.12, 16, 10), smooth('#fffdf6', { roughness: 0.9 }), 0, 0.12, 0, g, 1, 0.5, 1);
    const moon = glow(smooth('#e6f1ff', { roughness: 0.25, emissive: '#a8ccff', emissiveIntensity: 0.6 }), 1.6, 0.5);
    for (let i = 0; i < 2; i++) {
      const s = part(slabGeo(0.11, 0.06, 0.024, 0.02, 0.008), moon, -0.025 + i * 0.045, 0.172 - i * 0.006, 0.01 + i * 0.02, g);
      s.rotation.set(0.2, -0.4, 0.2);
    }
    const nori = smooth('#24352c', { roughness: 0.6 });
    for (let i = 0; i < 5; i++) deco(new THREE.BoxGeometry(0.05, 0.004, 0.008), nori, Math.cos(i * 1.7) * 0.03, 0.2, -0.03 + Math.sin(i * 1.7) * 0.03, g).rotation.y = i * 1.1;
    deco(S(0.02, 8, 6), smooth('#f2a9bf'), 0.06, 0.19, -0.05, g, 1, 0.6, 1);
    for (const [x, z] of [[0.12, 0.05], [-0.12, -0.04], [-0.05, 0.12]]) deco(cyl(0.012, 0.012, 0.006, 8), smooth('#7fbf6a'), x, 0.131, z, g);
  },
};

export function makeDish(recipeId) {
  const key = DISHES[recipeId] ? recipeId : 'skewer';
  let tpl = welded[`dish:${key}`];
  if (!tpl) {
    tpl = new THREE.Group();
    DISHES[key](tpl);
    addOutline(tpl, 0.008);
    welded[`dish:${key}`] = bakeInPlace(tpl);
  }
  const g = instance(tpl);
  g.scale.setScalar(1.25);
  return g;
}

// ---------- buildings ----------
function lanternTexture() {
  return canvasTex(256, 256, (c, w, hh) => {
    const gr = c.createLinearGradient(0, 0, 0, hh);
    gr.addColorStop(0, '#d8402c');
    gr.addColorStop(0.5, '#f0603c');
    gr.addColorStop(1, '#c8341f');
    c.fillStyle = gr;
    c.fillRect(0, 0, w, hh);
    c.strokeStyle = 'rgba(120,20,10,0.4)';
    c.lineWidth = 3;
    for (let y = 14; y < hh; y += 22) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    c.fillStyle = '#fff3d6';
    c.font = 'bold 84px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('食', w * 0.25, hh * 0.52);
    c.fillText('灯', w * 0.75, hh * 0.52);
  });
}

const LANTERN = [[0.1, 0.3], [0.17, 0.26], [0.225, 0.15], [0.24, 0], [0.225, -0.15], [0.17, -0.26], [0.1, -0.3]];
const TORO_ROOF = [[0, 0.3], [0.06, 0.27], [0.16, 0.16], [0.36, 0.05], [0.47, 0.06], [0.47, 0.02], [0.3, -0.02], [0, -0.02]];

function mats() {
  return once('buildMats', () => buildMats());
}

function buildMats() {
  const lt = lanternTexture();
  return {
    wood: smooth('#a06a40', { roughness: 0.8 }),
    woodTop: smooth('#b98252', { roughness: 0.6 }),
    dark: smooth('#4a2f1e', { roughness: 0.8 }),
    gold: smooth('#e8c06a', { roughness: 0.35, metalness: 0.5 }),
    red: smooth('#c8402f', { roughness: 0.75 }),
    stone: smooth('#a6a39a', { roughness: 0.95 }),
    stone2: smooth('#8f8c84', { roughness: 0.95 }),
    moss: smooth('#7a9a5a', { roughness: 1 }),
    paper: glow(smooth('#ffffff', { map: lt, emissive: '#ffffff', emissiveMap: lt, roughness: 0.6 }), 1.7, 0.12),
    fire: glow(smooth('#ffe2a0', { emissive: '#ffb34d', roughness: 0.5 }), 2.4, 0.05),
    ceramic: smooth('#4a6a8a', { roughness: 0.25 }),
    leaf: smooth('#3f7a4a', { roughness: 0.9 }),
    leaf2: smooth('#5a9a58', { roughness: 0.9 }),
    trunk: smooth('#6b4a32', { roughness: 0.9 }),
    cup: smooth('#f6f1e6', { roughness: 0.3 }),
    vermilion: smooth('#d2452f', { roughness: 0.55 }),
    soil: smooth('#5a4636', { roughness: 1 }),
    shoji: glow(smooth('#fff3d2', { emissive: '#ffc070', roughness: 0.7 }), 2.1, 0.18),
    blossom: [smooth('#ff9fc0', { roughness: 0.9 }), smooth('#ffb9d2', { roughness: 0.9 }), smooth('#ffd3e2', { roughness: 0.9 })],
    blooms: [smooth('#5ea6ff', { roughness: 0.6 }), smooth('#ff8fbc', { roughness: 0.6 }), smooth('#ffffff', { roughness: 0.6 }), smooth('#ffd84a', { roughness: 0.6 })],
  };
}

export function makeBuilding(type) {
  return instance(welded[`build:${type}`] || (welded[`build:${type}`] = bakeInPlace(buildBuilding(type))));
}

function buildBuilding(type) {
  const g = new THREE.Group();
  const M = mats();
  if (type === 'table') {
    // Low table with a floor cushion: the guest sits at +z.
    part(slabGeo(1.14, 0.8, 0.07, 0.08, 0.018), M.woodTop, 0, 0.385, -0.15, g);
    part(slabGeo(0.98, 0.64, 0.07, 0.04, 0.012), M.dark, 0, 0.32, -0.15, g);
    for (const [x, z] of [[-0.43, -0.43], [0.43, -0.43], [-0.43, 0.13], [0.43, 0.13]]) part(cyl(0.05, 0.038, 0.33, 10), M.dark, x, 0.165, z, g);
    // Tableware for one.
    const cup = part(once('cupGeo', () => lathe([[0, 0], [0.035, 0], [0.05, 0.07], [0.042, 0.07], [0.03, 0.015], [0, 0.015]], 14)), M.cup, 0.38, 0.455, -0.3, g);
    deco(new THREE.CircleGeometry(0.04, 12), smooth('#9fbf6a', { roughness: 0.2 }), 0, 0.055, 0, cup).rotation.x = -Math.PI / 2;
    for (const dz of [-0.012, 0.012]) part(cyl(0.006, 0.004, 0.3, 5), M.red, -0.38, 0.47, -0.02 + dz, g).rotation.set(Math.PI / 2, 0, 0.12);
    part(slabGeo(0.05, 0.03, 0.02, 0.008, 0.006), M.cup, -0.38, 0.455, -0.13, g);
    // Zabuton.
    part(slabGeo(0.66, 0.6, 0.13, 0.12, 0.05), M.red, 0, 0, 0.5, g);
    deco(S(0.035, 10, 8), M.gold, 0, 0.125, 0.5, g, 1, 0.5, 1);
    for (const [x, z] of [[-0.3, 0.23], [0.3, 0.23], [-0.3, 0.77], [0.3, 0.77]]) part(S(0.032, 8, 6), M.gold, x, 0.06, z, g);
    g.userData.seatOffset = new THREE.Vector3(0, 0, 0.5);
    g.userData.dishOffset = new THREE.Vector3(0, 0.46, -0.1);
  } else if (type === 'lanternPost') {
    part(slabGeo(0.42, 0.42, 0.14, 0.06, 0.02), M.stone, 0, 0, 0, g);
    part(cyl(0.055, 0.08, 2.3, 10), M.dark, 0, 1.25, 0, g);
    part(S(0.075, 10, 8), M.gold, 0, 2.42, 0, g, 1, 0.8, 1);
    tube([V(0, 2.12, 0), V(0.22, 2.3, 0), V(0.45, 2.33, 0), V(0.56, 2.24, 0)], 0.032, M.dark, g, 14, 8);
    part(S(0.034, 8, 6), M.dark, 0.56, 2.24, 0, g);
    const brace = part(cyl(0.022, 0.022, 0.34, 6), M.dark, 0.13, 2.02, 0, g);
    brace.rotation.z = -0.85;
    const sw = new THREE.Group();
    sw.position.set(0.56, 2.22, 0);
    g.add(sw);
    deco(cyl(0.006, 0.006, 0.14, 4), M.dark, 0, -0.07, 0, sw);
    part(once('lanternGeo', () => lathe(LANTERN, 22)), M.paper, 0, -0.47, 0, sw);
    for (const y of [-0.165, -0.775]) part(cyl(0.105, 0.105, 0.05, 14), M.dark, 0, y, 0, sw);
    for (const y of [-0.135, -0.805]) deco(new THREE.TorusGeometry(0.105, 0.012, 6, 20), M.gold, 0, y, 0, sw).rotation.x = Math.PI / 2;
    deco(cyl(0.005, 0.005, 0.1, 4), M.gold, 0, -0.86, 0, sw);
    part(cyl(0.022, 0.012, 0.12, 8), M.gold, 0, -0.96, 0, sw);
    g.userData.swing = sw;
  } else if (type === 'stoneLantern') {
    part(slabGeo(0.66, 0.66, 0.14, 0.1, 0.03), M.stone2, 0, 0, 0, g);
    part(once('toroShaft', () => lathe([[0, 0], [0.17, 0], [0.11, 0.12], [0.095, 0.5], [0.14, 0.62], [0, 0.62]], 16)), M.stone, 0, 0.13, 0, g);
    part(slabGeo(0.56, 0.56, 0.1, 0.12, 0.025), M.stone2, 0, 0.74, 0, g);
    // Fire box: four posts around a glowing core.
    part(new THREE.BoxGeometry(0.26, 0.3, 0.26), M.fire, 0, 0.99, 0, g).userData.noOutline = true;
    for (const [x, z] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) part(new THREE.BoxGeometry(0.07, 0.32, 0.07), M.stone, x, 0.99, z, g);
    part(once('toroRoof', () => lathe(TORO_ROOF, 24)), M.stone2, 0, 1.15, 0, g);
    part(S(0.075, 10, 8), M.stone, 0, 1.5, 0, g, 1, 1.25, 1);
    part(S(0.12, 10, 6), M.moss, 0.12, 1.3, 0.1, g, 1, 0.35, 1).userData.noOutline = true;
    part(S(0.1, 10, 6), M.moss, -0.2, 0.14, 0.2, g, 1, 0.4, 1).userData.noOutline = true;
  } else if (type === 'pine') {
    part(once('potGeo', () => lathe([[0, 0], [0.2, 0], [0.22, 0.03], [0.3, 0.26], [0.32, 0.3], [0.29, 0.31], [0.26, 0.27], [0, 0.27]], 20)), M.ceramic, 0, 0, 0, g);
    deco(new THREE.TorusGeometry(0.305, 0.014, 6, 28), M.cup, 0, 0.3, 0, g).rotation.x = Math.PI / 2;
    deco(cyl(0.265, 0.265, 0.02, 20), smooth('#5a4636', { roughness: 1 }), 0, 0.275, 0, g);
    part(S(0.07, 8, 6), M.stone, -0.14, 0.3, 0.1, g, 1, 0.6, 1);
    tube([V(0, 0.27, 0), V(0.08, 0.52, 0.02), V(-0.07, 0.78, 0), V(0.1, 1.02, -0.03), V(0.28, 1.1, 0)], 0.045, M.trunk, g, 20, 8);
    tube([V(-0.05, 0.72, 0), V(-0.22, 0.8, 0.05), V(-0.36, 0.78, 0.08)], 0.026, M.trunk, g, 10, 6);
    [[0.28, 1.14, 0, 0.3], [0.02, 1.08, -0.05, 0.22], [-0.36, 0.83, 0.08, 0.24], [0.2, 0.66, 0.06, 0.17]].forEach(([x, y, z, r], i) => {
      part(S(r, 14, 10), i % 2 ? M.leaf2 : M.leaf, x, y, z, g, 1, 0.48, 0.9);
      part(S(r * 0.6, 12, 8), i % 2 ? M.leaf : M.leaf2, x + r * 0.35, y + r * 0.22, z + r * 0.2, g, 1, 0.5, 1);
    });
  } else if (type === 'chime') {
    for (const x of [-0.34, 0.34]) {
      part(cyl(0.035, 0.045, 1.66, 8), M.dark, x, 0.83, 0, g);
      part(slabGeo(0.2, 0.3, 0.07, 0.03, 0.012), M.stone, x, 0, 0, g);
    }
    part(slabGeo(0.98, 0.1, 0.07, 0.03, 0.012), M.dark, 0, 1.64, 0, g);
    part(new THREE.BoxGeometry(0.76, 0.045, 0.05), M.dark, 0, 1.46, 0, g);
    const sw = new THREE.Group();
    sw.position.set(0, 1.44, 0);
    g.add(sw);
    deco(cyl(0.005, 0.005, 0.16, 4), M.dark, 0, -0.08, 0, sw);
    const glass = new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: 0.62, roughness: 0.08, side: THREE.DoubleSide, emissive: '#9fd8ff', emissiveIntensity: 0.15 });
    mesh(new THREE.SphereGeometry(0.15, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), glass, 0, -0.3, 0, sw);
    deco(new THREE.TorusGeometry(0.133, 0.009, 6, 24), smooth('#7fb8e6'), 0, -0.368, 0, sw).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) deco(S(0.022, 8, 6), smooth(['#f2a9bf', '#ffd36a', '#8fd0c8'][i]), Math.cos(i * 2.1) * 0.1, -0.24, Math.sin(i * 2.1) * 0.1, sw, 1, 1, 0.4);
    deco(cyl(0.004, 0.004, 0.26, 4), M.dark, 0, -0.44, 0, sw);
    deco(S(0.024, 8, 6), once('nacre', () => smooth('#fff3ea', { roughness: 0.2, metalness: 0.1 })), 0, -0.4, 0, sw);
    const strip = mesh(new THREE.PlaneGeometry(0.1, 0.34), smooth('#f6c1d0', { side: THREE.DoubleSide }), 0, -0.73, 0, sw);
    strip.castShadow = false;
    // Small shells strung on either side.
    for (const x of [-0.22, 0.22]) {
      deco(cyl(0.004, 0.004, 0.3, 4), M.dark, x, 1.29, 0, g);
      part(S(0.045, 10, 8), smooth('#f0dcc0', { roughness: 0.4 }), x, 1.13, 0, g, 1, 0.8, 0.5);
    }
    g.userData.swing = sw;
  } else if (type === 'fence') {
    // One span of vermilion railing, 1.7 long along x, standing on a grid line.
    const L = 1.7;
    for (const x of [-L / 2, L / 2]) {
      part(new THREE.BoxGeometry(0.1, 0.84, 0.1), M.vermilion, x, 0.42, 0, g);
      part(once('giboshi', () => lathe([[0, 0.17], [0.03, 0.15], [0.075, 0.08], [0.06, 0.03], [0.085, 0], [0, 0]], 12)), M.gold, x, 0.84, 0, g);
    }
    part(slabGeo(L + 0.06, 0.12, 0.07, 0.02, 0.012), M.vermilion, 0, 0.7, 0, g);
    part(new THREE.BoxGeometry(L - 0.1, 0.05, 0.06), M.vermilion, 0, 0.5, 0, g);
    part(new THREE.BoxGeometry(L - 0.1, 0.06, 0.07), M.dark, 0, 0.13, 0, g);
    for (let i = 0; i < 6; i++) part(new THREE.BoxGeometry(0.045, 0.34, 0.045), M.vermilion, -0.64 + i * 0.256, 0.32, 0, g);
    for (const x of [-0.42, 0.42]) deco(new THREE.BoxGeometry(0.1, 0.09, 0.13), M.gold, x, 0.735, 0, g);
  } else if (type === 'flowerBox') {
    part(slabGeo(1.04, 0.42, 0.3, 0.04, 0.015), M.wood, 0, 0.06, 0, g);
    part(slabGeo(1.1, 0.48, 0.06, 0.04, 0.012), M.dark, 0, 0.32, 0, g);
    for (const x of [-0.4, 0.4]) part(new THREE.BoxGeometry(0.14, 0.07, 0.44), M.dark, x, 0.035, 0, g);
    deco(new THREE.BoxGeometry(0.96, 0.03, 0.34), M.soil, 0, 0.37, 0, g);
    for (let i = 0; i < 9; i++) {
      const x = -0.4 + (i % 5) * 0.2 + (i > 4 ? 0.1 : 0);
      const z = i > 4 ? 0.09 : -0.08;
      const h = 0.2 + ((i * 7) % 4) * 0.045;
      part(S(0.1, 8, 6), i % 2 ? M.leaf2 : M.leaf, x + 0.03, 0.41, z + 0.02, g, 1, 0.55, 1).userData.noOutline = true;
      deco(cyl(0.008, 0.01, h, 5), M.leaf, x, 0.38 + h / 2, z, g);
      const head = M.blooms[(i * 3) % M.blooms.length];
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + i;
        deco(S(0.045, 8, 6), head, x + Math.cos(a) * 0.045, 0.39 + h, z + Math.sin(a) * 0.045, g, 1, 0.45, 1);
      }
      deco(S(0.03, 8, 6), M.gold, x, 0.405 + h, z, g, 1, 0.6, 1);
    }
  } else if (type === 'andon') {
    // Paper floor lamp on four splayed legs.
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const leg = part(new THREE.BoxGeometry(0.05, 1.08, 0.05), M.dark, x * 0.2, 0.54, z * 0.2, g);
      leg.rotation.set(z * 0.05, 0, -x * 0.05);
    }
    part(slabGeo(0.5, 0.5, 0.05, 0.03, 0.012), M.dark, 0, 0.3, 0, g);
    part(new THREE.BoxGeometry(0.36, 0.56, 0.36), M.shoji, 0, 0.66, 0, g).userData.noOutline = true;
    for (const y of [0.52, 0.8]) {
      deco(new THREE.BoxGeometry(0.39, 0.018, 0.39), M.dark, 0, y, 0, g);
    }
    for (const s of [-1, 1]) {
      deco(new THREE.BoxGeometry(0.018, 0.56, 0.39), M.dark, s * 0.06, 0.66, 0, g);
      deco(new THREE.BoxGeometry(0.39, 0.56, 0.018), M.dark, 0, 0.66, s * 0.06, g);
    }
    part(slabGeo(0.54, 0.54, 0.06, 0.03, 0.012), M.dark, 0, 0.94, 0, g);
    tube([V(-0.17, 0.99, 0), V(-0.12, 1.2, 0), V(0.12, 1.2, 0), V(0.17, 0.99, 0)], 0.02, M.dark, g, 14, 6);
    deco(S(0.03, 8, 6), M.gold, 0, 1.21, 0, g);
  } else if (type === 'sakuraPot') {
    part(once('potGeo2', () => lathe([[0, 0], [0.22, 0], [0.25, 0.04], [0.33, 0.3], [0.36, 0.35], [0.32, 0.36], [0.29, 0.31], [0, 0.31]], 20)), M.cup, 0, 0, 0, g);
    deco(new THREE.TorusGeometry(0.335, 0.016, 6, 28), M.ceramic, 0, 0.345, 0, g).rotation.x = Math.PI / 2;
    deco(new THREE.TorusGeometry(0.27, 0.012, 6, 28), M.ceramic, 0, 0.1, 0, g).rotation.x = Math.PI / 2;
    deco(cyl(0.29, 0.29, 0.02, 20), M.soil, 0, 0.315, 0, g);
    tube([V(0, 0.3, 0), V(-0.07, 0.6, 0.02), V(0.06, 0.9, 0), V(-0.02, 1.2, -0.02)], 0.055, M.trunk, g, 20, 8);
    tube([V(0.03, 0.8, 0), V(0.25, 1.0, 0.06), V(0.4, 1.22, 0.1)], 0.03, M.trunk, g, 10, 6);
    tube([V(-0.04, 0.66, 0), V(-0.26, 0.9, -0.08), V(-0.4, 1.06, -0.12)], 0.028, M.trunk, g, 10, 6);
    [[-0.02, 1.36, -0.02, 0.36], [0.42, 1.3, 0.1, 0.27], [-0.42, 1.14, -0.12, 0.26], [0.16, 1.58, 0.06, 0.24], [-0.2, 1.52, 0.12, 0.22], [0.12, 1.2, -0.26, 0.2]].forEach(([x, y, z, r], i) => {
      part(S(r, 14, 10), M.blossom[i % 3], x, y, z, g, 1, 0.78, 1);
    });
    for (let i = 0; i < 5; i++) deco(S(0.03, 6, 5), M.blossom[2], Math.cos(i * 1.9) * 0.2, 0.33, Math.sin(i * 1.9) * 0.2, g, 1, 0.3, 1);
  } else if (type === 'kamado') {
    // Clay cooking range: fire door to the front (+z), an iron pot under a wooden lid, a stub of chimney behind.
    const clay = once('kamadoClay', () => smooth('#e2d0b2', { roughness: 0.95 }));
    const soot = once('kamadoSoot', () => smooth('#2c2420', { roughness: 0.9 }));
    const iron = once('kamadoIron', () => smooth('#3a3a40', { roughness: 0.45, metalness: 0.5 }));
    part(slabGeo(1.08, 0.84, 0.1, 0.06, 0.02), M.stone2, 0, 0, 0, g);
    part(slabGeo(0.98, 0.74, 0.5, 0.16, 0.05), clay, 0, 0.1, 0, g);
    part(slabGeo(1.02, 0.78, 0.07, 0.1, 0.02), M.dark, 0, 0.6, 0, g);
    part(new THREE.BoxGeometry(0.34, 0.24, 0.06), soot, 0, 0.3, 0.35, g).userData.noOutline = true;
    part(new THREE.BoxGeometry(0.24, 0.13, 0.05), M.fire, 0, 0.26, 0.37, g).userData.noOutline = true;
    part(once('hagama', () => lathe([[0, 0], [0.19, 0], [0.26, 0.07], [0.27, 0.15], [0.31, 0.16], [0.31, 0.19], [0.25, 0.19], [0, 0.19]], 20)), iron, -0.14, 0.66, 0, g);
    part(cyl(0.235, 0.235, 0.045, 20), M.woodTop, -0.14, 0.875, 0, g);
    for (const dz of [-0.09, 0.09]) part(new THREE.BoxGeometry(0.4, 0.04, 0.05), M.dark, -0.14, 0.915, dz, g);
    part(cyl(0.07, 0.085, 0.72, 10), M.stone, 0.32, 1.02, -0.18, g);
    part(cyl(0.11, 0.11, 0.05, 10), M.dark, 0.32, 1.4, -0.18, g);
    // A small kettle on the second ring, and split logs stacked against the side.
    part(S(0.1, 12, 8), M.gold, 0.3, 0.74, 0.12, g, 1, 0.8, 1);
    for (let i = 0; i < 3; i++) {
      const log = part(cyl(0.05, 0.05, 0.42, 7), M.trunk, 0.62 + (i === 2 ? 0.0 : (i - 0.5) * 0.11), i === 2 ? 0.14 : 0.05, 0.02, g);
      log.rotation.x = Math.PI / 2;
    }
    // Where the cook stands, and where the steam comes off the pot.
    g.userData.cookOffset = new THREE.Vector3(-0.1, 0, 0.98);
    g.userData.potTop = new THREE.Vector3(-0.14, 1.0, 0);
  }
  g.traverse((o) => {
    if (o.isMesh && !o.userData.noOutline) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  addOutline(g, 0.014);
  // The hanging part swings as one piece.
  if (g.userData.swing) g.userData.swing.userData.live = true;
  return g;
}
