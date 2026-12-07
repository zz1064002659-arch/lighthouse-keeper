import * as THREE from 'three';
import { makePlayerModel, makeStoveModel } from '../models/characters.js';
import { groundAt, onDock, TIDES } from '../world/terrain.js';
import { damp, angleDamp, clamp } from '../util.js';

// A hop of about 1.2 m: enough to clear a railing (0.84 m to the top of its posts) with room to spare.
const JUMP = { speed: 7, gravity: 20, clear: 0.7 };
// The sea never holds her: she wades, and past chest height she floats and paddles. The only wall is
// where the lowest spring ebb would put the waterline, so a rising tide can never close around her.
const SEA = { edge: TIDES.spring.low - 0.4, wade: 0.25, float: 0.95, slow: 0.55 };

export class Player {
  constructor(game) {
    this.game = game;
    this.m = makePlayerModel();
    this.blinkT = 0;
    game.scene.add(this.m.root);
    this.pos = new THREE.Vector3(2, 0, 8.5);
    this.pos.y = groundAt(this.pos.x, this.pos.z);
    this.facing = Math.PI;
    this.speed = 0;
    this.walkT = 0;
    this.swingT = 0;
    this.cooldown = 0;
    // A hop: height above the ground she is standing on (pos.y stays the ground's, so nothing that
    // reads her position notices), and how fast that is changing.
    this.jumpY = 0;
    this.vy = 0;
    this.air = false;
    this.landT = 0;
  }

  forward() {
    return new THREE.Vector3(Math.sin(this.facing), 0, Math.cos(this.facing));
  }

  blocked(x, z) {
    const g = this.game;
    if (Math.hypot(x, z) > 60) return true;
    if (groundAt(x, z) < SEA.edge && !onDock(x, z)) return true;
    const hits = (o, px, pz) => (o.r ? Math.hypot(px - o.x, pz - o.z) < o.r : Math.abs(px - o.x) < o.hw && Math.abs(pz - o.z) < o.hd);
    // High enough in a hop, railings and other low furniture pass underneath.
    const over = this.jumpY > JUMP.clear;
    for (const o of g.obstacles()) {
      if (o.low && over) continue;
      // Whatever she is already standing in (she came down on it, or it was put down on her) does not
      // hold her there: she can always walk out.
      if (hits(o, x, z) && !hits(o, this.pos.x, this.pos.z)) return true;
    }
    return false;
  }

  // How much water stands over the ground at her feet (0 on dry land).
  depth() {
    return Math.max(0, this.game.waterLevel - groundAt(this.pos.x, this.pos.z));
  }

  // Off the ground. False when she already is, or when she is in too deep to push off.
  jump() {
    if (this.air || this.depth() > 0.5) return false;
    this.air = true;
    this.vy = JUMP.speed;
    return true;
  }

  // A swing of the lantern, or of the hatchet when she is at a tree.
  attack(chop = false) {
    if (this.cooldown > 0) return false;
    this.cooldown = chop ? 0.42 : this.game.params.hitCooldown;
    this.swingT = 0.35;
    this.chopping = chop;
    this.axeT = chop ? 0.9 : 0;
    return true;
  }

  update(dt, input, camYaw, canMove) {
    const k = input.keys;
    let mx = 0;
    let mz = 0;
    if (canMove) {
      if (k.KeyW || k.ArrowUp) mz += 1;
      if (k.KeyS || k.ArrowDown) mz -= 1;
      if (k.KeyA || k.ArrowLeft) mx -= 1;
      if (k.KeyD || k.ArrowRight) mx += 1;
    }
    const fwd = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const right = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));
    const dir = fwd.multiplyScalar(mz).add(right.multiplyScalar(mx));
    const moving = dir.lengthSq() > 0.01;
    const run = k.ShiftLeft || k.ShiftRight;
    const depth = this.depth();
    // 0 on dry sand, 1 once the water is up to her chest and she is afloat.
    const wet = clamp((depth - SEA.wade) / (SEA.float - SEA.wade), 0, 1);
    const target = moving ? (run ? 7.2 : 4.6) * (1 - wet * (1 - SEA.slow)) : 0;
    this.speed = damp(this.speed, target, 12, dt);
    if (moving) {
      dir.normalize();
      this.facing = angleDamp(this.facing, Math.atan2(dir.x, dir.z), 14, dt);
      this.moveDir = dir;
    }
    if (this.speed > 0.05 && this.moveDir) {
      const step = this.moveDir.clone().multiplyScalar(this.speed * dt);
      const nx = this.pos.x + step.x;
      const nz = this.pos.z + step.z;
      if (!this.blocked(nx, nz)) {
        this.pos.x = nx;
        this.pos.z = nz;
      } else if (!this.blocked(nx, this.pos.z)) {
        this.pos.x = nx;
      } else if (!this.blocked(this.pos.x, nz)) {
        this.pos.z = nz;
      }
    }
    const g = this.game;
    const gy = groundAt(this.pos.x, this.pos.z);
    // Out of her depth she floats, shoulders out of the water, bobbing with it.
    const afloat = g.waterLevel - gy > SEA.float;
    const bob = afloat ? Math.sin(g.t * 2.4) * 0.04 : 0;
    this.pos.y = damp(this.pos.y, Math.max(gy, g.waterLevel - SEA.float + bob), afloat ? 8 : 20, dt);
    // Rings on the water where she pushes through it.
    this.wakeT = Math.max(0, (this.wakeT || 0) - dt);
    if (depth > 0.12 && this.speed > 0.6 && !this.air && this.wakeT <= 0) {
      this.wakeT = 0.42;
      g.fx.ring(new THREE.Vector3(this.pos.x, g.waterLevel + 0.06, this.pos.z), 0.9 + wet * 0.5, '#dff4ff');
      g.fx.puff(new THREE.Vector3(this.pos.x, g.waterLevel + 0.1, this.pos.z), '#ffffff', 2, 0.9, 0.3);
    }
    if (this.air) {
      this.vy -= JUMP.gravity * dt;
      this.jumpY += this.vy * dt;
      if (this.jumpY <= 0) {
        this.jumpY = 0;
        this.vy = 0;
        this.air = false;
        this.landT = 0.2;
        this.game.fx.puff(this.pos.clone().setY(this.pos.y + 0.1), '#f4e6c8', 4, 1.2, 0.35);
      }
    }
    this.landT = Math.max(0, this.landT - dt);

    this.cooldown = Math.max(0, this.cooldown - dt);
    this.walkT += dt * (2 + this.speed * 1.7);
    const sw = clamp(this.speed / 4.6, 0, 1.4);
    const m = this.m;
    m.root.position.set(this.pos.x, this.pos.y + this.jumpY, this.pos.z);
    m.root.rotation.y = this.facing;
    // Stretched on the way up, squashed for a moment on landing.
    const squash = this.landT / 0.2;
    const stretch = this.air ? clamp(this.vy / JUMP.speed, 0, 1) * 0.07 : 0;
    m.root.scale.set(1 + squash * 0.1 - stretch * 0.6, 1 - squash * 0.16 + stretch, 1 + squash * 0.1 - stretch * 0.6);
    const s = Math.sin(this.walkT);
    if (this.air) {
      // Knees up, free arm flung out.
      m.legL.rotation.x = damp(m.legL.rotation.x, 0.75, 18, dt);
      m.legR.rotation.x = damp(m.legR.rotation.x, -0.45, 18, dt);
      m.armL.rotation.x = damp(m.armL.rotation.x, -1.5, 18, dt);
    } else {
      m.legL.rotation.x = s * 0.7 * sw;
      m.legR.rotation.x = -s * 0.7 * sw;
      m.armL.rotation.x = -s * 0.6 * sw;
    }
    m.body.position.y = Math.abs(Math.cos(this.walkT)) * 0.06 * sw + Math.sin(this.walkT * 0.3) * 0.01;
    m.body.rotation.x = sw * 0.06;
    if (this.swingT > 0) {
      this.swingT -= dt;
      const p = 1 - this.swingT / 0.35;
      m.armR.rotation.x = -2.6 * Math.sin(p * Math.PI);
      m.armR.rotation.z = -0.4 * Math.sin(p * Math.PI);
    } else {
      m.armR.rotation.x = damp(m.armR.rotation.x, s * 0.6 * sw - 0.15, 12, dt);
      m.armR.rotation.z = damp(m.armR.rotation.z, 0, 12, dt);
    }
    m.lantern.rotation.x = -m.armR.rotation.x * 0.8;
    // The hatchet stays out between blows and goes away a moment after the last one.
    this.axeT = Math.max(0, (this.axeT || 0) - dt);
    const axe = this.axeT > 0;
    if (m.axe.visible !== axe) {
      m.axe.visible = axe;
      for (const c of m.lanternParts) c.visible = !axe;
    }
    m.headG.rotation.y = Math.sin(this.walkT * 0.21) * 0.08;
    m.headG.rotation.z = Math.sin(this.walkT) * 0.03 * sw;
    m.scarfTail.rotation.x = -0.25 - sw * 0.7 + Math.sin(this.walkT * 0.9) * 0.12;
    m.scarfTail.rotation.z = Math.sin(this.walkT * 0.6) * 0.15;
    this.blinkT += dt;
    const lid = this.blinkT % 3.4 > 3.28 ? 0.12 : 1;
    for (const e of m.face.eyes) e.scale.y = lid;
  }

  setNight(night, raid) {
    this.m.light.intensity = night * (raid ? 14 : 5);
  }
}

export class Stove {
  constructor(game) {
    this.game = game;
    this.m = makeStoveModel();
    game.scene.add(this.m.root);
    this.pos = new THREE.Vector3(3, 1.4, 9);
    this.hop = 0;
    this.queue = [];
    this.current = null;
  }

  get busy() {
    return !!this.current || this.queue.length > 0;
  }

  // Parks the spirit somewhere, fast asleep (it has been waiting on Mum's chest for years).
  sleepAt(p) {
    this.asleep = true;
    this.pos.copy(p);
    this.m.root.position.copy(p);
    this.m.root.rotation.set(0, 0.5, 0.12);
    this.m.flames.visible = false;
    this.m.potGroup.visible = false;
    for (const e of this.m.face.eyes) e.scale.y = 0.12;
  }

  wake() {
    this.asleep = false;
    this.m.root.rotation.set(0, this.m.root.rotation.y, 0);
    this.m.body.scale.set(1, 1, 1);
    this.hopBurst = 1.2;
  }

  update(dt, player, t) {
    const m0 = this.m;
    if (this.asleep) {
      const br = Math.sin(t * 1.6);
      m0.body.scale.set(1 + br * 0.025, 1 - br * 0.03, 1 + br * 0.025);
      return;
    }
    if (this.channel) {
      // Hovering over the building site, spinning, fire roaring: the spirit doing its real job.
      const c = this.channel;
      c.t = (c.t || 0) + dt;
      this.pos.lerp(c.pos, 1 - Math.exp(-4 * dt));
      m0.root.position.set(this.pos.x, this.pos.y + Math.sin(t * 5) * 0.12, this.pos.z);
      m0.root.rotation.y += dt * (4 + Math.sin(t * 2) * 2);
      m0.flames.visible = true;
      m0.potGroup.visible = false;
      m0.flames.children.forEach((f, i) => (f.scale.y = 1.5 + Math.sin(t * 24 + i * 2) * 0.5));
      m0.body.rotation.z = Math.sin(t * 22) * 0.06;
      for (const e of m0.face.eyes) e.scale.y = 1;
      return;
    }
    if (this.hopBurst > 0) {
      this.hopBurst -= dt;
      this.hop += dt * 16;
    }
    const right = new THREE.Vector3(Math.cos(player.facing), 0, -Math.sin(player.facing));
    const back = player.forward().multiplyScalar(-0.9);
    const target = player.pos.clone().add(right.multiplyScalar(-1.0)).add(back);
    const d = target.clone().sub(this.pos);
    d.y = 0;
    const dist = d.length();
    if (dist > 0.15) {
      const sp = Math.min(dist * 4, 9);
      this.pos.addScaledVector(d.normalize(), sp * dt);
      this.hop += dt * 12;
    } else {
      this.hop = damp(this.hop, Math.round(this.hop / Math.PI) * Math.PI, 8, dt);
    }
    if (dist > 8) this.pos.copy(target);
    // A fire spirit does not wade: over the sea it skims the top of the water.
    const gy = Math.max(groundAt(this.pos.x, this.pos.z), this.game.waterLevel + 0.12);
    const m = this.m;
    m.root.position.set(this.pos.x, gy + Math.abs(Math.sin(this.hop)) * 0.15, this.pos.z);
    m.root.rotation.y = angleDamp(m.root.rotation.y, player.facing, 6, dt);
    m.feet.forEach((f, i) => (f.position.y = 0.06 + Math.max(0, Math.sin(this.hop + i * Math.PI)) * 0.06));
    const lid = (t * 0.27 + 0.4) % 1 > 0.96 ? 0.12 : 1;
    for (const e of m.face.eyes) e.scale.y = lid;

    const cooking = !!this.current;
    m.flames.visible = cooking;
    m.potGroup.visible = cooking;
    if (cooking) {
      m.flames.children.forEach((f, i) => {
        f.scale.y = 0.8 + Math.sin(t * 20 + i * 2) * 0.3;
      });
      m.body.rotation.z = Math.sin(t * 18) * 0.04;
    } else {
      m.body.rotation.z = 0;
    }
  }
}
