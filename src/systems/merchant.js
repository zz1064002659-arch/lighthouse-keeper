import * as THREE from 'three';
import { makeBoat, makeHumanModel } from '../models/characters.js';
import { DOCK, heightAt } from '../world/terrain.js';
import { TREASURES, TOOLS, MERCHANT_GOODS } from '../data.js';
import { addItem } from '../state.js';
import { damp } from '../util.js';

const DOCKED = new THREE.Vector3(DOCK.x1 - 3.2, 0, DOCK.z + 3.0);
const FAR = new THREE.Vector3(90, 0, 40);

export class Merchant {
  constructor(game) {
    this.game = game;
    this.boat = makeBoat();
    this.boat.visible = false;
    game.scene.add(this.boat);
    this.human = makeHumanModel('#6a4a8a').root;
    this.human.visible = false;
    game.scene.add(this.human);
    this.state = 'away';
    this.boatPos = FAR.clone();
    this.standPos = new THREE.Vector3(DOCK.x1 - 1.2, DOCK.h, DOCK.z);
    this.t = 0;
  }

  get present() {
    return this.state === 'docked';
  }

  arrive() {
    if (this.state !== 'away') return;
    this.state = 'arriving';
    this.boatPos.copy(FAR);
    this.boat.visible = true;
    this.human.visible = false;
  }

  leave() {
    if (this.state === 'away') return;
    this.state = 'leaving';
    this.human.visible = false;
  }

  // The boat that brought the keeper pulls away from the dock and heads back to the human side.
  depart() {
    this.boatPos.copy(DOCKED);
    this.boat.position.set(DOCKED.x, this.game.waterLevel + 0.35, DOCKED.z);
    this.boat.rotation.set(0, Math.PI, 0);
    this.boat.visible = true;
    this.human.visible = false;
    this.state = 'leaving';
  }

  reset() {
    this.state = 'away';
    this.boat.visible = false;
    this.human.visible = false;
  }

  trade(id) {
    const g = this.game;
    const st = g.state;
    if (!st.treasures[id]) return;
    const tool = TREASURES[id].trade;
    st.treasures[id]--;
    if (st.tools[tool]) {
      st.coins += 35;
      g.ui.toast(`你已经有${TOOLS[tool].name}了，行商用 35 灵贝收下了「${TREASURES[id].name}」`);
    } else {
      st.tools[tool] = true;
      g.ui.banner(`换到了「${TOOLS[tool].name}」`, 'gift', `${TOOLS[tool].from}的东西：${TOOLS[tool].desc}`);
      if (tool === 'robot') g.robot.enable();
    }
    g.audio.play('upgrade');
    g.markDirty();
  }

  buy(id) {
    const g = this.game;
    const st = g.state;
    const good = MERCHANT_GOODS.find((x) => x.id === id);
    if (!good) return;
    if (good.once && st.tools[good.id]) return;
    if (st.coins < good.cost) {
      g.audio.play('error');
      return g.ui.toast('灵贝不够');
    }
    st.coins -= good.cost;
    if (id === 'oil') st.oil = Math.min(g.lhCap(), st.oil + 4);
    else if (id === 'wood') addItem(st, 'wood', 0, 3);
    else if (id === 'iron') addItem(st, 'iron', 0, 2);
    else if (id === 'bell') st.tools.bell = true;
    g.audio.play('coin');
    g.ui.toast(`买下了${good.name}`);
    g.markDirty();
  }

  update(dt) {
    this.t += dt;
    const level = this.game.waterLevel;
    if (this.state === 'arriving') {
      this.boatPos.x = damp(this.boatPos.x, DOCKED.x, 0.7, dt);
      this.boatPos.z = damp(this.boatPos.z, DOCKED.z, 0.7, dt);
      if (this.boatPos.distanceTo(DOCKED.clone().setY(this.boatPos.y)) < 0.3) {
        this.state = 'docked';
        this.human.visible = true;
        this.game.ui.banner('有人类上岛了：跑这条航线的行商', 'human', '去码头尽头找他，妖怪的宝贝他什么都收');
        this.game.audio.play('notify');
      }
    } else if (this.state === 'leaving') {
      this.boatPos.x += dt * 6;
      this.boatPos.z += dt * 3;
      if (this.boatPos.x > 85) this.reset();
    }
    // When the evening ebb drains the dock, the boat settles on the sand and lists a little.
    const bed = heightAt(this.boatPos.x, this.boatPos.z) + 0.55;
    const afloat = level + 0.35 + Math.sin(this.t * 1.3) * 0.08;
    const aground = bed > afloat;
    this.boat.position.set(this.boatPos.x, Math.max(afloat, bed), this.boatPos.z);
    this.boat.rotation.z = damp(this.boat.rotation.z, aground ? 0.14 : Math.sin(this.t * 1.1) * 0.03, 2, dt);
    this.boat.rotation.y = damp(this.boat.rotation.y, this.state === 'leaving' ? -0.4 : Math.PI, 1.5, dt);
    if (this.human.visible) {
      const p = this.game.player.pos;
      this.human.position.copy(this.standPos);
      this.human.rotation.y = Math.atan2(p.x - this.standPos.x, p.z - this.standPos.z);
      this.human.position.y += Math.abs(Math.sin(this.t * 2)) * 0.02;
    }
  }
}
