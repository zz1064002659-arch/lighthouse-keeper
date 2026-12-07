import * as THREE from 'three';
import { std, mesh, mulberry32 } from '../util.js';

// Materials whose emissive glow follows nightfall.
export const glowMats = [];
export function glow(mat, night = 1, day = 0) {
  glowMats.push({ mat, night, day });
  mat.emissiveIntensity = day;
  return mat;
}

export function plankTexture(base = '#a5754a', line = '#6e4a2c', planks = 8) {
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


// Normals point straight up so grass shades like the ground it grows from.
export function grassClumpGeometry() {
  const pos = [];
  const colors = [];
  const idx = [];
  const base = new THREE.Color('#58a632');
  const tip = new THREE.Color('#d2ee6c');
  const c = new THREE.Color();
  const rnd = mulberry32(7);
  const BLADES = 7;
  const SEGS = 3;
  for (let b = 0; b < BLADES; b++) {
    const a = (b / BLADES) * Math.PI * 2 + rnd() * 0.6;
    const ox = Math.cos(a) * 0.1;
    const oz = Math.sin(a) * 0.1;
    const h = 0.26 + rnd() * 0.26;
    const w = 0.1 + rnd() * 0.05;
    const lean = 0.14 + rnd() * 0.18;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz;
    const pz = dx;
    const start = pos.length / 3;
    for (let s = 0; s <= SEGS; s++) {
      const t = s / SEGS;
      const half = w * (1 - t * 0.92) * 0.5;
      const bend = lean * t * t;
      const cx = ox + dx * bend;
      const cz = oz + dz * bend;
      const y = h * t;
      pos.push(cx - px * half, y, cz - pz * half, cx + px * half, y, cz + pz * half);
      c.copy(base).lerp(tip, Math.pow(t, 0.8));
      colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }
    for (let s = 0; s < SEGS; s++) {
      const i0 = start + s * 2;
      idx.push(i0, i0 + 1, i0 + 2, i0 + 1, i0 + 3, i0 + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geo.setIndex(idx);
  return geo;
}

// A little posy: three blooms on their own stems. Only the petals take the instance colour (aTint = 1).
export function flowerGeometry() {
  const pos = [];
  const colors = [];
  const tint = [];
  const idx = [];
  const push = (verts, col, tris, t) => {
    const start = pos.length / 3;
    verts.forEach((v) => {
      pos.push(...v);
      colors.push(col.r, col.g, col.b);
      tint.push(t);
    });
    tris.forEach((k) => idx.push(start + k));
  };
  const green = new THREE.Color('#5fa63a');
  const white = new THREE.Color('#ffffff');
  const shade = new THREE.Color('#d6dcec');
  const heart = new THREE.Color('#ffc23a');
  const PETALS = 5;
  const SEG = 4;
  const bloom = (ox, oz, stemH, size, turn) => {
    push([[ox * 0.3 - 0.011, 0, oz * 0.3], [ox * 0.3 + 0.011, 0, oz * 0.3], [ox - 0.008, stemH, oz], [ox + 0.008, stemH, oz]], green, [0, 1, 2, 1, 3, 2], 0);
    for (let p = 0; p < PETALS; p++) {
      const a = (p / PETALS) * Math.PI * 2 + turn;
      const cx = ox + Math.cos(a) * 0.05 * size;
      const cz = oz + Math.sin(a) * 0.05 * size;
      const start = pos.length / 3;
      // Petal root is a touch darker so the bloom reads as a cup rather than a flat disc.
      pos.push(ox + Math.cos(a) * 0.012, stemH, oz + Math.sin(a) * 0.012);
      colors.push(shade.r, shade.g, shade.b);
      tint.push(1);
      for (let s = 0; s <= SEG; s++) {
        const b = a - Math.PI * 0.62 + (s / SEG) * Math.PI * 1.24;
        pos.push(cx + Math.cos(b) * 0.046 * size, stemH + 0.03 * size, cz + Math.sin(b) * 0.046 * size);
        colors.push(white.r, white.g, white.b);
        tint.push(1);
        if (s > 0) idx.push(start, start + s, start + s + 1);
      }
    }
    const center = [[ox, stemH + 0.022 * size, oz]];
    const ct = [];
    for (let s = 0; s <= 6; s++) {
      const b = (s / 6) * Math.PI * 2;
      center.push([ox + Math.cos(b) * 0.026 * size, stemH + 0.014 * size, oz + Math.sin(b) * 0.026 * size]);
      if (s > 0) ct.push(0, s + 1, s);
    }
    push(center, heart, ct, 0);
  };
  bloom(0, 0, 0.34, 1.15, 0);
  bloom(0.12, 0.05, 0.25, 0.95, 0.5);
  bloom(-0.07, 0.11, 0.29, 1.0, 1.1);
  bloom(-0.04, -0.12, 0.2, 0.85, 1.9);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('aTint', new THREE.Float32BufferAttribute(tint, 1));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geo.setIndex(idx);
  return geo;
}

// petals: the instance colour only tints vertices flagged with aTint (flower heads), not stems.
export function windMaterial(uniforms, petals = false) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    if (petals) {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aTint;')
        .replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = mix(color.rgb, vColor.rgb, aTint);');
    }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 wpos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float hgt = max(position.y, 0.0);
        float gust = sin(uTime * 1.3 + wpos.x * 0.21 + wpos.z * 0.17) * 0.5 + 0.5;
        float flutter = sin(uTime * 3.1 + wpos.x * 1.7 + wpos.z * 1.3);
        float sway = hgt * hgt * (2.2 * gust + 0.6 * flutter);
        mat3 windIm = mat3(instanceMatrix);
        vec3 windLocal = transpose(windIm) * vec3(0.7, 0.0, 0.35) / dot(windIm[0], windIm[0]);
        transformed += windLocal * sway;`);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\nnormal = normalize(vNormal);',
    );
  };
  mat.customProgramCacheKey = () => (petals ? 'windPetals' : 'wind');
  return mat;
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

// A summer cumulus painted the way a background artist would: billows stacked on a flat base, a clean
// white side toward the light, periwinkle undersides, and the foot of it dissolving into the haze.
function cumulusTexture(seed, tall) {
  const W = 1024;
  const H = 512;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  const base = H * 0.76;
  const blobs = [];
  const towers = tall ? 3 + Math.floor(rnd() * 2) : 4 + Math.floor(rnd() * 3);
  for (let t = 0; t < towers; t++) {
    const u = (t + 0.5) / towers;
    const cx = W * (0.16 + 0.68 * (u + (rnd() - 0.5) * 0.5 / towers));
    const crown = 1 - Math.abs(u - (0.35 + rnd() * 0.3)) * 1.5;
    const height = H * (tall ? 0.42 : 0.24) * Math.max(0.25, crown) * (0.75 + rnd() * 0.5);
    const n = 5 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      const r = H * (0.165 - 0.085 * k) * (0.8 + rnd() * 0.5);
      blobs.push({ x: cx + (rnd() - 0.5) * H * 0.36 * (1 - k * 0.55), y: base - r * 0.6 - height * k, r });
    }
  }
  for (let i = 0; i < 11; i++) {
    const r = H * (0.075 + rnd() * 0.075);
    blobs.push({ x: W * (0.1 + 0.8 * rnd()), y: base - r * 0.55, r });
  }
  blobs.sort((a, b) => b.r - a.r);
  const disc = (x, y, r, rgb, a, hard = 0.8) => {
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${rgb},${a})`);
    grd.addColorStop(hard, `rgba(${rgb},${a})`);
    grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  // The body, in its shadow colour.
  for (const b of blobs) disc(b.x, b.y, b.r, '168,186,228', 1, 0.86);
  g.globalCompositeOperation = 'source-atop';
  // Bounce from the sea warms and darkens the belly.
  const belly = g.createLinearGradient(0, base - H * 0.3, 0, base);
  belly.addColorStop(0, 'rgba(150,168,214,0)');
  belly.addColorStop(1, 'rgba(138,158,208,0.75)');
  g.fillStyle = belly;
  g.fillRect(0, 0, W, H);
  // Each billow catches the light on its upper-left shoulder.
  for (const b of blobs) {
    disc(b.x - b.r * 0.16, b.y - b.r * 0.22, b.r * 0.98, '232,240,255', 0.85, 0.3);
    disc(b.x - b.r * 0.26, b.y - b.r * 0.34, b.r * 0.74, '255,255,255', 1, 0.45);
  }
  // Broad soft strokes so the lobes melt into one mass instead of reading as separate balls.
  for (let i = 0; i < 46; i++) {
    const b = blobs[Math.floor(rnd() * blobs.length)];
    const lit = rnd() < 0.6;
    const a = rnd() * Math.PI * 2;
    const d = b.r * (0.2 + rnd() * 0.6);
    disc(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * 0.8 - (lit ? b.r * 0.2 : -b.r * 0.2), b.r * (0.4 + rnd() * 0.5), lit ? '255,255,255' : '170,188,230', 0.1 + rnd() * 0.14, 0);
  }
  // A flat, soft foot.
  g.globalCompositeOperation = 'destination-out';
  const foot = g.createLinearGradient(0, base - H * 0.1, 0, base + H * 0.02);
  foot.addColorStop(0, 'rgba(0,0,0,0)');
  foot.addColorStop(1, 'rgba(0,0,0,1)');
  g.fillStyle = foot;
  g.fillRect(0, base - H * 0.1, W, H);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Cumulus stand in a ring on the horizon, the big ones towering behind the sea stacks; a few small
// ones ride higher. They are flat paintings that always face the camera, drifting slowly round the island.
export function makeClouds(scene) {
  const rnd = mulberry32(5);
  const mat = (seed, tall) => new THREE.SpriteMaterial({ map: cumulusTexture(seed, tall), transparent: true, depthWrite: false, fog: false });
  const mats = [mat(11, true), mat(23, true), mat(37, false), mat(41, false), mat(53, true), mat(67, false)];
  const ring = new THREE.Group();
  const N = 10;
  for (let i = 0; i < N; i++) {
    const m = mats[i % mats.length];
    const tall = (i % mats.length) % 3 !== 2 && i % mats.length !== 3;
    const s = new THREE.Sprite(m);
    const a = (i / N) * Math.PI * 2 + (rnd() - 0.5) * 0.36;
    const r = 265 + rnd() * 70;
    const w = tall ? 170 + rnd() * 90 : 110 + rnd() * 60;
    const h = w * 0.5;
    // The texture's foot sits 26% of the height below its centre: stand it just above the sea.
    s.position.set(Math.cos(a) * r, h * 0.26 + 2 + rnd() * 10, Math.sin(a) * r);
    s.scale.set(w * (rnd() < 0.5 ? -1 : 1), h, 1);
    ring.add(s);
  }
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(mats[2 + (i % 2)]);
    const a = rnd() * Math.PI * 2;
    const r = 230 + rnd() * 90;
    const w = 60 + rnd() * 50;
    s.position.set(Math.cos(a) * r, 95 + rnd() * 75, Math.sin(a) * r);
    s.scale.set(w, w * 0.5, 1);
    ring.add(s);
  }
  scene.add(ring);
  const tint = new THREE.Color();
  return {
    // light: the colour of the day's light; it shows on the clouds before anything else.
    update(dt, night, light = null) {
      ring.rotation.y += dt * 0.0022;
      tint.setRGB(1, 1, 1);
      if (light) tint.lerp(light, 0.55);
      tint.multiplyScalar(1 - night * 0.72);
      tint.b += night * 0.08;
      for (const m of mats) m.color.copy(tint);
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
