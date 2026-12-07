import * as THREE from 'three';
import { mesh, smooth, lathe } from '../util.js';
import { glow } from '../world/props.js';
import { addFace, chain } from './yokai.js';

// The great yokai: the lords of the sea who only come on a spring tide. Each is dressed for court —
// gold, brocade, sacred rope — and carries its own weather of lights around with it.

const S = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);
const UP = new THREE.Vector3(0, 1, 0);
const TAU = Math.PI * 2;
const lerp = (a, b, k) => a + (b - a) * k;
const sm = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const fract = (v) => v - Math.floor(v);

function part(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}
const bare = (m) => {
  m.userData.noOutline = true;
  return m;
};
const glowMat = (color, emissive, night, day, extra = {}) => glow(new THREE.MeshStandardMaterial({ color, emissive, roughness: 0.4, ...extra }), night, day);

// Reads 0 by day and 1 at night: the environment drives every registered glow material, this one included.
const nightProbe = glow(new THREE.MeshStandardMaterial(), 1, 0);
const nightK = () => nightProbe.emissiveIntensity;

const canvasTex = (w, h, draw, repeat = null) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
};
const cache = {};
const once = (key, make) => cache[key] || (cache[key] = make());

const haloTexture = () => once('halo', () => canvasTex(128, 128, (g) => {
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
}));

// A four-pointed glint.
const sparkTexture = () => once('spark', () => canvasTex(64, 64, (g) => {
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.16, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.42, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  g.globalCompositeOperation = 'lighter';
  for (const horiz of [true, false]) {
    const l = horiz ? g.createLinearGradient(0, 0, 64, 0) : g.createLinearGradient(0, 0, 0, 64);
    l.addColorStop(0, 'rgba(255,255,255,0)');
    l.addColorStop(0.5, 'rgba(255,255,255,0.9)');
    l.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = l;
    if (horiz) g.fillRect(0, 30.5, 64, 3);
    else g.fillRect(30.5, 0, 3, 64);
  }
}));

// Twisted straw rope.
const ropeTexture = () => once('rope', () => canvasTex(64, 64, (g) => {
  g.fillStyle = '#f0e2b4';
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = '#b89858';
  g.lineWidth = 9;
  for (let i = -2; i < 4; i++) {
    g.beginPath();
    g.moveTo(i * 32, 70);
    g.lineTo(i * 32 + 44, -6);
    g.stroke();
  }
  g.strokeStyle = 'rgba(255,250,225,0.8)';
  g.lineWidth = 3;
  for (let i = -2; i < 4; i++) {
    g.beginPath();
    g.moveTo(i * 32 + 14, 70);
    g.lineTo(i * 32 + 58, -6);
    g.stroke();
  }
}, [30, 1]));

// Court brocade: gold wave-scales on vermilion, a gold hem all round.
const brocadeTexture = () => once('brocade', () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#b6281f';
  g.fillRect(0, 0, 256, 256);
  g.lineWidth = 2;
  for (let r = 0; r < 18; r++) {
    for (let c = -1; c < 9; c++) {
      const x = c * 32 + (r % 2) * 16;
      const y = r * 16 + 8;
      for (const [rad, a] of [[15, 0.6], [10, 0.45], [5, 0.6]]) {
        g.strokeStyle = `rgba(255,208,112,${a})`;
        g.beginPath();
        g.arc(x, y, rad, Math.PI, TAU);
        g.stroke();
      }
    }
  }
  g.strokeStyle = '#f4c552';
  g.lineWidth = 26;
  g.strokeRect(0, 0, 256, 256);
  g.strokeStyle = '#8a1c16';
  g.lineWidth = 2;
  g.strokeRect(16, 16, 224, 224);
  g.strokeStyle = '#fff0b8';
  g.strokeRect(5, 5, 246, 246);
}));

// Dragon hide, wrapped once round the body: u = 0 on the spine, 0.5 under the belly.
const scaleTexture = () => once('scales', () => canvasTex(512, 128, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, W, 0);
  grd.addColorStop(0, '#2f9a82');
  grd.addColorStop(0.2, '#52bd9c');
  grd.addColorStop(0.34, '#74d4b0');
  grd.addColorStop(0.5, '#74d4b0');
  grd.addColorStop(0.66, '#74d4b0');
  grd.addColorStop(0.8, '#52bd9c');
  grd.addColorStop(1, '#2f9a82');
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
  for (let r = -1; r < 9; r++) {
    for (let c = -1; c < 17; c++) {
      const x = c * 32 + (r % 2 ? 16 : 0);
      const y = r * 16;
      g.strokeStyle = 'rgba(24,104,92,0.55)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(x, y, 16, 0, Math.PI);
      g.stroke();
      g.strokeStyle = 'rgba(214,255,236,0.5)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(x, y - 3, 14, Math.PI * 0.2, Math.PI * 0.8);
      g.stroke();
    }
  }
  // Belly plates.
  const x0 = W * 0.365;
  const x1 = W * 0.635;
  const belly = g.createLinearGradient(x0, 0, x1, 0);
  belly.addColorStop(0, '#f2d27c');
  belly.addColorStop(0.5, '#fff0b6');
  belly.addColorStop(1, '#f2d27c');
  g.fillStyle = belly;
  g.fillRect(x0, 0, x1 - x0, H);
  g.fillStyle = 'rgba(190,132,52,0.75)';
  for (let r = 0; r < 4; r++) g.fillRect(x0, r * 32 + 14, x1 - x0, 3);
  g.fillStyle = '#e2a83c';
  g.fillRect(x0 - 3, 0, 5, H);
  g.fillRect(x1 - 2, 0, 5, H);
}, [1, 1]));

function spike(mat, r, h, parent, pos, dir, seg = 10) {
  const geo = new THREE.ConeGeometry(r, h, seg);
  geo.translate(0, h / 2, 0);
  const m = mesh(geo, mat, pos[0], pos[1], pos[2], parent);
  m.quaternion.setFromUnitVectors(UP, new THREE.Vector3(dir[0], dir[1], dir[2]).normalize());
  return m;
}

// A tube along a curve, tapering from r0 to r1.
function tube(points, r0, r1, mat, parent, radial = 8) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2]))));
  const tubular = Math.max(10, points.length * 6);
  const geo = new THREE.TubeGeometry(curve, tubular, r0, radial);
  if (r1 !== r0) {
    const p = geo.attributes.position;
    const c = new THREE.Vector3();
    for (let i = 0; i <= tubular; i++) {
      const k = lerp(1, r1 / r0, i / tubular);
      curve.getPointAt(i / tubular, c);
      for (let j = 0; j <= radial; j++) {
        const idx = i * (radial + 1) + j;
        p.setXYZ(idx, c.x + (p.getX(idx) - c.x) * k, c.y + (p.getY(idx) - c.y) * k, c.z + (p.getZ(idx) - c.z) * k);
      }
    }
  }
  return mesh(geo, mat, 0, 0, 0, parent);
}

// A flat plate cut from an outline, with rounded edges; centred on its own thickness (local z).
function slab(shape, depth) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: depth * 0.45, bevelSize: depth * 0.45, bevelSegments: 3, curveSegments: 18,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// Drifting points of light. place(seed, t, out) writes a position and a brightness k for each mote.
function motes(n, size, rgb, place) {
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  const mat = new THREE.PointsMaterial({
    map: sparkTexture(), size, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  const seeds = [];
  for (let i = 0; i < n; i++) {
    const h = (k) => fract(Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453);
    seeds.push({ i, a: h(1), b: h(2), c: h(3), d: h(4) });
  }
  const out = { x: 0, y: 0, z: 0, k: 1 };
  return {
    points,
    update(t, gain = 1) {
      for (let i = 0; i < n; i++) {
        out.k = 1;
        place(seeds[i], t, out);
        pos[i * 3] = out.x;
        pos[i * 3 + 1] = out.y;
        pos[i * 3 + 2] = out.z;
        const k = Math.max(0, out.k) * gain;
        col[i * 3] = rgb[0] * k;
        col[i * 3 + 1] = rgb[1] * k;
        col[i * 3 + 2] = rgb[2] * k;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
    },
  };
}

// A silk streamer whose centre line is laid out afresh every frame.
function streamer(segs, mat, colorAt) {
  const n = segs + 1;
  const pos = new Float32Array(n * 6);
  const col = new Float32Array(n * 6);
  const idx = [];
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    colorAt(i / segs, c);
    col.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
    if (i < segs) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  m.userData.noOutline = true;
  const p = new THREE.Vector3();
  const w = new THREE.Vector3();
  return {
    mesh: m,
    // line(u, p, w): the centre of the band at u into p, half its width into w.
    update(line) {
      for (let i = 0; i < n; i++) {
        line(i / segs, p, w);
        pos[i * 6] = p.x - w.x;
        pos[i * 6 + 1] = p.y - w.y;
        pos[i * 6 + 2] = p.z - w.z;
        pos[i * 6 + 3] = p.x + w.x;
        pos[i * 6 + 4] = p.y + w.y;
        pos[i * 6 + 5] = p.z + w.z;
      }
      geo.attributes.position.needsUpdate = true;
      geo.computeVertexNormals();
    },
  };
}

const sprite = (color, opacity, scale) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTexture(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  s.scale.setScalar(scale);
  return s;
};

const goldMat = () => smooth('#f6c654', { metalness: 0.3, roughness: 0.3, emissive: '#9a5a0a', emissiveIntensity: 0.5 });
const redMat = () => smooth('#c8322a', { roughness: 0.7 });

// A cord, a gold bead and a silk tassel, hung from its top.
function tassel(len, gold, red) {
  const g = new THREE.Group();
  part(S(len * 0.2, 12, 8), gold, 0, -len * 0.16, 0, g);
  mesh(new THREE.CylinderGeometry(len * 0.09, len * 0.2, len * 0.9, 10), red, 0, -len * 0.75, 0, g);
  bare(mesh(new THREE.TorusGeometry(len * 0.115, len * 0.035, 6, 14), gold, 0, -len * 0.42, 0, g)).rotation.x = Math.PI / 2;
  return g;
}

// A shrine bell on its cord.
function suzu(r, gold, red, dark) {
  const g = new THREE.Group();
  bare(mesh(new THREE.CylinderGeometry(r * 0.12, r * 0.12, r * 0.9, 6), red, 0, -r * 0.45, 0, g));
  part(S(r, 20, 14), gold, 0, -r * 1.75, 0, g);
  bare(mesh(new THREE.TorusGeometry(r * 1.01, r * 0.1, 6, 26), gold, 0, -r * 1.75, 0, g)).rotation.x = Math.PI / 2;
  bare(part(new THREE.BoxGeometry(r * 1.25, r * 0.5, r * 0.14), dark, 0, -r * 2.56, 0, g));
  const t = tassel(r * 2.2, gold, red);
  t.position.y = -r * 2.7;
  g.add(t);
  return g;
}

// ------------------------------------------------------------------ the white whale

// Half-outline of the whale's body: [z along the body, radius].
const PROF = [[1.95, 0.0], [1.9, 0.3], [1.74, 0.58], [1.42, 0.8], [0.95, 0.94], [0.35, 1.0], [-0.25, 0.98], [-0.85, 0.88], [-1.4, 0.7], [-1.85, 0.5]];
const SX = 1.12;
const SY = 0.95;
const rAt = (z) => {
  if (z >= PROF[0][0]) return 0;
  for (let i = 1; i < PROF.length; i++) {
    if (z >= PROF[i][0]) {
      const [z0, r0] = PROF[i - 1];
      const [z1, r1] = PROF[i];
      return lerp(r0, r1, (z0 - z) / (z0 - z1));
    }
  }
  return PROF[PROF.length - 1][1];
};
// A point on the hide: theta is measured from the spine round toward the right flank.
const onSkin = (theta, z, lift = 1, out = new THREE.Vector3()) => {
  const r = rAt(z) * lift;
  return out.set(Math.sin(theta) * r * SX, Math.cos(theta) * r * SY, z);
};

export function whale() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  // A spirit's hide gives off a little light of its own, so it stays white even with the sun behind it.
  const skin = smooth('#ffffff', { roughness: 0.5, vertexColors: true, emissive: '#9db8d6', emissiveIntensity: 0.42 });
  const pearl = smooth('#e6f0f8', { roughness: 0.5, emissive: '#9db8d6', emissiveIntensity: 0.4 });
  const groove = smooth('#cdd6e2');
  const markMat = smooth('#cf3f30');
  const gold = goldMat();
  const red = redMat();
  const dark = smooth('#3a2a24');
  const spirit = glowMat('#c8f6fb', '#2fc4ea', 2.6, 0.85);
  const gem = glowMat('#8fe9ff', '#39c9ff', 3.2, 1.3, { roughness: 0.15 });
  const paper = new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.9 });

  // --- body: pearl-blue along the back, cream below
  const hull = lathe(PROF.map(([z, r]) => [r, z]), 44);
  hull.rotateX(Math.PI / 2);
  {
    const p = hull.attributes.position;
    const col = new Float32Array(p.count * 3);
    const back = new THREE.Color('#dcebf7');
    const belly = new THREE.Color('#fffaf0');
    const aqua = new THREE.Color('#bfe6f2');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      c.copy(belly).lerp(back, sm(-0.45, 0.25, p.getY(i)));
      c.lerp(aqua, sm(-0.9, -1.9, p.getZ(i)) * 0.5);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    hull.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  part(hull, skin, 0, 0, 0, body, SX, SY, 1);
  // The melon: the high round brow of a white whale.
  part(S(0.6, 30, 22), pearl, 0, 0.36, 1.2, body, 1.02, 0.76, 1.0);
  // Throat grooves running back from the chin.
  for (let k = -3; k <= 3; k++) {
    const th = Math.PI + k * 0.17;
    const pts = [];
    for (let i = 0; i <= 8; i++) pts.push(onSkin(th, 1.72 - i * 0.25 - Math.abs(k) * 0.03, 1.004).clone());
    bare(tube(pts, 0.013, 0.013, groove, body, 5));
  }

  // --- tail: two joints, so the stroke travels down it
  const tail1 = new THREE.Group();
  tail1.position.set(0, 0.03, -1.72);
  body.add(tail1);
  const stock = lathe([[0.5, 0.2], [0.44, -0.25], [0.3, -0.65], [0.18, -1.0], [0, -1.04]], 28);
  stock.rotateX(Math.PI / 2);
  part(stock, pearl, 0, 0, 0, tail1, 1.08, 0.94, 1);
  const tail2 = new THREE.Group();
  tail2.position.set(0, 0, -0.94);
  tail1.add(tail2);
  part(S(0.19, 16, 12), pearl, 0, 0, 0, tail2, 1.1, 0.8, 1);
  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(-0.14, -0.05);
  flukeShape.quadraticCurveTo(-0.34, 0.4, -1.08, 0.86);
  flukeShape.quadraticCurveTo(-0.5, 0.82, 0, 0.5);
  flukeShape.quadraticCurveTo(0.5, 0.82, 1.08, 0.86);
  flukeShape.quadraticCurveTo(0.34, 0.4, 0.14, -0.05);
  flukeShape.closePath();
  const fluke = slab(flukeShape, 0.05);
  fluke.rotateX(-Math.PI / 2);
  mesh(fluke, pearl, 0, 0, 0, tail2);
  // Gold cuff where the flukes begin.
  mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 28), gold, 0, 0, 0.06, tail2).scale.set(1.1, 0.82, 1);

  // --- everything that comes in pairs is built once on the right and mirrored
  const fins = [];
  const sway = [];
  const sashes = [];
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0.26);
  finShape.bezierCurveTo(0.5, 0.42, 1.0, 0.3, 1.32, -0.12);
  finShape.bezierCurveTo(1.0, -0.36, 0.45, -0.4, 0, -0.26);
  finShape.closePath();
  const finGeo = slab(finShape, 0.1);
  finGeo.rotateX(Math.PI / 2);
  const sashMat = new THREE.MeshStandardMaterial({
    vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.86, roughness: 0.6, emissive: '#7fd6ee', emissiveIntensity: 0.25, depthWrite: false,
  });
  for (const s of [1, -1]) {
    const side = new THREE.Group();
    side.scale.x = s;
    body.add(side);
    // Long flipper.
    const fin = new THREE.Group();
    fin.position.copy(onSkin(1.78, 0.72, 0.94));
    side.add(fin);
    mesh(finGeo, pearl, 0, 0, 0, fin);
    fins.push(fin);
    // Spirit marks: a wave down the flank and a curl on the shoulder.
    const wave = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      wave.push(onSkin(1.22 + 0.13 * Math.sin(u * TAU * 1.5), 0.35 - u * 1.95, 1.012).clone());
    }
    bare(tube(wave, 0.03, 0.008, spirit, side, 6));
    const curl = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const rho = lerp(0.3, 0.04, u);
      const phi = u * 2.7 * Math.PI + 0.6;
      const z = 0.98 + rho * Math.sin(phi);
      curl.push(onSkin(0.98 + (rho * Math.cos(phi)) / rAt(z), z, 1.012).clone());
    }
    bare(tube(curl, 0.03, 0.01, spirit, side, 6));
    for (const [th, z, r] of [[1.5, 1.28, 0.05], [1.62, 1.1, 0.035], [1.36, -1.75, 0.045], [1.1, -1.62, 0.03]]) {
      bare(part(S(r, 10, 8), spirit, 0, 0, 0, side)).position.copy(onSkin(th, z, 1.005));
    }
    // Hem tassels of the brocade.
    for (const z of [-0.72, -0.42, -0.12, 0.18, 0.44]) {
      const t = tassel(0.2, gold, red);
      t.position.copy(onSkin(1.02, z, 1.045));
      side.add(t);
      sway.push({ g: t, sp: 2.1, amp: 0.3 });
    }
    // A bell on the rope, low on the flank.
    const bell = suzu(0.075, gold, red, dark);
    bell.position.set(Math.cos(-0.16 * Math.PI) * 1.13, Math.sin(-0.16 * Math.PI) * 0.97, 0.8);
    side.add(bell);
    sway.push({ g: bell, sp: 1.7, amp: 0.26 });
    // Heaven's sash, streaming back from the rope.
    const sash = streamer(26, sashMat, (u, c) => c.set('#ffffff').lerp(new THREE.Color('#9fe6f4'), sm(0, 0.5, u)).lerp(new THREE.Color('#ffc4dc'), sm(0.55, 1, u)));
    side.add(sash.mesh);
    sashes.push({ sash, ph: s > 0 ? 0 : 1.7 });
  }

  // --- sacred rope round the shoulders, hung with paper and a great bell
  const rope = mesh(new THREE.TorusGeometry(1, 0.078, 12, 72), smooth('#ffffff', { map: ropeTexture(), roughness: 0.9 }), 0, 0, 0.8, body);
  rope.scale.set(1.115, 0.955, 1);
  const shide = [];
  for (const a of [-0.3, -0.42, -0.58, -0.7]) {
    const p = new THREE.Group();
    p.position.set(Math.cos(a * Math.PI) * 1.14, Math.sin(a * Math.PI) * 0.98 - 0.04, 0.86);
    body.add(p);
    for (let k = 0; k < 3; k++) mesh(new THREE.PlaneGeometry(0.13, 0.15), paper, (k % 2) * 0.06 - 0.03, -0.08 - k * 0.14, 0, p);
    shide.push(p);
  }
  const greatBell = suzu(0.13, gold, red, dark);
  greatBell.position.set(0, -0.99, 0.84);
  body.add(greatBell);
  sway.push({ g: greatBell, sp: 1.4, amp: 0.22 });

  // --- brocade over the back
  {
    const NU = 22;
    const NV = 14;
    const T0 = -1.02;
    const T1 = 1.02;
    const Z0 = -0.78;
    const Z1 = 0.5;
    const pos = [];
    const uv = [];
    const idx = [];
    const v = new THREE.Vector3();
    for (let i = 0; i <= NU; i++) {
      for (let j = 0; j <= NV; j++) {
        onSkin(lerp(T0, T1, i / NU), lerp(Z0, Z1, j / NV), 1.03, v);
        pos.push(v.x, v.y + 0.008, v.z);
        uv.push(i / NU, j / NV);
        if (i < NU && j < NV) {
          const a = i * (NV + 1) + j;
          const b = a + NV + 1;
          idx.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    mesh(geo, new THREE.MeshStandardMaterial({ map: brocadeTexture(), side: THREE.DoubleSide, roughness: 0.75 }), 0, 0, 0, body);
  }
  // Gems set down the spine behind the cloth.
  for (const [z, r] of [[-0.98, 0.06], [-1.22, 0.05], [-1.44, 0.042], [-1.64, 0.034]]) {
    const at = onSkin(0, z, 1.0);
    part(S(r * 1.45, 12, 8), gold, at.x, at.y, at.z, body, 1, 0.5, 1);
    bare(part(S(r, 12, 8), gem, at.x, at.y + r * 0.5, at.z, body));
  }

  // --- the wheel of light that rides above its back
  const nimbus = new THREE.Group();
  nimbus.position.set(0, 1.58, -0.14);
  body.add(nimbus);
  const sunGold = glowMat('#ffd76a', '#ffb022', 2.2, 0.9, { metalness: 0.2, roughness: 0.3 });
  const wheel = new THREE.Group();
  nimbus.add(wheel);
  mesh(new THREE.TorusGeometry(0.5, 0.032, 10, 56), sunGold, 0, 0, 0, wheel);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const long = i % 2 === 0;
    spike(sunGold, long ? 0.045 : 0.032, long ? 0.2 : 0.11, wheel, [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0], [Math.cos(a), Math.sin(a), 0], 8);
  }
  const inner = new THREE.Group();
  nimbus.add(inner);
  mesh(new THREE.TorusGeometry(0.34, 0.014, 6, 44), sunGold, 0, 0, 0, inner);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    bare(part(S(0.035, 10, 8), gem, Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0, inner));
  }
  const soul = bare(part(S(0.14, 20, 14), glowMat('#f2feff', '#9fe6ff', 3.0, 1.4), 0, 0, 0, nimbus));
  const soulHalo = sprite('#bfefff', 0.5, 1.5);
  soul.add(soulHalo);
  // A lotus boss on the cloth, where the wheel is rooted.
  const boss = new THREE.Group();
  boss.position.set(0, onSkin(0, -0.14, 1.03).y, -0.14);
  body.add(boss);
  part(S(0.11, 14, 10), gold, 0, 0.03, 0, boss, 1, 0.6, 1);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    part(S(0.075, 10, 8), gold, Math.cos(a) * 0.14, 0.02, Math.sin(a) * 0.14, boss, 1, 0.3, 0.6).rotation.y = -a;
  }

  // --- crown
  const crown = new THREE.Group();
  crown.position.set(0, 0.735, 1.5);
  crown.rotation.x = 0.46;
  body.add(crown);
  bare(mesh(new THREE.TorusGeometry(0.21, 0.03, 8, 36), gold, 0, 0.01, 0, crown)).rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.215, 0.2, 0.07, 28, 1, true), gold, 0, 0.045, 0, crown);
  part(S(0.185, 18, 10), red, 0, 0.05, 0, crown, 1, 0.62, 1);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const front = Math.cos(a);
    const h = 0.13 + 0.1 * Math.max(0, front) + (i === 0 ? 0.05 : 0);
    const x = Math.sin(a) * 0.205;
    const z = Math.cos(a) * 0.205;
    spike(gold, 0.05, h, crown, [x, 0.07, z], [Math.sin(a) * 0.3, 1, Math.cos(a) * 0.3], 8);
    bare(part(S(0.026, 10, 8), glowMat('#ffffff', '#dff6ff', 2.4, 0.9), x + Math.sin(a) * h * 0.29, 0.075 + h * 0.97, z + Math.cos(a) * h * 0.29, crown));
  }
  bare(part(new THREE.OctahedronGeometry(0.062, 0), gem, 0, 0.055, 0.225, crown, 0.8, 1.15, 0.55));
  part(S(0.055, 12, 8), gold, 0, 0.11, 0, crown).position.y = 0.17;
  const dangles = [-1, 1].map((s) => {
    const c = chain(crown, 4, 0.02, 0.085, gold, s * 0.215, 0.0, 0.02);
    bare(part(S(0.036, 10, 8), gem, 0, -0.105, 0, c.segs[3], 0.8, 1.3, 0.8));
    c.s = s;
    return c;
  });

  // --- face
  const mask = new THREE.Group();
  mask.position.set(0, 0.03, 1.985);
  body.add(mask);
  const face = addFace(mask, { y: 0, z: 0, spread: 0.52, eye: 0.088, mouthY: -0.24, tilt: 0.1, R: 0.93 });
  face.mouth.scale.set(2.4, 0.35, 0.45);
  face.mouth.position.z -= 0.07;
  // Painted court marks on the brow.
  const brow = (x, y, z, sx, sy, rz) => {
    const m = bare(part(S(0.1, 14, 10), markMat, x, y, z, body, sx, sy, 0.16));
    // Lie flat on the melon: face along its surface normal.
    m.lookAt(x + x / 0.3745, y + (y - 0.36) / 0.208, z + (z - 1.2) / 0.36);
    m.rotateZ(rz);
    return m;
  };
  brow(0, 0.6, 1.72, 0.55, 1.25, 0);
  brow(0, 0.4, 1.8, 0.3, 0.3, 0);
  for (const s of [-1, 1]) brow(s * 0.27, 0.5, 1.7, 0.95, 0.3, s * 0.5);

  // --- lights
  const aura = sprite('#bfe9ff', 0.16, 9);
  root.add(aura);
  const orbMat = glowMat('#fff6dc', '#ffe2a0', 2.4, 0.9, { transparent: true, opacity: 0.85 });
  const orbs = [];
  for (let i = 0; i < 6; i++) {
    const o = bare(part(S(0.1, 12, 8), orbMat, 0, 0, 0, root));
    o.add(sprite('#ffe6b0', 0.5, 0.9));
    orbs.push(o);
  }
  // It swims through the air as through water: rings spread beneath it.
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 56), new THREE.MeshBasicMaterial({
      color: '#c8f4ff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = -1.32;
    root.add(m);
    rings.push(m);
  }
  // The breath: a fountain of light from the blowhole.
  const spout = motes(26, 0.2, [1.5, 2.3, 2.7], (sd, t, o) => {
    const u = fract(t * 0.42 + sd.a);
    const ang = sd.b * TAU;
    const spread = 0.2 + 0.55 * sd.c;
    o.x = Math.cos(ang) * spread * u;
    o.z = 0.86 + Math.sin(ang) * spread * u - 0.25 * u;
    o.y = 1.0 + 1.9 * u - 1.5 * u * u;
    o.k = Math.sin(Math.PI * u) ** 1.5;
  });
  const dust = motes(46, 0.17, [2.5, 2.0, 1.1], (sd, t, o) => {
    const ang = sd.a * TAU + t * (0.1 + 0.2 * sd.b);
    const R = 1.5 + 1.5 * sd.c;
    o.x = Math.cos(ang) * R * 1.1;
    o.z = Math.sin(ang) * R * 1.75;
    o.y = (sd.d - 0.5) * 2.6 + Math.sin(t * 0.8 + sd.a * 20) * 0.2;
    o.k = (0.5 + 0.5 * Math.sin(t * 2.4 + sd.b * 50)) ** 2;
  });
  body.add(spout.points);
  root.add(dust.points);

  root.scale.setScalar(1.25);
  return {
    root, body, face, hover: 0, big: true,
    update(t) {
      const night = nightK();
      body.rotation.z = Math.sin(t * 0.7) * 0.045;
      tail1.rotation.x = Math.sin(t * 1.4) * 0.2;
      tail2.rotation.x = Math.sin(t * 1.4 - 1.0) * 0.36;
      fins.forEach((f, i) => {
        f.rotation.z = -0.42 + Math.sin(t * 1.4 + i * 0.5) * 0.2;
        f.rotation.y = 0.34 + Math.sin(t * 0.9 + i) * 0.08;
        f.rotation.x = 0.75 + Math.sin(t * 1.4 + i * 0.5 - 0.8) * 0.16;
      });
      sway.forEach((o, i) => {
        o.g.rotation.x = Math.sin(t * o.sp + i * 1.3) * o.amp;
        o.g.rotation.z = Math.cos(t * o.sp * 0.8 + i) * o.amp * 0.5;
      });
      shide.forEach((p, i) => (p.rotation.x = Math.sin(t * 2 + i) * 0.3));
      dangles.forEach((c) => c.segs.forEach((sg, j) => {
        sg.rotation.x = -0.12 + Math.sin(t * 2.4 + j * 0.8) * 0.12;
        sg.rotation.z = c.s * Math.cos(t * 1.9 + j) * 0.1;
      }));
      wheel.rotation.z = t * 0.3;
      inner.rotation.z = -t * 0.55;
      nimbus.position.y = 1.58 + Math.sin(t * 1.1) * 0.05;
      soul.scale.setScalar(1 + Math.sin(t * 2.6) * 0.08);
      soulHalo.material.opacity = 0.35 + 0.3 * night + Math.sin(t * 2.6) * 0.08;
      aura.material.opacity = 0.1 + 0.26 * night + Math.sin(t * 0.9) * 0.02;
      orbs.forEach((o, i) => {
        const a = t * 0.5 + (i / orbs.length) * TAU;
        o.position.set(Math.cos(a) * 2.3, Math.sin(t * 1.3 + i * 1.7) * 0.5 + 0.25, Math.sin(a) * 3.0);
      });
      rings.forEach((m, i) => {
        const u = fract(t * 0.22 + i / 3);
        const sc = 0.7 + 2.5 * u;
        m.scale.set(sc * 1.05, sc * 1.7, 1);
        m.material.opacity = (1 - u) * sm(0, 0.12, u) * (0.5 + 0.3 * night);
      });
      sashes.forEach(({ sash, ph }) => sash.update((u, p, w) => {
        const fl = sm(0, 0.25, u);
        p.set(
          1.16 + 0.95 * Math.sin(u * 1.75) + 0.15 * fl * Math.sin(u * 7 - t * 1.7 + ph),
          0.12 + 0.95 * Math.sin(u * 2.5) - 0.3 * u + 0.17 * fl * Math.sin(u * 6 - t * 2.2 + ph),
          0.8 - 3.5 * u,
        );
        const phi = 0.7 + 0.9 * Math.sin(u * 5 - t * 1.4 + ph);
        const hw = 0.2 * (0.35 + 0.65 * sm(0, 0.12, u)) * (1 - 0.5 * u);
        w.set(Math.sin(phi) * hw, Math.cos(phi) * hw, 0);
      }));
      spout.update(t, 0.75 + 0.5 * night);
      dust.update(t, 0.6 + 0.6 * night);
    },
  };
}

// ------------------------------------------------------------------ the dragon's child

function cloudPuff(mat) {
  const g = new THREE.Group();
  [[0, 0, 0, 0.3], [0.3, -0.03, 0.05, 0.22], [-0.3, -0.02, -0.04, 0.24], [0.12, 0.13, -0.05, 0.2], [-0.14, 0.11, 0.06, 0.18], [0.53, -0.07, 0, 0.13], [-0.53, -0.06, 0, 0.14]]
    .forEach(([x, y, z, r]) => part(S(r, 16, 12), mat, x, y, z, g, 1, 0.72, 0.9));
  return g;
}

export function dragon() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const jade = smooth('#52bd9c', { roughness: 0.45, emissive: '#2f9f84', emissiveIntensity: 0.34 });
  const jadeDark = smooth('#2f8f78', { roughness: 0.5, emissive: '#1f7a66', emissiveIntensity: 0.3 });
  const hide = smooth('#ffffff', { roughness: 0.45, map: scaleTexture(), emissive: '#ffffff', emissiveMap: scaleTexture(), emissiveIntensity: 0.3 });
  const cream = smooth('#fbe8a8', { emissive: '#c9a45a', emissiveIntensity: 0.3 });
  const gold = goldMat();
  const red = redMat();
  const flame = smooth('#f4703a', { emissive: '#ff5a1e', emissiveIntensity: 0.3, roughness: 0.6 });
  const flameTip = smooth('#ffc44e', { emissive: '#ffa52a', emissiveIntensity: 0.45, roughness: 0.6 });
  const ivory = smooth('#fffaf0', { roughness: 0.3 });
  const gem = glowMat('#ff7a6a', '#ff3b2e', 2.8, 1.1, { roughness: 0.15 });
  const jadeGem = glowMat('#c9fff0', '#58f0c8', 2.8, 1.0, { roughness: 0.15 });

  // --- spine and hide
  const N = 38;
  const SEG = 16;
  const RING = SEG + 1;
  const pts = [];
  const fT = [];
  const fN = [];
  const fB = [];
  for (let i = 0; i <= N; i++) {
    pts.push(new THREE.Vector3());
    fT.push(new THREE.Vector3());
    fN.push(new THREE.Vector3());
    fB.push(new THREE.Vector3());
  }
  const rad = (s) => (s < 0.2 ? lerp(0.25, 0.37, sm(0, 0.2, s)) : lerp(0.37, 0.05, ((s - 0.2) / 0.8) ** 1.15));
  const tubePos = new Float32Array((N + 1) * RING * 3);
  const tubeNor = new Float32Array((N + 1) * RING * 3);
  const tubeUv = new Float32Array((N + 1) * RING * 2);
  const tubeIdx = [];
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j <= SEG; j++) {
      tubeUv[(i * RING + j) * 2] = j / SEG;
      tubeUv[(i * RING + j) * 2 + 1] = (i / N) * 15;
      if (i < N && j < SEG) {
        const a = i * RING + j;
        tubeIdx.push(a, a + 1, a + RING, a + 1, a + RING + 1, a + RING);
      }
    }
  }
  const tubeGeo = new THREE.BufferGeometry();
  tubeGeo.setAttribute('position', new THREE.BufferAttribute(tubePos, 3));
  tubeGeo.setAttribute('normal', new THREE.BufferAttribute(tubeNor, 3));
  tubeGeo.setAttribute('uv', new THREE.BufferAttribute(tubeUv, 2));
  tubeGeo.setIndex(tubeIdx);
  tubeGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  const trunk = mesh(tubeGeo, hide, 0, 0, 0, body);
  trunk.frustumCulled = false;

  // The crest: a ragged flame of mane all the way down the back.
  const crestPos = new Float32Array((N + 1) * 6);
  const crestNor = new Float32Array((N + 1) * 6);
  const crestCol = new Float32Array((N + 1) * 6);
  const crestIdx = [];
  {
    const base = new THREE.Color('#ee5a2c');
    const tip = new THREE.Color('#ffd25a');
    for (let i = 0; i <= N; i++) {
      crestCol.set([base.r, base.g, base.b, tip.r, tip.g, tip.b], i * 6);
      if (i < N) {
        const a = i * 2;
        crestIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
  }
  const crestGeo = new THREE.BufferGeometry();
  crestGeo.setAttribute('position', new THREE.BufferAttribute(crestPos, 3));
  crestGeo.setAttribute('normal', new THREE.BufferAttribute(crestNor, 3));
  crestGeo.setAttribute('color', new THREE.BufferAttribute(crestCol, 3));
  crestGeo.setIndex(crestIdx);
  crestGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  const crest = new THREE.Mesh(crestGeo, new THREE.MeshStandardMaterial({
    vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, emissive: '#ff6a22', emissiveIntensity: 0.28,
  }));
  crest.frustumCulled = false;
  crest.castShadow = true;
  body.add(crest);

  // Things that ride on the body are hung on carriers that follow the spine.
  const carriers = [];
  const carrier = (s) => {
    const g = new THREE.Group();
    body.add(g);
    const i = Math.max(1, Math.min(N, Math.round(s * N)));
    carriers.push({ g, i });
    return { g, r: rad(i / N) };
  };
  // Jewelled collar.
  {
    const { g, r } = carrier(0.085);
    mesh(new THREE.TorusGeometry(r * 1.03, 0.05, 10, 36), gold, 0, 0, 0, g);
    for (let k = -2; k <= 2; k++) {
      const a = -Math.PI / 2 + k * 0.42;
      const x = Math.cos(a) * r * 1.06;
      const y = Math.sin(a) * r * 1.06;
      bare(part(new THREE.OctahedronGeometry(k === 0 ? 0.075 : 0.05, 0), k % 2 === 0 ? gem : jadeGem, x, y - 0.07, 0.02, g, 0.8, 1.25, 0.6));
    }
  }
  // Gold bands down the body, each with a tassel.
  const sway = [];
  for (const s of [0.34, 0.48, 0.7, 0.86]) {
    const { g, r } = carrier(s);
    mesh(new THREE.TorusGeometry(r * 1.04, 0.036, 8, 30), gold, 0, 0, 0, g);
    const t = tassel(0.2, gold, red);
    t.position.set(0, -r * 1.06, 0);
    g.add(t);
    sway.push(t);
  }
  // Legs, with gold anklets and claws.
  const legs = [];
  for (const [s, ph] of [[0.2, 0], [0.58, 1.6]]) {
    const { g, r } = carrier(s);
    for (const sd of [1, -1]) {
      const side = new THREE.Group();
      side.scale.x = sd;
      g.add(side);
      const leg = new THREE.Group();
      leg.position.set(r * 0.72, -r * 0.5, 0);
      leg.rotation.z = 0.75;
      side.add(leg);
      mesh(new THREE.CapsuleGeometry(r * 0.3, r * 0.55, 4, 10), jade, 0, -r * 0.35, 0, leg);
      const shin = new THREE.Group();
      shin.position.set(0, -r * 0.78, 0);
      shin.rotation.set(-0.7, 0, -0.55);
      leg.add(shin);
      mesh(new THREE.CapsuleGeometry(r * 0.22, r * 0.45, 4, 10), jade, 0, -r * 0.3, 0, shin);
      bare(mesh(new THREE.TorusGeometry(r * 0.25, r * 0.07, 6, 16), gold, 0, -r * 0.5, 0, shin)).rotation.x = Math.PI / 2;
      part(S(r * 0.27, 12, 10), jade, 0, -r * 0.7, r * 0.06, shin, 1, 0.8, 1.2);
      for (let k = -1; k <= 1; k++) spike(gold, r * 0.085, r * 0.36, shin, [k * r * 0.15, -r * 0.76, r * 0.24], [k * 0.3, -0.55, 1], 8);
      legs.push({ leg, ph: ph + (sd > 0 ? 0 : 0.9) });
    }
  }
  // Tail: a gold ring and a plume of flame.
  const plume = [];
  {
    const { g } = carrier(1);
    mesh(new THREE.TorusGeometry(0.075, 0.028, 8, 18), gold, 0, 0, 0.05, g);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU;
      const mid = k === 0;
      const m = spike(k % 2 ? flameTip : flame, mid ? 0.1 : 0.075, mid ? 0.7 : 0.42 + (k % 3) * 0.08, g, [Math.cos(a) * 0.03, Math.sin(a) * 0.03, 0], mid ? [0, 0.1, -1] : [Math.cos(a) * 0.5, Math.sin(a) * 0.5, -1], 8);
      m.scale.z = 0.55;
      plume.push(m);
    }
  }

  // --- head
  const head = new THREE.Group();
  body.add(head);
  part(S(0.43, 28, 20), jade, 0, 0, 0, head, 1, 0.9, 1.05);
  part(S(0.26, 22, 16), jade, 0, -0.06, 0.5, head, 0.95, 0.62, 1.35);
  part(S(0.22, 20, 14), cream, 0, -0.17, 0.43, head, 0.88, 0.45, 1.3);
  bare(part(S(0.2, 16, 10), jadeDark, 0, 0.3, -0.05, head, 0.5, 0.35, 1.3));
  // Forehead jewel in a gold setting.
  part(S(0.085, 14, 10), gold, 0, 0.345, 0.2, head, 1, 0.7, 0.9).rotation.x = -0.9;
  bare(part(new THREE.OctahedronGeometry(0.06, 0), gem, 0, 0.375, 0.225, head, 0.8, 1.2, 0.6)).rotation.x = -0.75;
  // Beard.
  spike(flameTip, 0.06, 0.3, head, [0, -0.24, 0.5], [0, -1, -0.25], 8).scale.z = 0.6;
  spike(flame, 0.045, 0.2, head, [0.07, -0.24, 0.42], [0.2, -1, -0.4], 8);
  spike(flame, 0.045, 0.2, head, [-0.07, -0.24, 0.42], [-0.2, -1, -0.4], 8);
  // Mane: two rows of flame locks swept back from the skull.
  for (let k = 0; k < 11; k++) {
    const a = lerp(-2.25, 2.25, k / 10);
    const top = Math.cos(a);
    const len = 0.46 + 0.26 * Math.max(0, top) + (k % 2) * 0.08;
    spike(flame, 0.1, len, head, [Math.sin(a) * 0.33, Math.cos(a) * 0.29 + 0.02, -0.2], [Math.sin(a) * 0.55, Math.cos(a) * 0.5 + 0.12, -1], 8).scale.z = 0.6;
  }
  for (let k = 0; k < 8; k++) {
    const a = lerp(-1.9, 1.9, k / 7);
    spike(flameTip, 0.075, 0.3 + (k % 2) * 0.07, head, [Math.sin(a) * 0.36, Math.cos(a) * 0.32 + 0.02, -0.06], [Math.sin(a) * 0.8, Math.cos(a) * 0.7 + 0.1, -1], 8).scale.z = 0.6;
  }
  const whiskers = [];
  const earFins = [];
  for (const s of [1, -1]) {
    const side = new THREE.Group();
    side.scale.x = s;
    head.add(side);
    // Antlers.
    tube([[0.17, 0.28, -0.02], [0.29, 0.58, -0.15], [0.37, 0.88, -0.38], [0.31, 1.12, -0.62]], 0.055, 0.012, gold, side, 8);
    tube([[0.29, 0.58, -0.15], [0.41, 0.72, 0.0], [0.45, 0.9, 0.1]], 0.032, 0.008, gold, side, 7);
    tube([[0.37, 0.88, -0.38], [0.5, 0.98, -0.4], [0.57, 1.13, -0.34]], 0.028, 0.008, gold, side, 7);
    tube([[0.23, 0.43, -0.08], [0.2, 0.56, 0.06], [0.2, 0.68, 0.12]], 0.024, 0.007, gold, side, 7);
    bare(part(S(0.03, 10, 8), jadeGem, 0.31, 1.13, -0.63, side));
    // Brow, nostril, fang.
    const brow = bare(part(S(0.075, 12, 8), jadeDark, 0.19, 0.25, 0.34, side, 1.6, 0.32, 0.5));
    brow.rotation.z = 0.42;
    part(S(0.055, 12, 8), jade, 0.085, 0.015, 0.76, side, 1, 0.8, 1);
    bare(part(S(0.022, 8, 6), jadeDark, 0.095, 0.03, 0.805, side));
    spike(ivory, 0.028, 0.1, side, [0.1, -0.17, 0.7], [0.1, -1, 0.15], 8);
    // Cheek fin.
    const fin = new THREE.Group();
    fin.position.set(0.36, 0.02, -0.02);
    side.add(fin);
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0.1);
    finShape.lineTo(0.42, 0.3);
    finShape.lineTo(0.3, 0.1);
    finShape.lineTo(0.5, 0.02);
    finShape.lineTo(0.28, -0.07);
    finShape.lineTo(0.36, -0.24);
    finShape.lineTo(0, -0.12);
    finShape.closePath();
    mesh(slab(finShape, 0.03), jadeDark, 0, 0, 0, fin);
    fin.rotation.y = 0.75;
    earFins.push(fin);
    // Whiskers: a long one that trails, a short one that curls.
    const long = chain(side, 9, 0.017, 0.15, gold, 0.17, -0.07, 0.76);
    long.root.rotation.set(-1.05, 0, 1.15);
    part(S(0.036, 10, 8), jadeGem, 0, -0.14, 0, long.segs[8]);
    long.amp = 1;
    const short = chain(side, 4, 0.013, 0.1, gold, 0.12, -0.02, 0.8);
    short.root.rotation.set(-1.9, 0, 0.7);
    short.amp = 0.6;
    for (const c of [long, short]) c.root.traverse((o) => (o.userData.noOutline = true));
    whiskers.push(long, short);
  }
  const face = addFace(head, { y: 0.12, z: 0.38, spread: 0.19, eye: 0.075, mouthY: -0.27, tilt: -0.12 });
  face.mouth.position.z += 0.425;
  head.scale.setScalar(1.25);

  // --- the pearl it chases, wreathed in flame
  const pearl = new THREE.Group();
  root.add(pearl);
  bare(part(S(0.18, 22, 16), glowMat('#eafff8', '#8ff0d6', 3.0, 1.2), 0, 0, 0, pearl));
  const pearlHalo = sprite('#a8ffe6', 0.5, 1.5);
  pearl.add(pearlHalo);
  const wisps = new THREE.Group();
  pearl.add(wisps);
  const wispMat = glowMat('#fff0b0', '#ffb43a', 2.6, 1.2, { transparent: true, opacity: 0.9 });
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * TAU;
    bare(spike(wispMat, 0.05, 0.2, wisps, [Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0], [Math.cos(a) - Math.sin(a) * 1.3, Math.sin(a) + Math.cos(a) * 1.3, 0], 8)).scale.z = 0.5;
  }
  const pearlAt = (t, o) => o.set(Math.sin(t * 0.8) * 1.75, 1.05 + Math.sin(t * 1.3) * 0.28, 1.15 + Math.cos(t * 0.8) * 1.5);
  const tmp = new THREE.Vector3();
  const comet = motes(18, 0.2, [1.3, 2.6, 2.2], (sd, t, o) => {
    pearlAt(t - 0.045 * (sd.i + 1), tmp);
    o.x = tmp.x + (sd.a - 0.5) * 0.1;
    o.y = tmp.y + (sd.b - 0.5) * 0.1;
    o.z = tmp.z + (sd.c - 0.5) * 0.1;
    o.k = (1 - sd.i / 18) ** 1.6;
  });
  root.add(comet.points);

  // --- clouds to ride on, gold dust in its wake
  const cloudMat = smooth('#ffffff', { roughness: 1, emissive: '#b8d4ff', emissiveIntensity: 0.4 });
  const clouds = [0, 1, 2].map((i) => {
    const c = cloudPuff(cloudMat);
    c.scale.setScalar(1.25 - i * 0.22);
    root.add(c);
    return c;
  });
  const dust = motes(60, 0.15, [2.6, 2.1, 1.0], (sd, t, o) => {
    const i = 1 + Math.floor(sd.a * (N - 1));
    const ang = sd.b * TAU + t * (0.4 + sd.c);
    const R = rad(i / N) + 0.12 + 0.4 * sd.d;
    const c = Math.cos(ang) * R;
    const s = Math.sin(ang) * R;
    o.x = pts[i].x + fN[i].x * c + fB[i].x * s;
    o.y = pts[i].y + fN[i].y * c + fB[i].y * s;
    o.z = pts[i].z + fN[i].z * c + fB[i].z * s;
    o.k = (0.5 + 0.5 * Math.sin(t * 2.8 + sd.c * 50)) ** 2;
  });
  body.add(dust.points);

  root.scale.setScalar(1.3);
  const basis = new THREE.Matrix4();
  const vx = new THREE.Vector3();
  const vy = new THREE.Vector3();
  const vz = new THREE.Vector3();
  let travel = 0;
  let last = null;
  const api = {
    root, body, face, hover: 0, big: true,
    update(t, ctx = {}) {
      const first = last === null;
      const dt = first ? 0 : Math.min(0.1, Math.max(0, t - last));
      last = t;
      const want = ctx.moving ? 1 : 0;
      travel = first ? want : travel + (want - travel) * (1 - Math.exp(-1.6 * dt));
      const k = sm(0, 1, travel);
      const night = nightK();
      // At court it holds a slow S, head high and tail lifted; on the move it stretches out and swims.
      for (let i = 0; i <= N; i++) {
        const s = i / N;
        const ramp = sm(0, 0.3, s);
        const cx = 1.3 * ramp * Math.sin(TAU * 1.15 * s + 0.4) + 0.1 * ramp * Math.sin(t * 1.5 - s * 9);
        const cy = 0.5 * Math.exp(-6 * s) - 0.3 * ramp + 0.95 * sm(0.62, 1, s) + 0.09 * Math.sin(t * 1.9 - s * 8);
        const cz = 1.45 - 3.3 * s;
        const lead = 0.25 + 0.75 * Math.min(1, s * 3);
        const tx = Math.sin(t * 1.6 - s * 8.4) * 0.5 * lead;
        const ty = Math.sin(t * 2.1 - s * 10) * 0.33 * lead;
        const tz = 1.6 - 6 * s;
        pts[i].set(lerp(cx, tx, k), lerp(cy, ty, k), lerp(cz, tz, k));
      }
      for (let i = 0; i <= N; i++) {
        const T = fT[i].copy(pts[Math.max(0, i - 1)]).sub(pts[Math.min(N, i + 1)]).normalize();
        const n = fN[i].copy(UP).addScaledVector(T, -T.y);
        if (n.lengthSq() < 1e-4) n.set(0, 0, 1);
        n.normalize();
        fB[i].crossVectors(n, T);
      }
      for (let i = 0; i <= N; i++) {
        const r = i === N ? 0.012 : rad(i / N);
        const p = pts[i];
        const n = fN[i];
        const b = fB[i];
        for (let j = 0; j <= SEG; j++) {
          const a = (j / SEG) * TAU;
          const c = Math.cos(a);
          const s = Math.sin(a);
          const o = (i * RING + j) * 3;
          const nx = n.x * c + b.x * s;
          const ny = n.y * c + b.y * s;
          const nz = n.z * c + b.z * s;
          tubePos[o] = p.x + nx * r;
          tubePos[o + 1] = p.y + ny * r * 0.96;
          tubePos[o + 2] = p.z + nz * r;
          tubeNor[o] = nx;
          tubeNor[o + 1] = ny;
          tubeNor[o + 2] = nz;
        }
        // Crest: base on the spine, tip swept back, every other lock short.
        const s = i / N;
        const flick = 1 + 0.12 * Math.sin(t * 5 - i * 1.3);
        const h = i === 0 ? 0 : (0.34 * (1 - 0.72 * s) + 0.04) * (i % 2 ? 0.45 : 1) * flick;
        const T = fT[i];
        const o = i * 6;
        crestPos[o] = p.x + n.x * r * 0.85;
        crestPos[o + 1] = p.y + n.y * r * 0.85;
        crestPos[o + 2] = p.z + n.z * r * 0.85;
        crestPos[o + 3] = p.x + n.x * (r + h) - T.x * h * 0.75;
        crestPos[o + 4] = p.y + n.y * (r + h) - T.y * h * 0.75;
        crestPos[o + 5] = p.z + n.z * (r + h) - T.z * h * 0.75;
        crestNor[o] = crestNor[o + 3] = n.x;
        crestNor[o + 1] = crestNor[o + 4] = n.y;
        crestNor[o + 2] = crestNor[o + 5] = n.z;
      }
      tubeGeo.attributes.position.needsUpdate = true;
      tubeGeo.attributes.normal.needsUpdate = true;
      crestGeo.attributes.position.needsUpdate = true;
      crestGeo.attributes.normal.needsUpdate = true;
      for (const c of carriers) {
        c.g.position.copy(pts[c.i]);
        basis.makeBasis(fB[c.i], fN[c.i], fT[c.i]);
        c.g.quaternion.setFromRotationMatrix(basis);
      }
      // The head leads the body when it travels, and looks at whoever it is visiting when it stays.
      head.position.copy(pts[0]);
      vz.set(0, -0.12, 1).lerp(fT[0], 0.25 + 0.75 * k).normalize();
      vx.crossVectors(UP, vz).normalize();
      vy.crossVectors(vz, vx);
      basis.makeBasis(vx, vy, vz);
      head.quaternion.setFromRotationMatrix(basis);
      head.rotateZ(Math.sin(t * 0.8) * 0.05);

      whiskers.forEach((c, w) => c.segs.forEach((sg, j) => {
        sg.rotation.x = Math.sin(t * 2.6 + j * 0.8 + w) * 0.2 * c.amp + (j > 0 ? 0.1 : 0);
        sg.rotation.z = Math.cos(t * 2.0 + j * 0.9 + w) * 0.16 * c.amp;
      }));
      earFins.forEach((f, i) => (f.rotation.y = 0.75 + Math.sin(t * 2.2 + i) * 0.18));
      legs.forEach((l) => (l.leg.rotation.x = Math.sin(t * 2.0 + l.ph) * 0.3));
      sway.forEach((g, i) => {
        g.rotation.x = Math.sin(t * 2.2 + i * 1.4) * 0.3;
        g.rotation.z = Math.cos(t * 1.8 + i) * 0.2;
      });
      plume.forEach((m, i) => (m.scale.y = 1 + Math.sin(t * 6 + i * 1.9) * 0.14));
      pearlAt(t, pearl.position);
      wisps.rotation.z = -t * 2.4;
      pearlHalo.material.opacity = 0.38 + 0.3 * night + Math.sin(t * 3) * 0.08;
      clouds.forEach((c, i) => {
        const a = t * (0.16 + i * 0.03) + i * 2.2;
        c.position.set(Math.cos(a) * (1.7 + i * 0.3), -0.72 - i * 0.14 + Math.sin(t * 0.9 + i * 2) * 0.1, -0.7 + Math.sin(a) * (2.0 + i * 0.2));
        c.rotation.y = Math.sin(t * 0.3 + i) * 0.3;
      });
      comet.update(t, 0.7 + 0.5 * night);
      dust.update(t, 0.55 + 0.6 * night);
    },
  };
  // Lay the body out once so it has a shape before its first frame.
  api.update(0, { moving: true });
  last = null;
  return api;
}
