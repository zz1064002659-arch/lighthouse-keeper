import * as THREE from 'three';
import { ITEMS, TIDE, TIDE_WEIGHTS, QUALITY, BUILDINGS, favorBonus } from '../data.js';
import { beachPoint, heightAt, WRECK_POS } from '../world/terrain.js';
import { makeTideItem } from '../models/items.js';
import { pickWeighted, rand, pick } from '../util.js';
import { addItem } from '../state.js';

export class TideSystem {
  constructor(game) {
    this.game = game;
    this.items = [];
  }

  rollQuality(big, bonus = 0) {
    const [p1, p2] = big ? TIDE.quality.big : TIDE.quality.normal;
    const r = Math.random();
    if (r < p2 + bonus * 0.5) return 2;
    if (r < p2 + p1 + bonus) return 1;
    return 0;
  }

  place(kind, id, q, angle, t, payload = null) {
    return this.placeAt(kind, id, q, beachPoint(angle, t, this.low), payload);
  }

  placeAt(kind, id, q, p, payload = null) {
    p.y = heightAt(p.x, p.z);
    const mesh = makeTideItem(kind === 'item' ? id : kind, q);
    const size = kind === 'item' ? rand(1.25, 1.6) : 1.3;
    mesh.scale.setScalar(size);
    mesh.position.copy(p);
    mesh.rotation.y = rand(0, Math.PI * 2);
    this.game.scene.add(mesh);
    const it = { kind, id, q, pos: p, mesh, payload, phase: rand(0, 6), base: p.y };
    this.items.push(it);
    return it;
  }

  clear() {
    for (const it of this.items) this.game.scene.remove(it.mesh);
    this.items = [];
  }

  // The morning tide is still on its way in: a small batch lies between the waterline and the high
  // mark, and goes under piece by piece as the sea climbs toward noon.
  spawnMorning() {
    const g = this.game;
    const st = g.state;
    this.clear();
    const big = !!st.spring;
    const high = g.tideLevels().high;
    const low = TIDE.morningLevel[big ? 'spring' : 'neap'] + 0.12;
    let count = TIDE.morningCount + (st.lhLevel - 1) * TIDE.morningPerLevel;
    if (st.tools.net) count = Math.round(count * TIDE.netMult);
    // Mostly ingredients: this is the batch that saves a keeper who opens the doors with an empty larder.
    const weights = { ...TIDE_WEIGHTS[st.lhLevel] };
    for (const id in weights) if (ITEMS[id].kind === 'food') weights[id] *= TIDE.morningFood;
    for (let i = 0; i < count; i++) {
      this.placeAt('item', pickWeighted(weights), this.rollQuality(false), beachPoint(rand(0, Math.PI * 2), Math.random(), low, high));
    }
  }

  // What the evening ebb leaves behind. How much: yesterday's favour. How rare: the lighthouse level.
  spawnEbb() {
    const g = this.game;
    const st = g.state;
    this.clear();
    const big = !!st.spring;
    this.low = g.tideLevels().low;
    let count = TIDE.baseCount + (st.lhLevel - 1) * TIDE.perLevel;
    if (big) count *= TIDE.bigTideMult;
    if (st.tools.net) count *= TIDE.netMult;
    this.bonus = favorBonus(st.favorYesterday);
    count = Math.round(count) + this.bonus;
    const weights = TIDE_WEIGHTS[st.lhLevel];
    for (let i = 0; i < count; i++) {
      const id = pickWeighted(weights);
      // On spring tides most finds lie far out on the flats, and the far ones are better.
      const t = big ? 0.25 + 0.75 * Math.sqrt(Math.random()) : Math.random();
      this.place('item', id, this.rollQuality(big, big && t > 0.55 ? 0.18 : 0), rand(0, Math.PI * 2), t);
    }
    if (big) {
      // The wreck is only reachable when the spring tide drains the flats.
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        const p = WRECK_POS.clone().add(new THREE.Vector3(Math.cos(a) * rand(2.4, 4), 0, Math.sin(a) * rand(2.4, 4)));
        this.placeAt('item', i < 3 ? 'iron' : 'algae', i === 0 ? 2 : 1, p);
      }
    }
    if (st.day === 1) {
      // The first ebb always leaves what tomorrow's big guest will ask for, right below the hall.
      const base = Math.atan2(8.5, 2);
      const guaranteed = ['wood', 'wood', 'wood', 'fish', 'fish', 'fish', 'kelp', 'kelp', 'clam', 'clam', 'algae', 'wood', 'iron', 'algae', 'clam', 'kelp'];
      guaranteed.forEach((id, i) => this.place('item', id, i === 4 ? 1 : 0, base + (i - 7.5) * 0.07, 0.12 + (i % 3) * 0.3));
    }
    if (st.lhLevel > (st.stockLv || 1)) {
      // The first ebb under a brighter lamp: enough of each new ingredient, close in, for tomorrow's new guests.
      const fresh = Object.keys(ITEMS).filter((k) => ITEMS[k].kind === 'food' && ITEMS[k].lv > (st.stockLv || 1) && ITEMS[k].lv <= st.lhLevel);
      const base = Math.atan2(8.5, 2);
      let n = 0;
      for (const id of fresh) {
        for (let i = 0; i < TIDE.firstStock; i++, n++) this.place('item', id, i === 0 ? 1 : 0, base + (n - fresh.length * TIDE.firstStock * 0.5) * 0.09, 0.1 + (n % 3) * 0.22);
      }
    }
    // Guests ask for the new dishes once the keeper has picked the makings up (see `demand` in data.js).
    st.stockLv = st.lhLevel;
    for (const gift of st.gifts) this.place('gift', gift.itemId, 0, rand(0, Math.PI * 2), rand(0, 0.5), gift);
    st.gifts = [];
    const keep = [];
    for (const s of st.stolen) {
      if (Math.random() < TIDE.stolenReturnChance) this.place('crate', null, 0, rand(0, Math.PI * 2), rand(0.2, 0.8), s);
      else keep.push(s);
    }
    st.stolen = keep;
  }

  pickup(it, collector) {
    if (it.flying) return;
    it.flying = { t: 0, collector, from: it.mesh.position.clone() };
  }

  grant(it) {
    const g = this.game;
    const st = g.state;
    if (it.kind === 'item') {
      addItem(st, it.id, it.q, 1);
      const qn = it.q > 0 ? `${QUALITY[it.q].name} ` : '';
      g.ui.floatText(it.pos, `+1 ${qn}${ITEMS[it.id].name}`, it.q > 0 ? QUALITY[it.q].color : '#fff8e8', false, it.id);
      g.audio.play('pickup');
      if (it.q === 2) g.fx.sparkle(it.pos.clone().setY(it.pos.y + 0.5), '#e0b0ff', 14);
    } else if (it.kind === 'gift') {
      const p = it.payload;
      addItem(st, p.itemId, p.q, 1);
      st.coins += p.coins;
      g.audio.play('notify');
      g.ui.banner(`${p.from}的回礼：${QUALITY[p.q].name} ${ITEMS[p.itemId].name}，还有 ${p.coins} 灵贝`, 'gift', p.note ? `字条上写着：「${p.note}」` : '');
      g.fx.hearts(it.pos.clone().setY(it.pos.y + 0.6), 4);
    } else if (it.kind === 'crate') {
      const p = it.payload;
      if (p.kind === 'items') {
        p.items.forEach((x) => addItem(st, x.id, x.q, x.n));
        g.ui.banner('潮水把昨晚被偷走的食材冲回来了！', 'info');
      } else if (p.kind === 'building') {
        st.furniture[p.type] = (st.furniture[p.type] || 0) + 1;
        g.ui.banner(`潮水把被偷走的「${BUILDINGS[p.type].name}」冲回来了`, 'info', '它回到了背包里，可以重新摆上');
      } else if (p.kind === 'coins') {
        st.coins += p.n;
        g.ui.banner(`潮水冲回了 ${p.n} 灵贝`, 'info');
      }
      g.audio.play('pickup');
    }
    g.markDirty();
  }

  // The closest find the keeper could pick up right now (dry and not already on its way).
  nearest(pos, range = 1.9) {
    const level = this.game.waterLevel;
    let best = null;
    let bd = range * range;
    for (const it of this.items) {
      if (it.flying || level > it.base + 0.12) continue;
      const dx = pos.x - it.pos.x;
      const dz = pos.z - it.pos.z;
      const d = dx * dx + dz * dz;
      if (d < bd) {
        bd = d;
        best = it;
      }
    }
    return best;
  }

  update(dt, t) {
    const g = this.game;
    const level = g.waterLevel;
    const rising = level > (this.prevLevel ?? level) + 1e-6;
    this.prevLevel = level;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      if (it.flying) {
        const f = it.flying;
        f.t += dt / 0.28;
        const target = f.collector.pos.clone();
        target.y += 1.1;
        const p = f.from.clone().lerp(target, Math.min(1, f.t));
        p.y += Math.sin(Math.min(1, f.t) * Math.PI) * 0.8;
        it.mesh.position.copy(p);
        it.mesh.scale.multiplyScalar(0.96);
        if (f.t >= 1) {
          g.scene.remove(it.mesh);
          this.items.splice(i, 1);
          // The keeper pockets a find on the spot; the gleaner only stows it and still has to carry it home.
          if (f.collector.stow) f.collector.stow(it);
          else this.grant(it);
        }
        continue;
      }
      const underwater = level > it.base + 0.12;
      if (underwater && !rising) {
        it.mesh.position.y = it.base;
        continue;
      }
      if (underwater) {
        it.washT = (it.washT || 0) + dt;
        it.mesh.position.y = level - 0.1 + Math.sin(t * 2 + it.phase) * 0.05;
        it.mesh.position.x *= 1 + dt * 0.04;
        it.mesh.position.z *= 1 + dt * 0.04;
        it.mesh.scale.multiplyScalar(1 - dt * 0.5);
        if (it.washT > 2.5) {
          g.scene.remove(it.mesh);
          this.items.splice(i, 1);
        }
        continue;
      }
      it.mesh.position.y = it.base + 0.02 + Math.max(0, Math.sin(t * 2 + it.phase)) * 0.04;
      if (it.mesh.userData.beam) it.mesh.userData.beam.material.opacity = 0.3 + Math.sin(t * 3 + it.phase) * 0.12;
      if (it.kind !== 'item') it.mesh.rotation.y += dt * 0.8;
    }
  }

  remaining() {
    return this.items.filter((i) => !i.flying).length;
  }
}

export function makeGift(fromName, lv) {
  const foods = Object.keys(ITEMS).filter((k) => ITEMS[k].lv <= lv && (ITEMS[k].kind === 'food' || k === 'algae'));
  return {
    from: fromName,
    itemId: pick(foods),
    q: Math.random() < 0.55 ? 1 : Math.random() < 0.5 ? 2 : 0,
    coins: Math.floor(rand(2, 7)),
    note: pick(['昨天的饭很好吃。', '灯很亮，路很好找。', '下次还要来！', '谢谢你，守塔人。', '海底捡到的，送你。']),
  };
}
