import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createTerrain, groundAt, TIDE_HIGH, TIDES, LIGHTHOUSE_POS, SHOP_POS } from './world/terrain.js';
import { createWater } from './world/water.js';
import { createSky } from './world/sky.js';
import { createEnvironment } from './world/env.js';
import { makeSpiritTown, makeClouds, makeFireflies, makeSeaLanterns } from './world/props.js';
import { makeLighthouse, makeShop, makeDeck, makeDock } from './world/buildings.js';
import { makeScenery } from './world/scenery.js';
import { Player, Stove } from './entities/player.js';
import { TideSystem } from './systems/tide.js';
import { BuildSystem } from './systems/build.js';
import { Restaurant } from './systems/restaurant.js';
import { NightSystem } from './systems/night.js';
import { Merchant } from './systems/merchant.js';
import { Robot } from './systems/robot.js';
import { Tutorial } from './systems/tutorial.js';
import { UI } from './ui/ui.js';
import { icon } from './ui/icons.js';
import { AudioFX } from './audio.js';
import { FX } from './fx.js';
import {
  PHASES, LIGHTHOUSE, RECIPES, NIGHT, BUILDINGS, isBigTideDay, isMerchantDay, YOKAI,
} from './data.js';
import {
  newState, save, load, clearSave, canAfford, takeItem, addDish, itemCount, dishCount, pay,
} from './state.js';
import { clamp, damp, lerp, smoothstep } from './util.js';

class Game {
  constructor() {
    this.recipes = RECIPES;
    this.params = NIGHT;
    this.state = newState();
    this.timeScale = 1;
    this.paused = true;
    this.started = false;
    this.phaseT = 0;
    this.phaseDur = 60;
    this.waterLevel = TIDE_HIGH;
    this.waterAnim = null;
    this.clockVal = 0.25;
    this.t = 0;
    this.shake = 0;
    this.dirty = true;
    this.backCount = 0;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    document.getElementById('app').appendChild(renderer.domElement);
    this.renderer = renderer;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1200);
    this.cam = { yaw: 0.25, pitch: 0.5, dist: 14, tyaw: 0.25, tpitch: 0.5, tdist: 14, target: new THREE.Vector3() };

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.4, 0.55, 1.6);
    composer.addPass(this.bloom);
    composer.addPass(new OutputPass());
    this.composer = composer;

    this.buildWorld();
    this.audio = new AudioFX();
    this.fx = new FX(this.scene);
    this.ui = new UI(this);
    this.player = new Player(this);
    this.stove = new Stove(this);
    this.tide = new TideSystem(this);
    this.build = new BuildSystem(this);
    this.restaurant = new Restaurant(this);
    this.night = new NightSystem(this);
    this.merchant = new Merchant(this);
    this.robot = new Robot(this);
    this.tutorial = new Tutorial(this);
    this.build.rebuild();

    this.input = { keys: {}, drag: null };
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.bindInput();
    window.addEventListener('resize', () => this.resize());

    const saved = load();
    this.clockVal = 0.62;
    this.ui.showTitle(!!saved, saved?.day);
    this.savedState = saved;
    this.clock = new THREE.Clock();
    this.loop();
  }

  buildWorld() {
    const scene = this.scene;
    const terrain = createTerrain();
    scene.add(terrain);
    const water = createWater();
    scene.add(water.mesh);
    const sky = createSky();
    scene.add(sky.mesh);
    this.world = { terrain, water, sky };
    this.env = createEnvironment(scene, this.renderer);
    this.world.lighthouse = makeLighthouse();
    scene.add(this.world.lighthouse.group);
    this.world.shop = makeShop();
    scene.add(this.world.shop.group);
    this.world.deck = makeDeck();
    scene.add(this.world.deck.group);
    this.world.dock = makeDock();
    scene.add(this.world.dock.group);
    this.world.scenery = makeScenery(scene);
    this.world.town = makeSpiritTown(scene);
    this.world.clouds = makeClouds(scene);
    this.world.fireflies = makeFireflies(scene);
    this.world.seaLanterns = makeSeaLanterns(scene);
    this.world.lighthouse.setLevel(1);
    this.staticObstacles = [
      { x: LIGHTHOUSE_POS.x, z: LIGHTHOUSE_POS.z, r: 3.0 },
      { x: SHOP_POS.x, z: SHOP_POS.z, hw: 4.0, hd: 2.5 },
      ...this.world.scenery.obstacles,
    ];
  }

  obstacles() {
    return [...this.staticObstacles, ...this.build.obstacles()];
  }

  tideLevels(day) {
    return isBigTideDay(day) ? TIDES.spring : TIDES.neap;
  }

  lhCap() {
    return LIGHTHOUSE[this.state.lhLevel].cap;
  }

  markDirty() {
    this.dirty = true;
  }

  // ---------------- lifecycle ----------------
  newGame() {
    clearSave();
    this.state = newState();
    this.resetWorldForState();
    this.ui.dialog([
      { name: '', text: '你辞去了城市里的工作，带着寥寥无几的行李，回到了这座外海孤岛。' },
      { name: '', text: '小时候你随家人来过这里。那时灯塔亮着，岛上很热闹，你还远远看见过一些……不太像人的影子。' },
      { name: '', text: '老守塔人留下的信上写着：这座灯塔守着人与妖怪世界的交界。灯光让误入的船知道止步，也让亲近人类的妖怪找到路。' },
      { name: '', text: '而现在，灯快灭了。潮水刚刚退去，沙滩上一片狼藉……你慢慢朝它们走去。' },
    ]);
  }

  continueGame() {
    this.state = { ...newState(), ...this.savedState };
    this.resetWorldForState();
    this.ui.banner(`第 ${this.state.day} 天`, 'day', '', 3);
  }

  resetWorldForState() {
    const st = this.state;
    this.ui.hideTitle();
    this.ui.showHUD(true);
    this.audio.init();
    this.restaurant.clearAll();
    this.merchant.reset();
    this.build.rebuild();
    this.world.lighthouse.setLevel(st.lhLevel);
    this.player.pos.set(2, 0, 8.5);
    this.player.pos.y = groundAt(2, 8.5);
    this.player.facing = Math.PI;
    // The sim is held while the opening dialog is up, so place the models now.
    this.player.m.root.position.copy(this.player.pos);
    this.player.m.root.rotation.y = this.player.facing;
    this.stove.pos.set(3.1, groundAt(3.1, 9.2), 9.2);
    this.stove.m.root.position.copy(this.stove.pos);
    this.cam.tyaw = this.cam.yaw = 0.25;
    if (st.tools.robot) this.robot.enable();
    this.started = true;
    this.paused = false;
    this.waterLevel = this.tideLevels(st.day - 1).high;
    this.startPhase('morning');
    this.markDirty();
  }

  startPhase(name) {
    const st = this.state;
    st.phase = name;
    this.phaseT = 0;
    this.phaseDur = PHASES[name].dur;
    if (name === 'morning') {
      this.backCount = 0;
      this.tutorial.reset();
      const big = isBigTideDay(st.day);
      this.tide.spawnMorning();
      this.animateWater(this.waterLevel, this.tideLevels(st.day).low, big ? 12 : 7);
      if (big) this.phaseDur = 85;
      if (st.day > 1) {
        this.ui.banner(`第 ${st.day} 天 · 清晨`, 'day', '潮水退了，沙滩上留下了新的东西', 4);
      }
      if (isBigTideDay(st.day)) {
        setTimeout(() => {
          this.ui.banner('今天是大潮！', 'big', '海水退到了平时到不了的远滩，连沉船都露出来了。涨潮时会有大妖上岛', 7);
          this.audio.play('big');
        }, st.day > 1 ? 1200 : 0);
      }
      if (isMerchantDay(st.day)) setTimeout(() => this.ui.banner('听说今天会有人类商船经过', 'human', '白天它会停在码头尽头', 5), 2400);
    } else if (name === 'day') {
      this.animateWater(this.waterLevel, this.tideLevels(st.day).high, isBigTideDay(st.day) ? 32 : 22);
      this.restaurant.startDay();
      this.ui.banner('涨潮了 · 食堂开张', 'info', '妖怪们会乘着潮水上岛', 3.5);
      this.merchantAt = isMerchantDay(st.day) ? 10 : -1;
    } else if (name === 'dusk') {
      this.restaurant.stop();
      this.ui.banner('黄昏了', 'info', '客人们吃完就会回去。添好灯油，准备入夜', 4);
    } else if (name === 'night') {
      this.restaurant.sendAllHome();
      this.merchant.leave();
      this.build.stop();
      this.ui.closePanel();
      const r = this.night.begin();
      if (r === 'quiet') {
        this.phaseDur = this.night.timer;
        this.ui.banner('灯塔照亮了海面', 'info', '今夜平安无事', 4);
      } else {
        this.showNightChoice();
      }
    }
    this.markDirty();
  }

  showNightChoice() {
    const st = this.state;
    const need = this.night.need();
    const n = this.night.raiderCount();
    const canBack = this.backCount < 2;
    this.paused = true;
    this.ui.modal(`<h2>灯油不够</h2>
      <div class="oilneed">
        ${icon('oil')}
        <div class="gap">今晚需要 ${need}，只剩 ${st.oil}<br>还差 <b>${need - st.oil}</b></div>
        ${icon('raider')}
        <div class="gap">黑潮<br><b>×${n}</b></div>
      </div>
      <p>灯光会变暗，讨厌人类的「黑潮」会趁黑上岸，偷走食台、装饰和食材。</p>
      <div class="choices">
        <button class="choice primary" data-act="defend">${icon('lantern')}<b>守夜</b><span>提灯把它们赶回海里，打散了还能捡到灵贝和萤藻</span></button>
        <button class="choice" data-act="sleep">${icon('sleep')}<b>睡觉</b><span>什么都不管，明早再看看少了什么</span></button>
      </div>
      ${canBack ? '<button class="back" data-act="back">再等等，先去添灯油</button>' : ''}`);
  }

  endNight(result) {
    const st = this.state;
    this.paused = true;
    const next = st.day + 1;
    const big = isBigTideDay(next);
    const merchant = isMerchantDay(next);
    let fc = '明天是普通的小潮。';
    if (big) fc = '<b>明天是大潮！</b>大妖会顺着潮水上岛，记得多备些菜。';
    else if (merchant) fc = '<b>明天会有人类商船靠岸。</b>带着宝贝去码头找行商吧。';
    let nightLine = '灯塔整夜亮着，海面很安静。';
    if (result.mode === 'raid') nightLine = `你提着灯守了一夜，驱散了 ${result.defeated}/${result.total} 只黑潮。`;
    if (result.mode === 'sleep') nightLine = '灯光暗了一整夜。早上醒来，有些东西不见了。';
    const lost = st.log.lost.length ? `<p>被偷走的：${st.log.lost.join('、')}<br><small>潮水有时会把被偷的东西冲回来。</small></p>` : '';
    this.ui.modal(`<h2>第 ${st.day} 天 · 结束</h2>
      <div class="sumgrid">
        <div>${icon('coin')}<b>${st.log.earned}</b><span>今日收入</span></div>
        <div>${icon('bowl')}<b>${st.log.served}</b><span>招待的菜</span></div>
        <div>${icon('lighthouse')}<b>Lv${st.lhLevel}</b><span>灯塔 · ${LIGHTHOUSE[st.lhLevel].name}</span></div>
      </div>
      <p>${nightLine}</p>${lost}
      <div class="forecast ${big ? 'big' : ''}">${icon(big ? 'tide_spring' : merchant ? 'coin' : 'tide_neap')}<div>${fc}</div></div>
      <div class="btns"><button class="primary" data-act="nextday">迎接第 ${next} 天</button></div>`);
  }

  nextDay() {
    const st = this.state;
    this.ui.closeModal();
    this.ui.fade(true);
    setTimeout(() => {
      st.day += 1;
      st.log = { earned: 0, served: 0, lost: [] };
      st.phase = 'morning';
      save(st);
      this.paused = false;
      this.clockVal = 0.18;
      this.startPhase('morning');
      this.ui.fade(false);
    }, 850);
  }

  animateWater(from, to, dur) {
    this.waterAnim = { from, to, dur, t: 0 };
  }

  // ---------------- actions ----------------
  action(act, arg) {
    const st = this.state;
    switch (act) {
      case 'newgame': return this.newGame();
      case 'continue': return this.continueGame();
      case 'speed': this.timeScale = Number(arg); return;
      case 'mute': return this.audio.setMuted(!this.audio.muted);
      case 'close': this.build.stop(); return this.ui.closePanel();
      case 'cook': return this.cook(arg);
      case 'fuel': return this.fuel(arg);
      case 'upgrade': return this.upgrade();
      case 'trade': this.merchant.trade(arg); return this.markDirty();
      case 'buy': this.merchant.buy(arg); return this.markDirty();
      case 'buildSel': this.build.start(arg); return this.markDirty();
      case 'rotate': this.build.rotate(); return;
      case 'night': if (st.phase === 'dusk') this.startPhase('night'); return;
      case 'defend':
        this.ui.closeModal();
        this.paused = false;
        this.night.startRaid();
        this.phaseT = 0;
        this.phaseDur = this.night.timer;
        this.ui.banner('守夜开始', 'big', '靠近黑潮，按空格或鼠标左键挥灯驱散它们', 4);
        return;
      case 'sleep':
        this.ui.closeModal();
        this.paused = false;
        this.night.sleep();
        this.phaseT = 0;
        this.phaseDur = this.night.timer;
        this.ui.fade(true);
        setTimeout(() => this.ui.fade(false), 3000);
        return;
      case 'back':
        this.ui.closeModal();
        this.paused = false;
        this.backCount++;
        st.phase = 'dusk';
        this.phaseDur = PHASES.dusk.dur;
        this.phaseT = this.phaseDur - 20;
        this.ui.banner('还有一点时间', 'info', '去灯塔添油吧', 3);
        return;
      case 'nextday': return this.nextDay();
      case 'resume': this.ui.closeModal(); this.paused = false; return;
      case 'restart': this.ui.closeModal(); return this.newGame();
      default:
    }
  }

  cook(id) {
    const st = this.state;
    const r = RECIPES[id];
    if (!r || r.lv > st.lhLevel) return;
    if (!canAfford(st, r.need)) {
      this.audio.play('error');
      return this.ui.toast('食材不够');
    }
    if (this.stove.queue.length + (this.stove.current ? 1 : 0) >= 5) return this.ui.toast('炉子忙不过来了');
    const qs = [];
    for (const k in r.need) qs.push(...takeItem(st, k, r.need[k], 'high'));
    const avg = qs.reduce((a, b) => a + b, 0) / qs.length;
    const q = Math.floor(avg + 0.49);
    this.stove.queue.push({ id, q, dur: r.time * (st.tools.pot ? 0.5 : 1), t: 0 });
    this.markDirty();
  }

  updateStove(dt) {
    const s = this.stove;
    if (!s.current && s.queue.length) {
      s.current = s.queue.shift();
      this.audio.play('cookStart');
    }
    if (s.current) {
      s.current.t += dt;
      if (s.current.t >= s.current.dur) {
        const c = s.current;
        addDish(this.state, c.id, c.q);
        s.current = null;
        this.audio.play('cookDone');
        const qn = c.q > 0 ? ['', '优质', '异彩'][c.q] : '';
        const sp = s.m.root.position;
        this.ui.floatText(sp.clone().setY(sp.y + 1.3), `${qn}${RECIPES[c.id].name} 做好了`, c.q ? '#ffd36a' : '#fff8e8', false, c.id);
        this.fx.puff(sp.clone().setY(sp.y + 0.9), '#ffffff', 6, 0.8, 0.4);
        this.markDirty();
      }
    }
  }

  fuel(kind) {
    const st = this.state;
    const cap = this.lhCap();
    const need = LIGHTHOUSE[st.lhLevel].need;
    const add = (id, amount) => {
      if (st.oil >= cap || !takeItem(st, id, 1, 'low')) return false;
      st.oil = Math.min(cap, st.oil + amount);
      return true;
    };
    if (kind === 'wood') add('wood', 1);
    else if (kind === 'algae') add('algae', 3);
    else if (kind === 'auto') {
      while (st.oil < need) {
        if (itemCount(st, 'wood') && add('wood', 1)) continue;
        if (itemCount(st, 'algae') && add('algae', 3)) continue;
        break;
      }
    }
    this.audio.play('pickup');
    this.fx.sparkle(this.world.lighthouse.lampWorld, '#ffe08a', 10);
    this.tutorial.onFuel();
    this.markDirty();
  }

  upgrade() {
    const st = this.state;
    const next = LIGHTHOUSE[st.lhLevel + 1];
    if (!next || !pay(st, next.cost)) {
      this.audio.play('error');
      return;
    }
    st.lhLevel++;
    st.oil = Math.min(st.oil + 2, next.cap);
    this.world.lighthouse.setLevel(st.lhLevel);
    this.audio.play('upgrade');
    for (let i = 0; i < 4; i++) setTimeout(() => this.fx.sparkle(this.world.lighthouse.lampWorld.clone().add(new THREE.Vector3(0, -i * 2.5, 0)), '#ffe08a', 16), i * 150);
    this.ui.closePanel();
    const lines = [
      { name: '', text: `灯塔升到了 Lv${st.lhLevel}「${next.name}」。灯光比以前照得更远了。` },
      { name: '', text: next.unlock },
    ];
    if (st.lhLevel === 3) {
      st.flags.finished = true;
      lines.push(
        { name: '', text: '那一晚，交界的海面被照得通亮。' },
        { name: '', text: '远处海平线上，另一座熄灭多年的灯塔，似乎也轻轻闪了一下。' },
        { name: '', text: '（原型的主线到这里结束。你可以继续经营这座岛，招待更多的妖怪。）' },
      );
    }
    this.ui.dialog(lines);
    this.markDirty();
  }

  interact() {
    const p = this.player.pos;
    const gu = this.restaurant.nearestWaiting(p);
    if (gu) {
      if (dishCount(this.state, gu.order) > 0) gu.serve();
      else {
        this.audio.play('error');
        this.ui.toast(`没有「${RECIPES[gu.order].name}」，按 C 打开随身炉去做`);
      }
      return;
    }
    if (this.nearDoor()) return this.togglePanel('lighthouse');
    if (this.nearMerchant()) {
      if (!this.state.flags.metMerchant) {
        this.state.flags.metMerchant = true;
        this.ui.dialog([
          { name: '行商', text: '哟，新来的守塔人？我是跑这条航线的行商。' },
          { name: '行商', text: '妖怪的宝贝我都收。每样宝贝都有识货的行当：做机器的、开馆子的、打渔的……我替他们捎来了好东西。' },
        ], () => this.togglePanel('merchant'));
        return;
      }
      return this.togglePanel('merchant');
    }
  }

  nearDoor() {
    const d = this.world.lighthouse.doorWorld;
    return Math.hypot(this.player.pos.x - d.x, this.player.pos.z - d.z) < 2.6;
  }

  nearMerchant() {
    if (!this.merchant.present) return false;
    const s = this.merchant.standPos;
    return Math.hypot(this.player.pos.x - s.x, this.player.pos.z - s.z) < 3;
  }

  togglePanel(name) {
    if (this.ui.panel === name) {
      if (name === 'build') this.build.stop();
      return this.ui.closePanel();
    }
    if (this.ui.panel === 'build') this.build.stop();
    this.ui.openPanel(name);
  }

  updatePrompt() {
    const ui = this.ui;
    const st = this.state;
    if (this.build.mode) return ui.prompt('<b>左键</b>放置　<b>R</b>旋转　<b>右键</b>取消选择');
    if (st.phase === 'night') return ui.prompt(this.night.mode === 'raid' ? '<b>空格</b>挥灯驱散黑潮' : '');
    const gu = this.restaurant.nearestWaiting(this.player.pos);
    if (gu) {
      const r = RECIPES[gu.order];
      return ui.prompt(dishCount(st, gu.order) > 0 ? `<b>F</b>给${gu.def.name}上「${r.name}」` : `${gu.def.name}想吃「${r.name}」　<b>C</b>打开随身炉`);
    }
    if (this.nearDoor()) return ui.prompt('<b>F</b>灯塔：添灯油 / 升级');
    if (this.nearMerchant()) return ui.prompt('<b>F</b>和行商交易');
    ui.prompt('');
  }

  // ---------------- input ----------------
  bindInput() {
    const el = this.renderer.domElement;
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.input.keys[e.code] = true;
      this.onKey(e);
    });
    window.addEventListener('keyup', (e) => {
      this.input.keys[e.code] = false;
    });
    window.addEventListener('blur', () => {
      this.input.keys = {};
    });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      this.input.drag = { x: e.clientX, y: e.clientY, moved: 0, button: e.button };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      this.mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      const d = this.input.drag;
      if (d) {
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        d.moved += Math.abs(dx) + Math.abs(dy);
        d.x = e.clientX;
        d.y = e.clientY;
        const rotate = this.build.mode ? d.button === 2 : true;
        if (rotate && d.moved > 4) {
          this.cam.tyaw -= dx * 0.006;
          this.cam.tpitch = clamp(this.cam.tpitch + dy * 0.004, 0.12, 1.2);
        }
      }
    });
    el.addEventListener('pointerup', (e) => {
      const d = this.input.drag;
      this.input.drag = null;
      if (!d || d.moved > 6 || this.paused || this.ui.dialogOpen) return;
      if (d.button === 0) {
        if (this.build.mode) this.build.click();
        else if (this.state.phase === 'night') this.night.playerAttack();
      } else if (d.button === 2 && this.build.mode) {
        this.build.cancelGhost();
        this.build.mode = null;
        this.markDirty();
      }
    });
    el.addEventListener('wheel', (e) => {
      this.cam.tdist = clamp(this.cam.tdist + e.deltaY * 0.012, 6, 34);
    }, { passive: true });
  }

  onKey(e) {
    if (!this.started) return;
    const ui = this.ui;
    if (ui.dialogOpen) {
      if (['Space', 'Enter', 'KeyF'].includes(e.code)) ui.nextDialog();
      e.preventDefault();
      return;
    }
    if (ui.modalOpen) {
      if (e.code === 'Escape' && this.pauseOpen) {
        this.pauseOpen = false;
        this.action('resume');
      }
      return;
    }
    switch (e.code) {
      case 'KeyF': this.interact(); break;
      case 'KeyC': if (this.state.phase !== 'night') this.togglePanel('cook'); break;
      case 'KeyB': if (this.state.phase !== 'night') this.togglePanel('build'); break;
      case 'KeyR': if (this.build.mode) this.build.rotate(); break;
      case 'Space':
        e.preventDefault();
        if (this.state.phase === 'night') this.night.playerAttack();
        break;
      case 'Escape':
        if (this.build.mode) {
          this.build.cancelGhost();
          this.build.mode = null;
          this.markDirty();
        } else if (ui.panel) this.togglePanel(ui.panel);
        else this.openPause();
        break;
      default:
        if (ui.panel === 'cook' && /^Digit[1-6]$/.test(e.code)) {
          const id = Object.keys(RECIPES)[Number(e.code.slice(5)) - 1];
          this.cook(id);
        }
    }
  }

  openPause() {
    this.paused = true;
    this.pauseOpen = true;
    this.ui.modal(`<h2>暂停</h2>
      <p>每天结束时会自动存档。</p>
      <div class="btns"><button class="primary" data-act="resume">继续</button><button data-act="restart">从头开始</button></div>`);
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
  }

  // ---------------- loop ----------------
  targetClock() {
    const st = this.state;
    const p = clamp(this.phaseT / this.phaseDur, 0, 1);
    if (!this.started) return 0.72;
    switch (st.phase) {
      case 'morning': return 0.24 + 0.08 * p;
      case 'day': return 0.3 + 0.38 * p;
      case 'dusk': return 0.68 + 0.12 * p;
      case 'night': return this.night.mode === 'raid' ? 0.92 : 0.87 + 0.1 * p;
      default: return 0.5;
    }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    const rawDt = Math.min(this.clock.getDelta(), 0.05);
    const blocked = this.paused || this.ui.dialogOpen || this.ui.modalOpen;
    const dt = blocked ? 0 : rawDt * this.timeScale;
    this.t += rawDt;
    const st = this.state;

    if (this.started && !blocked) this.updateSim(dt);

    this.clockVal = damp(this.clockVal, this.targetClock(), 2.5, rawDt);
    const night = this.env.update(this.clockVal, this.world, this.camera.position, this.t);

    const lh = this.world.lighthouse;
    const need = LIGHTHOUSE[st.lhLevel].need;
    let power = clamp(st.oil / need, 0, 1);
    if (st.phase === 'night' && this.night.mode) power = this.night.mode === 'quiet' ? 1 : this.night.power;
    lh.setLight(Math.max(0.08, power), night, this.t);
    lh.beams.rotation.y += rawDt * 0.55;
    const ry = lh.beams.rotation.y;
    this.world.water.uniforms.uBeamDir.value.set(Math.sin(ry), 0, Math.cos(ry));
    this.world.water.uniforms.uBeam.value = night * power;
    this.world.water.uniforms.uTime.value = this.t;
    this.world.water.uniforms.uLevel.value = this.waterLevel;
    // The wet line follows the water up instantly and dries back down slowly.
    this.wetLevel = Math.max(this.waterLevel, (this.wetLevel ?? this.waterLevel) - rawDt * 0.03);
    this.world.terrain.userData.wet.value = this.wetLevel;
    const spring = this.started && isBigTideDay(st.day);
    this.wave = damp(this.wave ?? 1, spring ? TIDES.spring.wave : 1, 0.6, rawDt);
    this.world.water.uniforms.uWave.value = this.wave;
    const sky = this.world.sky.uniforms;
    sky.uMoonSize.value = damp(sky.uMoonSize.value, spring ? 2.7 : 1, 1.5, rawDt);
    sky.uMoonDay.value = damp(sky.uMoonDay.value, spring ? 0.85 : 0, 1.5, rawDt);
    this.world.shop.update(this.t, night);
    this.world.town.update(night);
    this.world.clouds.update(rawDt, night);
    this.world.fireflies.update(this.t, night);
    this.world.scenery.update(this.t);
    this.world.seaLanterns.update(this.t, rawDt, night, this.waterLevel);
    this.player.setNight(night, this.night.mode === 'raid');
    this.bloom.strength = lerp(0.22, 0.85, night);
    this.bloom.threshold = lerp(1.6, 0.75, night);
    this.audio.update(rawDt, night);
    this.fx.update(dt || rawDt * 0.3);

    this.updateCamera(rawDt);
    if (this.started) {
      this.ui.updateHUD();
      if (this.dirty) {
        this.ui.renderInventory();
        this.ui.renderPanel();
        this.dirty = false;
      } else if (this.ui.panel === 'cook' && this.stove.current) {
        this.panelTick = (this.panelTick || 0) + rawDt;
        if (this.panelTick > 0.15) {
          this.panelTick = 0;
          this.ui.renderPanel();
        }
      }
      if (!blocked) this.updatePrompt();
      else this.ui.prompt('');
    }
    this.composer.render();
  }

  updateSim(dt) {
    const st = this.state;
    if (this.waterAnim) {
      const w = this.waterAnim;
      w.t += dt;
      const k = smoothstep(0, 1, w.t / w.dur);
      this.waterLevel = lerp(w.from, w.to, k);
      if (w.t >= w.dur) this.waterAnim = null;
    }
    const holding = st.phase === 'morning' && this.tutorial.holdMorning();
    if (st.phase !== 'night') {
      if (!holding) this.phaseT += dt;
      if (this.phaseT >= this.phaseDur) {
        const next = { morning: 'day', day: 'dusk', dusk: 'night' }[st.phase];
        this.startPhase(next);
      }
    } else if (this.night.mode) {
      this.phaseT += dt;
      const res = this.night.update(dt);
      if (res) this.endNight(res);
    }
    if (this.merchantAt > 0 && st.phase === 'day' && this.phaseT > this.merchantAt) {
      this.merchantAt = -1;
      this.merchant.arrive();
    }
    const canMove = !(this.night.mode === 'sleep');
    this.player.update(dt, this.input, this.cam.yaw, canMove);
    this.stove.update(dt, this.player, this.t);
    this.updateStove(dt);
    this.tide.update(dt, this.t);
    this.restaurant.update(dt);
    this.merchant.update(dt);
    this.robot.update(dt);
    this.build.update(dt, this.t);
    if (this.build.mode) {
      this.raycaster.setFromCamera(this.mouse, this.camera);
      this.build.pointer(this.raycaster);
    }
  }

  updateCamera(dt) {
    const c = this.cam;
    c.yaw = damp(c.yaw, c.tyaw, 10, dt);
    c.pitch = damp(c.pitch, c.tpitch, 10, dt);
    c.dist = damp(c.dist, c.tdist, 8, dt);
    let target;
    if (!this.started) {
      c.tyaw += dt * 0.04;
      target = new THREE.Vector3(-2, 4, 0);
      c.dist = 44;
      c.pitch = 0.32;
    } else {
      target = this.player.pos.clone().add(new THREE.Vector3(0, 1.4, 0));
    }
    c.target.lerp(target, 1 - Math.exp(-8 * dt));
    const pos = new THREE.Vector3(
      c.target.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist,
      c.target.y + Math.sin(c.pitch) * c.dist,
      c.target.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist,
    );
    const floor = Math.max(groundAt(pos.x, pos.z), this.waterLevel) + 0.6;
    if (pos.y < floor) pos.y = floor;
    if (this.shake > 0) {
      this.shake -= dt;
      pos.x += (Math.random() - 0.5) * this.shake * 0.6;
      pos.y += (Math.random() - 0.5) * this.shake * 0.6;
    }
    this.camera.position.copy(pos);
    this.camera.lookAt(c.target);
  }
}

window.game = new Game();
