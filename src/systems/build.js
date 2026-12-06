import * as THREE from 'three';
import { BUILDINGS } from '../data.js';
import { DECK } from '../world/terrain.js';
import { makeBuilding } from '../models/items.js';

export class BuildSystem {
  constructor(game) {
    this.game = game;
    this.objs = [];
    this.mode = null;
    this.type = null;
    this.rot = 2;
    this.ghost = null;
    this.hover = null;
    this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -DECK.h);
  }

  cellCenter(col, row) {
    return new THREE.Vector3(DECK.x0 + (col + 0.5) * DECK.cell, DECK.h, DECK.z0 + (row + 0.5) * DECK.cell);
  }

  rebuild() {
    for (const o of this.objs) this.game.scene.remove(o.mesh);
    this.objs = [];
    for (const b of this.game.state.buildings) this.spawnMesh(b);
  }

  spawnMesh(b) {
    const mesh = makeBuilding(b.type);
    mesh.position.copy(this.cellCenter(b.col, b.row));
    mesh.rotation.y = (b.rot * Math.PI) / 2;
    this.game.scene.add(mesh);
    const obj = { b, mesh, pop: 0 };
    this.objs.push(obj);
    return obj;
  }

  occupied(col, row) {
    return this.objs.find((o) => o.b.col === col && o.b.row === row);
  }

  seats() {
    const out = [];
    for (const o of this.objs) {
      if (o.b.type !== 'table' || o.hidden) continue;
      const rotY = (o.b.rot * Math.PI) / 2;
      const seat = o.mesh.userData.seatOffset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY).add(o.mesh.position);
      const dish = o.mesh.userData.dishOffset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY).add(o.mesh.position);
      out.push({ key: `${o.b.col},${o.b.row}`, obj: o, pos: seat, dish, table: o.mesh.position.clone() });
    }
    return out;
  }

  stealable(exclude = new Set()) {
    const live = this.objs.filter((o) => !o.hidden && !exclude.has(o));
    const tables = live.filter((o) => o.b.type === 'table');
    return tables.length > 1 ? live : live.filter((o) => o.b.type !== 'table');
  }

  atmos() {
    return this.objs.reduce((s, o) => s + (o.hidden ? 0 : BUILDINGS[o.b.type].atmos), 0);
  }

  obstacles() {
    return this.objs.filter((o) => !o.hidden).map((o) => ({ x: o.mesh.position.x, z: o.mesh.position.z, r: o.b.type === 'table' ? 0.5 : 0.35 }));
  }

  stock(type) {
    return this.game.state.furniture[type] || 0;
  }

  start(type) {
    this.cancelGhost();
    if (type !== 'remove' && !this.stock(type)) {
      this.stop();
      return;
    }
    this.mode = type === 'remove' ? 'remove' : 'place';
    this.type = type === 'remove' ? null : type;
    if (this.mode === 'place') {
      this.ghost = makeBuilding(type);
      this.ghost.traverse((o) => {
        if (o.userData.isOutline) o.visible = false;
        else if (o.isMesh) {
          o.material = new THREE.MeshBasicMaterial({ color: '#7dff9a', transparent: true, opacity: 0.45, depthWrite: false });
          o.castShadow = false;
        }
      });
      this.ghost.visible = false;
      this.game.scene.add(this.ghost);
    }
    this.game.world.deck.grid.visible = true;
  }

  cancelGhost() {
    if (this.ghost) this.game.scene.remove(this.ghost);
    this.ghost = null;
    this.objs.forEach((o) => o.mesh.traverse((m) => {
      if (m.isMesh && m.userData.origEmissive !== undefined) {
        m.material.emissive?.setHex(m.userData.origEmissive);
        delete m.userData.origEmissive;
      }
    }));
  }

  stop() {
    this.cancelGhost();
    this.mode = null;
    this.type = null;
    this.hover = null;
    this.game.world.deck.grid.visible = false;
  }

  rotate() {
    this.rot = (this.rot + 1) % 4;
  }

  pointer(raycaster) {
    if (!this.mode) return;
    const p = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(this.plane, p)) return;
    const col = Math.floor((p.x - DECK.x0) / DECK.cell);
    const row = Math.floor((p.z - DECK.z0) / DECK.cell);
    const inside = col >= 0 && col < DECK.cols && row >= 0 && row < DECK.rows;
    this.hover = inside ? { col, row } : null;
    if (this.mode === 'place' && this.ghost) {
      this.ghost.visible = inside;
      if (inside) {
        this.ghost.position.copy(this.cellCenter(col, row));
        this.ghost.rotation.y = (this.rot * Math.PI) / 2;
        const ok = !this.occupied(col, row) && this.stock(this.type) > 0;
        this.ghost.traverse((o) => o.isMesh && o.material.color.set(ok ? '#7dff9a' : '#ff6a6a'));
      }
    }
  }

  click() {
    const g = this.game;
    if (!this.mode || !this.hover) return;
    const { col, row } = this.hover;
    if (this.mode === 'place') {
      if (this.occupied(col, row)) return g.ui.toast('这一格已经有东西了');
      if (!this.stock(this.type)) {
        g.audio.play('error');
        return this.stop();
      }
      const type = this.type;
      g.state.furniture[type]--;
      const b = { type, col, row, rot: this.rot };
      g.state.buildings.push(b);
      const obj = this.spawnMesh(b);
      obj.pop = 0.001;
      g.audio.play('build');
      g.fx.puff(obj.mesh.position.clone().setY(DECK.h + 0.3), '#f4e6c8', 10, 1.6, 0.6);
      // Out of that piece: put the tool down.
      if (!this.stock(type)) this.stop();
      g.markDirty();
      g.tutorial.onPlace();
    } else {
      const o = this.occupied(col, row);
      if (!o) return;
      if (g.restaurant.seatBusy(`${col},${row}`)) return g.ui.toast('有客人正坐在这里');
      this.removeObj(o);
      g.state.furniture[o.b.type] = this.stock(o.b.type) + 1;
      g.audio.play('build');
      g.ui.toast(`把${BUILDINGS[o.b.type].name}收回了背包`);
      if (!this.objs.length) this.stop();
      g.markDirty();
    }
  }

  removeObj(o) {
    this.game.scene.remove(o.mesh);
    this.objs = this.objs.filter((x) => x !== o);
    this.game.state.buildings = this.game.state.buildings.filter((b) => b !== o.b);
  }

  update(dt, t) {
    for (const o of this.objs) {
      if (o.pop > 0) {
        o.pop = Math.min(1, o.pop + dt * 3);
        const s = 1 + Math.sin(o.pop * Math.PI) * 0.25;
        o.mesh.scale.setScalar(o.pop < 1 ? Math.min(1, o.pop * 1.5) * s : 1);
        if (o.pop >= 1) o.pop = 0;
      }
      const sw = o.mesh.userData.swing;
      if (sw) sw.rotation.z = Math.sin(t * 1.8 + o.b.col) * 0.12;
    }
  }
}
