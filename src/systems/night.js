import * as THREE from 'three';
import { NIGHT, LIGHTHOUSE, BUILDINGS, ITEMS, QUALITY, PHASES } from '../data.js';
import { makeRaiderModel } from '../models/characters.js';
import { makeBuilding } from '../models/items.js';
import { beachPoint, groundAt, heightAt } from '../world/terrain.js';
import { rand, pick, damp, angleDamp } from '../util.js';
import { itemCount, takeItem, addItem } from '../state.js';

// A shrimp soldier or a crab general come ashore to help itself.
class Raider {
  constructor(game, delay, kind = 'shrimp') {
    this.game = game;
    this.kind = kind;
    this.def = NIGHT.kinds[kind];
    this.m = makeRaiderModel(kind);
    this.delay = delay;
    const a = rand(0, Math.PI * 2);
    const p = beachPoint(a, 0, undefined, game.waterLevel - 0.25);
    this.spawn = p.clone();
    this.pos = p.clone();
    this.pos.y = game.waterLevel - 1.2;
    this.hp = this.def.hp;
    this.state = 'wait';
    this.t = rand(0, 5);
    this.stun = 0;
    this.knock = new THREE.Vector3();
    this.yaw = 0;
    this.m.root.visible = false;
    game.scene.add(this.m.root);
  }

  chooseTarget() {
    const g = this.game;
    const claimed = new Set(g.night.raiders.filter((r) => r !== this && r.targetObj).map((r) => r.targetObj));
    const objs = g.build.stealable(claimed);
    if (objs.length && Math.random() < this.def.furniture) {
      this.targetObj = pick(objs);
      this.target = this.targetObj.mesh.position.clone();
    } else {
      this.targetObj = null;
      this.target = g.world.shop.pantry.clone().add(new THREE.Vector3(rand(-2, 2), 0, rand(-0.3, 0.6)));
    }
  }

  hit(dmg, from) {
    if (this.state === 'gone' || this.state === 'poof' || this.state === 'wait') return false;
    this.hp -= dmg;
    this.stun = 0.6;
    this.knock.copy(this.pos).sub(from).setY(0).normalize().multiplyScalar(5);
    this.flash = 0.15;
    if (this.hp <= 0) this.disperse();
    return true;
  }

  disperse() {
    const g = this.game;
    this.state = 'poof';
    this.poofT = 0.5;
    g.audio.play('poof');
    g.fx.puff(this.pos.clone().setY(this.pos.y + 0.6), this.kind === 'crab' ? '#ffb89a' : '#ffd0b8', 16, 2.4, 0.7, true);
    g.fx.sparkle(this.pos.clone().setY(this.pos.y + 0.6), '#fff0a0', 8);
    if (this.carrying) this.dropCarry(true);
    const coins = Math.floor(rand(this.def.coins[0], this.def.coins[1]));
    g.state.coins += coins;
    let extra = '';
    if (Math.random() < 0.35) {
      addItem(g.state, 'algae', 1, 1);
      extra = ' · 优质萤藻';
    } else if (Math.random() < 0.25) {
      addItem(g.state, 'iron', 0, 1);
      extra = ' · 沉船铁件';
    }
    g.night.defeated++;
    g.ui.floatText(this.pos.clone().setY(this.pos.y + 1), `+${coins}${extra}`, '#ffe08a', true, 'coin');
    g.markDirty();
  }

  dropCarry(recovered) {
    const g = this.game;
    const c = this.carrying;
    this.m.carry.clear();
    if (recovered) {
      if (c.kind === 'building') {
        c.obj.hidden = false;
        c.obj.mesh.visible = true;
        c.obj.pop = 0.001;
      } else if (c.kind === 'items') {
        c.items.forEach((x) => addItem(g.state, x.id, x.q, x.n));
      } else if (c.kind === 'coins') {
        g.state.coins += c.n;
      }
      g.ui.toast('抢回来了！');
    }
    this.carrying = null;
  }

  grab() {
    const g = this.game;
    const st = g.state;
    g.audio.play('steal');
    if (this.targetObj && !this.targetObj.hidden && g.build.objs.includes(this.targetObj)) {
      const o = this.targetObj;
      o.hidden = true;
      o.mesh.visible = false;
      const copy = makeBuilding(o.b.type);
      copy.scale.setScalar(0.45);
      this.m.carry.add(copy);
      this.carrying = { kind: 'building', obj: o, type: o.b.type };
    } else {
      const foods = Object.keys(st.items).filter((k) => itemCount(st, k) > 0 && ITEMS[k].kind === 'food');
      if (foods.length) {
        const items = [];
        for (let i = 0; i < 2 && foods.length; i++) {
          const id = pick(foods);
          const q = takeItem(st, id, 1, 'high');
          if (q) items.push({ id, q: q[0], n: 1 });
          if (!itemCount(st, id)) foods.splice(foods.indexOf(id), 1);
        }
        this.carrying = { kind: 'items', items };
        const bag = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshStandardMaterial({ color: '#c9a56a' }));
        this.m.carry.add(bag);
      } else {
        const n = Math.min(st.coins, 5);
        st.coins -= n;
        this.carrying = { kind: 'coins', n };
        const bag = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), new THREE.MeshStandardMaterial({ color: '#ffd76a', emissive: '#aa8000', emissiveIntensity: 0.4 }));
        this.m.carry.add(bag);
      }
      g.markDirty();
    }
    this.state = 'flee';
  }

  escape() {
    const g = this.game;
    const c = this.carrying;
    if (c) {
      if (c.kind === 'building') {
        g.build.removeObj(c.obj);
        g.state.stolen.push({ kind: 'building', type: c.type });
        g.state.log.lost.push(BUILDINGS[c.type].name);
      } else if (c.kind === 'items') {
        g.state.stolen.push({ kind: 'items', items: c.items });
        c.items.forEach((x) => g.state.log.lost.push(`${QUALITY[x.q].name}${ITEMS[x.id].name}`));
      } else if (c.kind === 'coins') {
        g.state.stolen.push({ kind: 'coins', n: c.n });
        g.state.log.lost.push(`${c.n} 灵贝`);
      }
    }
    this.carrying = null;
    this.state = 'gone';
    g.markDirty();
  }

  update(dt) {
    const g = this.game;
    this.t += dt;
    const m = this.m;
    if (this.state === 'wait') {
      this.delay -= dt;
      if (this.delay <= 0) {
        this.state = 'rise';
        m.root.visible = true;
        this.chooseTarget();
      }
      return;
    }
    if (this.state === 'gone') {
      m.root.visible = false;
      return;
    }
    if (this.state === 'poof') {
      this.poofT -= dt;
      m.root.scale.setScalar(Math.max(0.01, this.poofT * 2));
      if (this.poofT <= 0) {
        this.state = 'gone';
        m.root.visible = false;
      }
      return;
    }
    const ground = groundAt(this.pos.x, this.pos.z);
    if (this.state === 'rise') {
      this.pos.y = damp(this.pos.y, Math.max(ground, g.waterLevel - 0.2), 2, dt);
      if (this.pos.y > Math.max(ground, g.waterLevel - 0.2) - 0.1) this.state = 'go';
    }
    if (this.stun > 0) {
      this.stun -= dt;
      this.pos.addScaledVector(this.knock, dt);
      this.knock.multiplyScalar(1 - dt * 6);
    } else if (this.state === 'go' || this.state === 'flee') {
      let dest;
      if (this.state === 'go') {
        if (this.targetObj && (this.targetObj.hidden || !g.build.objs.includes(this.targetObj))) this.chooseTarget();
        dest = this.target;
      } else {
        dest = this.spawn.clone().multiplyScalar(1.25);
      }
      const d = dest.clone().sub(this.pos);
      d.y = 0;
      const dist = d.length();
      const sp = this.state === 'go' ? this.def.speed : NIGHT.fleeSpeed * (this.kind === 'crab' ? 0.8 : 1);
      this.moving = dist > 0.01;
      if (dist > 0.01) {
        this.pos.addScaledVector(d.normalize(), Math.min(dist, sp * dt));
        this.yaw = angleDamp(this.yaw, Math.atan2(d.x, d.z), 6, dt);
      }
      if (this.state === 'go' && dist < 0.9) {
        this.state = 'grab';
        this.grabT = NIGHT.grabTime;
      }
      if (this.state === 'flee' && Math.hypot(this.pos.x, this.pos.z) > Math.hypot(this.spawn.x, this.spawn.z) * 1.15) {
        this.sink = true;
      }
    } else if (this.state === 'grab') {
      this.grabT -= dt;
      if (this.grabT <= 0) this.grab();
    }
    if (this.sink) {
      this.pos.y -= dt * 1.5;
      if (this.pos.y < g.waterLevel - 1.4) this.escape();
    } else if (this.state !== 'rise') {
      this.pos.y = damp(this.pos.y, Math.max(groundAt(this.pos.x, this.pos.z), g.waterLevel - 0.25), 10, dt);
    }
    m.root.position.copy(this.pos);
    m.root.rotation.y = this.yaw;
    const walking = this.stun <= 0 && (this.state === 'go' || this.state === 'flee');
    this.gait = damp(this.gait || 0, walking ? 1 : 0.15, 8, dt);
    m.pose(this.t, this.gait, this.state === 'grab');
    if (this.flash > 0) this.flash -= dt;
    m.flash(this.flash > 0);
  }

  get active() {
    return this.state !== 'gone' && this.state !== 'poof';
  }

  dispose() {
    this.game.scene.remove(this.m.root);
  }
}

export class NightSystem {
  constructor(game) {
    this.game = game;
    this.raiders = [];
    this.mode = null;
    this.power = 1;
  }

  need() {
    return LIGHTHOUSE[this.game.state.lhLevel].need;
  }

  // Returns 'quiet' or 'choice'.
  begin() {
    const st = this.game.state;
    const need = this.need();
    if (st.oil >= need) {
      st.oil -= need;
      this.power = 1;
      this.mode = 'quiet';
      this.timer = PHASES.night.dur;
      return 'quiet';
    }
    return 'choice';
  }

  reset() {
    for (const r of this.raiders) r.dispose();
    this.raiders = [];
    this.mode = null;
    this.power = 1;
  }

  raiderCount() {
    const deficit = this.need() - this.game.state.oil;
    return Math.max(2, Math.min(10, Math.ceil(deficit * 1.6) + 1 + Math.floor(this.game.state.day / 3)));
  }

  startRaid() {
    const st = this.game.state;
    this.power = st.oil / this.need();
    const n = this.raiderCount();
    st.oil = 0;
    this.mode = 'raid';
    this.timer = NIGHT.raidDuration;
    this.defeated = 0;
    this.total = n;
    // From the third day a crab general leads every few soldiers.
    const crabs = st.day >= 3 ? Math.max(1, Math.floor(n / 3)) : n >= 5 ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const kind = i > 0 && i % 3 === 2 && Math.floor(i / 3) < crabs ? 'crab' : 'shrimp';
      this.raiders.push(new Raider(this.game, 1.5 + i * rand(1.2, 2.6), kind));
    }
    this.game.markDirty();
  }

  sleep() {
    const g = this.game;
    const st = g.state;
    this.power = st.oil / this.need();
    const n = this.raiderCount();
    st.oil = 0;
    for (let i = 0; i < n; i++) {
      const objs = g.build.stealable();
      if (objs.length && Math.random() < 0.35) {
        const o = pick(objs);
        g.build.removeObj(o);
        st.stolen.push({ kind: 'building', type: o.b.type });
        st.log.lost.push(BUILDINGS[o.b.type].name);
      } else {
        const foods = Object.keys(st.items).filter((k) => itemCount(st, k) > 0 && ITEMS[k].kind === 'food');
        if (foods.length) {
          const id = pick(foods);
          const q = takeItem(st, id, Math.min(2, itemCount(st, id)), 'high');
          st.stolen.push({ kind: 'items', items: q.map((x) => ({ id, q: x, n: 1 })) });
          st.log.lost.push(`${ITEMS[id].name} ×${q.length}`);
        } else if (st.coins > 0) {
          const c = Math.min(st.coins, 6);
          st.coins -= c;
          st.stolen.push({ kind: 'coins', n: c });
          st.log.lost.push(`${c} 灵贝`);
        }
      }
    }
    this.mode = 'sleep';
    this.timer = 4;
    g.markDirty();
  }

  playerAttack() {
    const g = this.game;
    if (this.mode !== 'raid') return;
    if (!g.player.attack()) return;
    const r = g.state.tools.bell ? NIGHT.bellRadius : NIGHT.radius;
    const dmg = g.state.tools.bell ? 2 : 1;
    const c = g.player.pos.clone();
    g.fx.ring(c.clone().setY(c.y + 0.15), r, '#ffe6a0');
    g.fx.sparkle(c.clone().add(g.player.forward().multiplyScalar(0.8)).setY(c.y + 1.2), '#fff2b0', 6);
    g.audio.play('swing');
    let hitAny = false;
    for (const rd of this.raiders) {
      if (!rd.active) continue;
      if (Math.hypot(rd.pos.x - c.x, rd.pos.z - c.z) < r && rd.hit(dmg, c)) hitAny = true;
    }
    if (hitAny) {
      g.audio.play('hit');
      g.shake = 0.18;
    }
  }

  activeCount() {
    return this.raiders.filter((r) => r.active).length;
  }

  update(dt) {
    if (!this.mode) return null;
    this.timer -= dt;
    if (this.mode === 'raid') {
      for (const r of this.raiders) r.update(dt);
      const pending = this.raiders.some((r) => r.state !== 'gone');
      if (!pending || this.timer <= 0) {
        for (const r of this.raiders) {
          if (r.carrying) r.escape();
        }
        return this.finish();
      }
      return null;
    }
    if (this.timer <= 0) return this.finish();
    return null;
  }

  finish() {
    const mode = this.mode;
    for (const r of this.raiders) r.dispose();
    this.raiders = [];
    this.mode = null;
    return { mode, defeated: this.defeated || 0, total: this.total || 0 };
  }
}
