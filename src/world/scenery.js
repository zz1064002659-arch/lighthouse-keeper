import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { smooth, mesh, lathe, addOutline, mulberry32 } from '../util.js';
import {
  heightAt, radial, pathDist, deckSize, DECK, DOCK, LIGHTHOUSE_POS, SHOP_POS, WRECK_POS, PLATEAU_R, SLOPE_R, BEACH_R, FLAT_R,
} from './terrain.js';
import { TREE } from '../data.js';
import { glow, grassClumpGeometry, flowerGeometry, windMaterial, plankTexture } from './props.js';

const soft = (color, opts = {}) => smooth(color, { roughness: 0.92, ...opts });
const S = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);

function put(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

// Unit-radius lumpy ball with welded vertices so it shades smoothly.
function blobGeo(seed, amp = 0.1, detail = 3) {
  let geo = new THREE.IcosahedronGeometry(1, detail);
  geo.deleteAttribute('normal');
  geo.deleteAttribute('uv');
  geo = mergeVertices(geo, 1e-4);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 + seed * 1.7) * Math.sin(v.z * 2.9 + seed * 0.6)
      + 0.5 * Math.sin(v.x * 6.3 + seed * 2.1) * Math.sin(v.z * 5.7 + seed);
    v.multiplyScalar(1 + n * amp);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Foliage is shaded the way a background painter would block it in: a lit crown, a body tone and a
// cool underside, baked into vertex colours so every clump reads as three clean bands of paint.
function paintBands(geo, cut0 = -0.18, cut1 = 0.34) {
  const n = geo.attributes.normal;
  const col = new Float32Array(n.count * 3);
  const sm = (a, b, v) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < n.count; i++) {
    const up = n.getY(i) + n.getX(i) * 0.22;
    const a = sm(cut0 - 0.07, cut0 + 0.07, up);
    const b = sm(cut1 - 0.07, cut1 + 0.07, up);
    col[i * 3] = 0.52 + 0.3 * a + 0.3 * b;
    col[i * 3 + 1] = 0.66 + 0.22 * a + 0.2 * b;
    col[i * 3 + 2] = 0.74 + 0.1 * a + 0.06 * b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
const leaf = (color) => soft(color, { vertexColors: true });

const BARK = soft('#8a5c3c');
const BARK_RED = soft('#9a5a40');
const FIR_MATS = [leaf('#3a8458'), leaf('#46925a'), leaf('#559f5e')];
const MATSU_MATS = [leaf('#3a8a58'), leaf('#4c985c')];
const LEAF_MATS = [leaf('#5aa648'), leaf('#6cb44c'), leaf('#7cbe50')];
const SAKURA_MATS = [leaf('#f58fb6'), leaf('#fba6c6'), leaf('#ffbcd4')];
const LEAF_GEOS = [0, 1, 2].map((i) => paintBands(blobGeo(i * 2.3 + 1, 0.12)));
const ROCK_GEOS = [0, 1, 2, 3, 4].map((i) => blobGeo(i * 1.9 + 0.5, 0.2));
const STUMP = soft('#9a6a44');
const STUMP_TOP = soft('#e6c898');

// ------------------------------------------------------------------ painted foliage
// Every crown is a solid core wearing a coat of leaf cards: little paintings of a spray of leaves that
// always face the viewer but are lit as if they lay on the crown. That gives the soft, clumped edge of
// a background painting instead of a smooth ball.
const foliageUniforms = { uTime: { value: 0 } };
const frnd = mulberry32(77);

function cardTexture(kind) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const rnd = mulberry32(kind === 'leaf' ? 5 : kind === 'needle' ? 9 : 13);
  g.translate(64, 64);
  const disc = (x, y, r, fill) => {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  if (kind === 'leaf') {
    // A spray: a ring of leaves round the outside, shorter ones filling the middle.
    disc(0, 0, 30, '#dde6d6');
    for (let k = 0; k < 20; k++) {
      const outer = k < 12;
      g.save();
      g.rotate((k / (outer ? 12 : 8)) * Math.PI * 2 + (rnd() - 0.5) * 0.4);
      g.translate(0, outer ? -24 : -8);
      const len = outer ? 30 + rnd() * 9 : 26 + rnd() * 8;
      const wid = 19 + rnd() * 7;
      const grd = g.createLinearGradient(0, 0, 0, -len);
      grd.addColorStop(0, outer ? '#dae3d2' : '#e6ecdf');
      grd.addColorStop(1, '#ffffff');
      g.fillStyle = grd;
      g.beginPath();
      g.moveTo(0, 4);
      g.quadraticCurveTo(wid, -len * 0.45, 0, -len);
      g.quadraticCurveTo(-wid, -len * 0.45, 0, 4);
      g.fill();
      g.restore();
    }
  } else if (kind === 'needle') {
    disc(0, 0, 20, '#dfe7d8');
    for (let k = 0; k < 30; k++) {
      g.save();
      g.rotate((k / 30) * Math.PI * 2 + (rnd() - 0.5) * 0.2);
      const len = 38 + rnd() * 24;
      const grd = g.createLinearGradient(0, -10, 0, -len);
      grd.addColorStop(0, '#dde5d6');
      grd.addColorStop(1, '#ffffff');
      g.fillStyle = grd;
      g.beginPath();
      g.moveTo(-5.5, 0);
      g.lineTo(0, -len);
      g.lineTo(5.5, 0);
      g.fill();
      g.restore();
    }
  } else {
    disc(0, 0, 24, '#f1dfe7');
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI * 2 + rnd();
      const d = k === 0 ? 0 : 27 + rnd() * 14;
      const x = Math.cos(a) * d;
      const y = Math.sin(a) * d;
      const turn = rnd() * 6;
      for (let p = 0; p < 5; p++) {
        const b = turn + (p / 5) * Math.PI * 2;
        disc(x + Math.cos(b) * 8.5, y + Math.sin(b) * 8.5, 8.5, '#ffffff');
      }
      disc(x, y, 4, '#f3c9d8');
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const cardMats = {};
function cardMaterial(kind) {
  if (cardMats[kind]) return cardMats[kind];
  const mat = new THREE.MeshStandardMaterial({ map: cardTexture(kind), alphaTest: 0.5, vertexColors: true, roughness: 0.95 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = foliageUniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aCard;\nuniform float uTime;')
      .replace('#include <project_vertex>', `
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        // Sprays fold away as the camera pushes in among them, so a branch never papers over the lens.
        float cardScale = length(modelMatrix[0].xyz) * smoothstep(0.5, 2.4, -mvPosition.z);
        // Each spray of leaves stirs a little on its own.
        vec2 stir = vec2(sin(uTime * 1.7 + position.x * 2.3 + position.y * 1.9), cos(uTime * 1.3 + position.z * 2.1 + position.y * 1.3)) * 0.03;
        mvPosition.xy += (aCard + stir) * cardScale;
        gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => 'leafCard';
  cardMats[kind] = mat;
  return mat;
}

const pal = (lo, mid, hi) => ({ lo: new THREE.Color(lo), mid: new THREE.Color(mid), hi: new THREE.Color(hi) });
const PAL = {
  leaf: [pal('#2f8f5a', '#6cc04a', '#c8ee70'), pal('#2a8858', '#5cb450', '#b4e668'), pal('#3a9650', '#84c846', '#dcf07a')],
  sakura: [pal('#ee7fae', '#ffb0cc', '#ffe6f0')],
  fir: [pal('#226a5c', '#3b9264', '#84c878')],
  matsu: [pal('#22705a', '#3f9a60', '#92d07a')],
  azalea: [pal('#f0639c', '#ff94be', '#ffd6e6')],
};
const cardCol = new THREE.Color();
// t: 0 in the cool shade under the crown, 1 where the sun catches the top.
function cardTone(p, t, cards) {
  if (t < 0.5) cardCol.copy(p.lo).lerp(p.mid, t * 2);
  else cardCol.copy(p.mid).lerp(p.hi, (t - 0.5) * 2);
  if (frnd() < 0.1) cardCol.lerp(p.hi, 0.45);
  cards.r = cardCol.r;
  cards.g = cardCol.g;
  cards.b = cardCol.b;
}

// Cards scattered over a lump of foliage centred on (cx, cy, cz). (ox, oy, oz) is the heart of the whole
// crown: normals lean away from it so the tree shades as one mass rather than as separate balls.
function blobCards(cards, p, cx, cy, cz, rx, ry, rz, ox, oy, oz, { density = 1, minY = -0.55, flat = 0.3, size = 1 } = {}) {
  const r = (rx + ry + rz) / 3;
  const n = Math.round((84 * r * r + 16) * density);
  const turn = frnd() * 6;
  for (let i = 0; i < n; i++) {
    const dy = 1 - ((i + 0.5) / n) * (1 - minY);
    const ring = Math.sqrt(Math.max(0, 1 - dy * dy));
    const phi = i * 2.39996 + turn;
    const dx = Math.cos(phi) * ring;
    const dz = Math.sin(phi) * ring;
    const k = 0.8 + 0.28 * frnd();
    const x = cx + dx * rx * k;
    const y = cy + dy * ry * k;
    const z = cz + dz * rz * k;
    let nx = x - ox;
    let ny = y - oy;
    let nz = z - oz;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx = dx * 0.6 + (nx / nl) * 0.4;
    ny = dy * 0.6 + (ny / nl) * 0.4 + flat;
    nz = dz * 0.6 + (nz / nl) * 0.4;
    const l = Math.hypot(nx, ny, nz) || 1;
    const card = { x, y, z, nx: nx / l, ny: ny / l, nz: nz / l, size: Math.min(0.44, Math.max(0.24, r * 0.38)) * (0.8 + 0.45 * frnd()) * size, rot: frnd() * 6.283 };
    cardTone(p, sm01(-0.55, 0.8, (ny / l) * 0.7 + dy * 0.3 + (frnd() - 0.5) * 0.5), card);
    cards.push(card);
  }
}
function sm01(a, b, v) {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
function cardMesh(cards, kind) {
  const n = cards.length;
  const pos = new Float32Array(n * 12);
  const nor = new Float32Array(n * 12);
  const col = new Float32Array(n * 12);
  const uv = new Float32Array(n * 8);
  const off = new Float32Array(n * 8);
  const idx = [];
  cards.forEach((c, i) => {
    const cs = Math.cos(c.rot) * c.size;
    const sn = Math.sin(c.rot) * c.size;
    for (let k = 0; k < 4; k++) {
      const [u, v] = CORNERS[k];
      pos.set([c.x, c.y, c.z], i * 12 + k * 3);
      nor.set([c.nx, c.ny, c.nz], i * 12 + k * 3);
      col.set([c.r, c.g, c.b], i * 12 + k * 3);
      uv.set([(u + 1) / 2, (v + 1) / 2], i * 8 + k * 2);
      off.set([u * cs - v * sn, u * sn + v * cs], i * 8 + k * 2);
    }
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('aCard', new THREE.BufferAttribute(off, 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 1;
  const m = new THREE.Mesh(geo, cardMaterial(kind));
  m.userData.noOutline = true;
  return m;
}

// Tall dark conifer: the backdrop behind the hall.
function fir(scale = 1) {
  const g = new THREE.Group();
  put(new THREE.CylinderGeometry(0.13, 0.24, 1.5, 12), BARK, 0, 0.7, 0, g);
  [[1.6, 1.6, 1.5], [1.32, 1.45, 2.4], [1.02, 1.3, 3.25], [0.72, 1.1, 4.0], [0.42, 0.9, 4.65]].forEach(([r, h, y], i) => {
    const geo = new THREE.ConeGeometry(r, h, 22, 4);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const yy = p.getY(k);
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const rim = (0.5 - yy / h) ** 2;
      const wob = 1 + Math.sin(a * 7 + i * 2) * 0.1 * rim;
      p.setX(k, p.getX(k) * wob);
      p.setZ(k, p.getZ(k) * wob);
      if (yy < -h * 0.3) p.setY(k, yy - 0.16 * (0.5 + 0.5 * Math.sin(a * 7 + i * 2)));
    }
    geo.computeVertexNormals();
    paintBands(geo, 0.2, 0.52);
    mesh(geo, FIR_MATS[i % 3], 0, y, 0, g).rotation.y = i * 0.7;
  });
  // Boughs: sprays of needles thick along the skirt of every tier, thinning toward its peak.
  const cards = [];
  const p = PAL.fir[0];
  [[1.6, 1.6, 1.5], [1.32, 1.45, 2.4], [1.02, 1.3, 3.25], [0.72, 1.1, 4.0], [0.42, 0.9, 4.65]].forEach(([r, h, y], i) => {
    const n = Math.round(30 * r + 12);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + frnd() * 0.5 + i;
      const v = frnd() ** 1.6 * 0.82;
      const rr = r * (1 - v) * 1.03 + 0.04;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const card = {
        x: ca * rr, y: y - h / 2 + v * h - 0.12 * (1 - v), z: sa * rr,
        nx: ca * 0.74, ny: 0.56, nz: sa * 0.74, size: (0.3 + 0.2 * frnd()) * (0.75 + 0.25 * r), rot: frnd() * 6.283,
      };
      cardTone(p, Math.min(1, Math.max(0, 0.16 + 0.1 * i + v * 0.5 + (frnd() - 0.5) * 0.5)), card);
      cards.push(card);
    }
  });
  g.add(cardMesh(cards, 'needle'));
  g.scale.setScalar(scale);
  return g;
}

const limb = (pts, r0, mat, parent) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, pts.length * 5, r0, 8);
  // Taper toward the tip.
  const p = geo.attributes.position;
  const rings = pts.length * 5 + 1;
  const c = new THREE.Vector3();
  for (let i = 0; i < rings; i++) {
    const k = 1 - 0.6 * (i / (rings - 1));
    curve.getPointAt(i / (rings - 1), c);
    for (let j = 0; j <= 8; j++) {
      const idx = i * 9 + j;
      p.setXYZ(idx, c.x + (p.getX(idx) - c.x) * k, c.y + (p.getY(idx) - c.y) * k, c.z + (p.getZ(idx) - c.z) * k);
    }
  }
  geo.computeVertexNormals();
  return mesh(geo, mat, 0, 0, 0, parent);
};

// Japanese black pine: a leaning red trunk carrying flat clouds of needles.
function matsu(scale = 1) {
  const g = new THREE.Group();
  limb([[0, -0.1, 0], [0.22, 1.1, 0.05], [-0.12, 2.3, 0], [0.3, 3.3, -0.1], [0.2, 4.0, 0]], 0.26, BARK_RED, g);
  const pads = [[1.35, 2.55, 0.3, 1.05], [-1.25, 3.05, -0.2, 1.0], [0.95, 3.75, -0.65, 0.85], [0.2, 4.35, 0.05, 1.15], [-0.75, 1.95, 0.75, 0.72], [-0.45, 3.9, 0.75, 0.75]];
  const from = [[0.05, 1.9, 0.03], [-0.05, 2.5, 0], [0.25, 3.2, -0.08], null, [0.1, 1.5, 0.05], [0.2, 3.5, -0.05]];
  const cards = [];
  const p = PAL.matsu[0];
  pads.forEach(([x, y, z, r], i) => {
    if (from[i]) limb([from[i], [(from[i][0] + x) / 2, (from[i][1] + y) / 2 + 0.12, (from[i][2] + z) / 2], [x * 0.9, y - 0.12, z * 0.9]], 0.09, BARK_RED, g);
    const m = put(LEAF_GEOS[i % 3], MATSU_MATS[i % 2], x, y, z, g, r * 0.9, r * 0.32, r * 0.78);
    m.rotation.y = i * 1.3;
    put(LEAF_GEOS[(i + 1) % 3], MATSU_MATS[(i + 1) % 2], x + r * 0.35, y + r * 0.16, z - r * 0.2, g, r * 0.54, r * 0.23, r * 0.5).rotation.y = i * 2.1;
    // Each pad is a low cloud of needles, flat on top the way a gardener's shears leave it.
    blobCards(cards, p, x, y, z, r * 1.02, r * 0.4, r * 0.9, x, y - r, z, { density: 1.5, minY: -0.3, flat: 0.75, size: 0.82 });
    blobCards(cards, p, x + r * 0.35, y + r * 0.18, z - r * 0.2, r * 0.62, r * 0.3, r * 0.58, x, y - r, z, { density: 1.4, minY: -0.1, flat: 0.75, size: 0.8 });
  });
  g.add(cardMesh(cards, 'needle'));
  g.scale.setScalar(scale);
  return g;
}

let roundCount = 0;
// kind: 'leaf' for the broadleaves, 'sakura' for the cherries.
function roundTree(scale = 1, mats = LEAF_MATS, kind = 'leaf') {
  const g = new THREE.Group();
  limb([[0, -0.1, 0], [0.06, 0.8, 0.02], [-0.04, 1.6, 0], [0.05, 2.3, 0]], 0.22, BARK, g);
  limb([[0, 1.25, 0], [0.4, 1.7, 0.1], [0.75, 2.0, 0.2]], 0.09, BARK, g);
  limb([[0, 1.45, 0], [-0.35, 1.85, -0.2], [-0.6, 2.05, -0.3]], 0.08, BARK, g);
  const cards = [];
  const set = PAL[kind];
  const p = set[roundCount++ % set.length];
  [
    [0, 2.35, 0, 1.2], [0.85, 2.3, 0.3, 0.86], [-0.78, 2.25, -0.25, 0.84], [0.1, 2.2, -0.85, 0.8], [-0.15, 2.15, 0.85, 0.8],
    [0.5, 3.05, -0.2, 0.82], [-0.45, 3.1, 0.2, 0.78], [0.05, 3.55, 0, 0.66], [0.75, 1.85, -0.55, 0.52], [-0.7, 1.8, 0.55, 0.5], [0.6, 1.8, 0.7, 0.46],
  ].forEach(([x, y, z, r], i) => {
    const m = put(LEAF_GEOS[i % 3], mats[i % 3], x, y, z, g, r * 0.86, r * 0.72, r * 0.86);
    m.rotation.y = i * 1.3;
    blobCards(cards, p, x, y, z, r, r * 0.84, r, 0, 2.3, 0);
  });
  g.add(cardMesh(cards, kind === 'sakura' ? 'blossom' : 'leaf'));
  g.scale.setScalar(scale);
  return g;
}

function stump(scale) {
  const g = new THREE.Group();
  put(new THREE.CylinderGeometry(0.2, 0.27, 0.34, 12), STUMP, 0, 0.14, 0, g);
  put(new THREE.CylinderGeometry(0.19, 0.19, 0.02, 12), STUMP_TOP, 0, 0.32, 0, g).userData.noOutline = true;
  g.scale.setScalar(scale);
  g.visible = false;
  return g;
}

// The line of the old causeway running south from the deck out to the torii.
const CAUSE = { x: 4.2, z: 21.5, dx: 0.185, dz: 0.983 };
const causePoint = (s, side = 0) => [CAUSE.x + CAUSE.dx * s + CAUSE.dz * side, CAUSE.z + CAUSE.dz * s - CAUSE.dx * side];
function causeDist(x, z) {
  const dx = x - CAUSE.x;
  const dz = z - CAUSE.z;
  const t = dx * CAUSE.dx + dz * CAUSE.dz;
  if (t < -9 || t > 22) return 99;
  return Math.abs(dx * CAUSE.dz - dz * CAUSE.dx);
}

function makeTorii() {
  const g = new THREE.Group();
  const red = smooth('#d2452f', { roughness: 0.55 });
  const black = smooth('#2c2a30', { roughness: 0.6 });
  const stone = soft('#9a958c');
  const beam = (w, t, depth, up) => {
    const s = new THREE.Shape();
    const N = 14;
    for (let i = 0; i <= N; i++) {
      const x = -w + (2 * w * i) / N;
      const y = up * (x / w) ** 2;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    for (let i = N; i >= 0; i--) {
      const x = -w + (2 * w * i) / N;
      s.lineTo(x * 1.02, up * (x / w) ** 2 + t);
    }
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
    geo.translate(0, 0, -depth / 2);
    return geo;
  };
  for (const s of [-1, 1]) {
    const p = put(new THREE.CylinderGeometry(0.24, 0.3, 6.2, 18), red, s * 1.95, 2.9, 0, g);
    p.rotation.z = s * 0.03;
    put(new THREE.CylinderGeometry(0.34, 0.4, 1.0, 18), black, s * 2.02, 0.3, 0, g);
    put(new THREE.CylinderGeometry(0.5, 0.58, 0.5, 18), stone, s * 2.03, -0.25, 0, g);
  }
  put(new THREE.BoxGeometry(5.0, 0.34, 0.28), red, 0, 4.45, 0, g);
  put(new THREE.BoxGeometry(0.42, 0.72, 0.2), red, 0, 5.0, 0, g);
  put(new THREE.BoxGeometry(0.3, 0.5, 0.06), smooth('#e0b04a', { metalness: 0.5, roughness: 0.35 }), 0, 5.0, 0.12, g);
  mesh(beam(3.0, 0.34, 0.44, 0.3), red, 0, 5.4, 0, g);
  mesh(beam(3.25, 0.2, 0.6, 0.34), black, 0, 5.74, 0, g);
  // Sacred rope with paper streamers.
  const ropePts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    ropePts.push(new THREE.Vector3(-1.85 + t * 3.7, 4.05 - Math.sin(t * Math.PI) * 0.5, 0.22));
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts), 24, 0.07, 8), soft('#e8d9a8'), 0, 0, 0, g);
  const paper = new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.9 });
  const shide = [];
  for (const t of [0.25, 0.5, 0.75]) {
    const p = new THREE.Group();
    p.position.set(-1.85 + t * 3.7, 3.98 - Math.sin(t * Math.PI) * 0.5, 0.22);
    g.add(p);
    for (let k = 0; k < 3; k++) mesh(new THREE.PlaneGeometry(0.2, 0.22), paper, (k % 2) * 0.09 - 0.045, -0.12 - k * 0.2, 0, p).castShadow = false;
    shide.push(p);
  }
  addOutline(g, 0.03);
  g.userData.shide = shide;
  return g;
}

function makeWreck() {
  const g = new THREE.Group();
  const dark = soft('#5e4a3a');
  const darker = soft('#42332a');
  const keel = put(new THREE.CapsuleGeometry(0.17, 9.4, 4, 10), darker, 0, 0.1, 0, g);
  keel.rotation.z = Math.PI / 2;
  for (let i = 0; i < 10; i++) {
    const x = -4.2 + i * 0.93;
    const R = 0.5 + 1.3 * Math.sqrt(1 - (x / 5.4) ** 2);
    const broken = i === 2 || i === 5 || i === 8;
    const arc = broken ? Math.PI * (0.42 + (i % 3) * 0.08) : Math.PI;
    const rib = put(new THREE.TorusGeometry(R, 0.085, 8, 22, arc), i % 2 ? dark : darker, x, R + 0.1, 0, g);
    rib.rotation.set(0, Math.PI / 2, Math.PI);
  }
  const tex = plankTexture('#6a5444', '#3a2c24', 7);
  tex.repeat.set(1, 2);
  const hullMat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.95 });
  const hull = mesh(new THREE.CylinderGeometry(1.82, 1.82, 5.4, 16, 1, true, 3.5, 1.15), hullMat, -0.4, 1.9, 0, g);
  hull.rotation.z = Math.PI / 2;
  const hull2 = mesh(new THREE.CylinderGeometry(1.82, 1.82, 2.6, 12, 1, true, 4.85, 0.75), hullMat, 1.6, 1.9, 0, g);
  hull2.rotation.z = Math.PI / 2;
  const stem = put(new THREE.CapsuleGeometry(0.15, 2.3, 4, 10), darker, 5.0, 1.1, 0, g);
  stem.rotation.z = -0.55;
  const stern = put(new THREE.CapsuleGeometry(0.15, 1.8, 4, 10), darker, -4.9, 0.9, 0, g);
  stern.rotation.z = 0.4;
  const mast = new THREE.Group();
  mast.position.set(0.6, 0.2, 0);
  mast.rotation.set(0.22, 0, 0.42);
  g.add(mast);
  put(new THREE.CylinderGeometry(0.1, 0.17, 5.2, 10), dark, 0, 2.6, 0, mast);
  const yard = put(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), dark, 0, 4.3, 0, mast);
  yard.rotation.x = Math.PI / 2;
  const rag = new THREE.Shape();
  [[-1.2, 0], [1.2, 0], [1.1, -0.9], [0.7, -1.5], [0.45, -1.0], [0.1, -1.9], [-0.3, -1.2], [-0.7, -1.6], [-1.1, -0.7]].forEach(([x, y], i) => (i ? rag.lineTo(x, y) : rag.moveTo(x, y)));
  const sail = mesh(new THREE.ShapeGeometry(rag), new THREE.MeshStandardMaterial({ color: '#d9cdb2', side: THREE.DoubleSide, roughness: 1 }), 0, 4.25, 0, mast);
  sail.rotation.y = Math.PI / 2;
  // Sea chest and glowing algae: the reason to walk out here.
  const chest = new THREE.Group();
  chest.position.set(-1.6, 0.25, 0.5);
  chest.rotation.set(0.1, 0.5, -0.15);
  g.add(chest);
  put(new THREE.BoxGeometry(0.8, 0.45, 0.52), soft('#8a5a36'), 0, 0.22, 0, chest);
  const lid = put(new THREE.CylinderGeometry(0.26, 0.26, 0.8, 14, 1, false, 0, Math.PI), soft('#9a6840'), 0, 0.45, 0, chest);
  lid.rotation.set(0, 0, Math.PI / 2);
  const gold = smooth('#e0b04a', { metalness: 0.5, roughness: 0.35 });
  for (const x of [-0.28, 0.28]) put(new THREE.BoxGeometry(0.07, 0.48, 0.55), gold, x, 0.23, 0, chest);
  put(new THREE.BoxGeometry(0.12, 0.14, 0.05), gold, 0, 0.36, 0.27, chest);
  const algae = glow(new THREE.MeshStandardMaterial({ color: '#7af5d0', emissive: '#5ff0c0', roughness: 0.5 }), 2.4, 0.7);
  for (let i = 0; i < 14; i++) {
    const x = -4 + (i * 2.13) % 8;
    const m = put(S(0.1 + (i % 3) * 0.04, 10, 8), algae, x, 0.25 + ((i * 7) % 5) * 0.28, ((i % 2) * 2 - 1) * (0.6 + (i % 4) * 0.25), g, 1, 0.6, 1);
    m.castShadow = false;
  }
  return g;
}

function starGeometry() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const r = i % 2 ? 0.1 : 0.24;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.035, bevelSegments: 3 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function bandTexture() {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 64;
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#f4ecdc' : '#d2452f';
    g.fillRect(0, i * 8, 8, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  return t;
}

// Every tree on the island: x, z, kind (f fir, m black pine, r broadleaf, s sakura), size.
const TREES = [
  [-4, -11, 'f', 1.2], [-13, 3, 'm', 1.05], [-10.5, 8.5, 'r', 1.2], [9.5, -9.6, 'f', 1.3], [12.9, -2.6, 'r', 1.1],
  [-6, 11.5, 'm', 0.95], [-13, -8, 'r', 1.0], [7.5, -12, 'r', 0.9], [-1, -13.5, 'f', 0.95], [13.6, 3.0, 'm', 0.9],
  [-2.5, 13, 'r', 1.0], [5.9, 13.1, 'r', 0.9], [-14.3, -2, 'f', 0.9], [3.2, -11.8, 'f', 1.05], [-9.5, -10.5, 'f', 1.15],
  [-7.5, 4.6, 's', 1.15], [9.3, 12.1, 's', 0.9],
  [-12.2, 11.6, 'r', 0.95], [-15.6, 6.6, 'm', 0.85], [-11.6, -12.2, 'r', 0.9], [5.6, -14.6, 'f', 1.0], [12.2, -7.6, 'm', 0.95], [-8.6, 14.2, 'r', 0.85],
];

// Where the meadow blooms in a single colour, the way a painted field does: x, z, radius, palette.
const BLOOM = {
  blue: ['#3f8dff', '#5ea6ff', '#86c0ff', '#5ea6ff'],
  pink: ['#ff6fa6', '#ff8fbc', '#ffb4d2', '#ff8fbc'],
  white: ['#ffffff', '#fff7dc', '#ffffff', '#ffe9f0'],
  gold: ['#ffd23c', '#ffe26e', '#fff0a4', '#ffd23c'],
};
const DRIFTS = [
  [-10.6, 3.4, 4.2, 'blue'], [-4.6, 9.6, 4.0, 'pink'], [2.6, 12.4, 3.6, 'blue'], [6.8, -9.6, 3.1, 'gold'],
  [-11.4, -7.4, 3.6, 'pink'], [-6.4, -10.4, 3.2, 'white'], [-13.4, 7.6, 2.9, 'gold'], [-1.2, -9.6, 2.9, 'blue'],
  [12.4, 0.2, 2.7, 'pink'], [9.2, 11.0, 3.1, 'white'], [-8.6, 9.4, 2.4, 'white'], [-14.2, -2.4, 2.5, 'blue'], [11.6, -5.4, 2.4, 'white'],
];

// wingRect: the ground the hall's east wing will stand on once it is built.
export function makeScenery(scene, wingRect = null) {
  const rnd = mulberry32(42);
  const obstacles = [];
  const home = deckSize(1);
  const clear = (x, z, pad = 0) => {
    if (x > DECK.x0 - 0.8 - pad && x < DECK.x0 + home.w + 0.8 + pad && z > DECK.z0 - 0.8 - pad && z < DECK.z0 + home.d + 0.8 + pad) return false;
    if (Math.hypot(x - LIGHTHOUSE_POS.x, z - LIGHTHOUSE_POS.z) < 3.6 + pad) return false;
    if (Math.abs(x - SHOP_POS.x) < 4.6 + pad && Math.abs(z - SHOP_POS.z) < 3.2 + pad) return false;
    return true;
  };
  // The hall level at which a spot of meadow gets built over (0: never).
  const sizes = [null, null, deckSize(2), deckSize(3)];
  const coverLevel = (x, z, pad) => {
    for (const lv of [2, 3]) {
      const s = sizes[lv];
      if (x > DECK.x0 - pad && x < DECK.x0 + s.w + pad && z > DECK.z0 - pad && z < DECK.z0 + s.d + pad) return lv;
      if (lv === 2 && wingRect && x > wingRect.x0 - pad && x < wingRect.x1 + pad && z > wingRect.z0 - pad && z < wingRect.z1 + pad) return 2;
    }
    return 0;
  };

  const trees = [];
  TREES.forEach(([x, z, type, s], id) => {
    const y = heightAt(x, z) - 0.05;
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    const model = type === 'f' ? fir(s) : type === 'm' ? matsu(s) : type === 's' ? roundTree(s, SAKURA_MATS, 'sakura') : roundTree(s, LEAF_MATS, 'leaf');
    model.rotation.y = rnd() * 6;
    holder.add(model);
    const st = stump(s);
    st.position.set(x, y + 0.04, z);
    scene.add(holder, st);
    const obstacle = { x, z, r: 0.55 * s };
    obstacles.push(obstacle);
    trees.push({
      id, x, z, y, s, type, holder, stump: st, obstacle, hp: TREE.hits, down: false, shake: 0, dir: 0, fall: null, grow: 0,
      canChop: type !== 's', top: (type === 'f' ? 4.6 : 3.4) * s,
    });
  });

  const bushes = [];
  for (let i = 0; i < 34; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 4 + rnd() * 11.5;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!clear(x, z, 0.4) || pathDist(x, z) < 1.6 || radial(x, z) > PLATEAU_R - 1) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.z - z) < 1.3)) continue;
    const s = 0.38 + rnd() * 0.34;
    const azalea = i % 4 === 0;
    const mats = LEAF_MATS;
    const bush = new THREE.Group();
    const lumps = [[0, s * 0.6, 0, s, s * 0.75, s], [s * 0.7, s * 0.45, s * 0.2, s * 0.7, s * 0.55, s * 0.7], [-s * 0.55, s * 0.4, -s * 0.3, s * 0.6, s * 0.5, s * 0.6]];
    const cards = [];
    const flowers = [];
    lumps.forEach(([lx, ly, lz, rx, ry, rz], k) => {
      put(LEAF_GEOS[(i + k) % 3], mats[(i + k) % 3], lx, ly, lz, bush, rx * 0.85, ry * 0.82, rz * 0.85);
      blobCards(cards, PAL.leaf[i % 3], lx, ly, lz, rx, ry, rz, 0, 0, 0, { density: 1.5, minY: -0.2, size: 0.8 });
      // Azaleas carry their blossom on top of the leaves.
      if (azalea) blobCards(flowers, PAL.azalea[0], lx, ly + ry * 0.12, lz, rx * 1.06, ry * 1.06, rz * 1.06, 0, 0, 0, { density: 0.9, minY: 0.05, size: 0.62 });
    });
    bush.add(cardMesh(cards, 'leaf'));
    if (azalea) bush.add(cardMesh(flowers, 'blossom'));
    bush.position.set(x, heightAt(x, z), z);
    bush.rotation.y = rnd() * 6;
    scene.add(bush);
    bushes.push({ bush, lv: coverLevel(x, z, 0.9) });
  }

  // Grass, flowers, dune grass and seagrass share one wind.
  const GRASS_N = 15500;
  const DUNE_N = 560;
  const FLOWER_N = 4300;
  const SEA_N = 260;
  const windUniforms = { uTime: { value: 0 } };
  const tufts = new THREE.InstancedMesh(grassClumpGeometry(), windMaterial(windUniforms), GRASS_N + DUNE_N + SEA_N);
  const flowers = new THREE.InstancedMesh(flowerGeometry(), windMaterial(windUniforms, true), FLOWER_N);
  const dummy = new THREE.Object3D();
  let ti = 0;
  let fi = 0;
  // The meadow is painted in broad washes: sunlit yellow-green here, deep cool green there, so it
  // reads as a field with light moving over it instead of one flat colour.
  const washSun = new THREE.Color('#fff8a8');
  const washLush = new THREE.Color('#ffffff');
  const washDeep = new THREE.Color('#9fd8b4');
  const wash = (x, z, out) => {
    const n = Math.sin(x * 0.31 + 1.7) * Math.cos(z * 0.27 - 0.4) + 0.55 * Math.sin(x * 0.12 - z * 0.19 + 2.1) + 0.3 * Math.sin(x * 0.83 + z * 0.71);
    if (n > 0) out.copy(washLush).lerp(washSun, Math.min(1, n * 0.85));
    else out.copy(washLush).lerp(washDeep, Math.min(1, -n * 0.8));
    return out.multiplyScalar(0.9 + rnd() * 0.2);
  };
  const col = new THREE.Color();
  // Meadow that later gets built over is remembered so it can be lifted and put back.
  const covered = { 2: [], 3: [] };
  const remember = (inst, i, x, z) => {
    const lv = coverLevel(x, z, 0.25);
    if (lv) covered[lv].push({ inst, i, m: dummy.matrix.clone() });
  };
  const meadow = (x, z) => {
    if (radial(x, z) > PLATEAU_R - 0.5 || !clear(x, z, -0.25)) return false;
    const pd = pathDist(x, z);
    return !(pd < 0.55 || (pd < 1.0 && rnd() > (pd - 0.55) / 0.45));
  };
  const inDrift = (x, z) => DRIFTS.some(([dx, dz, dr]) => Math.hypot(x - dx, z - dz) < dr * 0.85);

  let guard = 0;
  while (ti < GRASS_N && guard++ < 200000) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * PLATEAU_R * 1.12;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!meadow(x, z)) continue;
    const bloom = inDrift(x, z);
    if (bloom && rnd() < 0.3) continue;
    dummy.position.set(x, heightAt(x, z) - 0.02, z);
    dummy.rotation.set((rnd() - 0.5) * 0.2, rnd() * 6, (rnd() - 0.5) * 0.2);
    const patch = Math.sin(x * 0.5 + 1.3) * Math.cos(z * 0.45) * 0.5 + 0.5;
    const s = 0.7 + rnd() * 0.6 + patch * 0.5;
    dummy.scale.set(s, s * (0.8 + rnd() * 0.5) * (bloom ? 0.62 : 1), s);
    dummy.updateMatrix();
    tufts.setMatrixAt(ti, dummy.matrix);
    tufts.setColorAt(ti, wash(x, z, col));
    remember(tufts, ti, x, z);
    ti++;
  }
  const driftWeight = DRIFTS.map(([, , r]) => r * r);
  const driftTotal = driftWeight.reduce((a, b) => a + b, 0);
  const loose = [...BLOOM.white, ...BLOOM.gold, ...BLOOM.pink];
  guard = 0;
  while (fi < FLOWER_N && guard++ < 60000) {
    let x;
    let z;
    let palette = loose;
    if (rnd() < 0.86) {
      let pickAt = rnd() * driftTotal;
      let d = DRIFTS[0];
      for (let i = 0; i < DRIFTS.length; i++) {
        pickAt -= driftWeight[i];
        if (pickAt <= 0) {
          d = DRIFTS[i];
          break;
        }
      }
      const a = rnd() * Math.PI * 2;
      const rr = d[2] * Math.pow(rnd(), 0.62) * (1 + 0.25 * Math.sin(a * 3 + d[0]));
      x = d[0] + Math.cos(a) * rr;
      z = d[1] + Math.sin(a) * rr * 0.8;
      palette = BLOOM[d[3]];
    } else {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * PLATEAU_R * 1.1;
      x = Math.cos(a) * r;
      z = Math.sin(a) * r;
    }
    if (!meadow(x, z)) continue;
    dummy.position.set(x, heightAt(x, z) - 0.02, z);
    dummy.rotation.set((rnd() - 0.5) * 0.16, rnd() * 6, (rnd() - 0.5) * 0.16);
    const s = 1.05 + rnd() * 0.7;
    dummy.scale.set(s, s * (0.85 + rnd() * 0.4), s);
    dummy.updateMatrix();
    flowers.setMatrixAt(fi, dummy.matrix);
    flowers.setColorAt(fi, col.set(palette[Math.floor(rnd() * palette.length)]));
    remember(flowers, fi, x, z);
    fi++;
  }
  const ring = (n, r0, r1, tints, s0, s1) => {
    const end = ti + n;
    let tries = 0;
    while (ti < end && tries++ < 20000) {
      const a = rnd() * Math.PI * 2;
      const rr = r0 + rnd() * (r1 - r0);
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const r = radial(x, z);
      if (r < r0 || r > r1 || pathDist(x, z) < 1.2 || causeDist(x, z) < 1.6) continue;
      if (Math.abs(z - DOCK.z) < 2 && x > 12) continue;
      dummy.position.set(x, heightAt(x, z) - 0.03, z);
      dummy.rotation.set((rnd() - 0.5) * 0.3, rnd() * 6, (rnd() - 0.5) * 0.3);
      const s = s0 + rnd() * (s1 - s0);
      dummy.scale.set(s, s * (0.9 + rnd() * 0.6), s);
      dummy.updateMatrix();
      tufts.setMatrixAt(ti, dummy.matrix);
      tufts.setColorAt(ti, col.set(tints[Math.floor(rnd() * tints.length)]));
      ti++;
    }
  };
  ring(DUNE_N, PLATEAU_R - 0.3, SLOPE_R + 1.2, ['#fff6b0', '#f4eea0', '#e6f0a0'], 0.6, 1.1);
  ring(SEA_N, BEACH_R + 0.5, FLAT_R - 0.5, ['#6f8f5c', '#5c8a6a', '#86a05a'], 1.5, 2.8);
  tufts.count = ti;
  flowers.count = fi;
  tufts.receiveShadow = true;
  flowers.receiveShadow = true;
  scene.add(tufts, flowers);

  // Rocks: dry boulders up the beach, dark wet reef out on the flats.
  const rockMats = [soft('#8d877d'), soft('#a39b8c'), soft('#6f7270')];
  for (let i = 0; i < 80; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = 17.5 + rnd() * 29;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    if (Math.abs(z - DOCK.z) < 3.4 && x > 10) continue;
    if (causeDist(x, z) < 3.2 || pathDist(x, z) < 2) continue;
    if (Math.hypot(x - WRECK_POS.x, z - WRECK_POS.z) < 7.5) continue;
    const r = radial(x, z);
    const s = 0.3 + rnd() * (r > 30 ? 1.3 : 0.7);
    const m = mesh(ROCK_GEOS[i % 5], r > 31.5 ? rockMats[2] : rockMats[i % 2], x, heightAt(x, z) + s * 0.18, z);
    m.scale.set(s, s * (0.55 + rnd() * 0.4), s * (0.8 + rnd() * 0.4));
    m.rotation.y = rnd() * 6;
    scene.add(m);
    if (s > 0.95) obstacles.push({ x, z, r: s * 0.75 });
  }

  // Starfish and shells that only show when the tide is out.
  const starMat = new THREE.MeshStandardMaterial({ roughness: 0.7 });
  const stars = new THREE.InstancedMesh(starGeometry(), starMat, 70);
  const starColors = ['#f08a5c', '#f4b25a', '#e8647a', '#b78ad8', '#f6d27a'];
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2;
    const far = i < 50;
    const rr = far ? BEACH_R + rnd() * (FLAT_R - BEACH_R - 1) : 23 + rnd() * 9;
    const x = Math.cos(a) * rr * 1.0;
    const z = Math.sin(a) * rr * 1.0;
    dummy.position.set(x, heightAt(x, z) + 0.02, z);
    dummy.rotation.set(0, rnd() * 6, 0);
    dummy.scale.setScalar(0.7 + rnd() * 0.9);
    dummy.updateMatrix();
    stars.setMatrixAt(i, dummy.matrix);
    stars.setColorAt(i, col.set(starColors[i % starColors.length]));
  }
  stars.receiveShadow = true;
  scene.add(stars);

  // Tide poles along the causeway: the painted bands make the water level readable.
  const band = bandTexture();
  const poleMat = new THREE.MeshStandardMaterial({ map: band, roughness: 0.8 });
  const capMat = soft('#3a2e2a');
  for (const s of [-1.5, 2.5, 6.5, 10.5]) {
    const [x, z] = causePoint(s, 2.1);
    const p = new THREE.Group();
    p.position.set(x, heightAt(x, z) - 0.4, z);
    p.rotation.set((rnd() - 0.5) * 0.08, rnd() * 6, (rnd() - 0.5) * 0.08);
    put(new THREE.CylinderGeometry(0.12, 0.14, 3.2, 12), poleMat, 0, 1.6, 0, p);
    put(new THREE.CylinderGeometry(0.03, 0.17, 0.2, 12), capMat, 0, 3.3, 0, p);
    addOutline(p, 0.02);
    scene.add(p);
    obstacles.push({ x, z, r: 0.3 });
  }

  const torii = makeTorii();
  const [tx, tz] = causePoint(16.5);
  torii.position.set(tx, heightAt(tx, tz) - 0.05, tz);
  torii.rotation.y = Math.atan2(CAUSE.dx, CAUSE.dz);
  scene.add(torii);
  for (const s of [-1, 1]) {
    const [px, pz] = causePoint(16.5, s * 2.02);
    obstacles.push({ x: px, z: pz, r: 0.55 });
  }

  const wreck = makeWreck();
  wreck.position.set(WRECK_POS.x, heightAt(WRECK_POS.x, WRECK_POS.z) - 0.25, WRECK_POS.z);
  wreck.rotation.set(0, 0.75, 0.2);
  scene.add(wreck);

  // Far sea stacks.
  const stackMat = soft('#7d776d');
  const capGreen = soft('#6f9d55');
  const stacks = [[-70, -48, 9], [78, -60, 12], [-58, 78, 7], [96, 34, 8], [-104, 5, 10], [28, -104, 7]];
  stacks.forEach(([x, z, h], i) => {
    const g = new THREE.Group();
    const geo = new THREE.CylinderGeometry(h * 0.28, h * 0.44, h * 1.7, 14, 6);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const w = 1 + Math.sin(a * 3 + p.getY(k) * 0.5 + i) * 0.1 + Math.sin(a * 5 - p.getY(k) * 0.9) * 0.06;
      p.setX(k, p.getX(k) * w);
      p.setZ(k, p.getZ(k) * w);
    }
    geo.computeVertexNormals();
    mesh(geo, stackMat, 0, h * 0.5, 0, g);
    put(ROCK_GEOS[i % 5], capGreen, 0, h * 1.36, 0, g, h * 0.32, h * 0.1, h * 0.32);
    const tree = i % 2 ? fir(h * 0.18) : matsu(h * 0.2);
    tree.position.y = h * 1.4;
    g.add(tree);
    g.position.set(x, -2, z);
    scene.add(g);
  });

  // Petals let go of the cherries and ride the wind down.
  const sakura = trees.filter((t) => t.type === 's');
  const PETALS = 46;
  const petalPos = new Float32Array(sakura.length * PETALS * 3);
  const petalSeed = [];
  for (let i = 0; i < sakura.length * PETALS; i++) petalSeed.push([rnd(), rnd(), rnd(), rnd()]);
  const petalGeo = new THREE.BufferGeometry();
  petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
  petalGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 40);
  const petalTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    g.translate(16, 16);
    g.rotate(0.6);
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(0, 12);
    g.bezierCurveTo(11, 6, 9, -10, 0, -12);
    g.bezierCurveTo(-9, -10, -11, 6, 0, 12);
    g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const petals = new THREE.Points(petalGeo, new THREE.PointsMaterial({ map: petalTex, color: '#ffc4da', size: 0.17, alphaTest: 0.4 }));
  petals.frustumCulled = false;
  scene.add(petals);
  const movePetals = (t) => {
    sakura.forEach((tr, k) => {
      const top = 3.2 * tr.s;
      for (let i = 0; i < PETALS; i++) {
        const sd = petalSeed[k * PETALS + i];
        const u = (t * (0.07 + sd[0] * 0.06) + sd[1]) % 1;
        const a = sd[2] * 6.283 + t * 0.25;
        const r = (0.5 + sd[3] * 1.5) * tr.s;
        const o = (k * PETALS + i) * 3;
        petalPos[o] = tr.x + Math.cos(a) * r + u * 2.6 + Math.sin(t * 1.3 + sd[1] * 30) * 0.25;
        petalPos[o + 1] = tr.down || tr.fall ? -40 : tr.y + 0.15 + top * (1 - u);
        petalPos[o + 2] = tr.z + Math.sin(a) * r + u * 1.3 + Math.cos(t * 1.1 + sd[0] * 30) * 0.25;
      }
    });
    petalGeo.attributes.position.needsUpdate = true;
  };

  const shide = torii.userData.shide;
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  const axis = new THREE.Vector3();
  const tilt = (t, angle) => {
    axis.set(Math.cos(t.dir), 0, -Math.sin(t.dir));
    t.holder.quaternion.setFromAxisAngle(axis, angle);
  };
  const stand = (t, down) => {
    t.down = down;
    t.fall = null;
    t.grow = 0;
    t.shake = 0;
    t.hp = TREE.hits;
    t.holder.visible = !down;
    t.holder.scale.setScalar(1);
    t.holder.quaternion.identity();
    t.stump.visible = down;
    t.obstacle.r = (down ? 0.3 : 0.55) * t.s;
  };
  const api = {
    obstacles,
    trees,
    onFell: null, // (tree, where its crown lands) once a felled tree hits the ground
    // Lift the meadow, bushes included, off whatever the hall has grown over.
    setCleared(level) {
      for (const lv of [2, 3]) {
        for (const e of covered[lv]) e.inst.setMatrixAt(e.i, level >= lv ? zero : e.m);
      }
      tufts.instanceMatrix.needsUpdate = true;
      flowers.instanceMatrix.needsUpdate = true;
      for (const b of bushes) b.bush.visible = !(b.lv && level >= b.lv);
    },
    nearestTree(pos, reach = 1.5) {
      let best = null;
      let bd = reach;
      for (const t of trees) {
        if (t.down || t.fall || !t.canChop) continue;
        const d = Math.hypot(pos.x - t.x, pos.z - t.z) - t.obstacle.r;
        if (d < bd) {
          bd = d;
          best = t;
        }
      }
      return best;
    },
    // One blow of the axe from where the keeper stands. True when the tree comes down.
    hitTree(t, from) {
      t.hp -= 1;
      t.shake = 1;
      t.dir = Math.atan2(t.x - from.x, t.z - from.z);
      if (t.hp > 0) return false;
      t.fall = { t: 0, landed: false };
      return true;
    },
    setTree(id, down) {
      if (trees[id]) stand(trees[id], down);
    },
    regrow(id) {
      const t = trees[id];
      if (!t || !t.down) return;
      stand(t, false);
      t.grow = 0.001;
      t.holder.scale.setScalar(0.001);
    },
    reset() {
      for (const t of trees) stand(t, false);
    },
    update(t, dt = 0) {
      windUniforms.uTime.value = t;
      foliageUniforms.uTime.value = t;
      movePetals(t);
      shide.forEach((p, i) => (p.rotation.x = Math.sin(t * 1.8 + i) * 0.3));
      for (const tr of trees) {
        if (tr.fall) {
          const f = tr.fall;
          f.t += dt;
          const k = Math.min(1, f.t / 0.95);
          tilt(tr, k * k * 1.5 + (k >= 1 ? Math.sin(Math.min(1, (f.t - 0.95) / 0.25) * Math.PI) * -0.05 : 0));
          if (k >= 1 && !f.landed) {
            f.landed = true;
            api.onFell?.(tr, new THREE.Vector3(tr.x + Math.sin(tr.dir) * tr.top * 0.75, tr.y + 0.5, tr.z + Math.cos(tr.dir) * tr.top * 0.75));
          }
          if (f.t > 1.25) tr.holder.scale.setScalar(Math.max(0.001, 1 - (f.t - 1.25) / 0.35));
          if (f.t > 1.6) stand(tr, true);
        } else if (tr.shake > 0) {
          tr.shake = Math.max(0, tr.shake - dt * 2.6);
          tilt(tr, Math.sin(tr.shake * 26) * 0.045 * tr.shake);
        } else if (tr.grow > 0) {
          tr.grow = Math.min(1, tr.grow + dt * 1.1);
          const k = tr.grow - 1;
          tr.holder.scale.setScalar(1 + 2.7 * k * k * k + 1.7 * k * k);
          if (tr.grow >= 1) tr.grow = 0;
        }
      }
    },
  };
  return api;
}
