import * as THREE from 'three';

function charTexture(ch, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.font = 'bold 52px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(ch, 32, 36);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function softTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.5, 'rgba(255,255,255,0.5)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.parts = [];
    this.tex = {
      heart: charTexture('♥', '#ff7aa0'),
      note: charTexture('♪', '#fff0b0'),
      drop: charTexture('…', '#9ab0d0'),
      soft: softTexture(),
    };
    const ringGeo = new THREE.RingGeometry(0.85, 1, 40);
    ringGeo.rotateX(-Math.PI / 2);
    this.ringGeo = ringGeo;
  }

  sprite(tex, pos, { color = '#ffffff', size = 0.5, vel = new THREE.Vector3(0, 1, 0), life = 1.2, additive = false, grow = 0 } = {}) {
    const mat = new THREE.SpriteMaterial({
      map: tex, color, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const s = new THREE.Sprite(mat);
    s.position.copy(pos);
    s.scale.setScalar(size);
    this.scene.add(s);
    this.parts.push({ obj: s, mat, vel, life, max: life, size, grow });
  }

  hearts(pos, n = 3) {
    for (let i = 0; i < n; i++) {
      this.sprite(this.tex.heart, pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.6, Math.random() * 0.3, (Math.random() - 0.5) * 0.6)), {
        size: 0.35 + Math.random() * 0.2, vel: new THREE.Vector3((Math.random() - 0.5) * 0.3, 0.9 + Math.random() * 0.4, 0), life: 1.4,
      });
    }
  }

  sad(pos) {
    this.sprite(this.tex.drop, pos, { size: 0.6, vel: new THREE.Vector3(0, 0.4, 0), life: 1.6 });
  }

  puff(pos, color = '#ffffff', n = 8, speed = 1.5, size = 0.5, additive = false) {
    for (let i = 0; i < n; i++) {
      const v = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5).normalize().multiplyScalar(speed * (0.5 + Math.random() * 0.6));
      this.sprite(this.tex.soft, pos, { color, size: size * (0.6 + Math.random() * 0.6), vel: v, life: 0.6 + Math.random() * 0.4, additive, grow: 0.8 });
    }
  }

  sparkle(pos, color = '#fff2a0', n = 10) {
    this.puff(pos, color, n, 2.2, 0.3, true);
  }

  ring(pos, radius = 2.5, color = '#ffe6a0') {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const m = new THREE.Mesh(this.ringGeo, mat);
    m.position.copy(pos);
    m.scale.setScalar(0.3);
    this.scene.add(m);
    this.parts.push({ obj: m, mat, ring: radius, life: 0.35, max: 0.35 });
  }

  update(dt) {
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life -= dt;
      const k = Math.max(0, p.life / p.max);
      if (p.ring) {
        p.obj.scale.setScalar(0.3 + (1 - k) * p.ring);
        p.mat.opacity = k * 0.9;
      } else {
        p.obj.position.addScaledVector(p.vel, dt);
        p.vel.multiplyScalar(1 - dt * 1.5);
        p.mat.opacity = Math.min(1, k * 2);
        if (p.grow) p.obj.scale.setScalar(p.size * (1 + (1 - k) * p.grow));
      }
      if (p.life <= 0) {
        this.scene.remove(p.obj);
        p.mat.dispose();
        this.parts.splice(i, 1);
      }
    }
  }
}
