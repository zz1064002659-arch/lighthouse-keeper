import * as THREE from 'three';
import { YOKAI, RECIPES, ITEMS, QUALITY, RESTAURANT, NORMAL_POOL, TREASURES, TOKENS, TIDE, nextGoal, isMerchantDay, demand } from '../data.js';
import { makeYokai } from '../models/yokai.js';
import { makeDish } from '../models/items.js';
import { DECK, groundAt } from '../world/terrain.js';
import { damp, rand, pick, angleDamp } from '../util.js';
import { takeDish, dishCount, itemCount } from '../state.js';
import { makeGift } from './tide.js';
import { icon } from '../ui/icons.js';

// How keen guests are on a dish the lamp is bright enough for; 0 while an ingredient is still to be found.
const keen = (st, id) => (RECIPES[id].lv <= st.lhLevel ? demand(st, id) : 0);

function pickBy(list, weight) {
  const w = list.map(weight);
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) {
    r -= w[i];
    if (r <= 0) return list[i];
  }
  return list[list.length - 1];
}

// A treasure the keeper neither holds nor has already traded for its tool.
const owed = (st, k) => !st.tools[TREASURES[k].trade] && !st.treasures[k];

// When the merchant next ties up, as a guest would say it.
const shipDay = (day) => (isMerchantDay(day) ? '今天' : isMerchantDay(day + 1) ? '明天' : isMerchantDay(day + 2) ? '后天' : '过两天');

// Where a big guest hovers: off the seaward edge of the deck, however large the deck has grown.
const bigSpot = () => new THREE.Vector3(DECK.cx, DECK.h + 3.3, DECK.z0 + DECK.d + 2.2);

class Guest {
  constructor(game, typeId, seat, opts = {}) {
    this.game = game;
    this.typeId = typeId;
    this.def = YOKAI[typeId];
    this.big = this.def.kind === 'big';
    this.special = this.def.kind === 'special';
    this.seat = seat;
    this.model = makeYokai(this.def.model);
    if (!this.big) this.model.root.scale.setScalar(1.3);
    game.scene.add(this.model.root);
    this.scripted = !!opts.scripted;
    // The treasure a special guest was sent with (see Restaurant.startDay); null for a chance visitor.
    this.gift = opts.gift || null;
    const a = rand(0.2, Math.PI - 0.2);
    const far = opts.dist || 46;
    this.pos = new THREE.Vector3(Math.cos(a) * far, game.waterLevel + 1.6, Math.sin(a) * far);
    this.model.root.position.copy(this.pos);
    this.target = this.big ? bigSpot() : seat.pos.clone().setY(seat.pos.y + 0.35 + this.model.hover);
    this.state = 'arrive';
    this.t = rand(0, 10);
    this.orders = opts.orders || (this.big ? [...this.def.orders] : [this.pickOrder()]);
    this.patienceMax = opts.patience || (this.big ? RESTAURANT.bigPatience : RESTAURANT.patience);
    this.patience = this.patienceMax;
    this.yaw = 0;
    this.bubble = game.ui.makeBubble();
    this.dish = null;
    this.eatT = 0;
    this.earned = 0;
    this.leaveDir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  }

  // Only dishes whose ingredients the keeper has already found (see `demand`), and of those the guest
  // leans towards what the kitchen has plenty of: a dish it could not put out this minute, on top of
  // what is already ordered, is seldom asked for (a brand-new one next to never).
  pickOrder() {
    const g = this.game;
    const st = g.state;
    const opts = this.def.orders.filter((r) => keen(st, r) > 0);
    if (!opts.length) return 'skewer';
    const larder = g.restaurant.larder();
    return pickBy(opts, (r) => {
      const n = g.restaurant.spare(r, larder);
      if (n > 0) return RESTAURANT.orderBySpare[Math.min(n, RESTAURANT.orderBySpare.length) - 1];
      return demand(st, r) < 1 ? RESTAURANT.newDishShort : RESTAURANT.shortDish;
    });
  }

  get order() {
    return this.orders[0];
  }

  get waiting() {
    return this.state === 'wait';
  }

  interactPos() {
    return this.big ? new THREE.Vector3(this.target.x, DECK.h, this.target.z - 0.8) : this.pos;
  }

  // The keeper serves out of the bag; the cooking robot brings the dish it is carrying (`carried` = its quality).
  serve(carried = null) {
    const g = this.game;
    const q = carried === null ? takeDish(g.state, this.order) : carried;
    if (q === null) return false;
    this.servedQ = q;
    this.state = 'eat';
    this.eatT = RESTAURANT.eatTime;
    this.dish = makeDish(this.order);
    const dp = this.big ? this.pos.clone().add(new THREE.Vector3(0, -0.6, 2.4)) : this.seat.dish;
    this.dish.position.copy(dp);
    if (this.big) this.dish.scale.setScalar(2.2);
    g.scene.add(this.dish);
    g.audio.play('serve');
    g.markDirty();
    return true;
  }

  finishDish() {
    const g = this.game;
    const st = g.state;
    const r = RECIPES[this.order];
    const atmos = Math.min(RESTAURANT.atmosCap, g.build.atmos());
    const fast = this.patience / this.patienceMax > 0.5 ? 1.1 : 1;
    // Yokai do not pay. A good meal earns their favour, and favour comes back with tomorrow's tide.
    const value = Math.round(r.price * QUALITY[this.servedQ].mult * (this.def.tip || 1) * (1 + atmos * RESTAURANT.atmosTipBonus) * fast);
    st.favor += value;
    st.log.favor += value;
    st.log.served += 1;
    st.stats.served += 1;
    st.stats.favor += value;
    this.earned += value;
    g.ui.floatText(this.pos.clone().setY(this.pos.y + (this.big ? 2.4 : 0.8)), `+${value} 好感`, '#ffc0cf', true, 'favor');
    g.audio.play('favor');
    g.fx.hearts(this.pos.clone().setY(this.pos.y + 0.5), this.servedQ + 3);
    if (this.dish) g.scene.remove(this.dish);
    this.dish = null;
    this.orders.shift();
    g.markDirty();
    g.tutorial.onServed(this);
    if (this.orders.length) {
      this.state = 'wait';
      this.patience = Math.max(this.patience, this.patienceMax * 0.6);
      return;
    }
    this.onAllDone();
  }

  onAllDone() {
    const g = this.game;
    const st = g.state;
    this.say(pick(this.def.thanks || ['谢谢款待。']));
    if (this.big) {
      const rw = this.reward;
      st.favor += rw.favor;
      st.log.favor += rw.favor;
      st.stats.favor += rw.favor;
      if (rw.token) st.tokens[rw.token] = (st.tokens[rw.token] || 0) + 1;
      g.fx.hearts(this.pos.clone().setY(this.pos.y + 1.5), 8);
      // Word gets round: the next big yokai expects a little more of the island than this one did.
      st.bigServed = (st.bigServed || 0) + 1;
      st.goal = nextGoal(st.favor, st.bigServed);
      if (!g.tutorial.onBigDone(this, rw)) {
        const lines = this.def.thanks.map((text) => ({ name: this.def.name, text }));
        if (rw.token) lines.push({ name: '', text: `获得了「${TOKENS[rw.token].name}」和 ${rw.favor} 点好感。攒够材料，就去灯塔把它升上去。` });
        else lines.push({ name: '', text: `${this.def.name}吃得很满足，留下了 ${rw.favor} 点好感。明天退潮，沙滩上会热闹得多。` });
        lines.push({ name: '炭炭', text: `下一位大妖的眼光更高：好感要攒到 ${st.goal.favor}。氛围要摆到 ${st.goal.atmos}。两样都够了，第二天一早就是大潮；没够之前，天天都是小潮。目标就写在右上角的数字旁边。` });
        g.audio.play('upgrade');
        g.ui.dialog(lines);
      }
      g.markDirty();
    } else if (this.special) {
      if (this.typeId === 'xiaoxi' && (this.gift || 'bell') === 'bell') {
        st.treasures.bell = (st.treasures.bell || 0) + 1;
        const lines = [
          { name: '小汐', text: '好好吃！……灯真的又亮起来了呢。' },
          { name: '小汐', text: '这个给你，「醒神铃」，是我们妖怪的小宝贝。我们留着没什么用，人类却稀罕得很。' },
        ];
        lines.push({ name: '小汐', text: `${shipDay(st.day)}会有人类的商船靠岸。你拿去给行商看看，说不定能换到好东西。` });
        g.ui.dialog(lines);
      } else {
        // A bearer hands over the treasure it was sent with, whatever order the guests were fed in. A chance
        // visitor brings one the keeper has no use for yet, in the order of TREASURES (the two robots lead),
        // so every trade at the merchant's can be reached.
        const all = Object.keys(TREASURES);
        const fresh = all.filter((k) => owed(st, k));
        const id = this.gift || (fresh.length ? fresh[0] : pick(all));
        st.treasures[id] = (st.treasures[id] || 0) + 1;
        if (this.scripted && id === 'conch') {
          // The second of the two treasures that buy the robots at the merchant's stall.
          const lines = [
            { name: this.def.name, text: '呼……好、好吃！背着它走了这么远，值了。' },
            { name: this.def.name, text: '这个给你，「潮音螺」。贴在耳朵上，能听见别人心里正想吃什么……我用不上，我只想吃。' },
          ];
          lines.push(
            st.treasures.bell
              ? { name: '炭炭', text: `两件宝贝啦！${shipDay(st.day)}商船靠岸，都拿去给行商看看——听说人类的工坊能拿它们换会干活的机器人：一个替你赶海，一个替你掌勺。` }
              : { name: '炭炭', text: `${shipDay(st.day)}商船靠岸，拿去给行商看看——听说人类的工坊肯拿一个会掌勺的机器人来换它。` },
          );
          g.ui.dialog(lines);
        } else g.ui.banner(`${this.def.name}送给你一件宝贝：「${TREASURES[id].name}」`, 'gift', TREASURES[id].hint);
        g.audio.play('notify');
      }
      g.markDirty();
    } else if (Math.random() < TIDE.giftChance) {
      st.gifts.push(makeGift(this.def.name, st.lhLevel));
    }
    this.leave(true);
  }

  say(text, dur = 3) {
    this.speech = { text, t: dur };
  }

  leave(happy) {
    if (this.state === 'leave') return;
    this.state = 'leave';
    if (!happy) {
      this.game.fx.sad(this.pos.clone().setY(this.pos.y + 0.9));
      this.say('……不等了。', 2);
    }
    if (this.dish) this.game.scene.remove(this.dish);
    this.dish = null;
    this.seatFree = true;
  }

  update(dt) {
    const g = this.game;
    this.t += dt;
    const ctx = { eating: this.state === 'eat', moving: this.state === 'arrive' || this.state === 'leave' };
    this.model.update(this.t, ctx);
    const body = this.model.body;
    if (this.state === 'arrive') {
      const d = this.target.clone().sub(this.pos);
      const flat = Math.hypot(d.x, d.z);
      const speed = this.big ? 3.0 : 3.6;
      if (flat > 0.05) {
        const step = Math.min(flat, speed * dt);
        this.pos.x += (d.x / flat) * step;
        this.pos.z += (d.z / flat) * step;
        this.yaw = angleDamp(this.yaw, Math.atan2(d.x, d.z), 5, dt);
      }
      const cruise = Math.max(groundAt(this.pos.x, this.pos.z), g.waterLevel) + (this.big ? 3.5 : 1.7);
      const ty = flat < 3 ? this.target.y : Math.max(cruise, this.target.y);
      this.pos.y = damp(this.pos.y, ty, 3, dt);
      if (flat < 0.08 && Math.abs(this.pos.y - this.target.y) < 0.08) {
        this.state = 'wait';
        if (!(this.big && this.scripted)) this.say(pick(this.def.hello || ['你好。']), 3.5);
        g.audio.play('click');
        g.tutorial.onGuestArrive(this);
      }
    } else if (this.state === 'wait' || this.state === 'eat') {
      this.pos.lerp(this.target, 1 - Math.exp(-6 * dt));
      let face;
      if (this.big) face = Math.atan2(g.player.pos.x - this.pos.x, g.player.pos.z - this.pos.z);
      else face = Math.atan2(this.seat.table.x - this.pos.x, this.seat.table.z - this.pos.z);
      this.yaw = angleDamp(this.yaw, face, 6, dt);
      if (this.state === 'wait') {
        this.patience -= dt;
        if (this.patience <= 0) this.leave(false);
      } else {
        this.eatT -= dt;
        const mouth = this.model.face?.mouth;
        if (mouth) mouth.scale.y = 0.3 + Math.abs(Math.sin(this.t * 11)) * 1.1;
        body.position.y = -Math.abs(Math.sin(this.t * 5.5)) * 0.06;
        if (this.dish) this.dish.scale.multiplyScalar(1 - dt * 0.12);
        if (Math.floor(this.eatT * 2) !== Math.floor((this.eatT + dt) * 2)) g.audio.play('eat');
        if (this.eatT <= 0) {
          if (mouth) mouth.scale.y = 0.45;
          body.position.y = 0;
          this.finishDish();
        }
      }
    } else if (this.state === 'leave') {
      const away = this.leaveDir.clone().multiplyScalar(60);
      const d = away.sub(this.pos);
      const flat = Math.hypot(d.x, d.z);
      this.pos.x += (d.x / flat) * 4.2 * dt;
      this.pos.z += (d.z / flat) * 4.2 * dt;
      this.pos.y = damp(this.pos.y, Math.max(groundAt(this.pos.x, this.pos.z), g.waterLevel) + 2.2, 2, dt);
      this.yaw = angleDamp(this.yaw, Math.atan2(d.x, d.z), 4, dt);
      if (Math.hypot(this.pos.x, this.pos.z) > 50) this.dead = true;
    }
    if (this.state !== 'eat') body.position.y = damp(body.position.y, 0, 8, dt) + Math.sin(this.t * 2.2) * 0.004;
    this.model.root.position.copy(this.pos);
    this.model.root.position.y += Math.sin(this.t * 2.2) * 0.07;
    this.model.root.rotation.y = this.yaw;
    if (this.speech) {
      this.speech.t -= dt;
      if (this.speech.t <= 0) this.speech = null;
    }
    this.updateBubble();
  }

  updateBubble() {
    const g = this.game;
    const anchor = this.pos.clone();
    anchor.y += this.big ? 3.0 : 1.15;
    const showOrder = this.state === 'wait';
    const r = RECIPES[this.order];
    let html = '';
    if (this.speech) html += `<div class="say">${this.speech.text}</div>`;
    if (showOrder && r) {
      const have = dishCount(g.state, this.order) > 0;
      const pct = Math.max(0, this.patience / this.patienceMax);
      const extra = this.big && this.orders.length > 1 ? `<span class="more">还要 ${this.orders.length - 1} 道</span>` : '';
      html += `<div class="order ${have ? 'ready' : ''} ${pct < 0.3 ? 'urgent' : ''}">
        <span class="dish-icon" style="--tint:${r.color}">${icon(this.order)}</span>
        <span class="dish-name">${r.name}</span>${extra}
        <div class="pat"><div style="width:${pct * 100}%"></div></div></div>`;
    }
    if (this.state === 'arrive' || this.state === 'wait') html = `<div class="who ${this.big ? 'big' : this.special ? 'special' : ''}">${this.def.name}</div>` + html;
    // A staged conversation speaks for the guest; its bubble would only sit in the way of the shot.
    if (g.cine && g.ui.dialogOpen) html = '';
    g.ui.placeBubble(this.bubble, anchor, html);
  }

  dispose() {
    this.game.scene.remove(this.model.root);
    if (this.dish) this.game.scene.remove(this.dish);
    this.game.ui.removeBubble(this.bubble);
  }
}

export class Restaurant {
  constructor(game) {
    this.game = game;
    this.guests = [];
    this.open = false;
  }

  seatBusy(key) {
    return this.guests.some((gu) => !gu.big && !gu.seatFree && gu.seat.key === key);
  }

  freeSeats() {
    return this.game.build.seats().filter((s) => !this.seatBusy(s.key));
  }

  // What the kitchen has once every order already in the hall is set aside: `ready` are the dishes in
  // the bag, on the fire and on the robot's tray, `left` the ingredients (below zero when the orders
  // already outrun them).
  larder() {
    const g = this.game;
    const st = g.state;
    const ready = {};
    const left = {};
    for (const id in RECIPES) ready[id] = dishCount(st, id);
    for (const id in ITEMS) left[id] = itemCount(st, id);
    for (const c of [g.stove.current, ...g.stove.queue]) if (c) ready[c.id]++;
    if (g.chef.held && g.chef.job) ready[g.chef.job.id]++;
    for (const gu of this.guests) {
      if (gu.state !== 'arrive' && gu.state !== 'wait') continue;
      for (const id of gu.orders) {
        if (ready[id] > 0) ready[id]--;
        else for (const k in RECIPES[id].need) left[k] -= RECIPES[id].need[k];
      }
    }
    return { ready, left };
  }

  // How many more helpings of a dish that leaves.
  spare(id, larder = this.larder()) {
    const need = RECIPES[id].need;
    let n = Infinity;
    for (const k in need) n = Math.min(n, Math.floor(Math.max(0, larder.left[k]) / need[k]));
    return larder.ready[id] + n;
  }

  // Helpings of anything on today's menu the kitchen has to spare (an ingredient two dishes share is
  // only counted once).
  stock() {
    const st = this.game.state;
    const larder = this.larder();
    let total = 0;
    for (const id in RECIPES) {
      if (keen(st, id) <= 0) continue;
      const n = this.spare(id, larder);
      const cooked = n - larder.ready[id];
      for (const k in RECIPES[id].need) larder.left[k] -= RECIPES[id].need[k] * cooked;
      total += n;
    }
    return total;
  }

  // How fast the next guest is on the way: slower while the larder is next to bare.
  pace(dt) {
    this.paceT = (this.paceT || 0) - dt;
    if (this.paceT <= 0) {
      this.paceT = 0.5;
      const lean = RESTAURANT.leanPace[this.stock()];
      // The treasure-bearers come whatever is in the larder (the spirit's pantry covers them).
      this.paceK = this.queue.length || lean === undefined ? 1 : lean;
    }
    return this.paceK;
  }

  startDay() {
    const g = this.game;
    const st = g.state;
    // On day 1 the tutorial walks every guest in by hand.
    this.open = !g.tutorial.day1;
    this.spawnT = RESTAURANT.firstSpawn;
    this.paceT = 0;
    // Two special guests drop by after the whale on day 2, a day ahead of the merchant: Xiaoxi with the
    // bell and the hermit crab with the conch, so that both robots can be had at the very first stall.
    // They are the first through the door, they wait as long as it takes, and each brings its own
    // treasure whichever is fed first. Whatever is still owed on a later day (an older save, a day 2 cut
    // short) comes the same way, first thing in the morning; and if a bearer still goes unfed, the
    // treasure is left with the stove spirit at nightfall (see handOver).
    this.queue = [];
    if (st.day >= 2) {
      if (owed(st, 'bell')) this.queue.push('xiaoxi');
      if (owed(st, 'conch')) this.queue.push('hermit');
    }
    this.spawned = 0;
    // Once both robots are spoken for, the hermit crab turns up now and then with the other treasures.
    this.specialAt = st.day > 2 && !this.queue.length && !st.spring && Math.random() < RESTAURANT.specialChance ? rand(25, 90) : -1;
    // A spring tide only comes once the island has earned it (see GOAL), and it brings a big yokai:
    // it comes first, and has the island to itself until it has eaten.
    this.bigAt = st.spring ? 12 : -1;
    this.bigGuest = null;
    this.dayT = 0;
  }

  get bigBusy() {
    if (this.bigAt > 0) return true;
    const b = this.bigGuest;
    return !!b && !b.dead && b.state !== 'leave';
  }

  stop() {
    this.open = false;
  }

  sendAllHome() {
    for (const gu of this.guests) if (gu.state !== 'leave') gu.leave(gu.state === 'eat');
  }

  // Nightfall, and a robot's treasure is still owed (its bearer never got a seat, or never got its
  // supper): it is left with the stove spirit, so the two robots can always be had. Returns the names.
  handOver() {
    const st = this.game.state;
    if (st.day < 2) return [];
    const ids = ['bell', 'conch'].filter((k) => owed(st, k));
    for (const k of ids) st.treasures[k] = 1;
    return ids.map((k) => TREASURES[k].name);
  }

  spawn(typeId, opts = {}) {
    const g = this.game;
    const def = YOKAI[typeId];
    let seat = null;
    if (def.kind !== 'big') {
      const free = this.freeSeats();
      if (!free.length) return null;
      seat = pick(free);
    }
    const gu = new Guest(g, typeId, seat, opts);
    if (def.kind === 'big') {
      const lv = g.state.lhLevel;
      gu.reward = { ...def.reward };
      // The token is only handed over while the lighthouse still needs it.
      const owed = (typeId === 'whale' && lv === 1) || (typeId === 'dragon' && lv === 2);
      if (!owed || g.state.tokens[def.reward.token]) gu.reward = { favor: Math.round(def.reward.favor * 1.5) };
      this.bigGuest = gu;
    }
    this.guests.push(gu);
    this.spawned++;
    return gu;
  }

  // How likely each kind of small guest is to be the next through the door. One that came for the dishes
  // of a brighter lamp stays away until the keeper has found what they are made of, and comes seldom
  // for the first days after: the larder of a new ingredient is thin. Somebody else comes instead, so
  // the hall is as busy as ever.
  guestWeight(id) {
    const st = this.game.state;
    const y = YOKAI[id];
    if (y.lv <= 1) return 1;
    if (y.lv > st.lhLevel) return 0;
    const own = Math.max(0, ...y.orders.filter((r) => RECIPES[r].lv === y.lv).map((r) => keen(st, r)));
    // Once its dishes are everyday fare, the newest kind of guest is the most frequent.
    return own * (y.lv === st.lhLevel ? 1.6 : 1);
  }

  pickNormal() {
    const pool = NORMAL_POOL.filter((id) => this.guestWeight(id) > 0);
    return pool.length ? pickBy(pool, (id) => this.guestWeight(id)) : NORMAL_POOL[0];
  }

  // The dragon only comes once everything it asks for can be cooked; until then the whale calls again.
  pickBig() {
    const st = this.game.state;
    const ready = (id) => YOKAI[id].orders.every((r) => keen(st, r) > 0);
    const dragon = st.lhLevel >= 2 && ready('dragon');
    if (st.lhLevel === 1 || !dragon) return 'whale';
    return st.lhLevel === 2 ? 'dragon' : pick(['whale', 'dragon']);
  }

  update(dt) {
    const g = this.game;
    if (this.open) {
      this.dayT += dt;
      const busy = this.bigBusy;
      if (!busy) this.spawnT -= dt * this.pace(dt);
      if (!busy && this.spawnT <= 0 && this.freeSeats().length) {
        const bearer = this.queue.length > 0;
        const type = bearer ? this.queue.shift() : this.pickNormal();
        const opts = {};
        if (bearer) {
          // The treasure-bearers order whichever of the two everyday dishes the kitchen has more of, and
          // never give up waiting (the spirit's pantry covers them too, see Tutorial.rescue).
          const larder = this.larder();
          opts.orders = [this.spare('skewer', larder) > this.spare('soup', larder) ? 'skewer' : 'soup'];
          opts.patience = 9999;
          opts.scripted = true;
          opts.gift = type === 'xiaoxi' ? 'bell' : 'conch';
        }
        const gu = this.spawn(type, opts);
        if (gu && gu.special) this.announceSpecial(gu);
        const atmos = g.build.atmos();
        // The second bearer is right behind the first.
        const early = RESTAURANT.earlyPace[g.state.day] || 1;
        this.spawnT = this.queue.length ? 5 : RESTAURANT.spawnInterval * early * (1 - Math.min(0.4, atmos * RESTAURANT.atmosSpawnBonus)) * rand(0.75, 1.2);
      }
      if (!busy && this.specialAt > 0 && this.dayT > this.specialAt && this.freeSeats().length) {
        this.specialAt = -1;
        const gu = this.spawn('hermit');
        if (gu) this.announceSpecial(gu);
      }
      if (this.bigAt > 0 && this.dayT > this.bigAt) {
        this.bigAt = -1;
        // Like the small guests, it only asks for what the keeper has already found.
        const type = this.pickBig();
        const first = g.tutorial.step === 'whale';
        this.spawn(type, first ? { patience: 9999, scripted: true, dist: 34 } : {});
        this.spawnT = 2.5;
        g.ui.banner(`大妖「${YOKAI[type].name}」顺着大潮上岛了！`, 'big', first ? '' : `它想吃：${YOKAI[type].orders.map((o) => RECIPES[o].name).join('、')}`);
        g.audio.play('big');
      }
    }
    for (let i = this.guests.length - 1; i >= 0; i--) {
      const gu = this.guests[i];
      gu.update(dt);
      if (gu.dead) {
        gu.dispose();
        this.guests.splice(i, 1);
      }
    }
  }

  announceSpecial(gu) {
    const g = this.game;
    g.ui.banner(`有特殊的妖怪上岛了：${gu.def.name}`, 'special', '特殊的妖怪会带着宝贝，好好招待它吧');
    g.audio.play('notify');
  }

  nearestWaiting(pos) {
    let best = null;
    let bd = Infinity;
    for (const gu of this.guests) {
      if (!gu.waiting) continue;
      const p = gu.interactPos();
      const d = Math.hypot(p.x - pos.x, p.z - pos.z);
      const lim = gu.big ? 4.2 : 1.9;
      if (d < lim && d < bd) {
        bd = d;
        best = gu;
      }
    }
    return best;
  }

  clearAll() {
    for (const gu of this.guests) gu.dispose();
    this.guests = [];
  }
}
