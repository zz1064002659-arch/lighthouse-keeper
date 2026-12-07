import * as THREE from 'three';
import { smooth, mesh, lathe, addOutline, textTexture, mulberry32, clamp } from '../util.js';
import { DECK, DECK_HOME, DOCK, LIGHTHOUSE_POS, SHOP_POS, TOP_H } from './terrain.js';
import { glow, plankTexture } from './props.js';
import { bakeInPlace, bakeSwitchable } from '../bake.js';

function put(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

const S = (r, w = 18, h = 12) => new THREE.SphereGeometry(r, w, h);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r0, r1, h, seg = 14) => new THREE.CylinderGeometry(r0, r1, h, seg);
const FONT = '"LXGW WenKai Screen","Noto Serif SC","SimSun",serif';

// Half cylinder standing on its flat side: an arch head of radius r, depth along z.
function archGeo(r, depth) {
  const geo = new THREE.CylinderGeometry(r, r, depth, 18, 1, false, 0, Math.PI);
  geo.rotateX(Math.PI / 2);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

function canvasTex(w, h, draw, repeat = false) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function stoneTexture() {
  return canvasTex(256, 256, (g) => {
    const rnd = mulberry32(17);
    g.fillStyle = '#a8a297';
    g.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 4; row++) {
      const off = (row % 2) * 32;
      for (let i = -1; i < 4; i++) {
        const v = Math.floor(rnd() * 26) - 13;
        g.fillStyle = `rgb(${168 + v},${162 + v},${151 + v})`;
        g.fillRect(i * 64 + off + 2, row * 64 + 2, 60, 60);
      }
    }
    g.strokeStyle = 'rgba(70,62,54,0.55)';
    g.lineWidth = 4;
    for (let row = 0; row < 4; row++) {
      const off = (row % 2) * 32;
      g.strokeRect(-4, row * 64, 264, 64);
      for (let i = -1; i < 5; i++) {
        g.beginPath();
        g.moveTo(i * 64 + off, row * 64);
        g.lineTo(i * 64 + off, row * 64 + 64);
        g.stroke();
      }
    }
  }, true);
}

// Glazed jade tiles: the green of the bathhouse roofs.
let roofTex = null;
function roofTexture() {
  if (roofTex) return roofTex;
  roofTex = canvasTex(128, 128, (g) => {
    g.fillStyle = '#2f8a74';
    g.fillRect(0, 0, 128, 128);
    for (let row = -1; row < 5; row++) {
      for (let i = -1; i < 5; i++) {
        const x = i * 32 + (row % 2 ? 16 : 0);
        const y = row * 28;
        const grd = g.createLinearGradient(0, y, 0, y + 40);
        grd.addColorStop(0, '#1f6f5c');
        grd.addColorStop(0.55, '#3fa888');
        grd.addColorStop(1, '#7fd6b4');
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x + 16, y + 14, 16, 0, Math.PI);
        g.lineTo(x, y);
        g.lineTo(x + 32, y);
        g.fill();
        g.strokeStyle = 'rgba(14,52,44,0.75)';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x + 16, y + 14, 16, 0, Math.PI);
        g.stroke();
      }
    }
  }, true);
  return roofTex;
}

function shojiTexture() {
  return canvasTex(128, 96, (g, w, h) => {
    g.fillStyle = '#fff3d6';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#6b4630';
    g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo((i * w) / 4, 0);
      g.lineTo((i * w) / 4, h);
      g.stroke();
    }
    for (let j = 0; j <= 3; j++) {
      g.beginPath();
      g.moveTo(0, (j * h) / 3);
      g.lineTo(w, (j * h) / 3);
      g.stroke();
    }
  });
}

function barrel(parent, x, y, z, s = 1, label = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(s);
  parent.add(g);
  put(lathe([[0.001, 0], [0.26, 0], [0.33, 0.2], [0.35, 0.4], [0.33, 0.6], [0.26, 0.8], [0.001, 0.8]], 18), smooth('#b98a5a'), 0, 0, 0, g);
  for (const yy of [0.17, 0.63]) put(new THREE.TorusGeometry(0.325, 0.022, 6, 20), smooth('#4a3a34', { metalness: 0.3 }), 0, yy, 0, g).rotation.x = Math.PI / 2;
  if (label) {
    const l = put(new THREE.PlaneGeometry(0.34, 0.3), new THREE.MeshStandardMaterial({ map: label, roughness: 0.9 }), 0, 0.4, 0.352, g);
    l.castShadow = false;
  }
  return g;
}

function paperLantern(parent, x, y, z, mat, r = 0.3) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  const cap = smooth('#2a1c14');
  put(cyl(0.012, 0.012, 0.3, 5), cap, 0, r * 1.25 + 0.2, 0, g);
  put(cyl(r * 0.5, r * 0.6, 0.08), cap, 0, r * 1.25, 0, g);
  const body = put(S(r, 20, 14), mat, 0, 0, 0, g, 1, 1.25, 1);
  body.userData.noOutline = true;
  for (const k of [-0.5, 0, 0.5]) {
    const rib = put(new THREE.TorusGeometry(r * Math.sqrt(1 - k * k * 0.9) * 1.005, 0.008, 5, 22), smooth('#a8301f'), 0, k * r * 1.25, 0, g);
    rib.rotation.x = Math.PI / 2;
    rib.userData.noOutline = true;
  }
  put(cyl(r * 0.6, r * 0.5, 0.08), cap, 0, -r * 1.25, 0, g);
  put(cyl(0.02, 0.035, 0.22, 6), smooth('#e8c06a'), 0, -r * 1.25 - 0.15, 0, g);
  return g;
}

// ------------------------------------------------------------------ lighthouse
// Three towers, one per level: a weathered stump of stone, the red-and-white tower of the keeper's
// childhood, and a tall lamp-pagoda with jade eaves. Each is built from many small parts so that an
// upgrade can raise it piece by piece.

const TOWER = {
  1: { H: 5.8, r0: 1.85, r1: 1.2, rings: 5, lamp: 0.82, beam: 0.75 },
  2: { H: 9.6, r0: 2.02, r1: 1.28, rings: 7, lamp: 1, beam: 1 },
  3: { H: 13.2, r0: 2.4, r1: 1.52, rings: 9, lamp: 1.28, beam: 1.3 },
};
const LH_BASE = 0.45;

function towerPaint(lv) {
  return canvasTex(512, 1024, (c) => {
    const rnd = mulberry32(21 + lv);
    const brick = (alpha) => {
      c.strokeStyle = `rgba(70,45,30,${alpha})`;
      c.lineWidth = 2;
      for (let y = 0; y < 1024; y += 26) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(512, y);
        c.stroke();
        for (let x = (y / 26) % 2 ? 0 : 26; x < 512; x += 52) {
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x, y + 26);
          c.stroke();
        }
      }
    };
    const streaks = (n, a) => {
      for (let i = 0; i < n; i++) {
        const x = rnd() * 512;
        const y = rnd() * 900;
        const len = 60 + rnd() * 240;
        const grd = c.createLinearGradient(0, y, 0, y + len);
        grd.addColorStop(0, `rgba(70,55,45,${a})`);
        grd.addColorStop(1, 'rgba(70,55,45,0)');
        c.fillStyle = grd;
        c.fillRect(x, y, 3 + rnd() * 10, len);
      }
    };
    if (lv === 1) {
      // Bare stone: the paint went years ago, only a few flakes of it are left.
      c.fillStyle = '#a49c8e';
      c.fillRect(0, 0, 512, 1024);
      for (let y = 0; y < 1024; y += 52) {
        for (let x = (y / 52) % 2 ? -52 : 0; x < 512; x += 104) {
          const v = Math.floor(rnd() * 34) - 17;
          c.fillStyle = `rgb(${164 + v},${156 + v},${142 + v})`;
          c.fillRect(x + 2, y + 2, 100, 48);
        }
      }
      c.strokeStyle = 'rgba(60,52,44,0.5)';
      c.lineWidth = 4;
      for (let y = 0; y < 1024; y += 52) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(512, y);
        c.stroke();
        for (let x = (y / 52) % 2 ? 52 : 0; x < 512; x += 104) {
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x, y + 52);
          c.stroke();
        }
      }
      for (let i = 0; i < 26; i++) {
        c.fillStyle = i % 3 ? `rgba(216,206,188,${0.5 + rnd() * 0.3})` : `rgba(168,88,72,${0.5 + rnd() * 0.3})`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 820, 14 + rnd() * 40, 8 + rnd() * 26, rnd() * 3, 0, Math.PI * 2);
        c.fill();
      }
      streaks(80, 0.22);
      c.fillStyle = 'rgba(86,118,66,0.45)';
      for (let i = 0; i < 60; i++) {
        c.beginPath();
        c.ellipse(rnd() * 512, 1024 - rnd() * rnd() * 520, 14 + rnd() * 34, 10 + rnd() * 26, 0, 0, Math.PI * 2);
        c.fill();
      }
      return;
    }
    const bands = lv === 2 ? 7 : 9;
    const bh = 1024 / bands;
    for (let i = 0; i < bands; i++) {
      c.fillStyle = i % 2 ? '#d4452f' : '#fbf5e9';
      c.fillRect(0, 1024 - (i + 1) * bh - 1, 512, bh + 2);
    }
    brick(lv === 2 ? 0.08 : 0.05);
    streaks(lv === 2 ? 26 : 10, 0.06);
    if (lv === 3) {
      // Gold piping on every band and a row of wave crests round the foot.
      c.fillStyle = '#e8bd55';
      for (let i = 1; i < bands; i++) c.fillRect(0, 1024 - i * bh - 5, 512, 10);
      c.strokeStyle = '#e8bd55';
      c.lineWidth = 5;
      for (let x = 0; x < 512; x += 64) {
        for (const [r, y] of [[30, 1010], [20, 1010], [10, 1010]]) {
          c.beginPath();
          c.arc(x + 32, y, r, Math.PI, 0);
          c.stroke();
        }
      }
    }
  });
}

function buildTower(lv, root, toDeck, doorA) {
  const T = TOWER[lv];
  const { H } = T;
  const g = new THREE.Group();
  root.add(g);
  const top = LH_BASE + H;
  const ls = T.lamp;
  const lampY = top + 1.2 * ls;
  const rAt = (y) => T.r1 + (T.r0 - T.r1) * (1 - clamp(y / H, 0, 1)) ** 1.7;
  const R = T.r1;

  const stoneDark = smooth(lv === 1 ? '#6f6a62' : '#7d776d', { roughness: 0.95 });
  const iron = smooth(lv === 1 ? '#4a4038' : '#3b3a42', { roughness: lv === 1 ? 0.9 : 0.55, metalness: lv === 1 ? 0.1 : 0.35 });
  const wood = smooth('#6b4630');
  const gold = smooth('#e8b84a', { metalness: 0.55, roughness: 0.3, emissive: '#7a5410', emissiveIntensity: 0.25 });
  const metal = lv === 3 ? gold : iron;
  const capMat = lv === 1 ? smooth('#8a5244', { roughness: 0.9 }) : lv === 2 ? smooth('#cc3f2c', { roughness: 0.6 })
    : new THREE.MeshStandardMaterial({ map: roofTexture(), roughness: 0.55, side: THREE.DoubleSide });

  // The shaft, in rings.
  const tex = towerPaint(lv);
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  const shaftMat = new THREE.MeshStandardMaterial({ map: tex, roughness: lv === 1 ? 0.95 : 0.82 });
  for (let k = 0; k < T.rings; k++) {
    const ya = (k / T.rings) * H;
    const yb = ((k + 1) / T.rings) * H;
    const pts = [];
    for (let i = 0; i <= 5; i++) {
      const y = ya + ((yb - ya) * i) / 5;
      pts.push([rAt(y), y]);
    }
    const geo = lathe(pts, 44);
    const uv = geo.attributes.uv;
    const pos = geo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setY(i, pos.getY(i) / H);
    put(geo, shaftMat, 0, LH_BASE, 0, g);
  }

  const winMat = glow(new THREE.MeshStandardMaterial({ color: '#46557e', emissive: '#ffcf7a', roughness: 0.3 }), 1.5, 0.05);
  const boardMat = smooth('#7a5a40', { roughness: 0.95 });
  const addWindow = (a, y, s = 1, boarded = false) => {
    const w = new THREE.Group();
    const r = rAt(y) - 0.03;
    w.position.set(Math.sin(a) * r, LH_BASE + y, Math.cos(a) * r);
    w.rotation.y = a;
    w.scale.setScalar(s);
    g.add(w);
    put(box(0.62, 0.66, 0.2), stoneDark, 0, 0, 0, w);
    put(archGeo(0.31, 0.2), stoneDark, 0, 0.33, 0, w);
    put(box(0.42, 0.62, 0.06), winMat, 0, 0, 0.085, w).userData.noOutline = true;
    put(archGeo(0.21, 0.06), winMat, 0, 0.31, 0.085, w).userData.noOutline = true;
    put(box(0.04, 0.84, 0.03), stoneDark, 0, 0.1, 0.12, w).userData.noOutline = true;
    put(box(0.42, 0.04, 0.03), stoneDark, 0, 0.05, 0.12, w).userData.noOutline = true;
    put(box(0.78, 0.09, 0.3), stoneDark, 0, -0.37, 0.05, w);
    if (boarded) {
      put(box(0.74, 0.13, 0.05), boardMat, 0, 0.16, 0.15, w).rotation.z = 0.22;
      put(box(0.74, 0.13, 0.05), boardMat, 0, -0.1, 0.15, w).rotation.z = -0.16;
    }
    if (lv === 3) put(box(0.86, 0.07, 0.34), gold, 0, 0.7, 0.05, w);
  };
  if (lv === 1) {
    addWindow(doorA + 1.3, 2.3, 1, true);
    addWindow(doorA - 1.1, 3.9, 0.95);
    addWindow(doorA, 3.2, 0.85, true);
  } else if (lv === 2) {
    [[1.3, 2.6], [3.0, 4.5], [-1.2, 6.3], [0.5, 8.0]].forEach(([da, y]) => addWindow(doorA + da, y));
    addWindow(doorA, 3.3, 0.9);
  } else {
    [[1.3, 2.4], [3.0, 3.4], [-1.2, 5.8], [0.5, 6.9], [2.2, 7.6], [-0.6, 10.3], [1.6, 11.2], [3.6, 10.6]].forEach(([da, y]) => addWindow(doorA + da, y, 1.05));
    addWindow(doorA, 3.4, 1);
    addWindow(doorA, 6.6, 0.95);
  }

  // Arched door with a porch lamp, facing the deck.
  const door = new THREE.Group();
  const dr = rAt(0.8) - 0.04;
  door.position.set(toDeck.x * dr, LH_BASE, toDeck.z * dr);
  door.rotation.y = doorA;
  g.add(door);
  put(box(0.96, 1.35, 0.16), wood, 0, 0.675, 0, door);
  put(archGeo(0.48, 0.16), wood, 0, 1.35, 0, door);
  for (const s of [-1, 1]) put(box(0.22, 1.4, 0.4), stoneDark, s * 0.59, 0.7, 0, door);
  put(new THREE.TorusGeometry(0.59, 0.115, 8, 18, Math.PI), lv === 3 ? gold : stoneDark, 0, 1.38, 0.02, door, 1, 1, 1.6);
  for (const y of [0.4, 1.1]) put(box(0.9, 0.07, 0.03), iron, 0, y, 0.09, door).userData.noOutline = true;
  put(S(0.045, 10, 8), lv === 1 ? iron : gold, 0.3, 0.75, 0.11, door);
  const porthole = put(cyl(0.13, 0.13, 0.05, 16), winMat, 0, 1.38, 0.08, door);
  porthole.rotation.x = Math.PI / 2;
  porthole.userData.noOutline = true;
  const steps = new THREE.Group();
  g.add(steps);
  steps.position.copy(door.position);
  steps.rotation.y = doorA;
  put(box(1.7, 0.3, 0.55), stoneDark, 0, -0.3, 1.0, steps);
  put(box(1.45, 0.3, 0.5), stoneDark, 0, -0.45, 1.42, steps);
  const porchMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffb04a' }), 2.6, 0.2);
  put(box(0.05, 0.05, 0.34), iron, 0.86, 1.75, 0.12, door);
  put(cyl(0.085, 0.07, 0.2, 10), porchMat, 0.86, 1.6, 0.27, door).userData.noOutline = true;
  put(cyl(0.02, 0.11, 0.08, 10), iron, 0.86, 1.74, 0.27, door);
  const clutter = new THREE.Group();
  clutter.position.copy(door.position);
  clutter.rotation.y = doorA;
  g.add(clutter);
  const oilTex = textTexture('油', { w: 128, h: 128, bg: '#f4ead5', color: '#c8402f', font: `bold 96px ${FONT}` });
  barrel(clutter, -1.2, 0, 0.2, 1, oilTex);
  barrel(clutter, -1.75, 0, -0.25, 0.85);
  put(box(0.5, 0.42, 0.5), smooth('#a17a50'), 1.3, 0.21, 0.15, clutter).rotation.y = 0.3;

  if (lv === 1) {
    // Years of neglect: ivy up one side, timber props against the wall.
    const ivyMats = [smooth('#4f8a45', { roughness: 1 }), smooth('#6aa552', { roughness: 1 })];
    const ivy = new THREE.Group();
    g.add(ivy);
    const rnd = mulberry32(5);
    for (let i = 0; i < 22; i++) {
      const y = 0.2 + rnd() * rnd() * 4.6;
      const a = doorA + 2.4 + (rnd() - 0.5) * 1.5 + y * 0.12;
      const r = rAt(y) + 0.02;
      const s = 0.2 + rnd() * 0.22;
      const leaf = put(S(1, 8, 6), ivyMats[i % 2], Math.sin(a) * r, LH_BASE + y, Math.cos(a) * r, ivy, s, s * 0.8, s * 0.45);
      leaf.rotation.y = a;
      leaf.userData.noOutline = true;
    }
    const props = new THREE.Group();
    g.add(props);
    for (const [da, len, tilt] of [[-2.2, 3.6, 0.42], [-2.55, 3.0, 0.5]]) {
      const a = doorA + da;
      const beam = put(box(0.16, len, 0.16), boardMat, Math.sin(a) * 2.75, LH_BASE + len * 0.42, Math.cos(a) * 2.75, props);
      beam.rotation.set(0, a, 0);
      beam.rotateX(-tilt);
    }
  }
  if (lv === 3) {
    // A second, dressed step round the foot with four little stone lamps.
    put(lathe([[2.42, 0], [2.95, 0], [2.92, 0.2], [2.5, 0.26]], 44), stoneDark, 0, LH_BASE - 0.02, 0, g);
    const fire = glow(new THREE.MeshStandardMaterial({ color: '#ffe2a0', emissive: '#ffb34d' }), 2.4, 0.1);
    for (let i = 0; i < 4; i++) {
      const a = doorA + 0.8 + (i / 4) * Math.PI * 2;
      const l = new THREE.Group();
      l.position.set(Math.sin(a) * 2.72, LH_BASE + 0.2, Math.cos(a) * 2.72);
      g.add(l);
      put(cyl(0.07, 0.1, 0.5, 8), stoneDark, 0, 0.25, 0, l);
      put(box(0.2, 0.2, 0.2), fire, 0, 0.6, 0, l).userData.noOutline = true;
      put(lathe([[0.001, 0.2], [0.22, 0], [0.001, 0]], 4), stoneDark, 0, 0.7, 0, l).rotation.y = Math.PI / 4;
    }
    // Jade eaves at a third and two thirds of the way up, each on a gold collar.
    for (const y of [4.4, 8.8]) {
      const r = rAt(y);
      const eave = put(lathe([[r - 0.02, 0.5], [r + 0.3, 0.3], [r + 0.75, 0.02], [r + 1.0, -0.04], [r + 1.08, 0.08], [r + 1.0, 0.02], [r + 0.7, -0.08], [r - 0.02, 0.05]], 44),
        capMat, 0, LH_BASE + y, 0, g);
      eave.userData.noOutline = true;
      put(new THREE.TorusGeometry(r + 1.05, 0.05, 6, 44), gold, 0, LH_BASE + y + 0.03, 0, g).rotation.x = Math.PI / 2;
      put(new THREE.TorusGeometry(r + 0.03, 0.08, 8, 40), gold, 0, LH_BASE + y + 0.56, 0, g).rotation.x = Math.PI / 2;
    }
    put(new THREE.TorusGeometry(rAt(11.9) + 0.03, 0.07, 8, 40), gold, 0, LH_BASE + 11.9, 0, g).rotation.x = Math.PI / 2;
  }

  // Gallery and lantern room.
  put(lathe([[R - 0.04, -0.75], [R + 0.08, -0.5], [R + 0.42, -0.14], [R + 0.72, 0], [R + 0.72, 0.14], [0.001, 0.14]], 40), iron, 0, top, 0, g);
  const railR = R + 0.6;
  const posts = new THREE.Group();
  g.add(posts);
  const nPost = lv === 3 ? 24 : 20;
  for (let i = 0; i < nPost; i++) {
    // The old gallery has lost a good part of its rail.
    if (lv === 1 && (i % 7 === 3 || i % 7 === 4 || i === 12)) continue;
    const a = (i / nPost) * Math.PI * 2;
    put(cyl(0.03, 0.03, 0.78, 6), metal, Math.cos(a) * railR, top + 0.53, Math.sin(a) * railR, posts).userData.noOutline = true;
  }
  for (const y of [0.56, 0.92]) {
    const arc = lv === 1 ? Math.PI * 1.25 : Math.PI * 2;
    const rail = put(new THREE.TorusGeometry(railR, y > 0.6 ? 0.045 : 0.025, 6, 40, arc), metal, 0, top + y, 0, g);
    rail.rotation.x = Math.PI / 2;
    rail.userData.noOutline = y < 0.6;
  }
  put(cyl(R * 0.875, R * 0.9, 0.44 * ls, 28), smooth(lv === 1 ? '#cfc6b4' : '#f6efe1'), 0, top + 0.14 + 0.22 * ls, 0, g);
  const glassH = 1.3 * ls;
  const glassY = top + 0.14 + 0.44 * ls + glassH / 2;
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#fff3c4', emissive: '#ffcf70', emissiveIntensity: 0.3, transparent: true, opacity: 0.55, roughness: 0.1,
  });
  mesh(new THREE.CylinderGeometry(R * 0.8, R * 0.8, glassH, 24, 1, true), glassMat, 0, glassY, 0, g).castShadow = false;
  const mullions = new THREE.Group();
  g.add(mullions);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    put(box(0.07, glassH, 0.07), metal, Math.cos(a) * R * 0.81, glassY, Math.sin(a) * R * 0.81, mullions).userData.noOutline = true;
  }
  const capY = glassY + glassH / 2;
  put(cyl(R * 0.89, R * 0.89, 0.12, 28), metal, 0, capY + 0.05, 0, g);
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff7dc', emissive: '#ffd27a', emissiveIntensity: 0.4 });
  const lamp = put(S(0.42 * ls, 20, 14), lampMat, 0, glassY, 0, g, 1, 1.2, 1);
  lamp.castShadow = false;
  lamp.userData.noOutline = true;
  if (lv > 1) {
    for (const y of [-0.26, 0, 0.26]) {
      const ring = put(new THREE.TorusGeometry(0.44 * ls * Math.sqrt(1 - (y / 0.5) ** 2), 0.022, 6, 24), gold, 0, glassY + y * ls, 0, g);
      ring.rotation.x = Math.PI / 2;
      ring.userData.noOutline = true;
    }
  }
  put(cyl(0.12, 0.2, glassH * 0.4, 12), iron, 0, glassY - glassH * 0.3, 0, g).userData.noOutline = true;

  const roofY = capY + 0.11;
  let tipY;
  if (lv === 3) {
    const rr = R * 1.3;
    const roof = put(lathe([[0.001, 2.1], [0.16, 1.9], [0.4, 1.3], [rr * 0.5, 0.72], [rr * 0.8, 0.32], [rr, 0.1], [rr + 0.14, 0.2], [rr + 0.02, 0.02], [0.001, 0]], 40), capMat, 0, roofY, 0, g);
    roof.userData.noOutline = true;
    put(new THREE.TorusGeometry(rr + 0.08, 0.055, 6, 40), gold, 0, roofY + 0.14, 0, g).rotation.x = Math.PI / 2;
    const beads = new THREE.Group();
    g.add(beads);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      put(S(0.1, 10, 8), gold, Math.cos(a) * (rr + 0.1), roofY + 0.22, Math.sin(a) * (rr + 0.1), beads);
    }
    tipY = roofY + 2.1;
    put(S(0.26, 16, 12), gold, 0, tipY + 0.16, 0, g);
    put(S(0.15, 14, 10), gold, 0, tipY + 0.52, 0, g);
  } else {
    const k = lv === 1 ? 0.92 : 1;
    put(lathe([[0.001, 0], [R * 1.11, 0], [R * 1.06, 0.1], [R * 0.84, 0.48], [R * 0.48, 0.92], [0.19, 1.2], [0.001, 1.3]], 36), capMat, 0, roofY, 0, g, 1, k, 1);
    tipY = roofY + 1.3 * k;
    if (lv === 1) {
      // A plank nailed over the hole in the cap.
      const patch = put(box(0.7, 0.05, 0.4), boardMat, 0.52, roofY + 0.62, 0.3, g);
      patch.rotation.set(0.3, 0.5, -0.75);
    } else put(S(0.17, 14, 10), gold, 0, tipY + 0.07, 0, g);
  }
  put(cyl(0.012, 0.03, 0.7, 6), metal, 0, tipY + (lv === 3 ? 0.95 : 0.5), 0, g);
  const vane = new THREE.Group();
  vane.position.set(0, tipY + (lv === 3 ? 1.12 : 0.66), 0);
  if (lv === 1) vane.rotation.z = 0.32;
  g.add(vane);
  put(box(0.9, 0.03, 0.03), metal, 0, 0, 0, vane).userData.noOutline = true;
  const head = put(new THREE.ConeGeometry(0.08, 0.2, 8), metal, 0.5, 0, 0, vane);
  head.rotation.z = -Math.PI / 2;
  put(box(0.2, 0.16, 0.02), metal, -0.42, 0, 0, vane).userData.noOutline = true;

  const banners = [];
  if (lv === 3) {
    const bannerMat = new THREE.MeshStandardMaterial({ color: '#d4452f', side: THREE.DoubleSide, roughness: 0.9 });
    const lanternMat = glow(new THREE.MeshStandardMaterial({ color: '#e8553a', emissive: '#ff6a3d', roughness: 0.6 }), 1.6, 0.2);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const p = new THREE.Group();
      p.position.set(Math.cos(a) * (railR + 0.12), top - 0.1, Math.sin(a) * (railR + 0.12));
      p.rotation.y = -a + Math.PI / 2;
      g.add(p);
      if (i % 2) {
        mesh(new THREE.PlaneGeometry(0.5, 1.7), bannerMat, 0, -0.85, 0, p);
        put(S(0.05, 8, 6), gold, 0, -1.75, 0, p);
      } else paperLantern(p, 0, -0.75, 0, lanternMat, 0.24);
      banners.push(p);
    }
  }

  addOutline(g, 0.028);
  // The vane and the banners move; the rest of the tower is welded into a handful of meshes.
  vane.userData.live = true;
  for (const b of banners) b.userData.live = true;
  const bake = bakeSwitchable(g);
  g.visible = false;
  return { group: g, lampMat, glassMat, lampY: glassY, vane, banners, H, beam: T.beam, tilt: lv === 1 ? 0.32 : 0, bake };
}

export function makeLighthouse() {
  const g = new THREE.Group();
  g.position.copy(LIGHTHOUSE_POS);
  const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
  stone.map.repeat.set(9, 1);
  put(lathe([[0.001, -0.7], [3.05, -0.7], [3.0, 0.22], [2.86, 0.34], [2.7, LH_BASE], [0.001, LH_BASE]], 44), stone, 0, 0, 0, g);
  addOutline(g, 0.028);

  const toDeck = new THREE.Vector3(DECK_HOME.x - g.position.x, 0, DECK_HOME.z - g.position.z).normalize();
  const doorA = Math.atan2(toDeck.x, toDeck.z);
  const doorWorld = new THREE.Vector3(g.position.x + toDeck.x * 3.2, TOP_H, g.position.z + toDeck.z * 3.2);
  const models = [null, 1, 2, 3].map((lv) => (lv ? buildTower(lv, g, toDeck, doorA) : null));

  const beamGeo = new THREE.ConeGeometry(4.5, 46, 24, 1, true);
  beamGeo.translate(0, -23, 0);
  beamGeo.rotateX(-Math.PI / 2);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    // vUv.y can dip a hair below zero on the beam's far rim; pow() of a negative is a NaN, and one NaN pixel
    // is enough for the bloom to black out the whole frame.
    fragmentShader: 'uniform float uOpacity; varying vec2 vUv; void main(){ float a=pow(clamp(vUv.y,0.0,1.0),2.2)*uOpacity; gl_FragColor=vec4(1.0,0.9,0.65,a);}',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const beams = new THREE.Group();
  g.add(beams);
  const b1 = new THREE.Mesh(beamGeo, beamMat);
  const b2 = new THREE.Mesh(beamGeo, beamMat);
  b2.rotation.y = Math.PI;
  beams.add(b1, b2);
  const light = new THREE.PointLight('#ffd58a', 0, 40, 1.4);
  g.add(light);

  const api = {
    group: g,
    doorWorld,
    beams,
    models,
    lampWorld: new THREE.Vector3(),
    level: 1,
    // Welded for everyday use; in loose parts while the builder takes a tower down and puts one up.
    setBaked(on) {
      for (const m of models) if (m) m.bake.set(on);
    },
    // Which tower stands. `show` can be false while an upgrade is still raising it.
    setLevel(lv, show = true) {
      api.level = lv;
      const m = models[lv];
      models.forEach((x, i) => x && (x.group.visible = show && i === lv));
      beams.position.y = m.lampY;
      beams.scale.set(m.beam, m.beam, 1);
      light.position.y = m.lampY;
      api.lampWorld.set(g.position.x, g.position.y + m.lampY, g.position.z);
    },
    // power: 0..1 how well the lamp is fed, night: 0..1
    setLight(power, night, time) {
      const m = models[api.level];
      const flicker = power < 0.6 ? 0.85 + Math.sin(time * 13) * 0.08 + Math.sin(time * 31) * 0.05 : 1;
      const p = power * flicker;
      // A lamp that has never been mended (power 0) is completely dark.
      const alive = Math.min(1, power * 12);
      m.lampMat.emissiveIntensity = 0.4 * alive + p * (1 + night * 5);
      m.glassMat.emissiveIntensity = 0.2 * alive + p * night * 1.6;
      beamMat.uniforms.uOpacity.value = night * p * 0.3;
      beams.visible = night > 0.02 && p > 0.02 && m.group.visible;
      light.intensity = night * p * 60 * m.beam;
      m.vane.rotation.y = Math.sin(time * 0.4) * 0.6 + 0.5;
      m.banners.forEach((b, i) => (b.rotation.x = Math.sin(time * 1.7 + i) * 0.12));
    },
  };
  api.setLevel(1);
  return api;
}

// ------------------------------------------------------------------ restaurant
// The hall grows with the deck: a one-storey cookhouse, then a second floor and an east wing,
// then a third floor under a gilded roof. Every tier is a flat list of parts for the builder to raise.

const ROOF1 = { x: 0, z: 0, hw: 4.35, hd: 2.95, ridge: 1.9, base: 3.3, rise: 2.0 };
const WING = { x: 5.6, z: -0.1, w: 3.9, d: 3.5 };
const CHIM = { x: 2.7, z: -2.45 };

function hipRoof(parent, R, M) {
  const ry = (x, z) => {
    const dz = Math.abs(z) / R.hd;
    const dx = Math.max(0, (Math.abs(x) - R.ridge) / (R.hw - R.ridge));
    const d = Math.min(1, Math.max(dz, dx));
    const corner = (Math.abs(x) / R.hw) * dz;
    return R.base + R.rise * (1 - d) ** 1.55 + 0.5 * corner ** 3;
  };
  const k = clamp(R.hw / 4.35, 0.62, 1);
  const geo = new THREE.PlaneGeometry(R.hw * 2, R.hd * 2, Math.round(R.hw * 13), Math.round(R.hd * 13.5));
  geo.rotateX(-Math.PI / 2);
  const rp = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < rp.count; i++) {
    rp.setY(i, ry(rp.getX(i), rp.getZ(i)));
    uv.setXY(i, uv.getX(i) * R.hw * 2.53, uv.getY(i) * R.hd * 2.71);
  }
  geo.computeVertexNormals();
  mesh(geo, M.tile, R.x, 0, R.z, parent).userData.noOutline = true;
  const ridge = put(new THREE.CapsuleGeometry(0.14 * k, R.ridge * 2, 6, 12), M.ridge, R.x, R.base + R.rise + 0.03, R.z, parent);
  ridge.rotation.z = Math.PI / 2;
  for (const sx of [-1, 1]) {
    const fin = put(new THREE.ConeGeometry(0.13 * k * (R.gilt ? 1.5 : 1), 0.5 * k * (R.gilt ? 1.7 : 1), 10), M.gold, R.x + sx * (R.ridge + 0.1), R.base + R.rise + 0.28 * k, R.z, parent);
    fin.rotation.z = sx * 0.5;
    for (const sz of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const x = sx * (R.ridge + t * (R.hw - R.ridge));
        const z = sz * t * R.hd;
        pts.push(new THREE.Vector3(R.x + x, ry(x, z) + 0.04, R.z + z));
      }
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.09 * k, 8), R.gilt ? M.gold : M.ridge, 0, 0, 0, parent);
      const tip = pts[pts.length - 1];
      put(S(0.12 * k, 10, 8), M.gold, tip.x, tip.y + 0.05, tip.z, parent);
    }
  }
  if (R.gilt) put(S(0.2, 14, 10), M.gold, R.x, R.base + R.rise + 0.3, R.z, parent);
  return (x, z) => ry(x - R.x, z - R.z);
}

// A run of vermilion balustrade between two points at floor height y.
function railing(parent, ax, az, bx, bz, y, M) {
  const g = new THREE.Group();
  parent.add(g);
  const len = Math.hypot(bx - ax, bz - az);
  const n = Math.max(2, Math.round(len / 0.62));
  const a = Math.atan2(bz - az, bx - ax);
  g.position.set((ax + bx) / 2, y, (az + bz) / 2);
  g.rotation.y = -a;
  for (let i = 0; i <= n; i++) {
    const x = -len / 2 + (len * i) / n;
    const end = i === 0 || i === n;
    put(box(end ? 0.11 : 0.06, end ? 0.62 : 0.46, end ? 0.11 : 0.06), M.rail, x, end ? 0.31 : 0.23, 0, g).userData.noOutline = !end;
    if (end) put(S(0.075, 8, 6), M.gold, x, 0.68, 0, g);
  }
  put(box(len, 0.07, 0.09), M.rail, 0, 0.47, 0, g);
  put(box(len, 0.04, 0.05), M.rail, 0, 0.23, 0, g).userData.noOutline = true;
  return g;
}

// One upper floor: plaster walls over a red dado, a balcony all round, shoji windows and a roof.
function storey(parent, o, M) {
  const { x, z, w, d, y0, h } = o;
  const top = y0 + h;
  put(box(w, h + o.sink, d), M.plaster, x, y0 + (h - o.sink) / 2, z, parent);
  put(box(w + 0.06, 0.62, d + 0.06), M.wall, x, y0 + 0.31, z, parent);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) put(box(0.2, h, 0.2), M.wood, x + sx * (w / 2), y0 + h / 2, z + sz * (d / 2), parent);
    put(box(0.26, 0.2, d + 0.3), M.wood, x + sx * (w / 2), top - 0.1, z, parent);
  }
  for (const sz of [-1, 1]) put(box(w + 0.3, 0.2, 0.26), M.wood, x, top - 0.1, z + sz * (d / 2), parent);
  // Balcony floor and rail.
  const bw = w / 2 + 0.52;
  const bd = d / 2 + 0.52;
  put(box(bw * 2, 0.1, bd * 2), M.woodLight, x, y0 - 0.05, z, parent);
  railing(parent, x - bw, z + bd, x + bw, z + bd, y0, M);
  railing(parent, x - bw, z - bd, x + bw, z - bd, y0, M);
  railing(parent, x - bw, z - bd, x - bw, z + bd, y0, M);
  railing(parent, x + bw, z - bd, x + bw, z + bd, y0, M);
  // Windows: a row of shoji in front, fewer behind, a moon window on each gable.
  const wy = y0 + 0.62 + (h - 0.82) / 2;
  const wh = h - 1.12;
  const row = (n, sz) => {
    const ww = Math.min(1.25, (w - 0.6) / n - 0.3);
    for (let i = 0; i < n; i++) {
      const wx = x + (i - (n - 1) / 2) * ((w - 0.5) / n);
      put(box(ww + 0.2, wh + 0.2, 0.1), M.wood, wx, wy, z + sz * (d / 2 + 0.01), parent);
      const pane = put(new THREE.PlaneGeometry(ww, wh), M.win, wx, wy, z + sz * (d / 2 + 0.07), parent);
      pane.castShadow = false;
      if (sz < 0) pane.rotation.y = Math.PI;
    }
  };
  row(o.win, 1);
  row(Math.max(1, o.win - 1), -1);
  for (const sx of [-1, 1]) {
    const round = put(new THREE.CircleGeometry(wh * 0.5, 24), M.win, x + sx * (w / 2 + 0.012), wy, z, parent);
    round.rotation.y = sx * Math.PI / 2;
    round.castShadow = false;
    put(new THREE.TorusGeometry(wh * 0.5 + 0.02, 0.05, 8, 24), M.wood, x + sx * (w / 2 + 0.012), wy, z, parent).rotation.y = Math.PI / 2;
  }
  hipRoof(parent, { x, z, base: top, ...o.roof }, M);
  // A lantern under each front corner of the eave.
  for (const sx of [-1, 1]) M.lanterns.push(paperLantern(parent, x + sx * (o.roof.hw - 0.45), top - 0.5, z + o.roof.hd - 0.42, M.lantern, 0.2));
  return top;
}

export function makeShop() {
  const g = new THREE.Group();
  g.position.copy(SHOP_POS);
  const tiers = [null, new THREE.Group(), new THREE.Group(), new THREE.Group()];
  g.add(tiers[1], tiers[2], tiers[3]);
  const shoji = shojiTexture();
  const M = {
    wood: smooth('#4e2c1e'),
    woodLight: smooth('#a5754a'),
    wall: smooth('#c4452f', { roughness: 0.7 }),
    rail: smooth('#d4452f', { roughness: 0.55 }),
    plaster: smooth('#f6ecd8', { roughness: 0.95 }),
    tile: new THREE.MeshStandardMaterial({ map: roofTexture(), side: THREE.DoubleSide, roughness: 0.6 }),
    ridge: smooth('#1f5a4c'),
    gold: smooth('#e8b84a', { metalness: 0.5, roughness: 0.32, emissive: '#7a5410', emissiveIntensity: 0.2 }),
    win: glow(new THREE.MeshStandardMaterial({ map: shoji, emissiveMap: shoji, emissive: '#ffb64d', roughness: 0.8 }), 0.9, 0.12),
    lantern: glow(new THREE.MeshStandardMaterial({ color: '#e8553a', emissive: '#ff6a3d', roughness: 0.6 }), 1.5, 0.18),
    brick: smooth('#a8604a', { roughness: 0.9 }),
    brickDark: smooth('#6a3a30', { roughness: 0.9 }),
    lanterns: [],
  };
  const { wood, woodLight, wall, plaster, gold } = M;
  const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
  stone.map.repeat.set(5, 0.5);

  // ---- tier 1: the cookhouse
  let t = tiers[1];
  put(box(7.3, 1.0, 4.5), stone, 0, -0.1, 0, t);
  put(box(6.6, 0.9, 3.8), wall, 0, 0.85, 0, t);
  put(box(6.6, 2.0, 3.8), plaster, 0, 2.3, 0, t);
  for (const x of [-3.3, -1.1, 1.1, 3.3]) {
    put(box(0.24, 2.9, 0.24), wood, x, 1.85, 1.92, t);
    if (Math.abs(x) > 3) put(box(0.24, 2.9, 0.24), wood, x, 1.85, -1.92, t);
  }
  put(box(6.9, 0.22, 0.28), wood, 0, 3.2, 1.92, t);
  put(box(6.9, 0.22, 0.28), wood, 0, 3.2, -1.92, t);
  for (const s of [-1, 1]) {
    put(box(0.28, 0.22, 4.0), wood, s * 3.3, 3.2, 0, t);
    put(box(2.1, 0.14, 0.2), wood, s * 2.2, 1.32, 1.93, t);
    const slats = new THREE.Group();
    t.add(slats);
    for (let i = 0; i < 5; i++) put(box(0.07, 0.86, 0.05), wood, s * (1.4 + i * 0.42), 0.86, 1.92, slats).userData.noOutline = true;
  }
  put(box(7.2, 0.14, 4.5), wood, 0, 3.32, 0, t);
  const roofY = hipRoof(t, ROOF1, M);

  // Brick chimney up the back wall; it gains a length with every tier.
  const chimney = (parent, y0, y1, w) => {
    put(box(w, y1 - y0, w), M.brick, CHIM.x, (y0 + y1) / 2, CHIM.z, parent);
    put(box(w + 0.16, 0.14, w + 0.16), M.brickDark, CHIM.x, y1 - 0.07, CHIM.z, parent);
  };
  const SMOKE = [0, 6.1, 8.8, 11.8];
  chimney(t, -0.1, SMOKE[1] - 0.1, 0.62);
  const puffs = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(S(1, 12, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0, roughness: 1, depthWrite: false }));
    g.add(m);
    puffs.push(m);
  }

  // Serving hatch with counter, noren and a warm interior.
  const inside = glow(new THREE.MeshStandardMaterial({ color: '#5a3020', emissive: '#ff9a48', roughness: 1 }), 1.3, 0.22);
  put(box(1.98, 1.25, 0.1), inside, 0, 1.92, 1.88, t).userData.noOutline = true;
  put(box(2.5, 0.1, 0.62), woodLight, 0, 1.32, 2.1, t);
  put(box(1.98, 0.9, 0.12), wall, 0, 0.85, 1.9, t).userData.noOutline = true;
  const bowlMat = smooth('#f3ede0');
  for (const [x, c] of [[-0.75, '#c8402f'], [-0.35, '#35507a']]) {
    put(lathe([[0.001, 0], [0.06, 0], [0.12, 0.09], [0.1, 0.09], [0.001, 0.03]], 14), smooth(c), x, 1.37, 2.15, t);
  }
  put(lathe([[0.001, 0], [0.07, 0], [0.085, 0.14], [0.03, 0.22], [0.03, 0.3], [0.001, 0.3]], 12), smooth('#4e7a5c', { roughness: 0.3 }), 0.9, 1.37, 2.1, t);
  // Lucky cat on the counter.
  const cat = new THREE.Group();
  cat.position.set(0.42, 1.37, 2.14);
  t.add(cat);
  put(S(0.11, 14, 10), bowlMat, 0, 0.1, 0, cat, 1, 1.05, 0.95);
  put(S(0.095, 14, 10), bowlMat, 0, 0.26, 0.01, cat);
  for (const s of [-1, 1]) put(new THREE.ConeGeometry(0.035, 0.07, 8), bowlMat, s * 0.06, 0.35, 0, cat);
  const paw = put(new THREE.CapsuleGeometry(0.03, 0.09, 4, 8), bowlMat, 0.105, 0.24, 0.03, cat);
  put(new THREE.TorusGeometry(0.075, 0.016, 6, 14), smooth('#c8402f'), 0, 0.185, 0.01, cat).rotation.x = Math.PI / 2;
  put(S(0.022, 8, 6), gold, 0, 0.165, 0.08, cat);
  for (const s of [-1, 1]) put(S(0.013, 6, 5), smooth('#2a1c1c'), s * 0.035, 0.275, 0.092, cat).userData.noOutline = true;

  for (const s of [-1, 1]) {
    put(box(1.7, 1.25, 0.1), wood, s * 2.2, 2.15, 1.9, t);
    put(new THREE.PlaneGeometry(1.5, 1.05), M.win, s * 2.2, 2.15, 1.96, t).castShadow = false;
    // Round moon window on each gable wall.
    const round = put(new THREE.CircleGeometry(0.55, 28), M.win, s * 3.31, 2.2, 0.2, t);
    round.rotation.y = s * Math.PI / 2;
    round.castShadow = false;
    const frame = put(new THREE.TorusGeometry(0.57, 0.06, 8, 28), wood, s * 3.31, 2.2, 0.2, t);
    frame.rotation.y = Math.PI / 2;
  }

  const norenTex = textTexture('食', { bg: '#2e3f6e', color: '#f4ead5', font: `bold 170px ${FONT}` });
  const noren = [];
  for (let i = 0; i < 3; i++) {
    const tex = norenTex.clone();
    tex.needsUpdate = true;
    tex.repeat.set(1 / 3, 1);
    tex.offset.set(i / 3, 0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.8), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
    const pivot = new THREE.Group();
    pivot.position.set(-0.66 + i * 0.66, 2.56, 2.0);
    m.position.y = -0.4;
    m.castShadow = true;
    pivot.add(m);
    t.add(pivot);
    noren.push(pivot);
  }
  put(cyl(0.025, 0.025, 2.2, 6), wood, 0, 2.57, 2.0, t).rotation.z = Math.PI / 2;

  const signTex = textTexture('交界食堂', { w: 512, h: 128, bg: '#3a2418', color: '#e8c06a', font: `bold 84px ${FONT}` });
  put(box(2.9, 0.74, 0.08), wood, 0, 2.99, 2.02, t);
  put(box(2.7, 0.58, 0.06), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8 }), 0, 2.99, 2.07, t).userData.noOutline = true;

  for (const s of [-1, 1]) {
    put(box(0.08, 0.08, 0.7), wood, s * 1.55, 2.85, 2.25, t);
    M.lanterns.push(paperLantern(t, s * 1.55, 2.15, 2.5, M.lantern, 0.3));
  }
  // String of little lights under the eave.
  const bulbA = glow(new THREE.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffc35a' }), 3, 0.3);
  const bulbB = glow(new THREE.MeshStandardMaterial({ color: '#ffd0c0', emissive: '#ff7a5a' }), 3, 0.3);
  const wire = [];
  const bulbs = new THREE.Group();
  t.add(bulbs);
  for (let i = 0; i <= 12; i++) {
    const k = i / 12;
    const x = -4.0 + k * 8.0;
    const y = 3.12 - Math.sin(((k * 4) % 1) * Math.PI) * 0.16;
    wire.push(new THREE.Vector3(x, y, 2.78));
    if (i > 0 && i < 12) {
      const b = put(S(0.065, 10, 8), i % 2 ? bulbA : bulbB, x, y - 0.07, 2.78, bulbs);
      b.userData.noOutline = true;
      b.castShadow = false;
    }
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire), 40, 0.012, 5), wood, 0, 0, 0, bulbs).userData.noOutline = true;

  // Clutter that makes it a working kitchen.
  const sakeTex = textTexture('酒', { w: 128, h: 128, bg: '#f4ead5', color: '#2e3f6e', font: `bold 96px ${FONT}` });
  barrel(t, -3.85, -0.05, 1.3, 1.05, sakeTex).rotation.y = 0.3;
  barrel(t, -3.9, -0.05, 0.5, 1.05, sakeTex).rotation.y = -0.2;
  barrel(t, -3.87, 0.78, 0.9, 0.95, sakeTex).rotation.y = 0.1;
  const logMat = smooth('#8a6444');
  const logEnd = smooth('#d9b98a');
  const logs = new THREE.Group();
  t.add(logs);
  for (let i = 0; i < 6; i++) {
    const row = i < 3 ? 0 : i < 5 ? 1 : 2;
    const k = i < 3 ? i : i < 5 ? i - 3 + 0.5 : 1;
    const log = put(cyl(0.11, 0.11, 0.7, 10), logMat, -2.75 + k * 0.23, 0.52 + row * 0.19, 2.08, logs);
    log.rotation.x = Math.PI / 2;
    put(cyl(0.085, 0.085, 0.01, 10), logEnd, 0, 0.352, 0, log).userData.noOutline = true;
  }
  put(box(1.3, 0.08, 0.36), woodLight, 2.25, 0.82, 2.2, t);
  for (const x of [1.7, 2.8]) put(box(0.08, 0.42, 0.3), wood, x, 0.6, 2.2, t);
  put(box(0.62, 0.5, 0.62), smooth('#a17a50'), 3.3, 0.2, 2.66, t).rotation.y = 0.2;
  put(box(0.5, 0.4, 0.5), smooth('#8f6a44'), 3.34, 0.64, 2.62, t).rotation.y = -0.3;
  const pot = put(lathe([[0.001, 0], [0.2, 0], [0.28, 0.34], [0.24, 0.36], [0.001, 0.3]], 16), smooth('#4a6a8a'), -3.2, -0.05, 2.62, t);
  for (let i = 0; i < 5; i++) {
    const leaf = put(S(0.2, 10, 8), smooth(i % 2 ? '#5c9a5a' : '#3d7448'), Math.cos(i * 1.4) * 0.12, 0.55 + (i % 3) * 0.16, Math.sin(i * 1.4) * 0.12, pot, 0.5, 1.5, 0.5);
    leaf.rotation.set(Math.sin(i) * 0.5, 0, Math.cos(i * 1.4) * 0.5);
  }

  // ---- tier 2: a second floor, and a wing to the east
  t = tiers[2];
  storey(t, { x: 0, z: 0, w: 5.8, d: 2.6, y0: 4.32, h: 2.25, sink: 0.5, win: 3, roof: { hw: 3.75, hd: 2.15, ridge: 1.75, rise: 1.5 } }, M);
  chimney(t, SMOKE[1] - 0.1, SMOKE[2] - 0.1, 0.54);
  const W = WING;
  put(box(W.w + 0.3, 1.0, W.d + 0.4), stone, W.x, -0.1, W.z, t);
  put(box(W.w, 0.9, W.d), wall, W.x, 0.85, W.z, t);
  put(box(W.w, 1.7, W.d), plaster, W.x, 2.15, W.z, t);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) put(box(0.22, 2.7, 0.22), wood, W.x + sx * (W.w / 2), 1.75, W.z + sz * (W.d / 2), t);
    put(box(0.26, 0.2, W.d + 0.3), wood, W.x + sx * (W.w / 2), 2.95, W.z, t);
  }
  for (const sz of [-1, 1]) put(box(W.w + 0.3, 0.2, 0.26), wood, W.x, 2.95, W.z + sz * (W.d / 2), t);
  const wf = W.z + W.d / 2;
  // Tea-room front: a moon window and a sliding door under a short curtain.
  const moon = put(new THREE.CircleGeometry(0.66, 28), M.win, W.x - 0.85, 1.95, wf + 0.012, t);
  moon.castShadow = false;
  put(new THREE.TorusGeometry(0.68, 0.07, 8, 28), wood, W.x - 0.85, 1.95, wf + 0.012, t);
  put(box(1.15, 1.9, 0.08), wood, W.x + 0.95, 1.3, wf + 0.01, t);
  put(new THREE.PlaneGeometry(0.95, 1.6), M.win, W.x + 0.95, 1.3, wf + 0.06, t).castShadow = false;
  const teaTex = textTexture('茶', { bg: '#a8301f', color: '#f4ead5', font: `bold 170px ${FONT}` });
  const tea = new THREE.Group();
  tea.position.set(W.x + 0.95, 2.4, wf + 0.12);
  t.add(tea);
  const teaCloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.6), new THREE.MeshStandardMaterial({ map: teaTex, side: THREE.DoubleSide, roughness: 0.9 }));
  teaCloth.position.y = -0.3;
  teaCloth.castShadow = true;
  tea.add(teaCloth);
  noren.push(tea);
  put(new THREE.PlaneGeometry(1.5, 0.95), M.win, W.x + W.w / 2 + 0.012, 2.1, W.z, t).rotation.y = Math.PI / 2;
  put(box(0.08, 1.15, 1.7), wood, W.x + W.w / 2 - 0.02, 2.1, W.z, t);
  hipRoof(t, { x: W.x + 0.05, z: W.z, hw: 2.5, hd: 2.3, ridge: 0.9, base: 3.02, rise: 1.25 }, M);
  M.lanterns.push(paperLantern(t, W.x - 0.85, 2.72, wf + 0.42, M.lantern, 0.22));
  put(box(1.5, 0.1, 0.42), woodLight, W.x - 0.85, 0.38, wf + 0.42, t);
  for (const x of [-0.6, 0.6]) put(box(0.1, 0.38, 0.36), wood, W.x - 0.85 + x, 0.19, wf + 0.42, t);

  // ---- tier 3: the third floor under a gilded roof; the wing gets a loft
  t = tiers[3];
  storey(t, { x: 0, z: 0, w: 4.9, d: 1.95, y0: 7.32, h: 2.1, sink: 0.6, win: 2, roof: { hw: 3.25, hd: 1.8, ridge: 1.45, rise: 1.5, gilt: true } }, M);
  chimney(t, SMOKE[2] - 0.1, SMOKE[3] - 0.1, 0.46);
  storey(t, { x: W.x + 0.05, z: W.z, w: 2.9, d: 2.2, y0: 3.7, h: 1.9, sink: 0.5, win: 2, roof: { hw: 2.05, hd: 1.7, ridge: 0.75, rise: 1.1 } }, M);
  // Two long banners under the second-floor eave, the way a bathhouse dresses for guests.
  const bannerTex = textTexture('交界食堂', { w: 128, h: 512, bg: '#b8321f', color: '#f3d27a', vertical: true, font: `bold 96px ${FONT}` });
  for (const s of [-1, 1]) {
    const p = new THREE.Group();
    p.position.set(s * 2.72, 6.42, 1.94);
    t.add(p);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.95), new THREE.MeshStandardMaterial({ map: bannerTex, side: THREE.DoubleSide, roughness: 0.9 }));
    cloth.position.y = -1.0;
    cloth.castShadow = true;
    p.add(cloth);
    put(cyl(0.03, 0.03, 0.66, 6), gold, 0, -0.02, 0, p).rotation.z = Math.PI / 2;
    noren.push(p);
  }
  // A gilt roundel with the house mark between the top windows.
  const markTex = textTexture('食', { w: 256, h: 256, bg: '#e8b84a', color: '#a8301f', font: `bold 190px ${FONT}` });
  put(cyl(0.62, 0.62, 0.08, 28), gold, 0, 8.58, 1.02, t).rotation.x = Math.PI / 2;
  const mark = put(new THREE.CircleGeometry(0.52, 28), new THREE.MeshStandardMaterial({ map: markTex, roughness: 0.5 }), 0, 8.58, 1.07, t);
  mark.userData.noOutline = true;
  mark.castShadow = false;

  const lampLight = new THREE.PointLight('#ffad66', 0, 14, 1.6);
  lampLight.position.set(0, 2.4, 3.2);
  g.add(lampLight);
  for (const tier of tiers) if (tier) addOutline(tier, 0.024);
  void roofY;
  // Curtains, lanterns and the cat's paw move; everything else in a tier is welded into a handful of meshes.
  for (const o of [...noren, ...M.lanterns, paw]) o.userData.live = true;
  const bakes = tiers.map((tier) => (tier ? bakeSwitchable(tier) : null));

  const main = { x: SHOP_POS.x, z: SHOP_POS.z, hw: 4.0, hd: 2.5 };
  const wing = { x: SHOP_POS.x + W.x, z: SHOP_POS.z + W.z, hw: W.w / 2 + 0.3, hd: W.d / 2 + 0.3 };
  const api = {
    group: g,
    tiers,
    level: 1,
    pantry: new THREE.Vector3(SHOP_POS.x, DECK.h, SHOP_POS.z + 2.6),
    obstacles: [main],
    // Ground the wing stands on, so the meadow can be cleared from under it.
    wingRect: { x0: wing.x - wing.hw - 0.4, x1: wing.x + wing.hw + 0.4, z0: wing.z - wing.hd - 0.4, z1: wing.z + wing.hd + 0.3 },
    // Welded for everyday use; in loose parts while the builder raises a tier.
    setBaked(on) {
      for (const b of bakes) if (b) b.set(on);
    },
    setLevel(lv) {
      api.level = lv;
      tiers.forEach((tier, i) => tier && (tier.visible = i <= lv));
      api.obstacles = lv >= 2 ? [main, wing] : [main];
    },
    update(time, night) {
      noren.forEach((p, i) => (p.rotation.x = Math.sin(time * 1.6 + i) * 0.09));
      M.lanterns.forEach((l, i) => (l.rotation.z = Math.sin(time * 1.2 + i * 2) * 0.07));
      paw.rotation.x = -0.4 + Math.sin(time * 3) * 0.5;
      lampLight.intensity = night * 8;
      const smokeTop = SMOKE[api.level];
      puffs.forEach((m, i) => {
        const k = (time * 0.16 + i / puffs.length) % 1;
        m.position.set(CHIM.x + k * 1.4 + Math.sin(k * 6 + i) * 0.2, smokeTop + k * 3.0, CHIM.z + Math.cos(k * 5 + i * 2) * 0.15);
        m.scale.setScalar(0.22 + k * 0.75);
        m.material.opacity = Math.min(1, k * 6) * (1 - k) * 0.5 * (1 - night * 0.5);
      });
    },
  };
  api.setLevel(1);
  return api;
}

// ------------------------------------------------------------------ deck and dock

export function makeDeck() {
  const g = new THREE.Group();
  const edge = smooth('#5b3a24');
  const capMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe2a0', emissive: '#ffb34d' }), 2.2, 0.1);
  const gridMat = new THREE.LineBasicMaterial({ color: '#fff4d6', transparent: true, opacity: 0.55 });
  const tex = plankTexture();
  const topMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  const api = { group: g, grid: null, top: null, rebuild };

  // Lays the deck out afresh for the current DECK size: floor first, then the trim, then the placement grid.
  function rebuild() {
    for (const c of [...g.children]) {
      g.remove(c);
      c.traverse((o) => o.geometry?.dispose());
    }
    tex.repeat.set(DECK.w / 3, DECK.d / 3);
    const top = mesh(box(DECK.w, 0.3, DECK.d), topMat, DECK.cx, DECK.h - 0.15, DECK.cz, g);
    top.castShadow = false;
    for (const [x, z, w, d] of [
      [DECK.cx, DECK.z0, DECK.w + 0.24, 0.24],
      [DECK.cx, DECK.z0 + DECK.d, DECK.w + 0.24, 0.24],
      [DECK.x0, DECK.cz, 0.24, DECK.d],
      [DECK.x0 + DECK.w, DECK.cz, 0.24, DECK.d],
    ]) {
      mesh(box(w, 0.4, d), edge, x, DECK.h - 0.16, z, g);
    }
    for (const sx of [0, 1]) {
      for (const sz of [0, 1]) {
        const x = DECK.x0 + sx * DECK.w;
        const z = DECK.z0 + sz * DECK.d;
        put(cyl(0.11, 0.13, 1.1, 10), edge, x, DECK.h + 0.3, z, g);
        put(box(0.2, 0.2, 0.2), capMat, x, DECK.h + 0.95, z, g).userData.noOutline = true;
        put(lathe([[0.001, 0.14], [0.2, 0], [0.001, 0]], 4), edge, x, DECK.h + 1.05, z, g).rotation.y = Math.PI / 4;
      }
    }
    // A step down to the grass on the seaward side.
    put(box(2.2, 0.14, 0.5), edge, DECK.cx, DECK.h - 0.2, DECK.z0 + DECK.d + 0.36, g);
    const pts = [];
    for (let i = 0; i <= DECK.cols; i++) {
      const x = DECK.x0 + i * DECK.cell;
      pts.push(new THREE.Vector3(x, DECK.h + 0.02, DECK.z0), new THREE.Vector3(x, DECK.h + 0.02, DECK.z0 + DECK.d));
    }
    for (let j = 0; j <= DECK.rows; j++) {
      const z = DECK.z0 + j * DECK.cell;
      pts.push(new THREE.Vector3(DECK.x0, DECK.h + 0.02, z), new THREE.Vector3(DECK.x0 + DECK.w, DECK.h + 0.02, z));
    }
    const grid = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), gridMat);
    grid.visible = false;
    g.add(grid);
    addOutline(g, 0.02);
    api.grid = grid;
    api.top = top;
  }
  rebuild();
  return api;
}

export function makeDock() {
  const g = new THREE.Group();
  const tex = plankTexture('#9a6c44', '#5e3f26', 6);
  const len = DOCK.x1 - DOCK.x0;
  tex.repeat.set(len / 2.5, 1);
  mesh(box(len, 0.22, DOCK.w), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), (DOCK.x0 + DOCK.x1) / 2, DOCK.h - 0.11, DOCK.z, g);
  const post = smooth('#4f3420');
  const rope = smooth('#d8c9a0');
  let i = 0;
  for (let x = DOCK.x0 + 1; x <= DOCK.x1; x += 2.6, i++) {
    for (const s of [-1, 1]) {
      const h = DOCK.h + 4.2;
      const tall = (i + (s > 0 ? 1 : 0)) % 3 === 0;
      const z = DOCK.z + s * (DOCK.w / 2 - 0.08);
      put(cyl(0.15, 0.17, h + (tall ? 0.5 : 0), 10), post, x, DOCK.h - h / 2 + 0.3 + (tall ? 0.25 : 0), z, g);
      if (tall) put(new THREE.TorusGeometry(0.17, 0.045, 6, 14), rope, x, DOCK.h + 0.5, z, g).rotation.x = Math.PI / 2;
    }
    put(box(0.16, 0.14, DOCK.w + 0.3), post, x, DOCK.h - 0.3, DOCK.z, g).userData.noOutline = true;
  }
  // End-of-dock lamp post where the merchant sets up.
  const lanternMat = glow(new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffb347' }), 2.4, 0.15);
  const lx = DOCK.x1 - 0.4;
  const lz = DOCK.z - DOCK.w / 2 + 0.2;
  put(cyl(0.07, 0.09, 2.6, 8), post, lx, DOCK.h + 1.3, lz, g);
  put(box(0.7, 0.07, 0.07), post, lx - 0.25, DOCK.h + 2.5, lz, g);
  paperLantern(g, lx - 0.52, DOCK.h + 1.95, lz, lanternMat, 0.2);
  put(box(0.6, 0.5, 0.6), smooth('#a17a50'), DOCK.x1 - 2.6, DOCK.h + 0.25, DOCK.z - 0.75, g).rotation.y = 0.2;
  barrel(g, DOCK.x1 - 3.4, DOCK.h, DOCK.z - 0.8, 0.85);
  const coil = put(new THREE.TorusGeometry(0.26, 0.07, 6, 16), rope, DOCK.x0 + 3, DOCK.h + 0.07, DOCK.z + 0.8, g);
  coil.rotation.x = Math.PI / 2;
  put(new THREE.TorusGeometry(0.2, 0.07, 6, 16), rope, DOCK.x0 + 3, DOCK.h + 0.19, DOCK.z + 0.8, g).rotation.x = Math.PI / 2;
  addOutline(g, 0.02);
  bakeInPlace(g);
  return { group: g };
}
