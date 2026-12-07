import * as THREE from 'three';
import { makeRobotModel } from '../models/characters.js';
import { makeDish } from '../models/items.js';
import { DECK, SHOP_POS } from '../world/terrain.js';
import { RECIPES, QUALITY, chefSpeed, chefCook } from '../data.js';
import { addDish, canAfford, dishCount, takeDish } from '../state.js';
import { angleDamp, clamp } from '../util.js';
import { icon } from '../ui/icons.js';
import { slideOff } from './robot.js';

const UP = new THREE.Vector3(0, 1, 0);

// The cook. It reads what a waiting guest wants, makes it, and carries it to the table:
//   - a dish already in the bag is simply taken out and served;
//   - with a range (灶台) on the deck it cooks there itself, alongside whatever the stove spirit is doing;
//   - without one it goes to the stove spirit, places the order and waits for it to come off the fire.
// It never leaves the deck: if the spirit has wandered off with the keeper, it calls the order across.
export class Chef {
  constructor(game) {
    this.game = game;
    this.m = makeRobotModel('chef');
    this.m.root.visible = false;
    game.scene.add(this.m.root);
    this.pos = new THREE.Vector3(SHOP_POS.x - 1.4, DECK.h, DECK.z0 + 0.55);
    this.yaw = Math.PI;
    this.t = 0;
    this.state = 'idle';
    this.job = null;
    this.think = 0;
    this.held = null;
    this.bubble = game.ui.makeBubble();
  }

  enable() {
    this.m.root.visible = true;
    this.pos.copy(this.home());
    this.reset();
  }

  reset() {
    this.drop();
    this.job = null;
    this.state = 'idle';
    this.think = 0;
    this.speech = null;
  }

  // The first range on the deck that has not been carried off.
  range() {
    const o = this.game.build.objs.find((x) => x.b.type === 'kamado' && !x.hidden);
    if (!o) return null;
    const rotY = (o.b.rot * Math.PI) / 2;
    return {
      obj: o,
      at: o.mesh.position,
      stand: o.mesh.userData.cookOffset.clone().applyAxisAngle(UP, rotY).add(o.mesh.position),
      pot: o.mesh.userData.potTop.clone().applyAxisAngle(UP, rotY).add(o.mesh.position),
    };
  }

  home() {
    const r = this.range();
    return r ? r.stand : new THREE.Vector3(SHOP_POS.x - 1.4, DECK.h, DECK.z0 + 0.55);
  }

  onDeck(p) {
    return new THREE.Vector3(
      clamp(p.x, DECK.x0 + 0.45, DECK.x0 + DECK.w - 0.45), DECK.h, clamp(p.z, DECK.z0 + 0.45, DECK.z0 + DECK.d - 0.45),
    );
  }

  say(text, dur = 2.4) {
    this.speech = { text, t: dur };
  }

  hold(id, q) {
    this.drop();
    this.held = makeDish(id);
    this.held.scale.setScalar(0.95);
    this.held.position.set(0, 0.02, 0);
    this.m.tray.add(this.held);
    this.job.q = q;
  }

  drop() {
    if (this.held) this.m.tray.remove(this.held);
    this.held = null;
  }

  wants(gu, id) {
    return !!gu && !gu.dead && gu.waiting && gu.order === id;
  }

  // Somebody else waiting for the same dish (the keeper may have served the one it was cooking for).
  another(id) {
    return this.game.restaurant.guests.find((gu) => this.wants(gu, id)) || null;
  }

  // Is the keeper already cooking this dish at the stove spirit? Then leave that guest to her.
  keeperCooking(id) {
    const s = this.game.stove;
    return (s.current && s.current.id === id && !s.current.chef) || s.queue.some((q) => q.id === id && !q.chef);
  }

  pickJob() {
    const g = this.game;
    const st = g.state;
    const waiting = g.restaurant.guests.filter((gu) => gu.waiting);
    waiting.sort((a, b) => (b.big ? 1 : 0) - (a.big ? 1 : 0) || a.patience / a.patienceMax - b.patience / b.patienceMax);
    for (const gu of waiting) {
      const id = gu.order;
      const r = RECIPES[id];
      if (!r) continue;
      if (dishCount(st, id) > 0) return { gu, id, bag: true };
      if (r.lv <= st.lhLevel && canAfford(st, r.need) && !this.keeperCooking(id)) return { gu, id };
    }
    return null;
  }

  // The stove spirit has finished something this robot ordered. Returns false if it has no use for it any more.
  receive(c) {
    if (this.state !== 'waitSpirit' || !this.job || this.job.id !== c.id) return false;
    this.hold(c.id, c.q);
    this.state = 'carry';
    return true;
  }

  moveTo(dest, dt, stopAt = 0.2) {
    const g = this.game;
    const d = new THREE.Vector3(dest.x - this.pos.x, 0, dest.z - this.pos.z);
    const dist = d.length();
    if (dist <= stopAt) return dist;
    const step = Math.min(dist - stopAt + 0.02, chefSpeed(g.state.chefLv) * dt);
    this.pos.addScaledVector(d.multiplyScalar(1 / dist), step);
    slideOff(this.pos, dest, g.build.obstacles(), step, 0.34);
    this.pos.copy(this.onDeck(this.pos));
    this.yaw = angleDamp(this.yaw, Math.atan2(d.x, d.z), 8, dt);
    this.moving = true;
    return Math.hypot(dest.x - this.pos.x, dest.z - this.pos.z);
  }

  face(p, dt) {
    this.yaw = angleDamp(this.yaw, Math.atan2(p.x - this.pos.x, p.z - this.pos.z), 8, dt);
  }

  // Hands the finished dish on: to the guest it was made for, to another who wants the same, or into the bag.
  settle() {
    const g = this.game;
    const j = this.job;
    if (!this.wants(j.gu, j.id)) j.gu = this.another(j.id);
    if (j.gu) {
      this.state = 'carry';
      return;
    }
    addDish(g.state, j.id, j.q);
    g.ui.floatText(this.pos.clone().setY(this.pos.y + 1.7), `${RECIPES[j.id].name} 收进了背包`, '#fff8e8', false, j.id);
    this.drop();
    this.job = null;
    this.state = 'idle';
    g.markDirty();
  }

  update(dt) {
    const g = this.game;
    const st = g.state;
    const owned = !!st.tools.chef && DECK.built;
    this.m.root.visible = owned;
    if (!owned) {
      g.ui.placeBubble(this.bubble, this.pos, '');
      return;
    }
    this.t += dt;
    this.moving = false;
    const stove = g.stove;
    const j = this.job;
    const r = j && RECIPES[j.id];

    switch (this.state) {
      case 'idle': {
        this.think -= dt;
        const on = st.phase !== 'night' && !g.construct.active;
        if (on && this.think <= 0) {
          this.think = 0.35;
          const job = this.pickJob();
          if (job) {
            this.job = job;
            if (job.bag) {
              const q = takeDish(st, job.id);
              if (q === null) this.job = null;
              else {
                this.hold(job.id, q);
                this.state = 'carry';
                g.markDirty();
              }
            } else this.state = this.range() ? 'toRange' : 'toSpirit';
          }
        }
        if (this.state === 'idle') {
          const h = this.home();
          if (this.moveTo(h, dt, 0.15) <= 0.2) {
            const k = this.range();
            if (k) this.face(k.at, dt);
          }
        }
        break;
      }
      case 'toRange': {
        const k = this.range();
        if (!this.wants(j.gu, j.id) || !k) {
          this.job = null;
          this.state = 'idle';
          break;
        }
        if (this.moveTo(k.stand, dt, 0.12) > 0.2) break;
        const q = g.takeIngredients(j.id);
        if (q === null) {
          this.job = null;
          this.state = 'idle';
          break;
        }
        j.q = q;
        j.t = 0;
        j.dur = r.time * (st.tools.pot ? 0.5 : 1) * chefCook(st.chefLv);
        j.puff = 0;
        this.state = 'cook';
        g.audio.play('cookStart');
        g.markDirty();
        break;
      }
      case 'cook': {
        const k = this.range();
        if (k) {
          this.moveTo(k.stand, dt, 0.12);
          if (!this.moving) this.face(k.at, dt);
          j.puff -= dt;
          if (j.puff <= 0) {
            j.puff = 0.45;
            g.fx.puff(k.pot, '#ffffff', 2, 0.55, 0.3);
          }
        }
        j.t += dt;
        if (j.t >= j.dur) {
          this.hold(j.id, j.q);
          g.audio.play('cookDone');
          const qn = j.q > 0 ? QUALITY[j.q].name : '';
          g.ui.floatText(this.pos.clone().setY(this.pos.y + 1.8), `${qn}${r.name} 出锅`, j.q ? '#ffd36a' : '#fff8e8', false, j.id);
          this.settle();
        }
        break;
      }
      case 'toSpirit': {
        if (!this.wants(j.gu, j.id)) {
          this.job = null;
          this.state = 'idle';
          break;
        }
        // A range was put down in the meantime: use it.
        if (this.range()) {
          this.state = 'toRange';
          break;
        }
        const sp = stove.pos;
        const near = this.onDeck(sp);
        const left = this.moveTo(near, dt, 1.25);
        const reach = Math.hypot(sp.x - this.pos.x, sp.z - this.pos.z);
        if (reach > 2.2 && left > 1.3) break;
        j.wait = (j.wait || 0) - dt;
        if (j.wait > 0) break;
        if (g.cook(j.id, true)) {
          this.state = 'waitSpirit';
          this.say(reach > 2.6 ? `炭炭——来一份「${r.name}」！` : `一份「${r.name}」。`);
        } else if (!canAfford(st, r.need)) {
          this.job = null;
          this.state = 'idle';
        } else j.wait = 1;
        break;
      }
      case 'waitSpirit': {
        // The order is on the spirit's fire; receive() takes over when it is done.
        const near = this.onDeck(stove.pos);
        this.moveTo(near, dt, 1.25);
        if (!this.moving) this.face(stove.pos, dt);
        const mine = (stove.current && stove.current.chef && stove.current.id === j.id) || stove.queue.some((q) => q.chef && q.id === j.id);
        if (!mine) {
          // The fire was reset under it (a new game, a construction): start over.
          this.job = null;
          this.state = 'idle';
        }
        break;
      }
      case 'carry': {
        if (!this.wants(j.gu, j.id)) {
          this.settle();
          break;
        }
        const gu = j.gu;
        const ip = gu.interactPos();
        const reach = gu.big ? 2.9 : 1.35;
        const left = this.moveTo(this.onDeck(ip), dt, 0.9);
        if (Math.hypot(ip.x - this.pos.x, ip.z - this.pos.z) <= reach || left <= 0.95) {
          this.face(gu.pos, dt);
          gu.serve(j.q);
          this.drop();
          this.job = null;
          this.state = 'idle';
          this.think = 0.5;
        }
        break;
      }
      default:
    }

    this.m.root.position.copy(this.pos);
    this.m.root.position.y += Math.abs(Math.sin(this.t * 10)) * 0.03 * (this.moving ? 1 : 0);
    this.m.root.rotation.y = this.yaw;
    const busy = this.state !== 'idle';
    this.m.tip.material.emissive?.set(busy && Math.sin(this.t * 6) > 0 ? '#ffd27a' : '#000000');
    if (this.speech) {
      this.speech.t -= dt;
      if (this.speech.t <= 0) this.speech = null;
    }
    this.updateBubble();
  }

  updateBubble() {
    const g = this.game;
    const j = this.job;
    let html = '';
    if (this.speech) html += `<div class="say">${this.speech.text}</div>`;
    if (j && (this.state === 'cook' || this.state === 'waitSpirit')) {
      const r = RECIPES[j.id];
      let pct = 0;
      if (this.state === 'cook') pct = j.t / j.dur;
      else {
        const c = g.stove.current;
        if (c && c.chef && c.id === j.id) pct = c.t / c.dur;
      }
      html += `<div class="order chef">
        <span class="dish-icon" style="--tint:${r.color}">${icon(j.id)}</span>
        <span class="dish-name">${this.state === 'cook' ? '灶台上做着' : '等炭炭出菜'}</span>
        <div class="pat"><div style="width:${clamp(pct, 0, 1) * 100}%"></div></div></div>`;
    }
    if (g.cine && g.ui.dialogOpen) html = '';
    g.ui.placeBubble(this.bubble, this.pos.clone().setY(this.pos.y + 1.95), html);
  }
}
