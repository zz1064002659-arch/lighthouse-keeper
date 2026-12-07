import * as THREE from 'three';
import { std, mesh, mulberry32 } from '../util.js';
import { bakeInPlace } from '../bake.js';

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
  // Deep green in the thick of the tuft, fresh green up the blade, a pale sunlit tip.
  const base = new THREE.Color('#3f9438');
  const mid = new THREE.Color('#6cbc3e');
  const tip = new THREE.Color('#d4f078');
  const c = new THREE.Color();
  const rnd = mulberry32(7);
  const BLADES = 9;
  for (let b = 0; b < BLADES; b++) {
    const SEGS = b < 3 ? 3 : 2;
    const a = (b / BLADES) * Math.PI * 2 + rnd() * 0.6;
    const out = b < 3 ? 0.04 : 0.13;
    const ox = Math.cos(a) * out;
    const oz = Math.sin(a) * out;
    // A few tall blades stand out of the tuft; the rest fill it in.
    const h = b < 3 ? 0.46 + rnd() * 0.22 : 0.24 + rnd() * 0.22;
    const w = 0.085 + rnd() * 0.045;
    const lean = (b < 3 ? 0.1 : 0.16) + rnd() * 0.2;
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
      // Shaded by how high the blade stands, so the short ones stay in the green and only the tall tips pale.
      const lift = Math.min(1, y / 0.56) * 0.75 + t * 0.25;
      if (lift < 0.5) c.copy(base).lerp(mid, lift * 2);
      else c.copy(mid).lerp(tip, (lift - 0.5) * 2);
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
        transformed += windLocal * sway;
        // Where a gust lays the blades over they catch the light: pale bands that run across the field.
        float band = sin(uTime * 0.9 + wpos.x * 0.34 + wpos.z * 0.22 + sin(wpos.z * 0.13 - wpos.x * 0.07) * 2.0) * 0.5 + 0.5;
        vColor.rgb *= 1.0 + smoothstep(0.55, 1.0, band) * min(hgt * 2.2, 1.0) * 0.38;`);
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
  // Thirty-odd boxes and roofs on the horizon: three meshes.
  bakeInPlace(g);
  g.add(windows);
  scene.add(g);
  return {
    update(night) {
      winMatBasic.opacity = night * 0.95;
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
