import * as THREE from 'three';
import { makeRobotModel } from '../models/characters.js';
import { groundAt } from '../world/terrain.js';
import { angleDamp } from '../util.js';

const HOME = new THREE.Vector3(-4.5, 0, 6.5);

export class Robot {
  constructor(game) {
    this.game = game;
    this.m = makeRobotModel();
    this.m.root.visible = false;
    game.scene.add(this.m.root);
    this.pos = HOME.clone();
    this.yaw = 0;
    this.t = 0;
    this.target = null;
  }

  enable() {
    this.m.root.visible = true;
    this.pos.copy(HOME);
  }

  update(dt) {
    const g = this.game;
    if (!g.state.tools.robot) return;
    this.m.root.visible = true;
    this.t += dt;
    const working = g.state.phase === 'morning';
    if (working) {
      if (!this.target || this.target.flying || !g.tide.items.includes(this.target)) {
        let best = null;
        let bd = Infinity;
        for (const it of g.tide.items) {
          if (it.flying) continue;
          const d = it.pos.distanceTo(this.pos);
          if (d < bd) {
            bd = d;
            best = it;
          }
        }
        this.target = best;
      }
    } else {
      this.target = null;
    }
    const dest = this.target ? this.target.pos : HOME;
    const d = dest.clone().sub(this.pos);
    d.y = 0;
    const dist = d.length();
    if (dist > 0.3) {
      this.pos.addScaledVector(d.normalize(), Math.min(dist, 3.2 * dt));
      this.yaw = angleDamp(this.yaw, Math.atan2(d.x, d.z), 6, dt);
    }
    if (this.target && dist < 1.0) {
      g.tide.pickup(this.target, { pos: this.pos });
      this.target = null;
    }
    this.pos.y = groundAt(this.pos.x, this.pos.z);
    this.m.root.position.copy(this.pos);
    this.m.root.position.y += Math.abs(Math.sin(this.t * 10)) * 0.03 * (dist > 0.3 ? 1 : 0);
    this.m.root.rotation.y = this.yaw;
    this.m.tip.material.emissive?.set(Math.sin(this.t * 4) > 0 ? '#ff7a3a' : '#000000');
  }
}
