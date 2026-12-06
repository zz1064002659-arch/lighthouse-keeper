import * as THREE from 'three';
import { smooth, mesh, lathe, addOutline, textTexture, mulberry32, clamp } from '../util.js';
import { DECK, DOCK, LIGHTHOUSE_POS, SHOP_POS, TOP_H } from './terrain.js';
import { glow, plankTexture } from './props.js';

function put(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

const S = (r, w = 18, h = 12) => new THREE.SphereGeometry(r, w, h);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r0, r1, h, seg = 14) => new THREE.CylinderGeometry(r0, r1, h, seg);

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

export function makeLighthouse() {
  const g = new THREE.Group();
  g.position.copy(LIGHTHOUSE_POS);
  const BASE = 0.45;
  const H = 9.6;
  const top = BASE + H;
  const LAMP_Y = top + 1.2;
  const rAt = (y) => 1.28 + 0.74 * (1 - clamp(y / H, 0, 1)) ** 1.7;

  const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
  stone.map.repeat.set(9, 1);
  const stoneDark = smooth('#7d776d', { roughness: 0.95 });
  const iron = smooth('#3b3a42', { roughness: 0.55, metalness: 0.35 });
  const red = smooth('#cc3f2c', { roughness: 0.6 });
  const wood = smooth('#6b4630');
  const gold = smooth('#e0b04a', { metalness: 0.55, roughness: 0.32, emissive: '#7a5410', emissiveIntensity: 0.2 });

  put(lathe([[0.001, -0.7], [3.05, -0.7], [3.0, 0.22], [2.86, 0.34], [2.7, BASE], [0.001, BASE]], 44), stone, 0, 0, 0, g);

  // Painted tower. The paint job is redrawn when the lighthouse is upgraded.
  const towerCanvas = document.createElement('canvas');
  towerCanvas.width = 512;
  towerCanvas.height = 1024;
  const towerTex = new THREE.CanvasTexture(towerCanvas);
  towerTex.colorSpace = THREE.SRGBColorSpace;
  towerTex.wrapS = THREE.RepeatWrapping;
  towerTex.anisotropy = 8;
  const paint = (lv) => {
    const c = towerCanvas.getContext('2d');
    const rnd = mulberry32(21);
    const faded = lv === 1;
    const white = faded ? '#d9d0bd' : '#f8f2e6';
    const band = faded ? '#ad5d4e' : '#d4452f';
    const bands = 7;
    const bh = 1024 / bands;
    for (let i = 0; i < bands; i++) {
      c.fillStyle = i % 2 ? band : white;
      c.fillRect(0, 1024 - (i + 1) * bh - 1, 512, bh + 2);
    }
    c.strokeStyle = 'rgba(70,45,30,0.08)';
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
    for (let i = 0; i < (faded ? 90 : 26); i++) {
      const x = rnd() * 512;
      const y = rnd() * 900;
      const len = 60 + rnd() * 240;
      const grd = c.createLinearGradient(0, y, 0, y + len);
      grd.addColorStop(0, `rgba(70,55,45,${faded ? 0.2 : 0.07})`);
      grd.addColorStop(1, 'rgba(70,55,45,0)');
      c.fillStyle = grd;
      c.fillRect(x, y, 3 + rnd() * 10, len);
    }
    if (faded) {
      for (let i = 0; i < 46; i++) {
        c.fillStyle = `rgba(150,143,131,${0.45 + rnd() * 0.4})`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 1024, 8 + rnd() * 26, 5 + rnd() * 16, rnd() * 3, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = 'rgba(86,110,70,0.3)';
      for (let i = 0; i < 30; i++) {
        c.beginPath();
        c.ellipse(rnd() * 512, 1024 - rnd() * 150, 14 + rnd() * 30, 10 + rnd() * 24, 0, 0, Math.PI * 2);
        c.fill();
      }
    }
    towerTex.needsUpdate = true;
  };
  paint(1);
  const towerPts = [];
  for (let i = 0; i <= 30; i++) towerPts.push([rAt((i / 30) * H), (i / 30) * H]);
  put(lathe(towerPts, 44), new THREE.MeshStandardMaterial({ map: towerTex, roughness: 0.85 }), 0, BASE, 0, g);

  const winMat = glow(new THREE.MeshStandardMaterial({ color: '#46557e', emissive: '#ffcf7a', roughness: 0.3 }), 1.5, 0.05);
  const addWindow = (a, y, s = 1) => {
    const w = new THREE.Group();
    const r = rAt(y) - 0.03;
    w.position.set(Math.sin(a) * r, BASE + y, Math.cos(a) * r);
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
  };
  const toDeck = new THREE.Vector3(DECK.cx - g.position.x, 0, DECK.cz - g.position.z).normalize();
  const doorA = Math.atan2(toDeck.x, toDeck.z);
  [[1.3, 2.6], [3.0, 4.5], [-1.2, 6.3], [0.5, 8.0]].forEach(([da, y]) => addWindow(doorA + da, y));
  addWindow(doorA, 3.3, 0.9);

  // Arched door with a porch lamp, facing the deck.
  const door = new THREE.Group();
  const dr = rAt(0.8) - 0.04;
  door.position.set(toDeck.x * dr, BASE, toDeck.z * dr);
  door.rotation.y = doorA;
  g.add(door);
  put(box(0.96, 1.35, 0.16), wood, 0, 0.675, 0, door);
  put(archGeo(0.48, 0.16), wood, 0, 1.35, 0, door);
  for (const s of [-1, 1]) put(box(0.22, 1.4, 0.4), stoneDark, s * 0.59, 0.7, 0, door);
  put(new THREE.TorusGeometry(0.59, 0.115, 8, 18, Math.PI), stoneDark, 0, 1.38, 0.02, door, 1, 1, 1.6);
  for (const y of [0.4, 1.1]) put(box(0.9, 0.07, 0.03), iron, 0, y, 0.09, door).userData.noOutline = true;
  put(S(0.045, 10, 8), gold, 0.3, 0.75, 0.11, door);
  const porthole = put(cyl(0.13, 0.13, 0.05, 16), winMat, 0, 1.38, 0.08, door);
  porthole.rotation.x = Math.PI / 2;
  porthole.userData.noOutline = true;
  put(box(1.7, 0.3, 0.55), stoneDark, 0, -0.3, 1.0, door);
  put(box(1.45, 0.3, 0.5), stoneDark, 0, -0.45, 1.42, door);
  const porchMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffb04a' }), 2.6, 0.2);
  put(box(0.05, 0.05, 0.34), iron, 0.86, 1.75, 0.12, door);
  put(cyl(0.085, 0.07, 0.2, 10), porchMat, 0.86, 1.6, 0.27, door).userData.noOutline = true;
  put(cyl(0.02, 0.11, 0.08, 10), iron, 0.86, 1.74, 0.27, door);
  const oilTex = textTexture('油', { w: 128, h: 128, bg: '#f4ead5', color: '#c8402f', font: 'bold 96px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif' });
  barrel(door, -1.2, 0, 0.2, 1, oilTex);
  barrel(door, -1.75, 0, -0.25, 0.85);
  put(box(0.5, 0.42, 0.5), smooth('#a17a50'), 1.3, 0.21, 0.15, door).rotation.y = 0.3;
  const doorWorld = new THREE.Vector3(g.position.x + toDeck.x * 3.2, TOP_H, g.position.z + toDeck.z * 3.2);

  // Gallery and lantern room.
  put(lathe([[1.24, -0.75], [1.36, -0.5], [1.7, -0.14], [2.0, 0], [2.0, 0.14], [0.001, 0.14]], 40), iron, 0, top, 0, g);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    put(cyl(0.03, 0.03, 0.78, 6), iron, Math.cos(a) * 1.88, top + 0.53, Math.sin(a) * 1.88, g).userData.noOutline = true;
  }
  for (const y of [0.56, 0.92]) {
    const rail = put(new THREE.TorusGeometry(1.88, y > 0.6 ? 0.045 : 0.025, 6, 40), iron, 0, top + y, 0, g);
    rail.rotation.x = Math.PI / 2;
    rail.userData.noOutline = y < 0.6;
  }
  put(cyl(1.12, 1.16, 0.44, 28), smooth('#f1eadc'), 0, top + 0.36, 0, g);
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#fff3c4', emissive: '#ffcf70', emissiveIntensity: 0.3, transparent: true, opacity: 0.55, roughness: 0.1,
  });
  mesh(new THREE.CylinderGeometry(1.03, 1.03, 1.3, 24, 1, true), glassMat, 0, top + 1.23, 0, g).castShadow = false;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    put(box(0.07, 1.3, 0.07), iron, Math.cos(a) * 1.04, top + 1.23, Math.sin(a) * 1.04, g).userData.noOutline = true;
  }
  put(cyl(1.14, 1.14, 0.12, 28), iron, 0, top + 1.93, 0, g);
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff7dc', emissive: '#ffd27a', emissiveIntensity: 0.4 });
  const lamp = put(S(0.42, 20, 14), lampMat, 0, LAMP_Y, 0, g, 1, 1.2, 1);
  lamp.castShadow = false;
  lamp.userData.noOutline = true;
  for (const y of [-0.26, 0, 0.26]) {
    const ring = put(new THREE.TorusGeometry(0.44 * Math.sqrt(1 - (y / 0.5) ** 2), 0.022, 6, 24), gold, 0, LAMP_Y + y, 0, g);
    ring.rotation.x = Math.PI / 2;
    ring.userData.noOutline = true;
  }
  put(cyl(0.12, 0.2, 0.3, 12), iron, 0, top + 0.7, 0, g).userData.noOutline = true;
  put(lathe([[0.001, 0], [1.42, 0], [1.36, 0.1], [1.08, 0.48], [0.62, 0.92], [0.24, 1.2], [0.001, 1.3]], 36), red, 0, top + 1.99, 0, g);
  put(S(0.17, 14, 10), gold, 0, top + 3.36, 0, g);
  put(cyl(0.012, 0.03, 0.7, 6), gold, 0, top + 3.8, 0, g);
  const vane = new THREE.Group();
  vane.position.set(0, top + 3.95, 0);
  g.add(vane);
  put(box(0.9, 0.03, 0.03), gold, 0, 0, 0, vane).userData.noOutline = true;
  const head = put(new THREE.ConeGeometry(0.08, 0.2, 8), gold, 0.5, 0, 0, vane);
  head.rotation.z = -Math.PI / 2;
  put(box(0.2, 0.16, 0.02), gold, -0.42, 0, 0, vane).userData.noOutline = true;

  // Lv3 finery.
  const trim = new THREE.Group();
  g.add(trim);
  for (const y of [3.2, 6.4]) {
    const ring = put(new THREE.TorusGeometry(rAt(y) + 0.02, 0.07, 8, 40), gold, 0, BASE + y, 0, trim);
    ring.rotation.x = Math.PI / 2;
  }
  const bannerMat = new THREE.MeshStandardMaterial({ color: '#c8402f', side: THREE.DoubleSide, roughness: 0.9 });
  const banners = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const p = new THREE.Group();
    p.position.set(Math.cos(a) * 2.0, top - 0.1, Math.sin(a) * 2.0);
    p.rotation.y = -a + Math.PI / 2;
    trim.add(p);
    mesh(new THREE.PlaneGeometry(0.46, 1.5), bannerMat, 0, -0.75, 0, p);
    put(S(0.05, 8, 6), gold, 0, -1.55, 0, p);
    banners.push(p);
  }

  const beamGeo = new THREE.ConeGeometry(4.5, 46, 24, 1, true);
  beamGeo.translate(0, -23, 0);
  beamGeo.rotateX(-Math.PI / 2);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform float uOpacity; varying vec2 vUv; void main(){ float a=pow(vUv.y,2.2)*uOpacity; gl_FragColor=vec4(1.0,0.9,0.65,a);}',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const beams = new THREE.Group();
  beams.position.set(0, LAMP_Y, 0);
  g.add(beams);
  const b1 = new THREE.Mesh(beamGeo, beamMat);
  const b2 = new THREE.Mesh(beamGeo, beamMat);
  b2.rotation.y = Math.PI;
  beams.add(b1, b2);

  const light = new THREE.PointLight('#ffd58a', 0, 40, 1.4);
  light.position.set(0, LAMP_Y, 0);
  g.add(light);

  addOutline(g, 0.028);

  const api = {
    group: g,
    doorWorld,
    beams,
    lampWorld: new THREE.Vector3(g.position.x, g.position.y + LAMP_Y, g.position.z),
    setLevel(lv) {
      paint(lv);
      red.color.set(lv === 1 ? '#9a5144' : '#cc3f2c');
      trim.visible = lv >= 3;
      api.level = lv;
    },
    // power: 0..1 how well the lamp is fed, night: 0..1
    setLight(power, night, time) {
      const flicker = power < 0.6 ? 0.85 + Math.sin(time * 13) * 0.08 + Math.sin(time * 31) * 0.05 : 1;
      const p = power * flicker;
      // A lamp that has never been mended (power 0) is completely dark.
      const alive = Math.min(1, power * 12);
      lampMat.emissiveIntensity = 0.4 * alive + p * (1 + night * 5);
      glassMat.emissiveIntensity = 0.2 * alive + p * night * 1.6;
      beamMat.uniforms.uOpacity.value = night * p * 0.55;
      beams.visible = night > 0.02 && p > 0.02;
      light.intensity = night * p * 60;
      vane.rotation.y = Math.sin(time * 0.4) * 0.6 + 0.5;
      if (trim.visible) banners.forEach((b, i) => (b.rotation.x = Math.sin(time * 1.7 + i) * 0.12));
    },
    level: 1,
  };
  return api;
}

// ------------------------------------------------------------------ restaurant

const ROOF = { hw: 4.35, hd: 2.95, ridge: 1.9, base: 3.3, rise: 2.0 };
function roofY(x, z) {
  const dz = Math.abs(z) / ROOF.hd;
  const dx = Math.max(0, (Math.abs(x) - ROOF.ridge) / (ROOF.hw - ROOF.ridge));
  const d = Math.min(1, Math.max(dz, dx));
  const corner = (Math.abs(x) / ROOF.hw) * dz;
  return ROOF.base + ROOF.rise * (1 - d) ** 1.55 + 0.5 * corner ** 3;
}

function roofTexture() {
  return canvasTex(128, 128, (g) => {
    g.fillStyle = '#3c7564';
    g.fillRect(0, 0, 128, 128);
    for (let row = -1; row < 5; row++) {
      for (let i = -1; i < 5; i++) {
        const x = i * 32 + (row % 2 ? 16 : 0);
        const y = row * 28;
        const grd = g.createLinearGradient(0, y, 0, y + 40);
        grd.addColorStop(0, '#2f6253');
        grd.addColorStop(1, '#55937f');
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x + 16, y + 14, 16, 0, Math.PI);
        g.lineTo(x, y);
        g.lineTo(x + 32, y);
        g.fill();
        g.strokeStyle = 'rgba(20,45,38,0.7)';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x + 16, y + 14, 16, 0, Math.PI);
        g.stroke();
      }
    }
  }, true);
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

export function makeShop() {
  const g = new THREE.Group();
  g.position.copy(SHOP_POS);
  const wood = smooth('#5b3523');
  const woodLight = smooth('#a5754a');
  const wall = smooth('#b9523a');
  const plaster = smooth('#f1e6d0', { roughness: 0.95 });
  const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
  stone.map.repeat.set(5, 0.5);

  put(box(7.3, 1.0, 4.5), stone, 0, -0.1, 0, g);
  put(box(6.6, 0.9, 3.8), wall, 0, 0.85, 0, g);
  put(box(6.6, 2.0, 3.8), plaster, 0, 2.3, 0, g);
  for (const x of [-3.3, -1.1, 1.1, 3.3]) {
    put(box(0.24, 2.9, 0.24), wood, x, 1.85, 1.92, g);
    if (Math.abs(x) > 3) put(box(0.24, 2.9, 0.24), wood, x, 1.85, -1.92, g);
  }
  put(box(6.9, 0.22, 0.28), wood, 0, 3.2, 1.92, g);
  put(box(6.9, 0.22, 0.28), wood, 0, 3.2, -1.92, g);
  for (const s of [-1, 1]) {
    put(box(0.28, 0.22, 4.0), wood, s * 3.3, 3.2, 0, g);
    put(box(2.1, 0.14, 0.2), wood, s * 2.2, 1.32, 1.93, g);
    for (let i = 0; i < 5; i++) put(box(0.07, 0.86, 0.05), wood, s * (1.4 + i * 0.42), 0.86, 1.92, g).userData.noOutline = true;
  }
  put(box(7.2, 0.14, 4.5), wood, 0, 3.32, 0, g);

  // Curved hip roof with upturned corners.
  const roofGeo = new THREE.PlaneGeometry(ROOF.hw * 2, ROOF.hd * 2, 56, 40);
  roofGeo.rotateX(-Math.PI / 2);
  const rp = roofGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) rp.setY(i, roofY(rp.getX(i), rp.getZ(i)));
  roofGeo.computeVertexNormals();
  const roofTex = roofTexture();
  roofTex.repeat.set(11, 8);
  const roof = mesh(roofGeo, new THREE.MeshStandardMaterial({ map: roofTex, side: THREE.DoubleSide, roughness: 0.7 }), 0, 0, 0, g);
  roof.userData.noOutline = true;
  const ridgeMat = smooth('#274d42');
  const ridge = put(new THREE.CapsuleGeometry(0.14, ROOF.ridge * 2, 6, 12), ridgeMat, 0, ROOF.base + ROOF.rise + 0.03, 0, g);
  ridge.rotation.z = Math.PI / 2;
  const gold = smooth('#e0b04a', { metalness: 0.5, roughness: 0.35 });
  for (const sx of [-1, 1]) {
    const fin = put(new THREE.ConeGeometry(0.13, 0.5, 10), gold, sx * (ROOF.ridge + 0.1), ROOF.base + ROOF.rise + 0.28, 0, g);
    fin.rotation.z = sx * 0.5;
    for (const sz of [-1, 1]) {
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const x = sx * (ROOF.ridge + t * (ROOF.hw - ROOF.ridge));
        const z = sz * t * ROOF.hd;
        pts.push(new THREE.Vector3(x, roofY(x, z) + 0.04, z));
      }
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.09, 8), ridgeMat, 0, 0, 0, g);
      const tip = pts[pts.length - 1];
      put(S(0.12, 10, 8), gold, tip.x, tip.y + 0.05, tip.z, g);
    }
  }

  // Chimney and cooking smoke.
  const cx = 2.3;
  const cz = -0.9;
  put(box(0.55, 1.5, 0.55), smooth('#9a6a58'), cx, roofY(cx, cz) + 0.5, cz, g);
  put(box(0.72, 0.14, 0.72), smooth('#5a3a30'), cx, roofY(cx, cz) + 1.3, cz, g);
  const smokeTop = roofY(cx, cz) + 1.45;
  const puffs = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(S(1, 12, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0, roughness: 1, depthWrite: false }));
    g.add(m);
    puffs.push(m);
  }

  // Serving hatch with counter, noren and a warm interior.
  const inside = glow(new THREE.MeshStandardMaterial({ color: '#5a3020', emissive: '#ff9a48', roughness: 1 }), 1.3, 0.22);
  put(box(1.98, 1.25, 0.1), inside, 0, 1.92, 1.88, g).userData.noOutline = true;
  put(box(2.5, 0.1, 0.62), woodLight, 0, 1.32, 2.1, g);
  put(box(1.98, 0.9, 0.12), wall, 0, 0.85, 1.9, g).userData.noOutline = true;
  const bowlMat = smooth('#f3ede0');
  for (const [x, c] of [[-0.75, '#c8402f'], [-0.35, '#35507a']]) {
    put(lathe([[0.001, 0], [0.06, 0], [0.12, 0.09], [0.1, 0.09], [0.001, 0.03]], 14), smooth(c), x, 1.37, 2.15, g);
  }
  put(lathe([[0.001, 0], [0.07, 0], [0.085, 0.14], [0.03, 0.22], [0.03, 0.3], [0.001, 0.3]], 12), smooth('#4e7a5c', { roughness: 0.3 }), 0.9, 1.37, 2.1, g);
  // Lucky cat on the counter.
  const cat = new THREE.Group();
  cat.position.set(0.42, 1.37, 2.14);
  g.add(cat);
  put(S(0.11, 14, 10), bowlMat, 0, 0.1, 0, cat, 1, 1.05, 0.95);
  put(S(0.095, 14, 10), bowlMat, 0, 0.26, 0.01, cat);
  for (const s of [-1, 1]) put(new THREE.ConeGeometry(0.035, 0.07, 8), bowlMat, s * 0.06, 0.35, 0, cat);
  const paw = put(new THREE.CapsuleGeometry(0.03, 0.09, 4, 8), bowlMat, 0.105, 0.24, 0.03, cat);
  put(new THREE.TorusGeometry(0.075, 0.016, 6, 14), smooth('#c8402f'), 0, 0.185, 0.01, cat).rotation.x = Math.PI / 2;
  put(S(0.022, 8, 6), gold, 0, 0.165, 0.08, cat);
  for (const s of [-1, 1]) put(S(0.013, 6, 5), smooth('#2a1c1c'), s * 0.035, 0.275, 0.092, cat).userData.noOutline = true;

  const shoji = shojiTexture();
  const winMat = glow(new THREE.MeshStandardMaterial({ map: shoji, emissiveMap: shoji, emissive: '#ffb64d', roughness: 0.8 }), 0.9, 0.12);
  for (const s of [-1, 1]) {
    put(box(1.7, 1.25, 0.1), wood, s * 2.2, 2.15, 1.9, g);
    put(new THREE.PlaneGeometry(1.5, 1.05), winMat, s * 2.2, 2.15, 1.96, g).castShadow = false;
    // Round moon window on each gable wall.
    const round = put(new THREE.CircleGeometry(0.55, 28), winMat, s * 3.31, 2.2, 0.2, g);
    round.rotation.y = s * Math.PI / 2;
    round.castShadow = false;
    const frame = put(new THREE.TorusGeometry(0.57, 0.06, 8, 28), wood, s * 3.31, 2.2, 0.2, g);
    frame.rotation.y = Math.PI / 2;
  }

  const norenTex = textTexture('食', { bg: '#2e3f6e', color: '#f4ead5', font: 'bold 170px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif' });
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
    g.add(pivot);
    noren.push(pivot);
  }
  put(cyl(0.025, 0.025, 2.2, 6), wood, 0, 2.57, 2.0, g).rotation.z = Math.PI / 2;

  const signTex = textTexture('交界食堂', {
    w: 512, h: 128, bg: '#3a2418', color: '#e8c06a', font: 'bold 84px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif',
  });
  put(box(2.9, 0.74, 0.08), wood, 0, 2.99, 2.02, g);
  put(box(2.7, 0.58, 0.06), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8 }), 0, 2.99, 2.07, g).userData.noOutline = true;

  const lanternMat = glow(new THREE.MeshStandardMaterial({ color: '#e8553a', emissive: '#ff6a3d', roughness: 0.6 }), 1.5, 0.18);
  const lanterns = [];
  for (const s of [-1, 1]) {
    put(box(0.08, 0.08, 0.7), wood, s * 1.55, 2.85, 2.25, g);
    lanterns.push(paperLantern(g, s * 1.55, 2.15, 2.5, lanternMat, 0.3));
  }
  // String of little lights under the eave.
  const bulbA = glow(new THREE.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffc35a' }), 3, 0.3);
  const bulbB = glow(new THREE.MeshStandardMaterial({ color: '#ffd0c0', emissive: '#ff7a5a' }), 3, 0.3);
  const wire = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = -4.0 + t * 8.0;
    const y = 3.12 - Math.sin(((t * 4) % 1) * Math.PI) * 0.16;
    wire.push(new THREE.Vector3(x, y, 2.78));
    if (i % 1 === 0 && i > 0 && i < 12) {
      const b = put(S(0.065, 10, 8), i % 2 ? bulbA : bulbB, x, y - 0.07, 2.78, g);
      b.userData.noOutline = true;
      b.castShadow = false;
    }
  }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire), 40, 0.012, 5), wood, 0, 0, 0, g).userData.noOutline = true;

  // Clutter that makes it a working kitchen.
  const sakeTex = textTexture('酒', { w: 128, h: 128, bg: '#f4ead5', color: '#2e3f6e', font: 'bold 96px "LXGW WenKai Screen","Noto Serif SC","SimSun",serif' });
  barrel(g, -3.85, -0.05, 1.3, 1.05, sakeTex).rotation.y = 0.3;
  barrel(g, -3.9, -0.05, 0.5, 1.05, sakeTex).rotation.y = -0.2;
  barrel(g, -3.87, 0.78, 0.9, 0.95, sakeTex).rotation.y = 0.1;
  const logMat = smooth('#8a6444');
  const logEnd = smooth('#d9b98a');
  for (let i = 0; i < 6; i++) {
    const row = i < 3 ? 0 : i < 5 ? 1 : 2;
    const k = i < 3 ? i : i < 5 ? i - 3 + 0.5 : 1;
    const log = put(cyl(0.11, 0.11, 0.7, 10), logMat, -2.75 + k * 0.23, 0.52 + row * 0.19, 2.08, g);
    log.rotation.x = Math.PI / 2;
    put(cyl(0.085, 0.085, 0.01, 10), logEnd, 0, 0.352, 0, log).userData.noOutline = true;
  }
  put(box(1.3, 0.08, 0.36), woodLight, 2.25, 0.82, 2.2, g);
  for (const x of [1.7, 2.8]) put(box(0.08, 0.42, 0.3), wood, x, 0.6, 2.2, g);
  put(box(0.62, 0.5, 0.62), smooth('#a17a50'), 3.85, 0.2, 1.2, g).rotation.y = 0.2;
  put(box(0.5, 0.4, 0.5), smooth('#8f6a44'), 3.9, 0.64, 1.15, g).rotation.y = -0.3;
  const pot = put(lathe([[0.001, 0], [0.2, 0], [0.28, 0.34], [0.24, 0.36], [0.001, 0.3]], 16), smooth('#4a6a8a'), 3.85, -0.05, 0.25, g);
  for (let i = 0; i < 5; i++) {
    const leaf = put(S(0.2, 10, 8), smooth(i % 2 ? '#5c9a5a' : '#3d7448'), Math.cos(i * 1.4) * 0.12, 0.55 + (i % 3) * 0.16, Math.sin(i * 1.4) * 0.12, pot, 0.5, 1.5, 0.5);
    leaf.rotation.set(Math.sin(i) * 0.5, 0, Math.cos(i * 1.4) * 0.5);
  }

  const lampLight = new THREE.PointLight('#ffad66', 0, 14, 1.6);
  lampLight.position.set(0, 2.4, 3.2);
  g.add(lampLight);
  addOutline(g, 0.024);

  return {
    group: g,
    pantry: new THREE.Vector3(SHOP_POS.x, DECK.h, SHOP_POS.z + 2.6),
    obstacle: { x: SHOP_POS.x, z: SHOP_POS.z, hw: 4.0, hd: 2.5 },
    update(t, night) {
      noren.forEach((p, i) => (p.rotation.x = Math.sin(t * 1.6 + i) * 0.09));
      lanterns.forEach((l, i) => (l.rotation.z = Math.sin(t * 1.2 + i * 2) * 0.07));
      paw.rotation.x = -0.4 + Math.sin(t * 3) * 0.5;
      lampLight.intensity = night * 8;
      puffs.forEach((m, i) => {
        const k = (t * 0.16 + i / puffs.length) % 1;
        m.position.set(cx + k * 1.4 + Math.sin(k * 6 + i) * 0.2, smokeTop + k * 3.0, cz + Math.cos(k * 5 + i * 2) * 0.15);
        m.scale.setScalar(0.22 + k * 0.75);
        m.material.opacity = Math.min(1, k * 6) * (1 - k) * 0.5 * (1 - night * 0.5);
      });
    },
  };
}

// ------------------------------------------------------------------ deck and dock

export function makeDeck() {
  const g = new THREE.Group();
  const tex = plankTexture();
  tex.repeat.set(DECK.w / 3, DECK.d / 3);
  const top = mesh(box(DECK.w, 0.3, DECK.d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), DECK.cx, DECK.h - 0.15, DECK.cz, g);
  top.castShadow = false;
  const edge = smooth('#5b3a24');
  for (const [x, z, w, d] of [
    [DECK.cx, DECK.z0, DECK.w + 0.24, 0.24],
    [DECK.cx, DECK.z0 + DECK.d, DECK.w + 0.24, 0.24],
    [DECK.x0, DECK.cz, 0.24, DECK.d],
    [DECK.x0 + DECK.w, DECK.cz, 0.24, DECK.d],
  ]) {
    mesh(box(w, 0.4, d), edge, x, DECK.h - 0.16, z, g);
  }
  const capMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe2a0', emissive: '#ffb34d' }), 2.2, 0.1);
  for (const sx of [0, 1]) {
    for (const sz of [0, 1]) {
      const x = DECK.x0 + sx * DECK.w;
      const z = DECK.z0 + sz * DECK.d;
      put(cyl(0.11, 0.13, 1.1, 10), edge, x, DECK.h + 0.3, z, g);
      put(box(0.2, 0.2, 0.2), capMat, x, DECK.h + 0.95, z, g).userData.noOutline = true;
      put(lathe([[0.001, 0.14], [0.2, 0], [0.001, 0]], 4), edge, x, DECK.h + 1.05, z, g).rotation.y = Math.PI / 4;
    }
  }
  // Two steps down to the grass on the seaward side.
  put(box(2.2, 0.14, 0.5), edge, DECK.cx, DECK.h - 0.2, DECK.z0 + DECK.d + 0.36, g);
  const gridMat = new THREE.LineBasicMaterial({ color: '#fff4d6', transparent: true, opacity: 0.55 });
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
  return { group: g, grid };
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
  return { group: g };
}
