import * as THREE from 'three';
import { BUILDINGS } from '../data.js';
import { DECK } from '../world/terrain.js';
import { makeBuilding } from '../models/items.js';

const UP = new THREE.Vector3(0, 1, 0);

// Furniture stands in the cells of the deck grid. Railings are the exception: they sit on the
// lines between cells (b.e = 'h' along x, 'v' along z) and take up no cell at all.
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

  edgeCenter(e, col, row) {
    return e === 'h'
      ? new THREE.Vector3(DECK.x0 + (col + 0.5) * DECK.cell, DECK.h, DECK.z0 + row * DECK.cell)
      : new THREE.Vector3(DECK.x0 + col * DECK.cell, DECK.h, DECK.z0 + (row + 0.5) * DECK.cell);
  }

  // The stretch of the seaward edge in front of the step stays open: it is the way in.
  isGate(e, col, row) {
    return e === 'h' && row === DECK.rows && Math.abs(DECK.x0 + (col + 0.5) * DECK.cell - DECK.cx) < 1.0;
  }

  rebuild() {
    for (const o of this.objs) this.game.scene.remove(o.mesh);
    this.objs = [];
    for (const b of this.game.state.buildings) this.spawnMesh(b);
  }

  spawnMesh(b) {
    const mesh = makeBuilding(b.type);
    if (b.e) {
      mesh.position.copy(this.edgeCenter(b.e, b.col, b.row));
      mesh.rotation.y = b.e === 'v' ? Math.PI / 2 : 0;
    } else {
      mesh.position.copy(this.cellCenter(b.col, b.row));
      mesh.rotation.y = (b.rot * Math.PI) / 2;
    }
    this.game.scene.add(mesh);
    const obj = { b, mesh, pop: 0 };
    this.objs.push(obj);
    return obj;
  }

  occupied(col, row) {
    return this.objs.find((o) => !o.b.e && o.b.col === col && o.b.row === row);
  }

  edgeTaken(e, col, row) {
    return this.objs.find((o) => o.b.e === e && o.b.col === col && o.b.row === row);
  }

  seats() {
    const out = [];
    for (const o of this.objs) {
      if (o.b.type !== 'table' || o.hidden) continue;
      const rotY = (o.b.rot * Math.PI) / 2;
      const seat = o.mesh.userData.seatOffset.clone().applyAxisAngle(UP, rotY).add(o.mesh.position);
      const dish = o.mesh.userData.dishOffset.clone().applyAxisAngle(UP, rotY).add(o.mesh.position);
      out.push({ key: `${o.b.col},${o.b.row}`, obj: o, pos: seat, dish, table: o.mesh.position.clone() });
    }
    return out;
  }

  // What a thief could carry off. Railings are nailed down; the last table is never taken.
  stealable(exclude = new Set()) {
    const live = this.objs.filter((o) => !o.hidden && !o.b.e && !exclude.has(o));
    const tables = live.filter((o) => o.b.type === 'table');
    return tables.length > 1 ? live : live.filter((o) => o.b.type !== 'table');
  }

  atmos() {
    return this.objs.reduce((s, o) => s + (o.hidden ? 0 : BUILDINGS[o.b.type].atmos), 0);
  }

  obstacles() {
    const half = DECK.cell / 2;
    return this.objs.filter((o) => !o.hidden).map((o) => {
      const p = o.mesh.position;
      // low: the keeper can hop over it (railings, and the furniture that stands no higher than one).
      if (o.b.e === 'h') return { x: p.x, z: p.z, hw: half, hd: 0.2, low: true };
      if (o.b.e === 'v') return { x: p.x, z: p.z, hw: 0.2, hd: half, low: true };
      return { x: p.x, z: p.z, r: o.b.type === 'table' ? 0.5 : 0.35, low: o.b.type === 'table' || o.b.type === 'flowerBox' };
    });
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
    this.hover = null;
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
    this.marked = null;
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

  // Nearest grid line to a point on the deck, or null if the pointer is well off it.
  snapEdge(p) {
    const fx = (p.x - DECK.x0) / DECK.cell;
    const fz = (p.z - DECK.z0) / DECK.cell;
    if (fx < -0.7 || fx > DECK.cols + 0.7 || fz < -0.7 || fz > DECK.rows + 0.7) return null;
    const cx = Math.min(DECK.cols, Math.max(0, fx));
    const cz = Math.min(DECK.rows, Math.max(0, fz));
    const hRow = Math.round(cz);
    const vCol = Math.round(cx);
    if (Math.abs(cz - hRow) <= Math.abs(cx - vCol)) {
      return { e: 'h', col: Math.min(DECK.cols - 1, Math.floor(cx)), row: hRow, d: Math.abs(fz - hRow) };
    }
    return { e: 'v', col: vCol, row: Math.min(DECK.rows - 1, Math.floor(cz)), d: Math.abs(fx - vCol) };
  }

  pointer(raycaster) {
    if (!this.mode) return;
    const p = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(this.plane, p)) return;
    const col = Math.floor((p.x - DECK.x0) / DECK.cell);
    const row = Math.floor((p.z - DECK.z0) / DECK.cell);
    const inside = col >= 0 && col < DECK.cols && row >= 0 && row < DECK.rows;
    const edge = this.snapEdge(p);
    if (this.mode === 'place' && BUILDINGS[this.type].edge) {
      this.hover = edge;
      this.ghost.visible = !!edge;
      if (edge) {
        this.ghost.position.copy(this.edgeCenter(edge.e, edge.col, edge.row));
        this.ghost.rotation.y = edge.e === 'v' ? Math.PI / 2 : 0;
        const ok = !this.edgeTaken(edge.e, edge.col, edge.row) && !this.isGate(edge.e, edge.col, edge.row);
        this.tint(ok);
      }
      return;
    }
    if (this.mode === 'place') {
      this.hover = inside ? { col, row } : null;
      this.ghost.visible = inside;
      if (inside) {
        this.ghost.position.copy(this.cellCenter(col, row));
        this.ghost.rotation.y = (this.rot * Math.PI) / 2;
        this.tint(!this.occupied(col, row) && this.stock(this.type) > 0);
      }
      return;
    }
    // Taking back: a railing right under the pointer wins over the cell it borders.
    let target = edge && edge.d < 0.24 ? this.edgeTaken(edge.e, edge.col, edge.row) : null;
    if (!target && inside) target = this.occupied(col, row);
    if (!target && edge && edge.d < 0.45) target = this.edgeTaken(edge.e, edge.col, edge.row);
    this.hover = target ? { obj: target } : null;
    this.mark(target);
  }

  tint(ok) {
    this.ghost.traverse((o) => o.isMesh && !o.userData.isOutline && o.material.color.set(ok ? '#7dff9a' : '#ff6a6a'));
  }

  // The piece about to be taken back bobs up a little.
  mark(obj) {
    if (this.marked === obj) return;
    if (this.marked && this.objs.includes(this.marked)) this.marked.mesh.position.y = DECK.h;
    this.marked = obj || null;
    if (obj) obj.mesh.position.y = DECK.h + 0.22;
  }

  click() {
    const g = this.game;
    if (!this.mode || !this.hover) return;
    if (this.mode === 'place') {
      const type = this.type;
      const edge = !!BUILDINGS[type].edge;
      const { col, row, e } = this.hover;
      if (edge) {
        if (this.isGate(e, col, row)) return g.ui.toast('这里是台阶，留着给客人和你进出');
        if (this.edgeTaken(e, col, row)) return g.ui.toast('这条边上已经有栏杆了');
      } else if (this.occupied(col, row)) return g.ui.toast('这一格已经有东西了');
      if (!this.stock(type)) {
        g.audio.play('error');
        return this.stop();
      }
      g.state.furniture[type]--;
      const b = edge ? { type, e, col, row } : { type, col, row, rot: this.rot };
      g.state.buildings.push(b);
      const obj = this.spawnMesh(b);
      obj.pop = 0.001;
      g.audio.play('build');
      g.fx.puff(obj.mesh.position.clone().setY(DECK.h + 0.3), '#f4e6c8', edge ? 6 : 10, 1.6, 0.6);
      if (edge) this.nudgePlayer(obj);
      // Out of that piece: put the tool down.
      if (!this.stock(type)) this.stop();
      g.markDirty();
      g.tutorial.onPlace(type);
    } else {
      const o = this.hover.obj;
      if (!o || !this.objs.includes(o)) return;
      if (!o.b.e && g.restaurant.seatBusy(`${o.b.col},${o.b.row}`)) return g.ui.toast('有客人正坐在这里');
      this.marked = null;
      this.hover = null;
      this.removeObj(o);
      g.state.furniture[o.b.type] = this.stock(o.b.type) + 1;
      g.audio.play('build');
      g.ui.toast(`把${BUILDINGS[o.b.type].name}收回了背包`);
      if (!this.objs.length) this.stop();
      g.markDirty();
    }
  }

  // A railing dropped on the keeper's toes pushes her to the nearer side.
  nudgePlayer(obj) {
    const p = this.game.player.pos;
    const c = obj.mesh.position;
    const half = DECK.cell / 2;
    if (obj.b.e === 'h' && Math.abs(p.x - c.x) < half && Math.abs(p.z - c.z) < 0.3) p.z = c.z + (p.z >= c.z ? 0.34 : -0.34);
    if (obj.b.e === 'v' && Math.abs(p.z - c.z) < half && Math.abs(p.x - c.x) < 0.3) p.x = c.x + (p.x >= c.x ? 0.34 : -0.34);
  }

  // The deck has grown: railings along the old east and south edges move out with it.
  onExpand(oldCols, oldRows) {
    const st = this.game.state;
    for (const b of st.buildings) {
      if (b.e === 'v' && b.col === oldCols) b.col = DECK.cols;
      if (b.e === 'h' && b.row === oldRows) b.row = DECK.rows;
    }
    // Two railings can end up on one line, or one can land on the new step: those go back in the bag.
    const seen = new Set();
    st.buildings = st.buildings.filter((b) => {
      if (!b.e) return true;
      const key = `${b.e},${b.col},${b.row}`;
      if (seen.has(key) || this.isGate(b.e, b.col, b.row)) {
        st.furniture[b.type] = (st.furniture[b.type] || 0) + 1;
        return false;
      }
      seen.add(key);
      return true;
    });
    this.rebuild();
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
