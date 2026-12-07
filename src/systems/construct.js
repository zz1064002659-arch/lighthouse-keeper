import * as THREE from 'three';
import { DECK, SHOP_POS, LIGHTHOUSE_POS, TOP_H, setDeckLevel, deckSize } from '../world/terrain.js';
import { clamp, mulberry32 } from '../util.js';

const TEAL = '#8ff0e0';
const GOLD = '#ffe9a8';
const backOut = (k) => {
  const c = 1.9;
  const x = k - 1;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
// World height above which a part of each hall tier / each tower drops in from the sky instead of rising.
const TIER_DROP = [0, 3.1, 6.4, 9.3];

function circleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.translate(256, 256);
  g.strokeStyle = '#ffffff';
  g.lineCap = 'round';
  for (const [r, w] of [[244, 5], [226, 2], [150, 3], [142, 1.5]]) {
    g.lineWidth = w;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  }
  // Wave-and-flame glyphs between the two outer rings.
  g.lineWidth = 3;
  for (let i = 0; i < 24; i++) {
    g.save();
    g.rotate((i / 24) * Math.PI * 2);
    g.beginPath();
    if (i % 3 === 0) {
      g.arc(0, -188, 13, 0, Math.PI * 2);
    } else if (i % 3 === 1) {
      g.moveTo(-12, -180);
      g.quadraticCurveTo(-4, -200, 0, -186);
      g.quadraticCurveTo(4, -172, 12, -192);
    } else {
      g.moveTo(0, -204);
      g.lineTo(9, -186);
      g.lineTo(0, -172);
      g.lineTo(-9, -186);
      g.closePath();
    }
    g.stroke();
    g.restore();
  }
  // Seven-pointed star in the middle, one point per tide of the week.
  g.lineWidth = 2.5;
  g.beginPath();
  for (let i = 0; i <= 7; i++) {
    const a = ((i * 3) / 7) * Math.PI * 2 - Math.PI / 2;
    g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 142, Math.sin(a) * 142);
  }
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Remembers where every direct child of a group belongs, lowest first.
function collectParts(group) {
  group.updateWorldMatrix(true, true);
  return group.children.filter((o) => !o.isLight && !o.userData.baked).map((o) => {
    const bb = new THREE.Box3().setFromObject(o);
    return {
      o, y: (bb.min.y + bb.max.y) / 2, h: bb.max.y - bb.min.y, c: bb.getCenter(new THREE.Vector3()),
      pos: o.position.clone(), scale: o.scale.clone(), rotY: o.rotation.y,
    };
  }).filter((p) => Number.isFinite(p.y)).sort((a, b) => a.y - b.y);
}

function resetParts(parts) {
  for (const p of parts) {
    p.o.visible = true;
    p.o.position.copy(p.pos);
    p.o.scale.copy(p.scale);
    p.o.rotation.y = p.rotY;
  }
}

// Raises buildings out of the ground piece by piece: the deck tile by tile, then every beam, wall and
// roof tile of whatever is being built. The stove spirit hovers over the site and conducts.
// The same show builds the first hall, each enlargement of it, and each new lighthouse.
export class Construction {
  constructor(game) {
    this.game = game;
    this.run = null;
    const w = game.world;
    // The buildings stand welded (see bake.js); their loose parts are only out for the count, and for the show.
    this.setBaked(false);
    this.tierParts = w.shop.tiers.map((t) => (t ? collectParts(t) : null));
    this.towerParts = w.lighthouse.models.map((m) => (m ? collectParts(m.group) : null));
    this.setBaked(true);

    const tex = circleTexture();
    this.circle = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: tex, color: TEAL, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }),
    );
    this.circle.rotation.x = -Math.PI / 2;
    this.circle.visible = false;
    game.scene.add(this.circle);
    this.circle2 = this.circle.clone();
    this.circle2.material = this.circle.material.clone();
    game.scene.add(this.circle2);
    this.tileGroup = new THREE.Group();
    game.scene.add(this.tileGroup);
  }

  get active() {
    return !!this.run;
  }

  setBaked(on) {
    const w = this.game.world;
    w.shop.setBaked(on);
    w.lighthouse.setBaked(on);
  }

  // Snap the hall to built / unbuilt at a given size, without any show.
  apply(built, level = 1) {
    const g = this.game;
    const w = g.world;
    setDeckLevel(level);
    w.deck.rebuild();
    DECK.built = built;
    w.deck.group.visible = built;
    w.shop.group.visible = built;
    w.shop.setLevel(level);
    w.scenery.setCleared(built ? level : 0);
    for (const parts of [...this.tierParts, ...this.towerParts]) if (parts) resetParts(parts);
    this.setBaked(true);
    this.clearTiles();
    this.circle.visible = this.circle2.visible = false;
    this.run = null;
    g.buildView = null;
  }

  clearTiles() {
    for (const t of [...this.tileGroup.children]) {
      this.tileGroup.remove(t);
      if (!t.userData.shared) t.material.dispose();
    }
  }

  // The first hall, out of bare ground.
  start(onDone) {
    this.raise(0, 1, onDone);
  }

  // A bigger deck and another tier on the hall.
  expand(level, onDone) {
    this.raise(level - 1, level, onDone);
  }

  raise(from, to, onDone) {
    const g = this.game;
    const w = g.world;
    const rnd = mulberry32(7 + to);
    const old = from > 0 ? deckSize(from) : { cols: 0, rows: 0, w: 0, d: 0 };
    this.apply(from > 0, to);
    this.setBaked(false);
    w.deck.group.visible = true;
    w.shop.group.visible = true;
    const top = w.deck.top;
    top.visible = false;

    // The floor that is already there stays put while new tiles come up around it.
    if (from > 0) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(old.w, 0.3, old.d), top.material);
      slab.position.set(DECK.x0 + old.w / 2, DECK.h - 0.15, DECK.z0 + old.d / 2);
      slab.receiveShadow = true;
      slab.userData.shared = true;
      this.tileGroup.add(slab);
    }
    // New tiles rise in a diagonal sweep from the lighthouse side.
    const tex = top.material.map.clone();
    tex.needsUpdate = true;
    tex.repeat.set(0.5, 0.5);
    const geo = new THREE.BoxGeometry(DECK.cell - 0.05, 0.3, DECK.cell - 0.05);
    const tiles = [];
    for (let col = 0; col < DECK.cols; col++) {
      for (let row = 0; row < DECK.rows; row++) {
        if (col < old.cols && row < old.rows) continue;
        const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: TEAL, emissiveIntensity: 0 });
        const m = new THREE.Mesh(geo, mat);
        m.receiveShadow = true;
        const x = DECK.x0 + (col + 0.5) * DECK.cell;
        const z = DECK.z0 + (row + 0.5) * DECK.cell;
        m.position.set(x, TOP_H - 1.2, z);
        m.visible = false;
        this.tileGroup.add(m);
        tiles.push({ m, x, z, key: col + (DECK.rows - 1 - row) + rnd() * 0.9, spin: (rnd() - 0.5) * 2.4 });
      }
    }
    tiles.sort((a, b) => a.key - b.key);
    const TILE_GAP = 0.085;
    tiles.forEach((t, i) => (t.at = 1.0 + i * TILE_GAP));
    const deckEnd = 1.0 + tiles.length * TILE_GAP + 0.5;

    // Rails, posts and the step pop in once the floor is down.
    const trim = w.deck.group.children.filter((c) => c !== w.deck.grid && c !== top);
    trim.forEach((c, i) => {
      c.userData.cScale = c.scale.clone();
      c.visible = false;
      c.userData.at = deckEnd + i * 0.07;
    });
    const trimEnd = deckEnd + trim.length * 0.07 + 0.4;

    // Then the building, bottom-up; whatever sits above the eaves drops in from the sky.
    const parts = this.tierParts[to];
    const n = parts.length;
    const TIME = clamp(n * 0.075, 3.2, 6.4);
    const dropY = SHOP_POS.y + TIER_DROP[to];
    parts.forEach((p, i) => {
      p.o.visible = false;
      p.at = trimEnd + (i / n) * TIME + rnd() * 0.12;
      p.fromAbove = p.y > dropY;
      p.spin = (rnd() - 0.5) * 1.6;
      p.done = false;
    });
    const center = new THREE.Vector3(DECK.cx, TOP_H, DECK.cz - 1.4);
    this.begin({
      tiles, trim, top, parts, old: [], deckEnd, trimEnd, end: trimEnd + TIME + 1.1, onDone, center,
      size: 17 + (to - 1) * 3, spread: 13 + (to - 1) * 3, total: tiles.length + n, level: to,
      fx: new THREE.Vector3(SHOP_POS.x, SHOP_POS.y + 2.5 + (to - 1) * 2.6, SHOP_POS.z), fxSpread: new THREE.Vector3(7, 3, 3),
      finish: () => this.apply(true, to),
    });
    g.stove.channel = { pos: new THREE.Vector3(DECK.cx, DECK.h + 2.3, DECK.z0 + DECK.d + 1.2) };
  }

  // A new lighthouse: the old tower comes apart from the top, the new one goes up ring by ring.
  raiseTower(to, onDone) {
    const g = this.game;
    const lh = g.world.lighthouse;
    const from = lh.level;
    const rnd = mulberry32(31 + to);
    const old = this.towerParts[from];
    const parts = this.towerParts[to];
    for (const list of this.towerParts) if (list) resetParts(list);
    this.setBaked(false);
    const DOWN = 1.7;
    [...old].reverse().forEach((p, i) => {
      p.at = 0.9 + (i / old.length) * DOWN;
      p.gone = false;
    });
    const t1 = 0.9 + DOWN + 0.8;
    const n = parts.length;
    const TIME = 3.4 + to * 0.9;
    const model = lh.models[to];
    const dropY = LIGHTHOUSE_POS.y + 0.45 + model.H + 0.9;
    model.group.visible = true;
    parts.forEach((p, i) => {
      p.o.visible = false;
      p.at = t1 + (i / n) * TIME + rnd() * 0.1;
      p.fromAbove = p.y > dropY;
      p.spin = (rnd() - 0.5) * 1.2;
      p.done = false;
    });
    const center = new THREE.Vector3(LIGHTHOUSE_POS.x, TOP_H, LIGHTHOUSE_POS.z);
    this.begin({
      tiles: [], trim: [], top: null, parts, old, deckEnd: 0, trimEnd: -1, end: t1 + TIME + 1.0, onDone, center,
      size: 11, spread: 7.5, total: n, level: to, swapAt: t1 - 0.3,
      swap: () => lh.setLevel(to),
      fx: new THREE.Vector3(LIGHTHOUSE_POS.x, LIGHTHOUSE_POS.y + model.H * 0.55, LIGHTHOUSE_POS.z), fxSpread: new THREE.Vector3(4, model.H * 0.9, 4),
      finish: () => {
        for (const list of this.towerParts) if (list) resetParts(list);
        this.setBaked(true);
        lh.setLevel(to);
        this.circle.visible = this.circle2.visible = false;
        this.run = null;
      },
    });
    const d = lh.doorWorld;
    g.stove.channel = { pos: new THREE.Vector3(d.x + (d.x - LIGHTHOUSE_POS.x) * 0.5, TOP_H + 2.6, d.z + (d.z - LIGHTHOUSE_POS.z) * 0.5) };
  }

  begin(run) {
    this.circle.visible = this.circle2.visible = true;
    this.circle.position.set(run.center.x, TOP_H + 0.06, run.center.z);
    this.circle2.position.set(run.center.x, TOP_H + 0.08, run.center.z);
    this.run = { t: 0, wispT: 0, swapped: false, ...run };
    this.game.audio.play('magic');
  }

  update(dt, t) {
    const r = this.run;
    if (!r) return;
    const g = this.game;
    r.t += dt;
    const k = clamp(r.t / r.end, 0, 1);

    // Magic circle: fades in, spins, flares at the end.
    const fade = Math.min(1, r.t / 0.9) * (1 - clamp((r.t - r.end + 0.8) / 0.8, 0, 1));
    const size = r.size + Math.sin(t * 2) * 0.3;
    this.circle.scale.setScalar(size * Math.min(1, 0.4 + r.t * 0.8));
    this.circle2.scale.setScalar(size * 0.62);
    this.circle.rotation.z = t * 0.35;
    this.circle2.rotation.z = -t * 0.6;
    this.circle.material.opacity = fade * 0.75;
    this.circle2.material.opacity = fade * 0.6;

    r.wispT -= dt;
    if (r.wispT <= 0) {
      r.wispT = 0.07;
      const p = new THREE.Vector3(r.center.x + (Math.random() - 0.5) * r.spread, TOP_H + 0.1, r.center.z + (Math.random() - 0.5) * r.spread);
      g.fx.sprite(g.fx.tex.soft, p, { color: Math.random() < 0.3 ? GOLD : TEAL, size: 0.22, vel: new THREE.Vector3(0, 1.6 + Math.random() * 1.6, 0), life: 1.3, additive: true });
    }

    let placed = 0;
    for (const tile of r.tiles) {
      const a = clamp((r.t - tile.at) / 0.5, 0, 1);
      if (a <= 0) continue;
      placed++;
      if (!tile.m.visible) {
        tile.m.visible = true;
        g.audio.play('tick', placed / r.total);
      }
      const e = backOut(a);
      tile.m.position.y = TOP_H - 1.2 + (DECK.h - 0.15 - (TOP_H - 1.2)) * e;
      tile.m.rotation.y = tile.spin * (1 - a) ** 2;
      tile.m.scale.setScalar(0.3 + 0.7 * Math.min(1, a * 1.6));
      tile.m.material.emissiveIntensity = (1 - clamp((r.t - tile.at) / 1.1, 0, 1)) * 1.6;
      if (a >= 1 && !tile.landed) {
        tile.landed = true;
        if (placed % 4 === 0) g.fx.ring(new THREE.Vector3(tile.x, DECK.h + 0.03, tile.z), 1.1, TEAL);
      }
    }

    for (const c of r.trim) {
      const a = clamp((r.t - c.userData.at) / 0.4, 0, 1);
      if (a <= 0) continue;
      if (!c.visible) {
        c.visible = true;
        g.audio.play('tick', 0.5 + Math.random() * 0.2);
      }
      const s = c.userData.cScale;
      const e = backOut(a);
      c.scale.set(s.x * e, s.y * e, s.z * e);
    }
    if (!r.swapped && r.top && r.t > r.trimEnd) {
      // The loose tiles fuse into the real deck under a flash.
      r.swapped = true;
      this.clearTiles();
      r.top.visible = true;
      DECK.built = true;
      g.fx.ring(new THREE.Vector3(DECK.cx, DECK.h + 0.05, DECK.cz), 8 + r.level, '#ffffff');
      g.audio.play('build');
      g.shake = 0.15;
    }

    // What is being replaced comes apart from the top and drifts off as light.
    for (const p of r.old) {
      const a = clamp((r.t - p.at) / 0.55, 0, 1);
      if (a <= 0 || p.gone) continue;
      const e = a * a;
      p.o.position.set(p.pos.x, p.pos.y + e * 1.8, p.pos.z);
      const s = 1 - e * 0.9;
      p.o.scale.set(p.scale.x * s, p.scale.y * s, p.scale.z * s);
      p.o.rotation.y = p.rotY + e * 1.4;
      if (a >= 1) {
        p.gone = true;
        p.o.visible = false;
        g.fx.sparkle(p.c, Math.random() < 0.5 ? GOLD : TEAL, 4);
        g.audio.play('tick', 1 - Math.random() * 0.4);
      }
    }
    if (r.swap && !r.swapDone && r.t > r.swapAt) {
      r.swapDone = true;
      r.swap();
      g.fx.ring(new THREE.Vector3(r.center.x, TOP_H + 0.5, r.center.z), 6, '#ffffff');
      g.audio.play('build');
    }

    let i = 0;
    for (const p of r.parts) {
      i++;
      const a = clamp((r.t - p.at) / 0.55, 0, 1);
      if (a <= 0 || p.done) continue;
      if (!p.o.visible) {
        p.o.visible = true;
        if (i % 2 === 0) g.audio.play('tick', (r.tiles.length + i) / r.total);
        if (i % 5 === 0) g.fx.sparkle(p.c, TEAL, 5);
      }
      const e = backOut(a);
      const off = (p.fromAbove ? 4.5 : -(1.2 + Math.min(p.h, 2.5) * 0.6)) * (1 - e);
      p.o.position.set(p.pos.x, p.pos.y + off, p.pos.z);
      const s = 0.15 + 0.85 * Math.min(1, e);
      p.o.scale.set(p.scale.x * s, p.scale.y * s, p.scale.z * s);
      p.o.rotation.y = p.rotY + p.spin * (1 - a) ** 2;
      if (a >= 1) {
        p.done = true;
        p.o.position.copy(p.pos);
        p.o.scale.copy(p.scale);
        p.o.rotation.y = p.rotY;
      }
    }

    if (k >= 1) {
      const done = r.onDone;
      r.finish();
      g.stove.channel = null;
      for (let j = 0; j < 6; j++) {
        const o = new THREE.Vector3((Math.random() - 0.5) * r.fxSpread.x, (Math.random() - 0.5) * r.fxSpread.y, (Math.random() - 0.5) * r.fxSpread.z);
        g.fx.sparkle(r.fx.clone().add(o), j % 2 ? GOLD : TEAL, 14);
      }
      g.fx.ring(new THREE.Vector3(r.center.x, DECK.h + 0.05, r.center.z), r.size * 0.65, GOLD);
      g.audio.play('upgrade');
      g.shake = 0.25;
      done?.();
    }
  }
}
