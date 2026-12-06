import * as THREE from 'three';
import { std, mesh, textTexture, mulberry32 } from '../util.js';
import {
  heightAt, radial, DECK, DOCK, LIGHTHOUSE_POS, SHOP_POS, TOP_H, PLATEAU_R,
} from './terrain.js';

// Materials whose emissive glow follows nightfall.
export const glowMats = [];
export function glow(mat, night = 1, day = 0) {
  glowMats.push({ mat, night, day });
  mat.emissiveIntensity = day;
  return mat;
}

function plankTexture(base = '#a5754a', line = '#6e4a2c', planks = 8) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(3);
  const h = 256 / planks;
  for (let i = 0; i < planks; i++) {
    g.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.1})`;
    g.fillRect(0, i * h, 256, h);
    g.fillStyle = line;
    g.fillRect(0, i * h, 256, 3);
    const off = rnd() * 256;
    g.fillRect(off, i * h, 3, h);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function makeLighthouse() {
  const g = new THREE.Group();
  g.position.copy(LIGHTHOUSE_POS);
  const stone = std('#9c968c');
  const white = std('#efe8da');
  const red = std('#c8402f');
  const dark = std('#3b3a42');
  const base = mesh(new THREE.CylinderGeometry(2.7, 3.1, 1.3, 12), stone, 0, 0.55, 0, g);
  base.receiveShadow = true;
  const sections = [];
  const H = 9;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const r0 = 2.0 - (i / n) * 0.7;
    const r1 = 2.0 - ((i + 1) / n) * 0.7;
    const s = mesh(new THREE.CylinderGeometry(r1, r0, H / n, 14), i % 2 ? red : white, 0, 1.2 + (i + 0.5) * (H / n), 0, g);
    sections.push(s);
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + 0.6;
    const y = 2.6 + i * 2;
    const r = 1.95 - (y / H) * 0.7;
    const w = mesh(new THREE.BoxGeometry(0.35, 0.55, 0.2), glow(std('#2b3550', { emissive: '#ffcf7a' }), 1.2, 0), Math.sin(a) * r, y, Math.cos(a) * r, g);
    w.lookAt(g.position.x + Math.sin(a) * 10, g.position.y + y, g.position.z + Math.cos(a) * 10);
  }
  const top = 1.2 + H;
  mesh(new THREE.CylinderGeometry(1.9, 1.7, 0.3, 16), dark, 0, top + 0.15, 0, g);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 4), dark, Math.cos(a) * 1.8, top + 0.6, Math.sin(a) * 1.8, g);
  }
  const rail = mesh(new THREE.TorusGeometry(1.8, 0.04, 4, 24), dark, 0, top + 0.9, 0, g);
  rail.rotation.x = Math.PI / 2;
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#fff3c4', emissive: '#ffcf70', emissiveIntensity: 0.3, transparent: true, opacity: 0.75, roughness: 0.2,
  });
  mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.5, 10, 1, true), glassMat, 0, top + 1.05, 0, g);
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff7dc', emissive: '#ffd27a', emissiveIntensity: 0.4 });
  const lamp = mesh(new THREE.SphereGeometry(0.45, 14, 10), lampMat, 0, top + 1.05, 0, g);
  lamp.castShadow = false;
  const roof = mesh(new THREE.ConeGeometry(1.45, 1.25, 12), red, 0, top + 2.4, 0, g);
  mesh(new THREE.SphereGeometry(0.16, 8, 6), std('#d9a441', { metalness: 0.6, roughness: 0.3 }), 0, top + 3.1, 0, g);
  const door = mesh(new THREE.BoxGeometry(1.0, 1.6, 0.3), std('#5a3a24'), 0, 1.9, 1.95, g);
  door.lookAt(new THREE.Vector3(DECK.cx, g.position.y + 1.9, DECK.cz));
  const toDeck = new THREE.Vector3(DECK.cx - g.position.x, 0, DECK.cz - g.position.z).normalize();
  door.position.set(toDeck.x * 1.98, 1.9, toDeck.z * 1.98);
  door.rotation.set(0, Math.atan2(toDeck.x, toDeck.z), 0);
  const doorWorld = new THREE.Vector3(g.position.x + toDeck.x * 3.2, TOP_H, g.position.z + toDeck.z * 3.2);

  const trim = new THREE.Group();
  g.add(trim);
  const gold = std('#e0b04a', { metalness: 0.5, roughness: 0.35, emissive: '#7a5410', emissiveIntensity: 0.2 });
  for (const y of [3.2, 6.2, top - 0.2]) {
    const ring = mesh(new THREE.TorusGeometry(1.95 - (y / H) * 0.72, 0.07, 4, 24), gold, 0, y, 0, trim);
    ring.rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const flag = mesh(new THREE.PlaneGeometry(0.5, 1.6), std('#c8402f', { side: THREE.DoubleSide }), Math.cos(a) * 1.95, top - 1.3, Math.sin(a) * 1.95, trim);
    flag.lookAt(g.position.x + Math.cos(a) * 9, g.position.y + top - 1.3, g.position.z + Math.sin(a) * 9);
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
  beams.position.set(0, top + 1.05, 0);
  g.add(beams);
  const b1 = new THREE.Mesh(beamGeo, beamMat);
  const b2 = new THREE.Mesh(beamGeo, beamMat);
  b2.rotation.y = Math.PI;
  beams.add(b1, b2);

  const light = new THREE.PointLight('#ffd58a', 0, 40, 1.4);
  light.position.set(0, top + 1.05, 0);
  g.add(light);

  const api = {
    group: g,
    doorWorld,
    beams,
    lampWorld: new THREE.Vector3(g.position.x, g.position.y + top + 1.05, g.position.z),
    setLevel(lv) {
      const faded = lv === 1;
      white.color.set(faded ? '#cfc6b3' : '#f4efe3');
      red.color.set(faded ? '#8e4b3f' : '#cc3f2c');
      stone.color.set(faded ? '#857f76' : '#a39d92');
      trim.visible = lv >= 3;
      api.level = lv;
    },
    // power: 0..1 how well the lamp is fed, night: 0..1
    setLight(power, night, time) {
      const flicker = power < 0.6 ? 0.85 + Math.sin(time * 13) * 0.08 + Math.sin(time * 31) * 0.05 : 1;
      const p = power * flicker;
      lampMat.emissiveIntensity = 0.4 + p * (1 + night * 5);
      glassMat.emissiveIntensity = 0.2 + p * night * 1.6;
      beamMat.uniforms.uOpacity.value = night * p * 0.55;
      beams.visible = night > 0.02 && p > 0.02;
      light.intensity = night * p * 60;
    },
    level: 1,
  };
  return api;
}

export function makeShop() {
  const g = new THREE.Group();
  g.position.copy(SHOP_POS);
  const wood = std('#5b3523');
  const wall = std('#c4553a');
  const plaster = std('#efe3cc');
  const roofMat = std('#3f6d5d');
  mesh(new THREE.BoxGeometry(7.2, 0.4, 4.4), std('#8a8377'), 0, 0.2, 0, g);
  mesh(new THREE.BoxGeometry(6.6, 1.4, 3.8), wall, 0, 1.1, 0, g);
  mesh(new THREE.BoxGeometry(6.6, 1.2, 3.8), plaster, 0, 2.4, 0, g);
  for (const x of [-3.25, -1.1, 1.1, 3.25]) mesh(new THREE.BoxGeometry(0.25, 2.8, 0.25), wood, x, 1.6, 1.95, g);
  mesh(new THREE.BoxGeometry(6.8, 0.22, 0.3), wood, 0, 3.0, 1.95, g);
  const roof = mesh(new THREE.ConeGeometry(5.6, 2.1, 4), roofMat, 0, 4.05, 0, g);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.0, 1, 0.62);
  const ridge = mesh(new THREE.BoxGeometry(3.4, 0.25, 0.3), std('#2c4a40'), 0, 4.95, 0, g);
  ridge.castShadow = false;
  const eave = mesh(new THREE.BoxGeometry(8.4, 0.18, 5.6), roofMat, 0, 3.05, 0, g);
  eave.castShadow = true;

  const winMat = glow(std('#ffe3a0', { emissive: '#ffb64d' }), 1.6, 0.15);
  for (const x of [-2.2, 2.2]) mesh(new THREE.BoxGeometry(1.2, 0.7, 0.08), winMat, x, 2.35, 1.92, g);

  const norenTex = textTexture('食', { bg: '#2e3f6e', color: '#f4ead5', font: 'bold 170px "Noto Serif SC","SimSun",serif' });
  const norenMat = new THREE.MeshStandardMaterial({ map: norenTex, side: THREE.DoubleSide, roughness: 0.9 });
  const noren = [];
  for (let i = 0; i < 3; i++) {
    const tex = norenTex.clone();
    tex.needsUpdate = true;
    tex.repeat.set(1 / 3, 1);
    tex.offset.set(i / 3, 0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.1), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
    const pivot = new THREE.Group();
    pivot.position.set(-0.65 + i * 0.65, 2.85, 2.05);
    m.position.y = -0.55;
    pivot.add(m);
    g.add(pivot);
    noren.push(pivot);
  }
  norenMat.dispose();

  const signTex = textTexture('交界食堂', {
    w: 512, h: 128, bg: '#3a2418', color: '#e8c06a', font: 'bold 84px "Noto Serif SC","SimSun",serif',
  });
  mesh(new THREE.BoxGeometry(2.6, 0.62, 0.1), new THREE.MeshStandardMaterial({ map: signTex }), 0, 3.42, 2.0, g);

  const lanternMat = glow(std('#e0533a', { emissive: '#ff6a3d' }), 2.4, 0.15);
  const lanterns = [];
  for (const x of [-2.9, 2.9]) {
    const l = mesh(new THREE.SphereGeometry(0.32, 10, 8), lanternMat, x, 2.55, 2.35, g);
    l.scale.y = 1.25;
    mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 8), std('#2a1c14'), x, 2.98, 2.35, g);
    lanterns.push(l);
  }
  const lampLight = new THREE.PointLight('#ffad66', 0, 14, 1.6);
  lampLight.position.set(0, 2.4, 3.2);
  g.add(lampLight);

  return {
    group: g,
    pantry: new THREE.Vector3(SHOP_POS.x, DECK.h, SHOP_POS.z + 2.6),
    obstacle: { x: SHOP_POS.x, z: SHOP_POS.z, hw: 3.7, hd: 2.3 },
    update(t, night) {
      noren.forEach((p, i) => (p.rotation.x = Math.sin(t * 1.6 + i) * 0.08));
      lanterns.forEach((l, i) => (l.rotation.z = Math.sin(t * 1.2 + i * 2) * 0.06));
      lampLight.intensity = night * 14;
    },
  };
}

export function makeDeck() {
  const g = new THREE.Group();
  const tex = plankTexture();
  tex.repeat.set(DECK.w / 3, DECK.d / 3);
  const top = mesh(new THREE.BoxGeometry(DECK.w, 0.3, DECK.d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), DECK.cx, DECK.h - 0.15, DECK.cz, g);
  top.castShadow = false;
  const edge = std('#5b3a24');
  for (const [x, z, w, d] of [
    [DECK.cx, DECK.z0, DECK.w + 0.2, 0.2],
    [DECK.cx, DECK.z0 + DECK.d, DECK.w + 0.2, 0.2],
    [DECK.x0, DECK.cz, 0.2, DECK.d],
    [DECK.x0 + DECK.w, DECK.cz, 0.2, DECK.d],
  ]) {
    mesh(new THREE.BoxGeometry(w, 0.34, d), edge, x, DECK.h - 0.13, z, g);
  }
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
  return { group: g, grid };
}

export function makeDock() {
  const g = new THREE.Group();
  const tex = plankTexture('#9a6c44', '#5e3f26', 6);
  const len = DOCK.x1 - DOCK.x0;
  tex.repeat.set(len / 2.5, 1);
  mesh(new THREE.BoxGeometry(len, 0.22, DOCK.w), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), (DOCK.x0 + DOCK.x1) / 2, DOCK.h - 0.11, DOCK.z, g);
  const post = std('#4f3420');
  for (let x = DOCK.x0 + 1; x <= DOCK.x1; x += 2.6) {
    for (const s of [-1, 1]) {
      const h = DOCK.h + 3.5;
      mesh(new THREE.CylinderGeometry(0.14, 0.16, h, 6), post, x, DOCK.h - h / 2 + 0.25, DOCK.z + s * (DOCK.w / 2 - 0.1), g);
    }
  }
  const lanternMat = glow(std('#ffd27a', { emissive: '#ffb347' }), 2.2, 0);
  mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 6), post, DOCK.x1 - 0.4, DOCK.h + 1.1, DOCK.z - DOCK.w / 2 + 0.2, g);
  mesh(new THREE.BoxGeometry(0.4, 0.5, 0.4), lanternMat, DOCK.x1 - 0.4, DOCK.h + 2.3, DOCK.z - DOCK.w / 2 + 0.2, g);
  return { group: g };
}

function pine(scale = 1) {
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.4, 6), std('#6b4a32'), 0, 0.7, 0, g);
  const leaf = std('#3f7a4a');
  const leaf2 = std('#4f8f52');
  [[1.6, 1.6, 1.5], [1.25, 1.3, 2.4], [0.85, 1.1, 3.2]].forEach(([r, h, y], i) => {
    mesh(new THREE.ConeGeometry(r, h, 7), i % 2 ? leaf2 : leaf, 0, y, 0, g);
  });
  g.scale.setScalar(scale);
  return g;
}

function roundTree(scale = 1) {
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.3, 6), std('#6b4a32'), 0, 0.65, 0, g);
  const c = std('#79ad5a');
  mesh(new THREE.IcosahedronGeometry(1.0, 0), c, 0, 1.9, 0, g);
  mesh(new THREE.IcosahedronGeometry(0.7, 0), std('#8fbe62'), 0.5, 2.3, 0.2, g);
  g.scale.setScalar(scale);
  return g;
}

export function makeScenery(scene) {
  const rnd = mulberry32(42);
  const trees = [
    [-4, -10, 'p', 1.1], [-12, 2, 'p', 1.0], [-9, 7.5, 'r', 1.1], [8.5, -8.5, 'p', 1.2],
    [11.5, -2.5, 'r', 1.0], [-5.5, 9.5, 'p', 0.9], [-12, -6.5, 'r', 0.9], [6.5, -10.5, 'r', 0.8],
  ];
  for (const [x, z, type, s] of trees) {
    const t = type === 'p' ? pine(s) : roundTree(s);
    t.position.set(x, heightAt(x, z) - 0.05, z);
    t.rotation.y = rnd() * 6;
    scene.add(t);
  }

  const tuftGeo = new THREE.ConeGeometry(0.08, 0.35, 3);
  const tuftMat = std('#6c9e4c');
  const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, 700);
  const flowerGeo = new THREE.IcosahedronGeometry(0.08, 0);
  const flowers = new THREE.InstancedMesh(flowerGeo, std('#ffffff'), 160);
  const dummy = new THREE.Object3D();
  let ti = 0;
  let fi = 0;
  const flowerColors = ['#f6e27a', '#f4a3b8', '#ffffff', '#c7b5f2'];
  const col = new THREE.Color();
  while (ti < 700 || fi < 160) {
    const a = rnd() * Math.PI * 2;
    const r = rnd() * PLATEAU_R * 0.95;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (radial(x, z) > PLATEAU_R - 0.8) continue;
    if (x > DECK.x0 - 0.6 && x < DECK.x0 + DECK.w + 0.6 && z > DECK.z0 - 0.6 && z < DECK.z0 + DECK.d + 0.6) continue;
    if (Math.hypot(x - LIGHTHOUSE_POS.x, z - LIGHTHOUSE_POS.z) < 3.4) continue;
    if (Math.abs(x - SHOP_POS.x) < 4.3 && Math.abs(z - SHOP_POS.z) < 3) continue;
    dummy.position.set(x, heightAt(x, z), z);
    dummy.rotation.set((rnd() - 0.5) * 0.4, rnd() * 6, (rnd() - 0.5) * 0.4);
    if (ti < 700) {
      dummy.scale.setScalar(0.7 + rnd() * 0.8);
      dummy.position.y += 0.12;
      dummy.updateMatrix();
      tufts.setMatrixAt(ti++, dummy.matrix);
    } else {
      dummy.scale.setScalar(0.8 + rnd() * 0.6);
      dummy.position.y += 0.2;
      dummy.updateMatrix();
      flowers.setMatrixAt(fi, dummy.matrix);
      flowers.setColorAt(fi, col.set(flowerColors[fi % 4]));
      fi++;
    }
  }
  tufts.receiveShadow = true;
  scene.add(tufts, flowers);

  const rockMat = std('#8d877d');
  const rockMat2 = std('#a39b8c');
  for (let i = 0; i < 34; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 15.5 + rnd() * 16;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (Math.abs(z - DOCK.z) < 3 && x > 8) continue;
    const s = 0.35 + rnd() * (r > 24 ? 1.5 : 0.8);
    const m = mesh(new THREE.DodecahedronGeometry(s, 0), rnd() > 0.5 ? rockMat : rockMat2, x, heightAt(x, z) + s * 0.25, z);
    m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    m.scale.y = 0.6 + rnd() * 0.5;
    scene.add(m);
  }

  const stacks = [[-60, -40, 9], [70, -55, 12], [-45, 65, 7], [85, 30, 8], [-95, 5, 10], [25, -95, 7]];
  for (const [x, z, h] of stacks) {
    const g = new THREE.Group();
    mesh(new THREE.CylinderGeometry(h * 0.28, h * 0.42, h * 1.6, 7), std('#7d776d'), 0, h * 0.5, 0, g);
    mesh(new THREE.CylinderGeometry(h * 0.33, h * 0.3, h * 0.25, 7), std('#6f9d55'), 0, h * 1.32, 0, g);
    const p = pine(h * 0.18);
    p.position.y = h * 1.42;
    g.add(p);
    g.position.set(x, -2, z);
    scene.add(g);
  }
  return { obstacles: trees.map(([x, z, , s]) => ({ x, z, r: 0.55 * s })) };
}

export function makeSpiritTown(scene) {
  const g = new THREE.Group();
  g.position.set(150, 0, -170);
  g.lookAt(0, 0, 0);
  mesh(new THREE.CylinderGeometry(40, 46, 4, 10), std('#4a4f5c'), 0, -1, 0, g);
  const wallMat = std('#6e3a34');
  const roofMat = std('#2f4a46');
  const winMatBasic = new THREE.MeshBasicMaterial({ color: '#ffb35a', transparent: true, opacity: 0 });
  const rnd = mulberry32(9);
  const winGeo = new THREE.PlaneGeometry(0.9, 0.7);
  const windows = new THREE.InstancedMesh(winGeo, winMatBasic, 260);
  const dummy = new THREE.Object3D();
  let wi = 0;
  const addTower = (x, z, w, levels) => {
    let y = 1;
    for (let i = 0; i < levels; i++) {
      const lw = w * (1 - i * 0.12);
      const h = 3.2;
      mesh(new THREE.BoxGeometry(lw, h, lw * 0.8), wallMat, x, y + h / 2, z, g);
      const roof = mesh(new THREE.ConeGeometry(lw * 0.85, 1.4, 4), roofMat, x, y + h + 0.5, z, g);
      roof.rotation.y = Math.PI / 4;
      for (let k = 0; k < Math.floor(lw / 1.6) && wi < 260; k++) {
        dummy.position.set(x - lw / 2 + 0.8 + k * 1.6, y + h / 2, z + lw * 0.4 + 0.02);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        if (rnd() > 0.25) windows.setMatrixAt(wi++, dummy.matrix);
      }
      y += h + 0.6;
    }
  };
  addTower(0, 0, 14, 6);
  addTower(-16, 6, 9, 3);
  addTower(15, 4, 10, 4);
  addTower(-26, -4, 7, 2);
  addTower(26, -6, 6, 2);
  windows.count = wi;
  g.add(windows);
  scene.add(g);
  return {
    update(night) {
      winMatBasic.opacity = night * 0.95;
    },
  };
}

export function makeClouds(scene) {
  const rnd = mulberry32(5);
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, flatShading: true, transparent: true, opacity: 0.92 });
  const clouds = [];
  for (let i = 0; i < 14; i++) {
    const g = new THREE.Group();
    const n = 3 + Math.floor(rnd() * 3);
    for (let j = 0; j < n; j++) {
      const s = 4 + rnd() * 5;
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), mat);
      m.position.set(j * 5 - n * 2.5, rnd() * 2, rnd() * 4);
      m.scale.y = 0.55;
      g.add(m);
    }
    const a = rnd() * Math.PI * 2;
    const r = 110 + rnd() * 150;
    g.position.set(Math.cos(a) * r, 45 + rnd() * 30, Math.sin(a) * r);
    g.userData.speed = 0.6 + rnd() * 0.8;
    scene.add(g);
    clouds.push(g);
  }
  return {
    mat,
    update(dt, night) {
      for (const c of clouds) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 260) c.position.x = -260;
      }
      mat.color.setRGB(1 - night * 0.65, 1 - night * 0.6, 1 - night * 0.45);
    },
  };
}

function glowSpriteTexture(color = '255,236,170') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, `rgba(${color},1)`);
  grd.addColorStop(0.3, `rgba(${color},0.6)`);
  grd.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeFireflies(scene) {
  const n = 90;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const seeds = [];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 13;
    seeds.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: 1.6 + Math.random() * 2.5, p: Math.random() * 10 });
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.5, map: glowSpriteTexture('190,255,200'), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, opacity: 0,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  scene.add(pts);
  return {
    update(t, night) {
      mat.opacity = night * 0.9;
      pts.visible = night > 0.02;
      if (!pts.visible) return;
      for (let i = 0; i < n; i++) {
        const s = seeds[i];
        pos[i * 3] = s.x + Math.sin(t * 0.4 + s.p) * 1.2;
        pos[i * 3 + 1] = s.y + Math.sin(t * 0.9 + s.p * 2) * 0.4;
        pos[i * 3 + 2] = s.z + Math.cos(t * 0.35 + s.p) * 1.2;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

export function makeSeaLanterns(scene) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: '#ffb766', transparent: true, opacity: 0 });
  const spriteMat = new THREE.SpriteMaterial({ map: glowSpriteTexture('255,180,100'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const items = [];
  for (let i = 0; i < 16; i++) {
    const l = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.5), mat);
    const sp = new THREE.Sprite(spriteMat);
    sp.scale.setScalar(2.4);
    l.add(box, sp);
    const a = Math.random() * Math.PI * 2;
    const r = 34 + Math.random() * 40;
    l.userData = { a, r, s: 0.004 + Math.random() * 0.006, p: Math.random() * 6 };
    g.add(l);
    items.push(l);
  }
  scene.add(g);
  return {
    update(t, dt, night, level) {
      mat.opacity = night;
      spriteMat.opacity = night * 0.8;
      g.visible = night > 0.02;
      for (const l of items) {
        const u = l.userData;
        u.a += u.s * dt * 10;
        l.position.set(Math.cos(u.a) * u.r, level + 0.25 + Math.sin(t + u.p) * 0.1, Math.sin(u.a) * u.r);
      }
    },
  };
}
