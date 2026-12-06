import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { smooth, mesh, lathe, addOutline, mulberry32 } from '../util.js';
import {
  heightAt, radial, pathDist, DECK, DOCK, LIGHTHOUSE_POS, SHOP_POS, WRECK_POS, PLATEAU_R, SLOPE_R, BEACH_R, FLAT_R,
} from './terrain.js';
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

const BARK = soft('#7a5538');
const PINE_MATS = [soft('#3d7448'), soft('#4c8a52'), soft('#5c9a5a')];
const LEAF_MATS = [soft('#6fa653'), soft('#86bb5f'), soft('#9fcb6c')];
const SAKURA_MATS = [soft('#f4a9c0'), soft('#f9c4d4'), soft('#fbdbe4')];
const LEAF_GEOS = [0, 1, 2].map((i) => blobGeo(i * 2.3 + 1, 0.1));
const ROCK_GEOS = [0, 1, 2, 3, 4].map((i) => blobGeo(i * 1.9 + 0.5, 0.2));

function pine(scale = 1) {
  const g = new THREE.Group();
  put(new THREE.CylinderGeometry(0.13, 0.24, 1.5, 12), BARK, 0, 0.7, 0, g);
  [[1.55, 1.5, 1.45], [1.25, 1.35, 2.3], [0.9, 1.15, 3.1], [0.52, 0.9, 3.8]].forEach(([r, h, y], i) => {
    const geo = new THREE.ConeGeometry(r, h, 20, 3);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const yy = p.getY(k);
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const rim = (0.5 - yy / h) ** 2;
      const wob = 1 + Math.sin(a * 7 + i * 2) * 0.09 * rim;
      p.setX(k, p.getX(k) * wob);
      p.setZ(k, p.getZ(k) * wob);
      if (yy < -h * 0.3) p.setY(k, yy - 0.14 * (0.5 + 0.5 * Math.sin(a * 7 + i * 2)));
    }
    geo.computeVertexNormals();
    mesh(geo, PINE_MATS[i % 3], 0, y, 0, g).rotation.y = i * 0.7;
  });
  g.scale.setScalar(scale);
  return g;
}

function roundTree(scale = 1, mats = LEAF_MATS) {
  const g = new THREE.Group();
  const trunk = put(new THREE.CylinderGeometry(0.12, 0.22, 1.6, 12), BARK, 0, 0.8, 0, g);
  trunk.rotation.z = 0.06;
  const branch = put(new THREE.CylinderGeometry(0.06, 0.1, 0.8, 8), BARK, 0.28, 1.5, 0.05, g);
  branch.rotation.z = -0.7;
  [[0, 2.1, 0, 1.05], [0.68, 2.25, 0.25, 0.75], [-0.6, 2.15, -0.2, 0.72], [0.1, 2.75, -0.15, 0.7], [-0.2, 1.8, 0.55, 0.58], [0.3, 1.9, -0.6, 0.55]]
    .forEach(([x, y, z, r], i) => {
      const m = put(LEAF_GEOS[i % 3], mats[i % 3], x, y, z, g, r, r * 0.86, r);
      m.rotation.y = i * 1.3;
    });
  g.scale.setScalar(scale);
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

export function makeScenery(scene) {
  const rnd = mulberry32(42);
  const obstacles = [];
  const clear = (x, z, pad = 0) => {
    if (x > DECK.x0 - 0.8 - pad && x < DECK.x0 + DECK.w + 0.8 + pad && z > DECK.z0 - 0.8 - pad && z < DECK.z0 + DECK.d + 0.8 + pad) return false;
    if (Math.hypot(x - LIGHTHOUSE_POS.x, z - LIGHTHOUSE_POS.z) < 3.6 + pad) return false;
    if (Math.abs(x - SHOP_POS.x) < 4.6 + pad && Math.abs(z - SHOP_POS.z) < 3.2 + pad) return false;
    return true;
  };

  const trees = [
    [-4, -11, 'p', 1.2], [-13, 3, 'p', 1.1], [-10.5, 8.5, 'r', 1.2], [9.5, -9, 'p', 1.3], [12.6, -3, 'r', 1.1],
    [-6, 11.5, 'p', 1.0], [-13, -8, 'r', 1.0], [7.5, -12, 'r', 0.9], [-1, -13.5, 'p', 0.95], [12.5, 4.2, 'p', 1.0],
    [-2.5, 13, 'r', 1.0], [7.2, 12.2, 'r', 0.9], [-14.3, -2, 'p', 0.9], [3.2, -11.8, 'p', 1.05], [-9.5, -10.5, 'p', 1.15],
    [-7.5, 4.6, 's', 1.15], [10.2, 9.2, 's', 0.9],
  ].filter(([x, z]) => pathDist(x, z) > 1.8);
  for (const [x, z, type, s] of trees) {
    const t = type === 'p' ? pine(s) : roundTree(s, type === 's' ? SAKURA_MATS : LEAF_MATS);
    t.position.set(x, heightAt(x, z) - 0.05, z);
    t.rotation.y = rnd() * 6;
    scene.add(t);
    obstacles.push({ x, z, r: 0.55 * s });
  }
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 4 + rnd() * 11.5;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!clear(x, z, 0.4) || pathDist(x, z) < 1.6 || radial(x, z) > PLATEAU_R - 1) continue;
    const s = 0.35 + rnd() * 0.3;
    const bush = new THREE.Group();
    put(LEAF_GEOS[i % 3], LEAF_MATS[i % 3], 0, s * 0.6, 0, bush, s, s * 0.75, s);
    put(LEAF_GEOS[(i + 1) % 3], LEAF_MATS[(i + 1) % 3], s * 0.7, s * 0.45, s * 0.2, bush, s * 0.7, s * 0.55, s * 0.7);
    bush.position.set(x, heightAt(x, z), z);
    bush.rotation.y = rnd() * 6;
    scene.add(bush);
  }

  // Grass, flowers, dune grass and seagrass share one wind.
  const GRASS_N = 7200;
  const DUNE_N = 420;
  const FLOWER_N = 520;
  const SEA_N = 260;
  const windUniforms = { uTime: { value: 0 } };
  const tufts = new THREE.InstancedMesh(grassClumpGeometry(), windMaterial(windUniforms), GRASS_N + DUNE_N + SEA_N);
  const flowers = new THREE.InstancedMesh(flowerGeometry(), windMaterial(windUniforms), FLOWER_N);
  const dummy = new THREE.Object3D();
  let ti = 0;
  let fi = 0;
  const flowerColors = ['#fff1a8', '#ffc2d1', '#ffffff', '#d9ccff', '#ffd9a8'];
  const grassTints = ['#ffffff', '#e2efcf', '#f4ecc8', '#d4e6c2', '#eef6dc'];
  const col = new THREE.Color();
  let guard = 0;
  while ((ti < GRASS_N || fi < FLOWER_N) && guard++ < 200000) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * PLATEAU_R * 1.12;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (radial(x, z) > PLATEAU_R - 0.5) continue;
    if (!clear(x, z, -0.25)) continue;
    const pd = pathDist(x, z);
    if (pd < 0.55 || (pd < 1.0 && rnd() > (pd - 0.55) / 0.45)) continue;
    dummy.position.set(x, heightAt(x, z) - 0.02, z);
    dummy.rotation.set((rnd() - 0.5) * 0.2, rnd() * 6, (rnd() - 0.5) * 0.2);
    const patch = Math.sin(x * 0.5 + 1.3) * Math.cos(z * 0.45) * 0.5 + 0.5;
    if (ti < GRASS_N && (fi >= FLOWER_N || rnd() > 0.075)) {
      const s = 0.6 + rnd() * 0.6 + patch * 0.5;
      dummy.scale.set(s, s * (0.8 + rnd() * 0.5), s);
      dummy.updateMatrix();
      tufts.setMatrixAt(ti, dummy.matrix);
      tufts.setColorAt(ti, col.set(grassTints[Math.floor(rnd() * grassTints.length)]));
      ti++;
    } else if (fi < FLOWER_N) {
      dummy.scale.setScalar(0.8 + rnd() * 0.5);
      dummy.updateMatrix();
      flowers.setMatrixAt(fi, dummy.matrix);
      flowers.setColorAt(fi, col.set(flowerColors[Math.floor(rnd() * flowerColors.length)]));
      fi++;
    }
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
  ring(DUNE_N, PLATEAU_R - 0.3, SLOPE_R + 1.2, ['#f6eeb0', '#efe6a4', '#e4e6a0'], 0.5, 1.0);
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
    const tree = pine(h * 0.18);
    tree.position.y = h * 1.4;
    g.add(tree);
    g.position.set(x, -2, z);
    scene.add(g);
  });

  const shide = torii.userData.shide;
  return {
    obstacles,
    update(t) {
      windUniforms.uTime.value = t;
      shide.forEach((p, i) => (p.rotation.x = Math.sin(t * 1.8 + i) * 0.3));
    },
  };
}
