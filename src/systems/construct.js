import * as THREE from 'three';
import { DECK, SHOP_POS, TOP_H } from '../world/terrain.js';
import { plankTexture } from '../world/props.js';
import { clamp, mulberry32 } from '../util.js';

const TEAL = '#8ff0e0';
const backOut = (k) => {
  const c = 1.9;
  const x = k - 1;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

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

// Raises the hall out of the ground piece by piece: first the deck, tile by tile, then every beam,
// wall and roof tile of the hut. The stove spirit hovers over the site and conducts.
export class Construction {
  constructor(game) {
    this.game = game;
    this.run = null;
    const shop = game.world.shop.group;
    // Remember where every part of the hut belongs.
    shop.updateMatrixWorld(true);
    this.parts = shop.children.filter((o) => !o.isLight).map((o) => {
      const bb = new THREE.Box3().setFromObject(o);
      const transparent = o.isMesh && o.material.transparent && o.material.opacity === 0;
      return {
        o, y: (bb.min.y + bb.max.y) / 2, h: bb.max.y - bb.min.y, c: bb.getCenter(new THREE.Vector3()),
        pos: o.position.clone(), scale: o.scale.clone(), rotY: o.rotation.y, smoke: transparent,
      };
    }).filter((p) => !p.smoke && Number.isFinite(p.y));
    this.parts.sort((a, b) => a.y - b.y);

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

  // Snap the world to built / unbuilt without any show.
  apply(built) {
    const w = this.game.world;
    DECK.built = built;
    w.deck.group.visible = built;
    w.shop.group.visible = built;
    for (const c of w.deck.group.children) {
      if (c !== w.deck.grid) c.visible = true;
      if (c.userData.cScale) c.scale.copy(c.userData.cScale);
    }
    for (const p of this.parts) {
      p.o.visible = true;
      p.o.position.copy(p.pos);
      p.o.scale.copy(p.scale);
      p.o.rotation.y = p.rotY;
    }
    this.clearTiles();
    this.circle.visible = this.circle2.visible = false;
    this.run = null;
  }

  clearTiles() {
    for (const t of [...this.tileGroup.children]) {
      this.tileGroup.remove(t);
      t.material.dispose();
    }
  }

  start(onDone) {
    const g = this.game;
    const w = g.world;
    const rnd = mulberry32(7);
    this.apply(false);

    // Deck tiles, rising in a diagonal sweep from the lighthouse side.
    const tex = plankTexture();
    tex.repeat.set(0.5, 0.5);
    const geo = new THREE.BoxGeometry(DECK.cell - 0.05, 0.3, DECK.cell - 0.05);
    const tiles = [];
    for (let col = 0; col < DECK.cols; col++) {
      for (let row = 0; row < DECK.rows; row++) {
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
    const trim = w.deck.group.children.filter((c) => c !== w.deck.grid).slice(1);
    const top = w.deck.group.children[0];
    w.deck.group.visible = true;
    top.visible = false;
    trim.forEach((c, i) => {
      c.userData.cScale = c.userData.cScale || c.scale.clone();
      c.visible = false;
      c.userData.at = deckEnd + i * 0.07;
    });
    const trimEnd = deckEnd + trim.length * 0.07 + 0.4;

    // Hut parts bottom-up; the last few (roof, ridge, lanterns) drop in from above.
    w.shop.group.visible = true;
    const n = this.parts.length;
    const HUT_TIME = 6.2;
    this.parts.forEach((p, i) => {
      p.o.visible = false;
      p.at = trimEnd + (i / n) * HUT_TIME + rnd() * 0.12;
      p.fromAbove = p.y > SHOP_POS.y + 3.1;
      p.spin = (rnd() - 0.5) * 1.6;
      p.done = false;
    });
    const end = trimEnd + HUT_TIME + 1.1;

    this.circle.visible = this.circle2.visible = true;
    this.circle.position.set(DECK.cx, TOP_H + 0.06, DECK.cz - 1.4);
    this.circle2.position.set(DECK.cx, TOP_H + 0.08, DECK.cz - 1.4);
    this.run = { t: 0, tiles, trim, top, deckEnd, trimEnd, end, onDone, wispT: 0, swapped: false, total: tiles.length + n };
    g.audio.play('magic');
    g.stove.channel = { pos: new THREE.Vector3(DECK.cx, DECK.h + 2.3, DECK.z0 + DECK.d + 1.2) };
  }

  update(dt, t) {
    const r = this.run;
    if (!r) return;
    const g = this.game;
    r.t += dt;
    const k = clamp(r.t / r.end, 0, 1);

    // Magic circle: fades in, spins, flares at the end.
    const fade = Math.min(1, r.t / 0.9) * (1 - clamp((r.t - r.end + 0.8) / 0.8, 0, 1));
    const size = 17 + Math.sin(t * 2) * 0.3;
    this.circle.scale.setScalar(size * Math.min(1, 0.4 + r.t * 0.8));
    this.circle2.scale.setScalar(size * 0.62);
    this.circle.rotation.z = t * 0.35;
    this.circle2.rotation.z = -t * 0.6;
    this.circle.material.opacity = fade * 0.75;
    this.circle2.material.opacity = fade * 0.6;

    r.wispT -= dt;
    if (r.wispT <= 0) {
      r.wispT = 0.07;
      const p = new THREE.Vector3(DECK.cx + (Math.random() - 0.5) * 13, TOP_H + 0.1, DECK.cz - 1.4 + (Math.random() - 0.5) * 13);
      g.fx.sprite(g.fx.tex.soft, p, { color: Math.random() < 0.3 ? '#ffe9a8' : TEAL, size: 0.22, vel: new THREE.Vector3(0, 1.6 + Math.random() * 1.6, 0), life: 1.3, additive: true });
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
    if (!r.swapped && r.t > r.trimEnd) {
      // The loose tiles fuse into the real deck under a flash.
      r.swapped = true;
      this.clearTiles();
      r.top.visible = true;
      DECK.built = true;
      g.fx.ring(new THREE.Vector3(DECK.cx, DECK.h + 0.05, DECK.cz), 8, '#ffffff');
      g.audio.play('build');
      g.shake = 0.15;
    }

    let i = 0;
    for (const p of this.parts) {
      i++;
      const a = clamp((r.t - p.at) / 0.55, 0, 1);
      if (a <= 0 || p.done) continue;
      if (!p.o.visible) {
        p.o.visible = true;
        if (i % 2 === 0) g.audio.play('tick', (r.tiles.length + i) / r.total);
        if (i % 5 === 0) g.fx.sparkle(p.c, TEAL, 5);
      }
      const e = backOut(a);
      const off = (p.fromAbove ? 4.5 : -(1.2 + p.h * 0.6)) * (1 - e);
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
      this.apply(true);
      g.stove.channel = null;
      const c = new THREE.Vector3(SHOP_POS.x, SHOP_POS.y + 2.5, SHOP_POS.z);
      for (let j = 0; j < 5; j++) g.fx.sparkle(c.clone().add(new THREE.Vector3((Math.random() - 0.5) * 7, Math.random() * 3, (Math.random() - 0.5) * 3)), j % 2 ? '#ffe9a8' : TEAL, 14);
      g.fx.ring(new THREE.Vector3(DECK.cx, DECK.h + 0.05, DECK.cz - 1.4), 11, '#ffe9a8');
      g.audio.play('upgrade');
      g.shake = 0.25;
      done?.();
    }
  }
}
