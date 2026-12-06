import * as THREE from 'three';
import { makeYokai } from './models/yokai.js';
import { makeBoat, makePlayerModel } from './models/characters.js';
import { smooth, lathe, clamp, lerp, smoothstep } from './util.js';
import { groundAt, TIDE_HIGH, DOCK } from './world/terrain.js';

// The opening: how the ring of lighthouses came to be (told on a small stage of its own),
// then a childhood memory and the keeper's arrival, both shot on the real island.

const N = 12;
const RING = 21;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (k) => smoothstep(0, 1, k);
const backOut = (k) => {
  const x = clamp(k, 0, 1) - 1;
  return 1 + 2.7 * x * x * x + 1.7 * x * x;
};

const SEA_FRAG = `
uniform float uTime; uniform float uGlow; uniform float uRing; uniform float uR;
varying vec2 vP;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main(){
  float r = length(vP);
  float n = noise(vP * 0.16 + uTime * 0.05) * 0.6 + noise(vP * 0.55 - uTime * 0.08) * 0.4;
  vec3 col = vec3(0.005, 0.012, 0.04) + vec3(0.006, 0.016, 0.035) * n;
  // Human-side swell
  col += vec3(0.008, 0.016, 0.03) * smoothstep(0.5, 0.95, noise(vec2(vP.x * 0.07 + uTime * 0.06, vP.y * 0.32)));
  // The yokai sea glows from below
  float inside = smoothstep(uR + 1.5, uR - 6.0, r);
  float ang = atan(vP.y, vP.x);
  vec3 yk = mix(vec3(0.08, 0.5, 0.56), vec3(0.5, 0.26, 0.74), 0.5 + 0.5 * sin(ang * 3.0 + r * 0.22 - uTime * 0.25));
  float swirl = 0.5 + 0.5 * sin(r * 0.85 - uTime * 0.7 + n * 5.0 + ang * 2.0);
  col += yk * inside * uGlow * (0.22 + 0.6 * swirl * n);
  col += vec3(0.8, 1.0, 0.95) * smoothstep(0.86, 0.97, noise(vP * 2.2 + uTime * 0.15)) * inside * uGlow * 0.3;
  // The line of light the lamps draw between them
  float line = exp(-pow((r - uR) * 2.4, 2.0));
  col += vec3(1.0, 0.74, 0.36) * line * uRing * (0.42 + 0.16 * sin(ang * 24.0 - uTime * 2.0));
  col = mix(col, vec3(0.0018, 0.003, 0.0144), smoothstep(50.0, 140.0, r));
  gl_FragColor = vec4(col, 1.0);
}`;

function softTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.4, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function buildLegend() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#060a20');
  scene.fog = new THREE.FogExp2('#060a20', 0.009);
  scene.add(new THREE.HemisphereLight('#a8bcff', '#1c2448', 1.25));
  const moon = new THREE.DirectionalLight('#dfe6ff', 1.6);
  moon.position.set(-24, 40, 18);
  scene.add(moon);
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 600);

  const uniforms = { uTime: { value: 0 }, uGlow: { value: 0 }, uRing: { value: 0 }, uR: { value: RING } };
  const sea = new THREE.Mesh(new THREE.CircleGeometry(170, 96), new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: SEA_FRAG,
  }));
  sea.rotation.x = -Math.PI / 2;
  scene.add(sea);

  // Stars
  const starPos = [];
  for (let i = 0; i < 500; i++) {
    const a = Math.random() * Math.PI * 2;
    const e = 0.08 + Math.random() * 1.2;
    starPos.push(Math.cos(a) * Math.cos(e) * 320, Math.sin(e) * 320, Math.sin(a) * Math.cos(e) * 320);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#dfe8ff', size: 1.5, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8 })));

  // Islands with a lighthouse each
  const sand = smooth('#e6d6a6');
  const grass = smooth('#7fb464');
  const white = smooth('#f6f0e2');
  const red = smooth('#d4452f');
  const dark = smooth('#3b3a42');
  const moundGeo = lathe([[0.001, 0.7], [1.1, 0.6], [2.0, 0.28], [2.6, 0.0], [2.9, -0.9], [0.001, -0.9]], 24);
  const capGeo = new THREE.SphereGeometry(1.25, 18, 10);
  const towerGeo = lathe([[0.001, 0], [0.4, 0], [0.27, 1.8], [0.001, 1.8]], 18);
  const bandGeo = new THREE.CylinderGeometry(0.325, 0.36, 0.5, 18);
  const galleryGeo = new THREE.CylinderGeometry(0.4, 0.34, 0.1, 18);
  const lampGeo = new THREE.SphereGeometry(0.22, 14, 10);
  const roofGeo = new THREE.ConeGeometry(0.34, 0.4, 14);
  const beamGeo = new THREE.ConeGeometry(0.95, 9, 16, 1, true);
  beamGeo.translate(0, -4.5, 0);
  beamGeo.rotateX(-Math.PI / 2);
  const beamShader = {
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uOpacity; varying vec2 vUv; void main(){ gl_FragColor = vec4(1.0, 0.84, 0.56, uOpacity * pow(vUv.y, 1.7)); }',
  };
  const bushGeo = new THREE.SphereGeometry(0.34, 10, 8);
  const bush = smooth('#5c9a52');
  const rippleGeo = new THREE.RingGeometry(0.86, 1, 48);
  rippleGeo.rotateX(-Math.PI / 2);
  const glowTex = softTexture();
  const islands = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * RING, -3.2, Math.sin(a) * RING);
    g.rotation.y = i * 1.7;
    scene.add(g);
    const mound = new THREE.Mesh(moundGeo, sand);
    mound.scale.set(1, 1, 0.82 + (i % 3) * 0.1);
    g.add(mound);
    const cap = new THREE.Mesh(capGeo, grass);
    cap.position.y = 0.42;
    cap.scale.set(1, 0.32, 0.85);
    g.add(cap);
    const lh = new THREE.Group();
    lh.position.y = 0.72;
    lh.scale.setScalar(0.001);
    g.add(lh);
    lh.add(new THREE.Mesh(towerGeo, white));
    const band = new THREE.Mesh(bandGeo, red);
    band.position.y = 0.7;
    lh.add(band);
    const gal = new THREE.Mesh(galleryGeo, dark);
    gal.position.y = 1.84;
    lh.add(gal);
    const lampMat = new THREE.MeshStandardMaterial({ color: '#fff7dc', emissive: '#ffd27a', emissiveIntensity: 0 });
    const lamp = new THREE.Mesh(lampGeo, lampMat);
    lamp.position.y = 2.08;
    lh.add(lamp);
    const roof = new THREE.Mesh(roofGeo, red);
    roof.position.y = 2.48;
    lh.add(roof);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.y = 2.08;
    lh.add(glow);
    const beamMat = new THREE.ShaderMaterial({ ...beamShader, uniforms: { uOpacity: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const beam = new THREE.Group();
    beam.position.y = 2.08;
    lh.add(beam);
    const b1 = new THREE.Mesh(beamGeo, beamMat);
    const b2 = new THREE.Mesh(beamGeo, beamMat);
    b2.rotation.y = Math.PI;
    beam.add(b1, b2);
    for (let j = 0; j < 3; j++) {
      const b = new THREE.Mesh(bushGeo, bush);
      const ba = i * 2.1 + j * 2.2;
      b.position.set(Math.cos(ba) * (0.75 + j * 0.12), 0.72, Math.sin(ba) * (0.6 + j * 0.1));
      b.scale.set(1, 0.7 + (j % 2) * 0.3, 1);
      g.add(b);
    }
    // The splash ring where the island breaks the surface (stays at sea level).
    const ripple = new THREE.Mesh(rippleGeo, new THREE.MeshBasicMaterial({ color: '#bff6ee', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    ripple.position.set(g.position.x, 0.04, g.position.z);
    scene.add(ripple);
    islands.push({ g, lh, lampMat, glow, beam, beamMat, ripple, a });
  }

  // The residents
  const yokai = [
    { id: 'whale', r: 7, y: 2.2, sp: 0.16, ph: 0, s: 1.25 },
    { id: 'dragon', r: 12.5, y: 2.6, sp: -0.14, ph: 2.4, s: 1.0 },
    { id: 'jelly', r: 4, y: 1.5, sp: 0.5, ph: 1.0, s: 2.2 },
    { id: 'puffer', r: 10, y: 1.3, sp: 0.36, ph: 4.0, s: 2.2 },
    { id: 'seahorse', r: 15, y: 1.2, sp: 0.3, ph: 5.2, s: 2.2 },
    { id: 'octo', r: 16, y: 1.2, sp: -0.26, ph: 0.6, s: 2.2 },
    { id: 'angler', r: 9, y: 1.4, sp: -0.4, ph: 3.2, s: 2.2 },
    { id: 'seabunny', r: 13.5, y: 1.2, sp: 0.42, ph: 1.9, s: 2.2 },
  ].map((d) => {
    const m = makeYokai(d.id);
    m.root.scale.setScalar(d.s);
    scene.add(m.root);
    return { ...d, m };
  });

  const ship = makeBoat();
  ship.scale.setScalar(0.5);
  scene.add(ship);

  return { scene, camera, uniforms, islands, yokai, ship };
}

export class Intro {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.time = 0;
    this.legend = null;
    this.fadeEl = null;
  }

  build() {
    if (this.legend) return;
    const g = this.game;
    this.legend = buildLegend();
    // Actors for the two island shots
    this.kid = makePlayerModel();
    this.kid.root.scale.setScalar(0.62);
    this.friends = ['jelly', 'puffer', 'seahorse'].map((id) => {
      const m = makeYokai(id);
      m.root.scale.setScalar(1.05);
      return m;
    });
    this.whale = makeYokai('whale');
    this.boat = makeBoat();
    this.actors = new THREE.Group();
    this.actors.add(this.kid.root, this.whale.root, this.boat, ...this.friends.map((f) => f.root));
    this.actors.visible = false;
    g.scene.add(this.actors);

    const L = this.legend;
    const shots = [
      {
        stage: 'legend', dur: 6.2, lines: ['在世界尽头的外海，有一片不属于人类的海。'],
        cam: (k) => [V(0, lerp(46, 34, ease(k)), lerp(60, 47, ease(k))), V(0, 0, 3)],
      },
      {
        stage: 'legend', dur: 6.4, lines: ['那里住着妖怪——有的比船还大，有的比贝壳还小。'],
        cam: (k, T) => {
          const w = L.yokai[0].m.root.position;
          const a = T * 0.16 + 1.9 + k * 0.5;
          return [V(w.x + Math.cos(a) * 11, 4.2 + k * 1.2, w.z + Math.sin(a) * 11), V(w.x * 0.8, 2.0, w.z * 0.8)];
        },
      },
      {
        stage: 'legend', dur: 12.5, lines: ['很久以前，为了不再互相惊扰，人与妖怪立下了一个约定。', '妖怪们沿着自家海域的边界，从海底托起了一座座小岛。'],
        cam: (k) => {
          const a = 0.5 + ease(k) * 0.75;
          return [V(Math.cos(a) * 41, lerp(7.5, 12, k), Math.sin(a) * 41), V(Math.cos(a + 0.5) * 12, 0.5, Math.sin(a + 0.5) * 12)];
        },
      },
      {
        stage: 'legend', dur: 6.6, lines: ['人类则在每一座岛上，建起一座灯塔。'],
        cam: (k) => [V(lerp(29.5, 28, k), lerp(2.6, 3.8, k), lerp(6.5, 8.5, k)), V(RING, 2.3, 0)],
      },
      {
        stage: 'legend', dur: 7.2, lines: ['灯塔连成一圈，圈住的，就是妖怪的海。'],
        cam: (k) => [V(0, lerp(40, 62, ease(k)), lerp(36, 30, ease(k))), V(0, 0, 1)],
      },
      {
        stage: 'legend', dur: 12, lines: ['从那以后，出海的人都记得一句话——', '看见灯塔，就该掉头了。再往前，是妖怪的家。'],
        cam: () => {
          const s = L.ship.position;
          const d = V(Math.cos(this.shipA), 0, Math.sin(this.shipA));
          const side = V(-d.z, 0, d.x);
          return [s.clone().addScaledVector(d, 13).addScaledVector(side, -5.5).setY(5.4), s.clone().addScaledVector(d, -9).setY(0.2)];
        },
      },
      {
        stage: 'memory', dur: 12.5, lines: ['我的家族，世世代代守着其中的一座。', '小时候，我在这座岛上住过一个夏天。我见过世人没见过的妖怪，还和其中几只成了朋友。'],
        // Starts on the lit lamp, then tilts down to the child and the yokai playing below it.
        cam: (k) => {
          const e = ease(k);
          const tilt = ease(clamp((k - 0.2) / 0.5, 0, 1));
          return [V(lerp(5.5, 3.8, e), lerp(2.7, 3.1, e), lerp(22.5, 17.6, e)), V(lerp(-6.2, 0.2, tilt), lerp(9.6, 2.2, tilt), lerp(0, 9.6, tilt))];
        },
      },
      {
        stage: 'arrival', dur: 11, lines: ['后来，守塔的家人一个个离开了。灯，也跟着熄了。', '现在，轮到我了。'],
        cam: () => {
          const b = this.boat.position;
          return [V(b.x + 5.5, 5.6, b.z + 14.5), V(lerp(b.x, -6, 0.3), 2.4, lerp(b.z, -2, 0.3))];
        },
      },
    ];
    let t = 0;
    this.marks = [];
    for (const s of shots) {
      s.start = t;
      const each = s.dur / s.lines.length;
      s.lines.forEach((text, i) => this.marks.push({ t: t + i * each, text, shot: s }));
      t += s.dur;
    }
    this.shots = shots;
    this.total = t;
    this.shipA = 0.262;
  }

  start(onDone) {
    const g = this.game;
    this.build();
    this.onDone = onDone;
    this.active = true;
    this.time = 0;
    this.stage = null;
    this.ending = 0;
    g.ui.cine(true);
    if (!this.fadeEl) {
      this.fadeEl = document.createElement('div');
      this.fadeEl.className = 'cine-fade';
      g.ui.$('cine').prepend(this.fadeEl);
    }
    this.saved = { fov: g.camera.fov };
  }

  // Click / space: on to the next line.
  next() {
    if (!this.active || this.ending) return;
    const m = this.marks.find((x) => x.t > this.time + 0.05);
    if (m) this.time = m.t;
    else this.ending = 0.001;
  }

  skip() {
    if (this.active && !this.ending) this.ending = 0.001;
  }

  setStage(stage) {
    if (this.stage === stage) return;
    this.stage = stage;
    const g = this.game;
    const app = document.getElementById('app');
    app.classList.toggle('memory', stage === 'memory');
    app.classList.toggle('legend', stage === 'legend');
    const island = stage !== 'legend';
    g.renderPass.scene = island ? g.scene : this.legend.scene;
    g.renderPass.camera = island ? g.camera : this.legend.camera;
    this.actors.visible = island;
    const mem = stage === 'memory';
    this.kid.root.visible = mem;
    this.whale.root.visible = mem;
    this.friends.forEach((f) => (f.root.visible = mem));
    this.boat.visible = stage === 'arrival';
    g.player.m.root.visible = stage === 'arrival';
    g.world.stash.group.visible = !mem;
    g.stove.m.root.visible = !mem;
    g.lhFlare = mem ? 0.6 : 0;
    g.lhForce = mem ? 1 : null;
    // The memory is a bright summer morning with the sun behind the camera; the arrival is a grey-pink dawn.
    g.clockVal = mem ? 0.25 : 0.212;
    g.camera.fov = mem ? 46 : this.saved.fov;
    g.camera.updateProjectionMatrix();
  }

  resize() {
    if (!this.legend) return;
    this.legend.camera.aspect = window.innerWidth / window.innerHeight;
    this.legend.camera.updateProjectionMatrix();
  }

  update(dt, clock) {
    if (!this.active) return;
    const g = this.game;
    if (this.ending) {
      this.ending += dt;
      this.fadeEl.style.opacity = clamp(this.ending / 0.9, 0, 1);
      if (this.ending > 1.1) return this.finish();
    } else {
      this.time += dt;
      if (this.time >= this.total - 1.0) this.ending = 0.001;
    }
    const T = Math.min(this.time, this.total - 0.01);
    let shot = this.shots[0];
    for (const s of this.shots) if (s.start <= T) shot = s;
    const local = T - shot.start;
    const k = clamp(local / shot.dur, 0, 1);
    this.setStage(shot.stage);
    let line = '';
    for (const m of this.marks) if (m.t <= T) line = m.text;
    g.ui.subtitle(line);
    if (!this.ending) {
      // Dip to black across cuts between stages.
      const next = this.shots[this.shots.indexOf(shot) + 1];
      const prev = this.shots[this.shots.indexOf(shot) - 1];
      let f = 0;
      if (next && next.stage !== shot.stage) f = Math.max(f, clamp((local - (shot.dur - 0.6)) / 0.6, 0, 1));
      if (!prev || prev.stage !== shot.stage) f = Math.max(f, 1 - clamp(local / 0.8, 0, 1));
      this.fadeEl.style.opacity = f;
    }

    if (shot.stage === 'legend') this.updateLegend(T, clock, dt);
    else if (shot.stage === 'memory') this.updateMemory(clock, dt);
    else this.updateArrival(k, clock);

    const cam = shot.stage === 'legend' ? this.legend.camera : g.camera;
    const [pos, look] = shot.cam(k, clock);
    cam.position.copy(pos);
    cam.lookAt(look);
  }

  updateLegend(T, clock, dt) {
    const L = this.legend;
    const S = this.shots;
    L.uniforms.uTime.value = clock;
    L.uniforms.uGlow.value = clamp(T / 2.5, 0, 1);
    const rise0 = S[2].start + 6.4;
    const build0 = S[3].start + 0.5;
    const light0 = S[4].start + 0.7;
    L.uniforms.uRing.value = clamp((T - light0 - 1.2) / 3.5, 0, 1);
    L.islands.forEach((is, i) => {
      // Islands surface one after another, going round the ring.
      const up = clamp((T - rise0 - i * 0.36) / 1.5, 0, 1);
      is.g.position.y = -3.2 + 3.2 * backOut(up) + Math.sin(clock * 0.8 + i) * 0.03;
      const rp = clamp((T - rise0 - i * 0.36 - 0.25) / 2.2, 0, 1);
      is.ripple.scale.setScalar(2.4 + rp * 5);
      is.ripple.material.opacity = Math.sin(rp * Math.PI) * 0.5;
      // The island nearest the camera gets its lighthouse first.
      const b = clamp((T - build0 - i * 0.28) / 0.7, 0, 1);
      is.lh.scale.setScalar(Math.max(0.001, backOut(b) * 1.45));
      const on = clamp((T - light0 - i * 0.26) / 0.5, 0, 1);
      is.lampMat.emissiveIntensity = on * 4.5;
      is.glow.material.opacity = on * 0.7;
      is.glow.scale.setScalar(0.5 + on * 2.3 + Math.sin(clock * 3 + i) * 0.15);
      is.beamMat.uniforms.uOpacity.value = on * 0.34;
      is.beam.rotation.y = clock * 0.9 + i * 0.7;
    });
    for (const y of L.yokai) {
      const a = y.ph + clock * y.sp;
      y.m.root.position.set(Math.cos(a) * y.r, y.y + Math.sin(clock * 1.3 + y.ph) * 0.25, Math.sin(a) * y.r);
      y.m.root.rotation.y = -a + (y.sp > 0 ? 0 : Math.PI);
      y.m.update(clock + y.ph, { eating: false, moving: true });
    }
    // The ship that learns the rule: in toward the lights, then about and away.
    const sk = clamp((T - S[5].start) / S[5].dur, 0, 1);
    const a = this.shipA;
    const d = V(Math.cos(a), 0, Math.sin(a));
    const side = V(-d.z, 0, d.x);
    let r;
    let lat = 0;
    let turn = 0;
    if (sk < 0.5) r = lerp(52, 30, ease(sk / 0.5));
    else if (sk < 0.72) {
      const u = (sk - 0.5) / 0.22;
      r = 30 - Math.sin(u * Math.PI) * 1.6;
      lat = (1 - Math.cos(u * Math.PI)) * 2.2;
      turn = u * Math.PI;
    } else {
      r = lerp(30, 50, ease((sk - 0.72) / 0.28));
      lat = 4.4;
      turn = Math.PI;
    }
    L.ship.visible = T > S[5].start - 0.5;
    L.ship.position.copy(d).multiplyScalar(r).addScaledVector(side, lat).setY(0.25 + Math.sin(clock * 1.4) * 0.08);
    // Bow is +x in the model; start by pointing it at the centre.
    L.ship.rotation.y = Math.atan2(d.z, -d.x) + turn;
    L.ship.rotation.z = Math.sin(clock * 1.2) * 0.04 + Math.sin(turn) * -0.12;
    void dt;
  }

  updateMemory(clock, dt) {
    const g = this.game;
    g.waterLevel = TIDE_HIGH;
    const c = V(0.4, 0, 9.8);
    const a = clock * 1.25;
    const kid = this.kid;
    const x = c.x + Math.cos(a) * 2.3;
    const z = c.z + Math.sin(a) * 1.7;
    kid.root.position.set(x, groundAt(x, z) + Math.abs(Math.sin(clock * 9)) * 0.07, z);
    kid.root.rotation.y = Math.atan2(-Math.sin(a) * 2.3, Math.cos(a) * 1.7);
    kid.lantern.visible = false;
    const s = Math.sin(clock * 11);
    kid.legL.rotation.x = s * 0.9;
    kid.legR.rotation.x = -s * 0.9;
    kid.armL.rotation.x = -s * 0.8;
    kid.armR.rotation.x = -2.4;
    kid.armR.rotation.z = -0.5 + Math.sin(clock * 6) * 0.3;
    this.friends.forEach((f, i) => {
      const b = a - 0.75 - i * 0.7;
      const rr = 1 + Math.sin(clock * 0.9 + i * 2) * 0.12;
      const fx = c.x + Math.cos(b) * 2.3 * rr;
      const fz = c.z + Math.sin(b) * 1.7 * rr;
      f.root.position.set(fx, groundAt(fx, fz) + 0.75 + f.hover + Math.sin(clock * 3 + i * 2) * 0.18, fz);
      f.root.rotation.y = Math.atan2(-Math.sin(b) * 2.3, Math.cos(b) * 1.7);
      f.update(clock + i, { eating: false, moving: true });
    });
    this.whale.root.position.set(5.4, 5.0 + Math.sin(clock * 0.9) * 0.3, 3.6);
    this.whale.root.rotation.y = -0.35 + Math.sin(clock * 0.5) * 0.15;
    this.whale.update(clock, { eating: false, moving: false });
    void dt;
  }

  updateArrival(k, clock) {
    const g = this.game;
    g.waterLevel = TIDE_HIGH;
    const e = 1 - (1 - k) ** 2.2;
    // Ends where the merchant's boat ties up, so the hand-over to the game is seamless.
    const from = V(60, 0, 22);
    const to = V(DOCK.x1 - 3.2, 0, DOCK.z + 3.0);
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const p = from.clone().lerp(to, e);
    const b = this.boat;
    b.position.set(p.x, g.waterLevel + 0.35 + Math.sin(clock * 1.3) * 0.08, p.z);
    // The bow is the model's +x.
    b.rotation.set(0, lerp(Math.atan2(-dz, dx), Math.PI, smoothstep(0.7, 1, k)), Math.sin(clock * 1.1) * 0.03);
    b.updateMatrixWorld(true);
    const pm = g.player.m;
    pm.root.position.copy(b.localToWorld(V(3.55, 0.66, 0)));
    pm.root.rotation.set(0, Math.atan2(dx, dz), 0);
    pm.armR.rotation.x = -0.9;
    pm.scarfTail.rotation.x = -0.9 + Math.sin(clock * 5) * 0.15;
  }

  finish() {
    const g = this.game;
    this.active = false;
    this.setStage('arrival');
    this.stage = null;
    this.actors.visible = false;
    g.player.m.root.visible = true;
    g.player.m.armR.rotation.x = 0;
    g.lhFlare = 0;
    g.lhForce = null;
    g.camera.fov = this.saved.fov;
    g.camera.updateProjectionMatrix();
    g.renderPass.scene = g.scene;
    g.renderPass.camera = g.camera;
    document.getElementById('app').classList.remove('memory', 'legend');
    g.ui.cine(false);
    this.fadeEl.style.opacity = 0;
    const done = this.onDone;
    this.onDone = null;
    done?.();
  }
}
