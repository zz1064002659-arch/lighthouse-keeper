import * as THREE from 'three';
import { makeRobotModel } from '../models/characters.js';
import { DECK, groundAt } from '../world/terrain.js';
import { ROBOT, robotCarry } from '../data.js';
import { angleDamp, mesh, smooth, addOutline } from '../util.js';

// The crate the gleaner empties its basket into: on the grass by the deck's west edge, a few steps from the hall.
export const DEPOT = new THREE.Vector3(DECK.x0 - 1.5, 0, DECK.z0 + 4.6);
const DEPOT_STAND = new THREE.Vector3(DEPOT.x - 0.1, 0, DEPOT.z + 1.15);
const REST = new THREE.Vector3(DEPOT.x - 0.9, 0, DEPOT.z + 1.9);
const BODY_R = 0.38;

function makeDepot() {
  const g = new THREE.Group();
  const wood = smooth('#b98d5e', { roughness: 0.85 });
  const dark = smooth('#6e4a2c', { roughness: 0.85 });
  mesh(new THREE.BoxGeometry(1.14, 0.08, 0.84), dark, 0, 0.07, 0, g);
  for (const s of [-1, 1]) {
    mesh(new THREE.BoxGeometry(1.14, 0.5, 0.06), wood, 0, 0.34, s * 0.39, g);
    mesh(new THREE.BoxGeometry(0.06, 0.5, 0.84), wood, s * 0.54, 0.34, 0, g);
    mesh(new THREE.BoxGeometry(1.22, 0.07, 0.1), dark, 0, 0.59, s * 0.39, g);
    mesh(new THREE.BoxGeometry(0.1, 0.07, 0.9), dark, s * 0.54, 0.59, 0, g);
  }
  // The workshop's orange tag, same colour as the robot's trim.
  mesh(new THREE.BoxGeometry(0.34, 0.22, 0.02), smooth('#e9813f'), 0, 0.33, 0.43, g).userData.noOutline = true;
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  addOutline(g, 0.014);
  return g;
}

// ---- getting about ----
// Does the walk from a to b cross the rectangle r? (Liang-Barsky.)
function crosses(a, b, r) {
  let t0 = 0;
  let t1 = 1;
  const clip = (p, q) => {
    if (Math.abs(p) < 1e-9) return q > 0;
    const t = q / p;
    if (p < 0) {
      if (t > t1) return false;
      if (t > t0) t0 = t;
    } else {
      if (t < t0) return false;
      if (t < t1) t1 = t;
    }
    return true;
  };
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  return clip(-dx, a.x - r.x0) && clip(dx, r.x1 - a.x) && clip(-dz, a.z - r.z0) && clip(dz, r.z1 - a.z) && t1 - t0 > 1e-6;
}

const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// Where to head next on the way to `dest` without cutting across the rectangle: straight there if the
// way is clear, otherwise round whichever corner makes the shorter trip.
export function routeAround(pos, dest, r) {
  if (!r || !crosses(pos, dest, r)) return dest;
  const m = 0.2;
  const C = [
    new THREE.Vector3(r.x0 - m, 0, r.z0 - m), new THREE.Vector3(r.x1 + m, 0, r.z0 - m),
    new THREE.Vector3(r.x1 + m, 0, r.z1 + m), new THREE.Vector3(r.x0 - m, 0, r.z1 + m),
  ];
  let best = null;
  let bd = Infinity;
  for (let i = 0; i < 4; i++) {
    if (crosses(pos, C[i], r)) continue;
    let rest = Infinity;
    if (!crosses(C[i], dest, r)) rest = flat(C[i], dest);
    else {
      for (const j of [(i + 1) % 4, (i + 3) % 4]) {
        if (!crosses(C[j], dest, r)) rest = Math.min(rest, flat(C[i], C[j]) + flat(C[j], dest));
      }
    }
    const d = flat(pos, C[i]) + rest;
    if (d < bd) {
      bd = d;
      best = C[i];
    }
  }
  return best || dest;
}

// Keeps a walker out of round things (trees, the tower, furniture): pushed back to the rim and slid along
// it toward where it was going, so it never stalls nose-first against a trunk.
export function slideOff(pos, dest, obstacles, step, pad = BODY_R) {
  for (const o of obstacles) {
    if (o.r === undefined) continue;
    const dx = pos.x - o.x;
    const dz = pos.z - o.z;
    const lim = o.r + pad;
    const d = Math.hypot(dx, dz);
    if (d >= lim || d < 1e-4) continue;
    // Standing on the thing it was sent to (a find at the foot of a rock): let it through.
    if (Math.hypot(dest.x - o.x, dest.z - o.z) < lim) continue;
    const nx = dx / d;
    const nz = dz / d;
    pos.x = o.x + nx * lim;
    pos.z = o.z + nz * lim;
    const side = (dest.x - pos.x) * -nz + (dest.z - pos.z) * nx >= 0 ? 1 : -1;
    pos.x += -nz * side * step * 0.8;
    pos.z += nx * side * step * 0.8;
  }
}

// The beachcomber. It can only carry what fits in its basket (one find to begin with), so every load
// means a walk back to the crate by the hall. The merchant sells bigger baskets.
export class Robot {
  constructor(game) {
    this.game = game;
    this.m = makeRobotModel();
    this.m.root.visible = false;
    game.scene.add(this.m.root);
    this.depot = makeDepot();
    this.depot.visible = false;
    game.scene.add(this.depot);
    this.pos = REST.clone();
    this.yaw = 0;
    this.t = 0;
    this.target = null;
    this.load = [];
    this.incoming = 0;
    this.unloadT = 0;
  }

  get cap() {
    return robotCarry(this.game.state.robotLv);
  }

  enable() {
    this.m.root.visible = true;
    this.pos.copy(REST);
    this.reset();
  }

  // Drops whatever is in the basket without a word (a new game, a loaded save).
  reset() {
    for (const it of this.load) this.m.root.remove(it.mesh);
    this.load = [];
    this.incoming = 0;
    this.target = null;
    this.unloadT = 0;
  }

  // Called by the tide when a find the robot reached for lands in its basket.
  stow(it) {
    this.incoming = Math.max(0, this.incoming - 1);
    const i = this.load.length;
    this.load.push(it);
    it.mesh.scale.setScalar(0.5);
    it.mesh.position.set((i % 2 ? 0.07 : -0.07) * Math.min(1, i), 0.84 + Math.floor(i / 2) * 0.16, -0.38);
    it.mesh.rotation.set(0, i * 1.3, 0.25);
    this.m.root.add(it.mesh);
    this.game.audio.play('pickup');
  }

  // Night is over (or the day is being rolled forward): whatever is still in the basket counts as delivered.
  flush() {
    for (const it of this.load) {
      this.m.root.remove(it.mesh);
      it.pos = DEPOT.clone().setY(groundAt(DEPOT.x, DEPOT.z) + 0.6);
      this.game.tide.grant(it);
    }
    this.load = [];
    this.incoming = 0;
  }

  // The hall and its deck: the robot goes round, not across the tables.
  noGo() {
    if (!DECK.built) return null;
    let x0 = DECK.x0;
    let x1 = DECK.x0 + DECK.w;
    let z0 = DECK.z0;
    let z1 = DECK.z0 + DECK.d;
    for (const o of this.game.world.shop.obstacles) {
      x0 = Math.min(x0, o.x - o.hw);
      x1 = Math.max(x1, o.x + o.hw);
      z0 = Math.min(z0, o.z - o.hd);
      z1 = Math.max(z1, o.z + o.hd);
    }
    const m = 0.45;
    return { x0: x0 - m, x1: x1 + m, z0: z0 - m, z1: z1 + m };
  }

  update(dt) {
    const g = this.game;
    const st = g.state;
    const owned = !!st.tools.robot;
    this.m.root.visible = owned;
    this.depot.visible = owned;
    if (!owned) return;
    if (!this.depotSet) {
      this.depotSet = true;
      this.depot.position.set(DEPOT.x, groundAt(DEPOT.x, DEPOT.z) - 0.02, DEPOT.z);
      this.depot.rotation.y = 0.12;
    }
    this.t += dt;
    const working = st.phase === 'ebb';
    const held = this.load.length + this.incoming;
    if (working && held < this.cap) {
      if (!this.target || this.target.flying || !g.tide.items.includes(this.target)) this.target = g.tide.nearest(this.pos, 200);
    } else this.target = null;

    // Full, or nothing more to fetch: take the basket home.
    const homeward = this.load.length > 0 && !this.incoming && !this.target;
    const dest = this.target ? this.target.pos : homeward ? DEPOT_STAND : REST;
    const d = new THREE.Vector3(dest.x - this.pos.x, 0, dest.z - this.pos.z);
    const dist = d.length();
    let moving = false;
    if (this.unloadT > 0) {
      // Tipping the basket out into the crate, one find at a time.
      this.unloadT -= dt;
      this.yaw = angleDamp(this.yaw, Math.atan2(DEPOT.x - this.pos.x, DEPOT.z - this.pos.z), 8, dt);
      if (this.unloadT <= 0 && this.load.length) {
        const it = this.load.pop();
        this.m.root.remove(it.mesh);
        it.pos = DEPOT.clone().setY(groundAt(DEPOT.x, DEPOT.z) + 0.7 + this.load.length * 0.25);
        g.tide.grant(it);
        g.fx.puff(it.pos, '#f4e6c8', 4, 0.9, 0.35);
        if (this.load.length) this.unloadT = 0.22;
      }
    } else if (homeward && dist < 0.35) {
      this.unloadT = 0.3;
    } else if (dist > (this.target ? 0.9 : 0.3)) {
      const step = Math.min(dist, ROBOT.speed * dt);
      const via = routeAround(this.pos, dest, this.noGo());
      const v = new THREE.Vector3(via.x - this.pos.x, 0, via.z - this.pos.z);
      const vl = v.length();
      if (vl > 1e-4) {
        this.pos.addScaledVector(v.multiplyScalar(1 / vl), Math.min(vl, step));
        slideOff(this.pos, via, g.staticObstacles, step);
        this.yaw = angleDamp(this.yaw, Math.atan2(v.x, v.z), 7, dt);
        moving = true;
      }
    } else if (this.target) {
      g.tide.pickup(this.target, this);
      this.incoming++;
      this.target = null;
    }
    this.pos.y = groundAt(this.pos.x, this.pos.z);
    this.m.root.position.copy(this.pos);
    this.m.root.position.y += Math.abs(Math.sin(this.t * 10)) * 0.03 * (moving ? 1 : 0);
    this.m.root.rotation.y = this.yaw;
    const blink = this.load.length >= this.cap ? Math.sin(this.t * 9) > 0 : Math.sin(this.t * 4) > 0;
    this.m.tip.material.emissive?.set(blink ? (this.load.length >= this.cap ? '#3ad8ff' : '#ff7a3a') : '#000000');
  }
}
