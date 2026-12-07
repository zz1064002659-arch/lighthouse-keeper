import * as THREE from 'three';
import { makeYokai } from './models/yokai.js';
import { makeBoat, makePlayerModel, makeHumanModel, makeRaiderModel } from './models/characters.js';
import { makeBuilding, makeDish, makeTideItem } from './models/items.js';
import { smooth, lathe, clamp, lerp, smoothstep, angleDamp } from './util.js';
import { groundAt, TIDE_HIGH, DOCK } from './world/terrain.js';

// The opening: how the ring of lighthouses came to be (told on a small stage of its own), what the
// lights brought with them (friendly yokai who trade, and the other kind, who come when the lamp is low),
// then a childhood memory and the keeper's arrival. Everything after the legend is shot on the real island.

const N = 12;
const RING = 21;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (k) => smoothstep(0, 1, k);
// The old causeway that runs from the south beach out to the torii in the sea (see scenery.js):
// s metres along it, `side` metres to its right.
const seaway = (s, side = 0, y = 0) => V(4.2 + 0.185 * s + 0.983 * side, y, 21.5 + 0.983 * s - 0.185 * side);
const backOut = (k) => {
  const x = clamp(k, 0, 1) - 1;
  return 1 + 2.7 * x * x * x + 1.7 * x * x;
};

const SEA_FRAG = `
uniform float uTime; uniform float uGlow; uniform float uRing; uniform float uR; uniform float uDread; uniform vec2 uDreadAt;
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
  float dr = (r - uR) * 2.4;
  float line = exp(-dr * dr);
  col += vec3(1.0, 0.74, 0.36) * line * uRing * (0.42 + 0.16 * sin(ang * 24.0 - uTime * 2.0));
  // Where something hateful is rising, the glow goes out of the water and a red light comes up in its place.
  float dd = length(vP - uDreadAt);
  float pool = uDread * smoothstep(15.0, 3.0, dd);
  col = mix(col, vec3(0.012, 0.002, 0.02), pool * 0.88);
  col += vec3(0.6, 0.05, 0.08) * pool * (0.1 + 0.5 * swirl * n);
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

  const uniforms = { uTime: { value: 0 }, uGlow: { value: 0 }, uRing: { value: 0 }, uR: { value: RING }, uDread: { value: 0 }, uDreadAt: { value: new THREE.Vector2() } };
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
    fragmentShader: 'uniform float uOpacity; varying vec2 vUv; void main(){ gl_FragColor = vec4(1.0, 0.84, 0.56, uOpacity * pow(clamp(vUv.y, 0.0, 1.0), 1.7)); }',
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

  // Two ships that never saw the lights: one gets seen home, the other does not come back.
  const stray = makeBoat();
  const doomed = makeBoat();
  for (const s of [stray, doomed]) {
    s.scale.setScalar(0.5);
    s.visible = false;
    scene.add(s);
  }

  // The one that hates ships: a sea-bonze, a black dome of a head as tall as a mast, two burning
  // eyes, and arms that come up round a hull from below. Its front is +z.
  const hide = new THREE.MeshStandardMaterial({ color: '#0b0f2c', roughness: 0.45, emissive: '#121a52', emissiveIntensity: 0.55 });
  const umi = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(4.2, 40, 28), hide);
  head.scale.set(1, 1.12, 1);
  umi.add(head);
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#ff5a3a', emissive: '#ff3a1c', emissiveIntensity: 0 });
  const eyeGlows = [];
  for (const sgn of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), eyeMat);
    eye.position.set(sgn * 1.45, 1.5, 3.6);
    eye.scale.set(1, 0.48, 0.35);
    eye.rotation.z = sgn * 0.4;
    umi.add(eye);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff4326', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    gl.position.set(sgn * 1.5, 1.5, 4.0);
    gl.scale.setScalar(2.6);
    umi.add(gl);
    eyeGlows.push(gl);
  }
  umi.visible = false;
  scene.add(umi);
  const armCurve = new THREE.CatmullRomCurve3([V(0, -2, 0), V(0.15, 1.2, 0), V(0.7, 3.1, 0), V(1.9, 4.2, 0), V(3.0, 3.9, 0), V(3.5, 3.0, 0)]);
  const TS = 28;
  const RS = 10;
  const armGeo = new THREE.TubeGeometry(armCurve, TS, 1, RS, false);
  const ap = armGeo.attributes.position;
  for (let i = 0; i <= TS; i++) {
    const c = armCurve.getPointAt(i / TS);
    const r = lerp(0.6, 0.09, (i / TS) ** 0.8);
    for (let j = 0; j <= RS; j++) {
      const k = i * (RS + 1) + j;
      ap.setXYZ(k, c.x + (ap.getX(k) - c.x) * r, c.y + (ap.getY(k) - c.y) * r, c.z + (ap.getZ(k) - c.z) * r);
    }
  }
  armGeo.computeVertexNormals();
  const arms = [];
  for (let i = 0; i < 5; i++) {
    const arm = new THREE.Mesh(armGeo, hide);
    arm.visible = false;
    scene.add(arm);
    arms.push(arm);
  }
  // What is left on the surface afterwards.
  const wreckRings = [0, 1].map(() => {
    const r = new THREE.Mesh(rippleGeo, new THREE.MeshBasicMaterial({ color: '#bff6ee', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(r);
    return r;
  });

  return { scene, camera, uniforms, islands, yokai, ship, stray, doomed, umi, eyeMat, eyeGlows, arms, wreckRings };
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
    this.buildMarket();
    // The cast (a couple of thousand meshes) only stands in the scene while the film runs: see setStage.
    this.actors.visible = false;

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
        // Seen from the seaward side: the lost ship with the glowing sea behind it, then the same ship
        // coming back out between the lights with the white whale at its shoulder.
        stage: 'legend', dur: 13.5, fov: 34, lines: ['可总有些运气不好的船，没看见灯光，一头闯了进来。', '运气好的，会遇上对人类友善的大妖——它护着船，一路把人送出这片海。'],
        cam: (k) => {
          const s = L.stray.position;
          const d = V(Math.cos(this.strayA), 0, Math.sin(this.strayA));
          const side = V(-d.z, 0, d.x);
          const w = L.yokai[0].m.root.position;
          return [
            // Outside the ring throughout, on the line of the gap the ship will leave by.
            d.clone().multiplyScalar(lerp(34, 46, ease(clamp((k - 0.5) / 0.5, 0, 1)))).addScaledVector(side, -7.5).setY(lerp(7.6, 5.0, ease(k))),
            s.clone().lerp(w, 0.4 * ease(clamp(k / 0.4, 0, 1))).setY(1.3),
          ];
        },
      },
      {
        // Low behind the other ship, so that what comes up out of the water comes up over it.
        stage: 'legend', dur: 13.5, fov: 31, lines: ['运气不好的，碰上的是讨厌人类的那一些……', '船沉进了海底，再也没有回去。它们，也成了传说的一部分。'],
        cam: (k) => {
          const d = V(Math.cos(this.doomA), 0, Math.sin(this.doomA));
          const side = V(-d.z, 0, d.x);
          return [
            d.clone().multiplyScalar(lerp(30, 27, ease(k))).addScaledVector(side, lerp(-2.4, -1.2, k)).setY(lerp(3.0, 5.0, ease(k))),
            d.clone().multiplyScalar(7.5).setY(lerp(3.3, 1.0, smoothstep(0.55, 1, k))),
          ];
        },
      },
      {
        // Following the curious ones in from the open sea: under the torii, toward the lit tower.
        stage: 'trade', id: 'approach', dur: 7.6, lines: ['不过，灯光也引来了好奇的妖怪。对人类友善的它们，会主动游到灯塔下面来。'],
        cam: (k) => [seaway(lerp(34, 29.5, ease(k)), 0.9, lerp(2.3, 3.0, k)), V(-1.5, 5.0, 2)],
      },
      {
        stage: 'trade', id: 'market', dur: 12, lines: ['有的带着海里的宝贝，来换一些陆地上才有的东西。', '有的只是想尝一尝——人类用火做出来的饭，到底是什么味道。'],
        cam: (k) => {
          const e = ease(k);
          // Over the stall-keepers' shoulders, looking out to sea: the customers' faces are the picture.
          // Starts on the pedlar's side (treasure for goods) and drifts over to the supper tables.
          return [V(lerp(2.6, 0.2, e), lerp(4.5, 4.2, e), lerp(-4.0, -3.4, e)), V(lerp(2.5, 0.0, e), 1.15, 3.6)];
        },
      },
      {
        // Up the beach behind the raiders, then in over the stall as they help themselves.
        stage: 'raid', dur: 12.6, lines: ['但并不是所有妖怪，都这么友善。', '夜里灯一暗，不怀好意的家伙就会摸上岸——偷走看上的东西，甚至拆掉人类的房子……'],
        cam: (k) => {
          const e = ease(clamp((k * 12.6) / 7.2, 0, 1));
          return [V(lerp(2.9, 2.5, e), lerp(1.7, 3.3, e), lerp(27.5, 10.6, e)), V(lerp(2.6, 1.7, e), lerp(1.0, 1.1, e), lerp(16, 2.6, e))];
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
    this.strayA = 3.403;
    this.doomA = 2.356;
  }

  // A small market under the tower, as it was in the old days: two tables of cooked food, a table of
  // goods from the mainland, the keeper of the time, a pedlar, and the yokai who came to trade.
  // The same stall is what the shrimp soldiers and the crab general take apart in the next shot.
  buildMarket() {
    const put = (obj, x, z, y = 0, rot = 0, parent = this.stall) => {
      obj.position.set(x, groundAt(x, z) + y, z);
      obj.rotation.set(0, rot, 0);
      obj.userData.home = { p: obj.position.clone(), r: rot };
      parent.add(obj);
      return obj;
    };
    this.stall = new THREE.Group();
    this.tables = [put(makeBuilding('table'), -1.2, 2.2), put(makeBuilding('table'), 0.9, 2.25), put(makeBuilding('table'), 3.2, 2.4)];
    this.posts = [put(makeBuilding('lanternPost'), -2.7, 1.3), put(makeBuilding('lanternPost'), 4.8, 1.5)];
    this.dishes = [put(makeDish('skewer'), -1.2, 2.1, 0.46), put(makeDish('soup'), 0.9, 2.15, 0.46)];
    this.crate = put(makeTideItem('crate'), -2.45, 2.35, 0, 0.5);
    this.crate.scale.setScalar(1.3);
    this.goods = [put(makeTideItem('wood'), 3.0, 2.3, 0.47, 0.5), put(makeTideItem('iron'), 3.42, 2.42, 0.47, 1.3)];

    this.traders = new THREE.Group();
    this.elder = makePlayerModel();
    this.elder.lantern.remove(this.elder.light);
    this.elder.root.scale.setScalar(1.06);
    // Both stand at the ends of their tables, side-on, so nothing on the tables is hidden behind them.
    put(this.elder.root, -0.15, 2.1, 0, 1.25, this.traders);
    this.pedlar = makeHumanModel('#5b6f8a');
    put(this.pedlar.root, 4.4, 2.65, 0, -1.35, this.traders);
    // spot: where it stands at the stall; look: what it faces;
    // sea: its place in the shoal swimming in along the causeway, as [metres behind the leader, metres to the side].
    this.patrons = [
      { id: 'jelly', spot: [-1.2, 3.1], look: [-1.2, 2.2], sea: [0, -1.2], eat: true },
      { id: 'puffer', spot: [0.9, 3.15], look: [0.9, 2.2], sea: [1.9, 0.4], eat: true },
      { id: 'octo', spot: [2.7, 3.45], look: [3.2, 2.4], sea: [0.7, 1.35] },
      { id: 'seahorse', spot: [3.85, 3.8], look: [4.4, 2.65], sea: [3.4, -0.5] },
      { id: 'angler', spot: [-3.3, 3.9], look: [-1.2, 2.2], sea: [4.7, 1.0], from: [-5.6, 7.4] },
      { id: 'seabunny', spot: [1.85, 4.4], look: [0.9, 2.2], sea: [5.9, -1.1], from: [2.4, 9.5] },
    ].map((d) => {
      const m = makeYokai(d.id);
      m.root.scale.setScalar(1.1);
      this.traders.add(m.root);
      return { ...d, m };
    });
    this.pearl = makeTideItem('snail', 2);
    this.pearl.scale.setScalar(1.25);
    if (this.pearl.userData.beam) this.pearl.userData.beam.visible = false;
    this.gift = makeTideItem('gift');
    this.traders.add(this.pearl, this.gift);

    // The raiders run a line from the water's edge to something worth taking, and back again with it.
    const loot = (obj, s) => {
      obj.scale.setScalar(s);
      obj.visible = false;
      return obj;
    };
    this.raidGroup = new THREE.Group();
    this.raiders = [
      { kind: 'shrimp', from: [1.0, 21.5], to: [-1.2, 3.1], delay: 0, loot: loot(makeBuilding('table'), 0.5) },
      { kind: 'shrimp', from: [3.0, 23.0], to: [0.9, 3.15], delay: 0.5, loot: loot(makeDish('soup'), 1.3) },
      { kind: 'shrimp', from: [-0.6, 21.0], to: [-2.45, 3.3], delay: 0.25, loot: loot(makeTideItem('crate'), 0.95) },
      { kind: 'crab', from: [3.4, 24.5], to: [3.2, 3.45], delay: 0.8 },
    ].map((d) => {
      const m = makeRaiderModel(d.kind);
      if (d.loot) m.carry.add(d.loot);
      this.raidGroup.add(m.root);
      return { ...d, m };
    });
    this.actors.add(this.stall, this.traders, this.raidGroup);
  }

  // Puts the stall back together (the intro can be played more than once).
  resetMarket() {
    for (const o of [...this.tables, ...this.posts, ...this.dishes, ...this.goods, this.crate]) {
      o.visible = true;
      o.position.copy(o.userData.home.p);
      o.rotation.set(0, o.userData.home.r, 0);
    }
    for (const r of this.raiders) if (r.loot) r.loot.visible = false;
    this.beat = {};
    this.kick = 0;
    this.heartT = 1.2;
  }

  start(onDone) {
    const g = this.game;
    this.build();
    this.onDone = onDone;
    this.active = true;
    this.time = 0;
    this.stage = null;
    this.ending = 0;
    this.beat = {};
    this.whaleYaw = null;
    g.ui.cine(true);
    g.ui.setWaypoint(null);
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
    if (island && !this.actors.parent) g.scene.add(this.actors);
    const mem = stage === 'memory';
    const trade = stage === 'trade';
    const raid = stage === 'raid';
    const now = stage === 'arrival';
    this.kid.root.visible = mem;
    this.whale.root.visible = mem;
    this.friends.forEach((f) => (f.root.visible = mem));
    this.stall.visible = trade || raid;
    this.traders.visible = trade;
    this.raidGroup.visible = raid;
    if (trade || raid) this.resetMarket();
    this.boat.visible = now;
    g.player.m.root.visible = now;
    g.world.stash.group.visible = now;
    g.stove.m.root.visible = now;
    // In the old days the tower was kept painted and lit; by the time the keeper comes back it is a ruin.
    if (island) g.world.lighthouse.setLevel(now ? g.state.lhLevel : 2);
    g.lhFlare = trade ? 0.9 : mem ? 0.6 : 0;
    g.lhForce = trade || mem ? 1 : raid ? 0.06 : null;
    // The market is a clear forenoon and the raid the dead of night. The memory is a bright summer
    // morning with the sun behind the camera; the arrival is a grey-pink dawn.
    g.clockVal = trade ? 0.34 : raid ? 0.925 : mem ? 0.25 : 0.212;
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
    else if (shot.stage === 'trade') this.updateTrade(shot, k, clock, dt);
    else if (shot.stage === 'raid') this.updateRaid(local, clock, dt);
    else if (shot.stage === 'memory') this.updateMemory(clock, dt);
    else this.updateArrival(k, clock);

    const cam = shot.stage === 'legend' ? this.legend.camera : g.camera;
    if (shot.stage === 'legend' && cam.fov !== (shot.fov ?? 42)) {
      cam.fov = shot.fov ?? 42;
      cam.updateProjectionMatrix();
    }
    const [pos, look] = shot.cam(k, clock);
    if (this.kick > 0) {
      this.kick = Math.max(0, this.kick - dt);
      pos.x += (Math.random() - 0.5) * this.kick * 0.7;
      pos.y += (Math.random() - 0.5) * this.kick * 0.7;
    }
    cam.position.copy(pos);
    cam.lookAt(look);
  }

  updateTrade(shot, k, clock, dt) {
    const g = this.game;
    g.waterLevel = TIDE_HIGH;
    const sea = shot.id === 'approach';
    this.elder.root.visible = this.pedlar.root.visible = this.pearl.visible = this.gift.visible = !sea;
    this.patrons.forEach((p, i) => {
      const m = p.m;
      let x;
      let z;
      let y;
      let face;
      let moving = true;
      if (sea) {
        // A loose shoal skimming the swell, in through the torii and on toward the island.
        const at = seaway(lerp(22, 10.5, k) + p.sea[0], p.sea[1] + Math.sin(clock * 0.5 + i * 1.7) * 0.2);
        x = at.x;
        z = at.z;
        y = g.waterLevel + 0.5 + m.hover + Math.sin(clock * 1.6 + i * 1.3) * 0.16;
        face = Math.atan2(-0.185, -0.983) + Math.sin(clock * 0.7 + i) * 0.16;
      } else {
        const a = p.from ? ease(clamp(k / 0.55, 0, 1)) : 1;
        x = p.from ? lerp(p.from[0], p.spot[0], a) : p.spot[0];
        z = p.from ? lerp(p.from[1], p.spot[1], a) : p.spot[1];
        y = groundAt(x, z) + 0.42 + m.hover + Math.sin(clock * 2.1 + i * 1.3) * 0.07;
        face = Math.atan2(p.look[0] - x, p.look[1] - z);
        moving = a < 1;
      }
      m.root.position.set(x, y, z);
      m.root.rotation.y = face;
      m.update(clock + i * 1.3, { eating: !sea && !!p.eat, moving });
    });
    if (sea) return;

    // The keeper of the day ladles out supper; the pedlar weighs up what the octopus has brought.
    const el = this.elder;
    el.body.position.y = Math.sin(clock * 2.2) * 0.012;
    el.armL.rotation.x = -1.15 + Math.sin(clock * 2.6) * 0.28;
    el.armR.rotation.x = -0.35;
    el.headG.rotation.y = Math.sin(clock * 0.8) * 0.3;
    el.root.rotation.y = 1.25 + Math.sin(clock * 0.5) * 0.12;
    this.pedlar.root.rotation.y = -1.35 + Math.sin(clock * 0.7) * 0.08;
    // The pearl-bright shell changes hands half-way through: from the octopus to the goods table.
    const octo = this.patrons[2].m.root.position;
    const give = ease(clamp((k - 0.3) / 0.25, 0, 1));
    const top = this.tables[2].position;
    this.pearl.position.set(
      lerp(octo.x + 0.1, top.x + 0.05, give),
      lerp(octo.y + 0.25, top.y + 0.5, give) + Math.sin(give * Math.PI) * 0.5 + Math.sin(clock * 2.4) * 0.03 * (1 - give),
      lerp(octo.z - 0.5, top.z + 0.12, give),
    );
    this.pearl.rotation.y = clock * 0.9;
    const horse = this.patrons[3].m.root.position;
    this.gift.position.set(horse.x - 0.25, horse.y - 0.25 + Math.sin(clock * 2.1) * 0.04, horse.z - 0.55);
    this.gift.rotation.y = clock * 0.8;
    // Full bellies show.
    this.heartT -= dt;
    if (this.heartT <= 0) {
      this.heartT = 1.5;
      const who = this.patrons[Math.random() < 0.5 ? 0 : 1].m.root.position;
      g.fx.hearts(who.clone().setY(who.y + 0.9), 1);
    }
  }

  updateRaid(t, clock, dt) {
    const g = this.game;
    g.waterLevel = TIDE_HIGH;
    const once = (key, at, fn) => {
      if (t >= at && !this.beat[key]) {
        this.beat[key] = true;
        fn();
      }
    };
    const GRAB = 6.3;
    const FLEE = 8.4;
    this.raiders.forEach((r, i) => {
      const m = r.m;
      const go = ease(clamp((t - r.delay) / 4.7, 0, 1));
      let x = lerp(r.from[0], r.to[0], go);
      let z = lerp(r.from[1], r.to[1], go);
      let face = Math.atan2(r.to[0] - r.from[0], r.to[1] - r.from[1]);
      let run = go < 1 ? 1 : 0;
      let grab = go >= 1;
      if (r.kind === 'crab') {
        // The general has no interest in carrying anything: it shoulders on to the lantern post.
        const on = ease(clamp((t - 7.1) / 0.55, 0, 1));
        x = lerp(x, 4.2, on);
        z = lerp(z, 2.6, on);
        if (on > 0) face = lerp(face, Math.atan2(4.8 - 4.2, 1.5 - 2.6), on);
        if (on > 0 && on < 1) run = 1;
      } else {
        const back = ease(clamp((t - FLEE - i * 0.3) / 3.4, 0, 1));
        if (back > 0) {
          x = lerp(r.to[0], r.from[0], back);
          z = lerp(r.to[1], r.from[1], back);
          face += Math.PI;
          run = 1;
          grab = false;
        }
      }
      m.root.visible = t > r.delay - 0.1;
      m.root.position.set(x, Math.max(groundAt(x, z), g.waterLevel - 0.55), z);
      m.root.rotation.y = face;
      m.pose(clock + i * 0.9, run, grab);
    });

    once('grab', GRAB, () => {
      this.tables[0].visible = this.dishes[0].visible = this.dishes[1].visible = this.crate.visible = false;
      for (const r of this.raiders) if (r.loot) r.loot.visible = true;
      g.audio.play('steal');
      for (const o of [this.tables[0], this.dishes[1], this.crate]) g.fx.puff(o.userData.home.p.clone().setY(o.userData.home.p.y + 0.4), '#f4e6c8', 6, 1.6, 0.5);
    });
    // The goods table goes over under one blow of the big claw.
    const tb = this.tables[2];
    const smash = clamp((t - 6.8) / 0.3, 0, 1);
    tb.rotation.z = smash * 0.62;
    tb.rotation.x = smash * -0.22;
    tb.position.y = tb.userData.home.p.y + Math.sin(smash * Math.PI) * 0.25 - smash * 0.06;
    once('smash', 6.8, () => {
      for (const o of this.goods) o.visible = false;
      g.audio.play('hit');
      this.kick = 0.35;
      const p = tb.userData.home.p;
      g.fx.puff(p.clone().setY(p.y + 0.5), '#e9d6b0', 14, 3.2, 0.7);
      g.fx.sparkle(p.clone().setY(p.y + 0.6), '#ffd27a', 8);
    });
    // Then the lantern post.
    const post = this.posts[1];
    const fall = clamp((t - 7.7) / 0.75, 0, 1) ** 2;
    post.rotation.z = -fall * 1.47;
    once('timber', 8.45, () => {
      g.audio.play('timber');
      this.kick = 0.3;
      const p = post.userData.home.p;
      g.fx.puff(V(p.x + 2.2, p.y + 0.3, p.z), '#e9d6b0', 12, 2.6, 0.7);
    });
    void dt;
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
      // (The beams are turned down for the last shot, which is looked at through them.)
      is.beamMat.uniforms.uOpacity.value = on * 0.34 * (1 - 0.72 * clamp((T - S[7].start) / 1.5, 0, 1));
      is.beam.rotation.y = clock * 0.9 + i * 0.7;
    });
    // The ship that strays in: it noses about, lost, until the white whale comes alongside; then it
    // goes about and the two of them leave together between the lights.
    const u6 = T - S[6].start;
    const k6 = clamp(u6 / S[6].dur, 0, 1);
    const d2 = V(Math.cos(this.strayA), 0, Math.sin(this.strayA));
    const side2 = V(-d2.z, 0, d2.x);
    const about = ease(clamp((k6 - 0.42) / 0.16, 0, 1));
    const r2 = lerp(14, 11.5, ease(clamp(k6 / 0.42, 0, 1))) + ease(clamp((k6 - 0.5) / 0.5, 0, 1)) * 20;
    // (On the way out the ship keeps to one side of the gap and the whale to the other.)
    const strayAt = d2.clone().multiplyScalar(r2).addScaledVector(side2, Math.sin(u6 * 0.7) * 1.2 * (1 - about) - 2.0 * about);
    L.stray.visible = u6 > -0.2 && T < S[7].start;
    L.stray.position.copy(strayAt).setY(0.25 + Math.sin(clock * 1.4 + 1) * 0.08);
    L.stray.rotation.y = Math.atan2(d2.z, -d2.x) + Math.sin(u6 * 0.9) * 0.7 * (1 - about) + about * Math.PI;
    L.stray.rotation.z = Math.sin(clock * 1.2 + 2) * (0.05 + 0.05 * (1 - about));
    const escort = ease(clamp((u6 - 2.4) / 4.4, 0, 1));

    // The other one, and what it meets.
    const u7 = T - S[7].start;
    const d3 = V(Math.cos(this.doomA), 0, Math.sin(this.doomA));
    const grip = ease(clamp((u7 - 4.8) / 1.8, 0, 1));
    const sink = ease(clamp((u7 - 7.0) / 3.6, 0, 1));
    const rock = grip * (1 - sink * 0.5);
    const doomAt = d3.clone().multiplyScalar(lerp(17, 9.5, ease(clamp(u7 / 4.2, 0, 1))));
    L.doomed.visible = u7 >= 0;
    L.doomed.position.copy(doomAt).setY(0.25 + Math.sin(clock * 1.4) * 0.08 * (1 - sink) - sink * 2.45);
    L.doomed.rotation.set(sink * 0.3 + Math.sin(clock * 5.1) * 0.05 * rock, Math.atan2(d3.z, -d3.x), Math.sin(clock * 1.2) * 0.04 + Math.sin(clock * 6.3) * 0.09 * rock + sink * 0.55);
    const rise = ease(clamp((u7 - 2.2) / 3.2, 0, 1)) * (1 - ease(clamp((u7 - 10.0) / 2.6, 0, 1)));
    L.umi.visible = u7 >= 0 && rise > 0.001;
    L.umi.position.copy(d3).multiplyScalar(4.4).setY(-5.7 + rise * 6.7 + Math.sin(clock * 0.9) * 0.12);
    L.umi.rotation.y = Math.atan2(d3.x, d3.z);
    const glare = clamp((u7 - 4.3) / 0.6, 0, 1) * (1 - clamp((u7 - 11.0) / 1.2, 0, 1));
    L.eyeMat.emissiveIntensity = glare * (2.3 + Math.sin(clock * 7) * 0.4);
    for (const e of L.eyeGlows) e.material.opacity = glare * 0.4;
    L.arms.forEach((arm, i) => {
      const ph = (i / 5) * Math.PI * 2 + 0.5;
      const up = ease(clamp((u7 - 4.8 - i * 0.22) / 1.3, 0, 1)) * (1 - ease(clamp((u7 - 8.4 - i * 0.1) / 2.4, 0, 1)));
      arm.visible = u7 >= 0 && up > 0.001;
      arm.position.set(doomAt.x + Math.cos(ph) * 2.9, -6.3 + up * 6.0, doomAt.z + Math.sin(ph) * 2.9);
      // Its curl is its +x: turned in over the deck, and closing.
      arm.rotation.set(0, Math.PI - ph, -0.1 - grip * 0.22 + Math.sin(clock * 2.3 + i * 1.7) * 0.1);
    });
    L.wreckRings.forEach((ring, i) => {
      const ph = (Math.max(0, u7 - 7.2) * 0.35 + i * 0.5) % 1;
      ring.position.set(doomAt.x, 0.05, doomAt.z);
      ring.scale.setScalar(1.2 + ph * 5);
      ring.material.opacity = u7 > 7.2 ? Math.sin(ph * Math.PI) * 0.45 : 0;
    });
    L.uniforms.uDread.value = u7 < 0 ? 0 : ease(clamp((u7 - 1.2) / 3, 0, 1)) * (1 - ease(clamp((u7 - 10.6) / 2.6, 0, 1)));
    L.uniforms.uDreadAt.value.set(d3.x * 7, -d3.z * 7);
    if (u7 >= 6.6 && !this.beat.seize) {
      this.beat.seize = true;
      this.kick = 0.4;
      this.game.audio.play('hit');
    }
    // The little ones know better than to stay and watch.
    const flee = u7 < 0 ? 0 : ease(clamp((u7 - 1.0) / 1.6, 0, 1));

    for (const y of L.yokai) {
      const a = y.ph + clock * y.sp;
      const root = y.m.root;
      const px = root.position.x;
      const pz = root.position.z;
      root.position.set(Math.cos(a) * y.r, y.y + Math.sin(clock * 1.3 + y.ph) * 0.25, Math.sin(a) * y.r);
      root.rotation.y = -a + (y.sp > 0 ? 0 : Math.PI);
      if (y.id === 'whale') {
        if (escort > 0) {
          // Off its round and over to the ship's shoulder; it faces the way it is swimming.
          const at = strayAt.clone().addScaledVector(side2, 3.7).addScaledVector(d2, -0.8).setY(2.0 + Math.sin(clock * 1.3) * 0.2);
          root.position.lerp(at, escort);
          const dx = root.position.x - px;
          const dz = root.position.z - pz;
          if (this.whaleYaw === null) this.whaleYaw = root.rotation.y;
          if (dx * dx + dz * dz > 1e-5 && dx * dx + dz * dz < 4) this.whaleYaw = angleDamp(this.whaleYaw, Math.atan2(dx, dz), 3.2, dt);
          root.rotation.y = this.whaleYaw;
        }
      } else {
        root.scale.setScalar(Math.max(0.001, y.s * (1 - flee)));
      }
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
    L.ship.visible = T > S[5].start - 0.5 && T < S[6].start;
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
    g.scene.remove(this.actors);
    g.player.m.root.visible = true;
    g.player.m.armR.rotation.x = 0;
    g.world.lighthouse.setLevel(g.state.lhLevel);
    this.kick = 0;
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
