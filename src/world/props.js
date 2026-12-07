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
  g.add(windows);
  scene.add(g);
  return {
    update(night) {
      winMatBasic.opacity = night * 0.95;
    },
  };
}

// A cumulus built the way it is drawn: billows stacked on a flat base and modelled as one lit form,
// then laid in with the tones a background painter uses — white where the sun lands, pale blue in the
// half-light, periwinkle in the folds and under the belly. Returns straight RGBA, top row first.
function paintCumulus(seed, W, H, tall) {
  const rnd = mulberry32(seed);
  const base = Math.round(H * 0.86);
  const blobs = [];
  const add = (x, y, r, z) => {
    const rr = Math.min(r, y - 8);
    if (rr < 5) return;
    blobs.push({ x: Math.min(W - rr - 8, Math.max(rr + 8, x)), y, r: rr, z });
  };
  const towers = tall ? 3 : 4 + Math.floor(rnd() * 3);
  const span = tall ? 0.46 : 0.72;
  const lead = Math.floor(rnd() * towers);
  for (let t = 0; t < towers; t++) {
    const u = (t + 0.5) / towers;
    const cx = W * (0.5 + span * (u - 0.5 + ((rnd() - 0.5) * 0.5) / towers));
    const r0 = H * (tall ? 0.15 : 0.2) * (0.85 + rnd() * 0.4);
    const rank = t === lead ? 1 : 0.4 + rnd() * 0.4;
    const height = Math.min(base - r0 * 1.7 - 12, H * (tall ? 0.7 : 0.4) * rank);
    const n = Math.max(2, Math.round(height / (r0 * 0.6)) + 1);
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      const r = r0 * (1 - 0.42 * k) * (0.85 + rnd() * 0.3);
      const x = cx + (rnd() - 0.5) * r0 * 1.2 * (1 - k * 0.6);
      const y = base - r * 0.7 - height * k;
      add(x, y, r, rnd() * 14);
      // Smaller billows budding round the upper edge, and buds on those: the cauliflower head.
      const buds = 3 + Math.floor(rnd() * 3);
      for (let b = 0; b < buds; b++) {
        const a = -Math.PI * (0.08 + 0.84 * rnd());
        const br = r * (0.36 + rnd() * 0.24);
        const bx = x + Math.cos(a) * r * 0.84;
        const by = y + Math.sin(a) * r * 0.84;
        add(bx, by, br, 10 + rnd() * 26);
        if (rnd() < 0.65) {
          const a2 = a + (rnd() - 0.5) * 1.4;
          add(bx + Math.cos(a2) * br * 0.85, by + Math.sin(a2) * br * 0.85, br * (0.42 + rnd() * 0.2), 18 + rnd() * 26);
        }
      }
    }
  }
  const skirt = 10 + Math.floor(rnd() * 5);
  for (let i = 0; i < skirt; i++) {
    const r = H * (tall ? 0.07 + rnd() * 0.07 : 0.09 + rnd() * 0.09);
    add(W * (0.5 + (rnd() - 0.5) * (tall ? 0.78 : 0.84)), base - r * 0.55, r, rnd() * 16);
  }

  // The cloud as a relief: the highest billow wins at every pixel.
  const hf = new Float32Array(W * H);
  for (const b of blobs) {
    const x0 = Math.max(0, Math.floor(b.x - b.r));
    const x1 = Math.min(W - 1, Math.ceil(b.x + b.r));
    const y0 = Math.max(0, Math.floor(b.y - b.r));
    const y1 = Math.min(H - 1, Math.ceil(b.y + b.r));
    const r2 = b.r * b.r;
    for (let y = y0; y <= y1; y++) {
      const dy = y - b.y;
      for (let x = x0; x <= x1; x++) {
        const dx = x - b.x;
        const d2 = dx * dx + dy * dy;
        if (d2 >= r2) continue;
        const z = Math.sqrt(r2 - d2) * 0.62 + b.z;
        const i = y * W + x;
        if (z > hf[i]) hf[i] = z;
      }
    }
  }
  // Brush the relief out before reading its slopes: the light should model the whole mass with soft
  // folds in it, not shade every billow as a ball of its own. (The outline is still cut from the
  // unsoftened relief, so the edge stays crisp.)
  const soft = new Float32Array(hf);
  const tmp = new Float32Array(W * H);
  const R = 5;
  const boxN = R * 2 + 1;
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < H; y++) {
      const row = y * W;
      let s = 0;
      for (let k = -R; k <= R; k++) s += soft[row + Math.min(W - 1, Math.max(0, k))];
      for (let x = 0; x < W; x++) {
        tmp[row + x] = s / boxN;
        s += soft[row + Math.min(W - 1, x + R + 1)] - soft[row + Math.max(0, x - R)];
      }
    }
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let k = -R; k <= R; k++) s += tmp[Math.min(H - 1, Math.max(0, k)) * W + x];
      for (let y = 0; y < H; y++) {
        soft[y * W + x] = s / boxN;
        s += tmp[Math.min(H - 1, y + R + 1) * W + x] - tmp[Math.max(0, y - R) * W + x];
      }
    }
  }
  let crown = base;
  for (const b of blobs) crown = Math.min(crown, b.y - b.r);

  const data = new Uint8ClampedArray(W * H * 4);
  const LX = -0.48;
  const LY = 0.74;
  const LZ = 0.47;
  const sm = (a, b, v) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < H; y++) {
    const belly = sm(base - H * 0.3, base, y);
    const foot = 1 - sm(base - H * 0.085, base + 2, y);
    // How far up the whole cloud this row is: the head stands in the sun, the lower body in its own shade.
    const rise = (base - y) / Math.max(1, base - crown);
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const o = i * 4;
      const hgt = hf[i];
      if (hgt <= 0 || foot <= 0) {
        // Transparent, but in the cloud's own colour so its edge never filters toward black.
        data[o] = 214;
        data[o + 1] = 228;
        data[o + 2] = 248;
        data[o + 3] = 0;
        continue;
      }
      const nx = (soft[i - (x > 0 ? 1 : 0)] - soft[i + (x < W - 1 ? 1 : 0)]) * 0.5;
      const ny = (soft[i + (y < H - 1 ? W : 0)] - soft[i - (y > 0 ? W : 0)]) * 0.5;
      const inv = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      let t = (nx * LX + ny * LY + LZ) * inv * 0.72 + (rise - 0.45) * 0.42;
      t -= belly * 0.4;
      const half = sm(-0.02, 0.2, t);
      const lit = sm(0.36, 0.56, t);
      const deep = sm(-0.12, -0.5, t);
      let r = 158 + (212 - 158) * half;
      let g = 180 + (226 - 180) * half;
      let b = 228 + (248 - 228) * half;
      r += (255 - r) * lit;
      g += (255 - g) * lit;
      b += (255 - b) * lit;
      r += (128 - r) * deep * 0.8;
      g += (154 - g) * deep * 0.8;
      b += (212 - b) * deep * 0.8;
      data[o] = r;
      data[o + 1] = g;
      data[o + 2] = b;
      data[o + 3] = Math.min(1, hgt / 2.4) * foot * 255;
    }
  }
  return { data, W, H, base: base / H };
}

// Cumulus stand in ranks round the horizon: a hazy far line, banks in front of it, and a few great
// towers climbing a third of the way up the sky; small ones ride high overhead. They are paintings that
// always face the camera and drift slowly round the island. The sea is given a panorama of them to mirror.
export function makeClouds(scene, water = null) {
  const rnd = mulberry32(5);
  const TAU = Math.PI * 2;
  const paints = [
    paintCumulus(11, 1024, 832, true), paintCumulus(23, 1024, 832, true), paintCumulus(31, 1024, 832, true),
    paintCumulus(37, 1024, 448, false), paintCumulus(41, 1024, 448, false), paintCumulus(53, 1024, 448, false), paintCumulus(67, 1024, 448, false),
  ].map((p) => {
    // Texture rows run bottom-up.
    const flipped = new Uint8Array(p.data.length);
    for (let y = 0; y < p.H; y++) flipped.set(p.data.subarray(y * p.W * 4, (y + 1) * p.W * 4), (p.H - 1 - y) * p.W * 4);
    const tex = new THREE.DataTexture(flipped, p.W, p.H, THREE.RGBAFormat);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    const canvas = document.createElement('canvas');
    canvas.width = p.W;
    canvas.height = p.H;
    canvas.getContext('2d').putImageData(new ImageData(p.data, p.W, p.H), 0, 0);
    return { W: p.W, H: p.H, base: p.base, tex, canvas };
  });
  const mats = [];
  const byKey = {};
  const material = (pi, flip, haze) => {
    const key = `${pi}|${flip}|${haze}`;
    if (byKey[key]) return byKey[key];
    let map = paints[pi].tex;
    if (flip) {
      map = map.clone();
      map.repeat.x = -1;
      map.offset.x = 1;
      map.needsUpdate = true;
    }
    const m = new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, opacity: haze ? 0.7 : 1 });
    mats.push(m);
    byKey[key] = m;
    return m;
  };
  const ring = new THREE.Group();
  const placed = [];
  const place = (pi, a, r, w, baseY, haze = false) => {
    const p = paints[pi];
    const h = (w * p.H) / p.W;
    const flip = rnd() < 0.5;
    const s = new THREE.Sprite(material(pi, flip, haze));
    const y = baseY + h * (p.base - 0.5);
    s.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    s.scale.set(w, h, 1);
    ring.add(s);
    placed.push({ p, a, r, w, h, y, flip, haze });
  };
  // Far line, low and pale.
  for (let i = 0; i < 14; i++) place(3 + (i % 4), (i / 14) * TAU + (rnd() - 0.5) * 0.3, 395 + rnd() * 25, 95 + rnd() * 50, -3, true);
  // Banks.
  for (let i = 0; i < 10; i++) place(3 + ((i * 3) % 4), (i / 10) * TAU + 0.3 + (rnd() - 0.5) * 0.3, 285 + rnd() * 40, 130 + rnd() * 70, rnd() * 8);
  // The towers.
  [0.35, 1.75, 2.95, 4.2, 5.45].forEach((a, i) => place(i % 3, a + (rnd() - 0.5) * 0.3, 335 + rnd() * 30, 250 + rnd() * 80, -6));
  // High fair-weather puffs.
  for (let i = 0; i < 6; i++) place(3 + (i % 4), rnd() * TAU, 250 + rnd() * 80, 60 + rnd() * 50, 120 + rnd() * 80);
  scene.add(ring);

  // The same sky unrolled into a strip, azimuth across and height up, for the water to reflect.
  const PW = 2048;
  const PH = 512;
  const TOP = 0.9;
  const pano = document.createElement('canvas');
  pano.width = PW;
  pano.height = PH;
  const pg = pano.getContext('2d');
  for (const o of [...placed].sort((a, b) => b.r - a.r)) {
    const cx = ((((o.a / TAU) % 1) + 1) % 1) * PW;
    const pw = ((2 * Math.atan(o.w / 2 / o.r)) / TAU) * PW;
    const tt = (o.y + o.h / 2) / o.r;
    const tb = (o.y - o.h / 2) / o.r;
    const y0 = (1 - tt / TOP) * PH;
    const ph = ((tt - tb) / TOP) * PH;
    for (const dx of [-PW, 0, PW]) {
      pg.save();
      pg.globalAlpha = o.haze ? 0.7 : 1;
      pg.translate(cx + dx, y0);
      if (o.flip) pg.scale(-1, 1);
      pg.drawImage(o.p.canvas, -pw / 2, 0, pw, ph);
      pg.restore();
    }
  }
  const panoTex = new THREE.CanvasTexture(pano);
  panoTex.colorSpace = THREE.SRGBColorSpace;
  panoTex.wrapS = THREE.RepeatWrapping;
  panoTex.minFilter = THREE.LinearFilter;
  panoTex.generateMipmaps = false;
  panoTex.premultiplyAlpha = true;
  if (water) water.uniforms.uClouds.value = panoTex;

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
      if (water) {
        water.uniforms.uCloudTurn.value = ring.rotation.y;
        water.uniforms.uCloudTint.value.copy(tint);
      }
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
