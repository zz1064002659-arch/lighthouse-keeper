import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createTerrain, groundAt, TIDE_HIGH, TIDES, LIGHTHOUSE_POS, SHOP_POS, DECK, DOCK } from './world/terrain.js';
import { createWater } from './world/water.js';
import { createSky } from './world/sky.js';
import { createEnvironment } from './world/env.js';
import { makeSpiritTown, makeClouds, makeFireflies, makeSeaLanterns } from './world/props.js';
import { makeLighthouse, makeShop, makeDeck, makeDock } from './world/buildings.js';
import { makeScenery } from './world/scenery.js';
import { makeStash } from './world/stash.js';
import { Player, Stove } from './entities/player.js';
import { TideSystem } from './systems/tide.js';
import { BuildSystem } from './systems/build.js';
import { Restaurant } from './systems/restaurant.js';
import { NightSystem } from './systems/night.js';
import { Merchant } from './systems/merchant.js';
import { Robot } from './systems/robot.js';
import { Tutorial } from './systems/tutorial.js';
import { Construction } from './systems/construct.js';
import { Intro } from './cutscene.js';
import { UI } from './ui/ui.js';
import { icon } from './ui/icons.js';
import { AudioFX } from './audio.js';
import { Voice } from './voice.js';
import { FX } from './fx.js';
import {
  PHASES, LIGHTHOUSE, RECIPES, NIGHT, BUILDINGS, ITEMS, QUALITY, HALL, isBigTideDay, isMerchantDay, favorBonus,
} from './data.js';
import {
  newState, save, load, clearSave, canAfford, takeItem, addDish, itemCount, dishCount, pay,
} from './state.js';
import { clamp, damp, lerp, smoothstep } from './util.js';

const HUT_DOOR = new THREE.Vector3(SHOP_POS.x, DECK.h, SHOP_POS.z + 2.9);
const DECK_VIEW = new THREE.Vector3(DECK.cx, DECK.h + 0.4, DECK.cz + 0.6);

class Game {
  constructor() {
    this.recipes = RECIPES;
    this.params = NIGHT;
    this.state = newState();
    this.mode = 'title'; // title | cutscene | play
    this.timeScale = 1;
    this.paused = true;
    this.phaseT = 0;
    this.phaseDur = 60;
    this.waterLevel = TIDE_HIGH;
    this.waterAnim = null;
    this.clockVal = 0.62;
    this.t = 0;
    this.shake = 0;
    this.dirty = true;
    this.backCount = 0;
    this.cine = null; // a camera shot that takes over from the follow camera
    this.cineK = 0;
    this.lhFlare = 0; // shows the beams in daylight right after the lamp is lit
    this.lhForce = null;
    this.seq = [];
    this.focus = null;
    this.holdE = 0;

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
    this.renderPass = new RenderPass(this.scene, this.camera);
    composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.4, 0.55, 1.6);
    composer.addPass(this.bloom);
    composer.addPass(new OutputPass());
    this.composer = composer;

    this.buildWorld();
    this.audio = new AudioFX();
    this.voice = new Voice(this);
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
    this.construct = new Construction(this);
    this.cutscene = new Intro(this);
    // The title shows the island as it will be: hall standing, lamp lit.
    this.construct.apply(true);
    this.build.rebuild();

    this.input = { keys: {}, drag: null };
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.bindInput();
    window.addEventListener('resize', () => this.resize());

    const saved = load();
    this.savedState = saved;
    this.ui.showTitle(!!saved, saved?.day);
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
    this.world.stash = makeStash();
    scene.add(this.world.stash.group);
    this.world.scenery = makeScenery(scene);
    this.world.town = makeSpiritTown(scene);
    this.world.clouds = makeClouds(scene);
    this.world.fireflies = makeFireflies(scene);
    this.world.seaLanterns = makeSeaLanterns(scene);
    this.world.lighthouse.setLevel(1);
    this.staticObstacles = [
      { x: LIGHTHOUSE_POS.x, z: LIGHTHOUSE_POS.z, r: 3.0 },
      this.world.stash.obstacle,
      ...this.world.scenery.obstacles,
    ];
  }

  obstacles() {
    const o = [...this.staticObstacles, ...this.build.obstacles()];
    if (DECK.built) o.push(this.world.shop.obstacle);
    return o;
  }

  tideLevels(day) {
    return isBigTideDay(day) ? TIDES.spring : TIDES.neap;
  }

  lhCap() {
    return LIGHTHOUSE[this.state.lhLevel].cap;
  }

  canMake(id) {
    const r = RECIPES[id];
    return !!r && r.lv <= this.state.lhLevel && (dishCount(this.state, id) > 0 || canAfford(this.state, r.need));
  }

  markDirty() {
    this.dirty = true;
  }

  // Runs fn after `delay` seconds of game time (held while a dialog or a modal is up).
  after(delay, fn) {
    this.seq.push({ t: delay, fn });
  }

  // ---------------- lifecycle ----------------
  newGame() {
    clearSave();
    this.savedState = null;
    this.state = newState();
    this.enterWorld();
    this.mode = 'cutscene';
    this.ui.showHUD(false);
    this.cutscene.start(() => {
      this.ui.fade(true, true);
      this.mode = 'play';
      this.placePlayer(DOCK.x1 - 4.5, DOCK.z, -Math.PI / 2, 1.95);
      this.cam.tpitch = this.cam.pitch = 0.36;
      this.cam.tdist = this.cam.dist = 15;
      this.clockVal = 0.25;
      this.merchant.depart();
      this.startPhase('day');
      this.ui.showHUD(true);
      this.markDirty();
      setTimeout(() => {
        this.ui.fade(false);
        this.tutorial.begin();
      }, 450);
    });
  }

  continueGame() {
    this.state = this.savedState || newState();
    this.enterWorld();
    this.mode = 'play';
    this.ui.showHUD(true);
    this.placePlayer(2, 8.5, Math.PI, 0.25);
    this.clockVal = 0.24;
    this.startPhase('day');
  }

  // Puts the island into the shape the save describes.
  enterWorld() {
    const st = this.state;
    const ui = this.ui;
    ui.hideTitle();
    ui.closeModal();
    ui.closePanel();
    this.voice.stop();
    this.audio.init();
    this.restaurant.clearAll();
    this.merchant.reset();
    this.night.reset();
    this.tide.clear();
    this.build.stop();
    this.build.rebuild();
    this.construct.apply(!!st.flags.restaurant);
    this.world.lighthouse.setLevel(st.lhLevel);
    this.world.stash.setOpened(!!st.flags.stash);
    const stove = this.stove;
    stove.queue = [];
    stove.current = null;
    stove.channel = null;
    stove.asleep = false;
    stove.m.root.rotation.set(0, 0, 0);
    stove.m.body.scale.set(1, 1, 1);
    if (!st.flags.stash) stove.sleepAt(this.world.stash.seat);
    this.robot.m.root.visible = !!st.tools.robot;
    if (st.tools.robot) this.robot.enable();
    this.cine = null;
    this.cineK = 0;
    this.seq = [];
    this.lhFlare = 0;
    this.lhForce = null;
    this.pauseOpen = false;
    this.paused = false;
    this.timeScale = 1;
    this.waterAnim = null;
    this.waterLevel = this.tideLevels(st.day).high;
    this.markDirty();
  }

  placePlayer(x, z, facing, camYaw = null) {
    const p = this.player;
    p.pos.set(x, groundAt(x, z), z);
    p.facing = facing;
    p.speed = 0;
    p.m.root.position.copy(p.pos);
    p.m.root.rotation.set(0, facing, 0);
    const s = this.stove;
    if (!s.asleep) {
      s.pos.set(x + 1.1, groundAt(x + 1.1, z + 0.7), z + 0.7);
      s.m.root.position.copy(s.pos);
    }
    if (camYaw !== null) this.cam.tyaw = this.cam.yaw = camYaw;
    this.cam.target.set(x, p.pos.y + 1.4, z);
  }

  // day (high tide, guests) -> ebb (the sea draws back, beachcombing) -> night
  startPhase(name) {
    const st = this.state;
    const ui = this.ui;
    st.phase = name;
    this.phaseT = 0;
    this.phaseDur = PHASES[name].dur;
    const big = isBigTideDay(st.day);
    const tides = this.tideLevels(st.day);
    if (name === 'day') {
      this.backCount = 0;
      this.animateWater(this.waterLevel, tides.high, big ? 14 : 8);
      this.restaurant.startDay();
      this.merchantAt = isMerchantDay(st.day) ? 10 : -1;
      if (!this.tutorial.onDayStart() && st.day > 1) {
        ui.banner(`第 ${st.day} 天 · 涨潮`, 'day', '食堂开张，妖怪们会乘着潮水上岛', 4);
        if (big) {
          this.after(1.2, () => {
            ui.banner('今天是大潮！', 'big', '大妖会最先上岛。招待好它，小客人们才会跟着来', 7);
            this.audio.play('big');
          });
        } else if (isMerchantDay(st.day)) {
          this.after(2.4, () => ui.banner('听说今天会有人类商船经过', 'human', '它会停在码头尽头，一直待到天黑', 5));
        }
      }
    } else if (name === 'ebb') {
      this.restaurant.stop();
      if (big) this.phaseDur = PHASES.ebb.springDur;
      this.tide.spawnEbb();
      this.animateWater(this.waterLevel, tides.low, big ? 14 : 9);
      this.audio.play('notify');
      const bonus = this.tide.bonus;
      if (this.tutorial.step !== 'ebb1') {
        ui.banner('退潮了 · 赶海', 'ebb', bonus > 0 ? `昨天攒下的好感，让潮水多留下了 ${bonus} 件东西` : '赶在天黑之前，把沙滩上的东西捡回来', 5.5);
      }
      if (big) this.after(1.5, () => ui.banner('大潮退得很远', 'big', '远滩和沉船都露出来了，越远的东西越好', 6));
    } else if (name === 'night') {
      this.restaurant.sendAllHome();
      this.merchant.leave();
      this.build.stop();
      ui.closePanel();
      this.animateWater(this.waterLevel, tides.high, 30);
      const r = this.night.begin();
      if (r === 'quiet') {
        this.phaseDur = this.night.timer;
        if (!this.tutorial.onNight(true)) ui.banner('灯塔照亮了海面', 'info', '今夜平安无事。回小屋睡一觉，或者等天亮', 5);
      } else {
        this.tutorial.onNight(false);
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
      ${canBack ? '<button class="back" data-act="back">再等等，先去灯塔添灯油</button>' : ''}`);
  }

  // Bed: a quiet night can be slept through at the hut.
  sleepNow() {
    if (this.state.phase !== 'night' || this.night.mode !== 'quiet' || this.paused) return;
    this.paused = true;
    this.ui.fade(true);
    setTimeout(() => {
      this.ui.fade(false);
      this.endNight(this.night.finish());
    }, 900);
  }

  // Or the rest of the ebb, for a keeper who has gathered enough.
  restTillDark() {
    if (this.state.phase !== 'ebb' || this.paused) return;
    this.paused = true;
    this.ui.fade(true);
    setTimeout(() => {
      this.paused = false;
      this.clockVal = 0.8;
      this.startPhase('night');
      this.ui.fade(false);
    }, 850);
  }

  endNight(result) {
    const st = this.state;
    this.paused = true;
    const next = st.day + 1;
    const big = isBigTideDay(next);
    const merchant = isMerchantDay(next);
    const bonus = favorBonus(st.log.favor);
    let fc = '明天是普通的小潮。';
    if (big) fc = '<b>明天是大潮！</b>大妖会最先上岛，记得备好食材。';
    else if (merchant) fc = '<b>明天会有人类商船靠岸。</b>带着宝贝去码头找行商吧。';
    let nightLine = '灯塔整夜亮着，海面很安静。';
    if (result.mode === 'raid') nightLine = `你提着灯守了一夜，驱散了 ${result.defeated}/${result.total} 只黑潮。`;
    if (result.mode === 'sleep') nightLine = '灯光暗了一整夜。早上醒来，有些东西不见了。';
    const lost = st.log.lost.length ? `<p>被偷走的：${st.log.lost.join('、')}<br><small>潮水有时会把被偷的东西冲回来。</small></p>` : '';
    this.ui.modal(`<h2>第 ${st.day} 天 · 结束</h2>
      <div class="sumgrid four">
        <div>${icon('favor')}<b>${st.log.favor}</b><span>今日好感</span></div>
        <div>${icon('bowl')}<b>${st.log.served}</b><span>招待的菜</span></div>
        <div>${icon('tide_neap')}<b>+${bonus}</b><span>明日退潮多留</span></div>
        <div>${icon('lighthouse')}<b>${st.flags.repaired ? `Lv${st.lhLevel}` : '—'}</b><span>灯塔 · ${LIGHTHOUSE[st.lhLevel].name}</span></div>
      </div>
      <p>${nightLine}</p>${lost}
      <p class="rule">${icon('favor', 'xs')}好感决定明天退潮后东西的<b>多少</b>　${icon('lighthouse', 'xs')}灯塔等级决定东西的<b>稀有</b></p>
      <div class="forecast ${big ? 'big' : ''}">${icon(big ? 'tide_spring' : merchant ? 'coin' : 'tide_neap')}<div>${fc}</div></div>
      <div class="btns"><button class="primary" data-act="nextday">迎接第 ${next} 天</button></div>`);
  }

  nextDay() {
    const st = this.state;
    this.ui.closeModal();
    this.ui.fade(true);
    setTimeout(() => {
      // Overnight the tide comes all the way back in and takes whatever was left on the sand.
      this.tide.clear();
      this.restaurant.clearAll();
      this.waterAnim = null;
      this.waterLevel = this.tideLevels(st.day).high;
      this.ui._tideDir = 0;
      st.favorYesterday = st.log.favor;
      st.day += 1;
      st.log = { favor: 0, served: 0, lost: [] };
      st.phase = 'day';
      save(st);
      this.savedState = st;
      this.paused = false;
      this.clockVal = 0.2;
      this.startPhase('day');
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
      case 'mute':
        this.audio.setMuted(!this.audio.muted);
        if (this.audio.muted) this.voice.stop();
        return;
      case 'close': return this.ui.closePanel();
      case 'stove': return this.openStove(arg || this.ui.tab);
      case 'tab': return this.openStove(arg);
      case 'cook': return this.cook(arg);
      case 'fuel': return this.fuel(arg);
      case 'upgrade': return this.upgrade();
      case 'repair': return this.repair();
      case 'hall': return this.buildHall();
      case 'craft': return this.craft(arg);
      case 'place': return this.place(arg);
      case 'trade': this.merchant.trade(arg); return this.markDirty();
      case 'buy': this.merchant.buy(arg); return this.markDirty();
      case 'rotate': this.build.rotate(); return;
      case 'letter':
        this.ui.closeModal();
        this.audio.play('page');
        return this.tutorial.onLetterClosed();
      case 'skipcut': return this.cutscene.skip();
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
        st.phase = 'ebb';
        this.phaseDur = PHASES.ebb.dur;
        this.phaseT = this.phaseDur - 20;
        this.animateWater(this.waterLevel, this.tideLevels(st.day).low, 2);
        this.ui.banner('还有一点时间', 'info', '去灯塔添油吧：木头 +1，萤藻 +3', 3.5);
        return;
      case 'nextday': return this.nextDay();
      case 'resume': this.ui.closeModal(); this.pauseOpen = false; this.paused = false; return;
      case 'restart': this.ui.closeModal(); return this.newGame();
      default:
    }
  }

  openStove(tab = 'cook') {
    const st = this.state;
    if (this.mode !== 'play' || !st.flags.stash || this.cine || this.construct.active) return;
    if (st.phase === 'night' && this.night.mode !== 'quiet') return;
    this.build.stop();
    this.ui.openPanel('stove', tab);
    this.markDirty();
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
      this.markDirty();
    }
    if (s.current) {
      s.current.t += dt;
      if (s.current.t >= s.current.dur) {
        const c = s.current;
        addDish(this.state, c.id, c.q);
        s.current = null;
        this.audio.play('cookDone');
        const qn = c.q > 0 ? QUALITY[c.q].name : '';
        const sp = s.m.root.position;
        this.ui.floatText(sp.clone().setY(sp.y + 1.3), `${qn}${RECIPES[c.id].name} 做好了`, c.q ? '#ffd36a' : '#fff8e8', false, c.id);
        this.fx.puff(sp.clone().setY(sp.y + 0.9), '#ffffff', 6, 0.8, 0.4);
        this.markDirty();
      }
    }
  }

  fuel(kind) {
    const st = this.state;
    if (!st.flags.repaired) return;
    if (kind !== 'algae' && this.tutorial.fuelLocked()) {
      this.audio.play('error');
      return this.ui.toast('炭炭：木头先留着盖房子！今晚的灯油是够的。');
    }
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
    this.markDirty();
  }

  // The first job on the island: mend the lamp. The camera pulls back to watch it catch.
  repair() {
    const st = this.state;
    if (st.flags.repaired) return;
    if (!pay(st, LIGHTHOUSE[1].repair)) {
      this.audio.play('error');
      return this.ui.toast('材料不够');
    }
    this.ui.closePanel();
    const lamp = this.world.lighthouse.lampWorld;
    const base = LIGHTHOUSE_POS;
    this.cine = { target: new THREE.Vector3(lamp.x, lerp(base.y, lamp.y, 0.62), lamp.z), yaw: 0.85, pitch: 0.07, dist: 25, orbit: 0.09 };
    this.audio.play('build');
    for (let i = 0; i < 7; i++) {
      this.after(0.5 + i * 0.3, () => {
        const a = Math.random() * Math.PI * 2;
        const p = new THREE.Vector3(base.x + Math.cos(a) * 1.9, lerp(base.y + 1.5, lamp.y - 0.5, i / 6), base.z + Math.sin(a) * 1.9);
        this.fx.sparkle(p, '#ffd27a', 9);
        this.audio.play('tick', i / 7);
      });
    }
    this.after(3.0, () => {
      st.flags.repaired = true;
      st.oil = LIGHTHOUSE[1].repairOil;
      this.lhFlare = 1.6;
      this.audio.play('ignite');
      this.shake = 0.22;
      this.fx.ring(lamp.clone(), 7, '#ffe9a8');
      for (let i = 0; i < 4; i++) this.fx.sparkle(lamp.clone().add(new THREE.Vector3(0, -i * 2.4, 0)), '#ffe08a', 16);
      this.ui.banner('灯塔重新亮了', 'gift', '海那边的妖怪，都会看见这道光', 4.5);
      this.markDirty();
    });
    this.after(6.6, () => {
      this.cine = null;
      this.tutorial.onRepair();
    });
    this.markDirty();
  }

  // The stove spirit raises the hall out of the ground while the keeper watches.
  buildHall() {
    const st = this.state;
    if (st.flags.restaurant || this.construct.active || !st.flags.repaired) return;
    if (!pay(st, HALL.cost)) {
      this.audio.play('error');
      return this.ui.toast('材料不够');
    }
    this.ui.closePanel();
    this.build.stop();
    this.placePlayer(DECK.cx - 1.6, DECK.z0 + DECK.d + 3.6, Math.PI);
    this.cine = { target: new THREE.Vector3(DECK.cx, DECK.h + 1.5, DECK.cz - 1.6), yaw: 0.6, pitch: 0.4, dist: 25, orbit: -0.08 };
    this.construct.start(() => {
      st.flags.restaurant = true;
      this.markDirty();
      this.after(1.8, () => {
        this.cine = null;
        this.tutorial.onHallBuilt();
      });
    });
    this.markDirty();
  }

  craft(type) {
    const st = this.state;
    const def = BUILDINGS[type];
    if (!def || !st.flags.restaurant) return;
    if (this.tutorial.craftLocked(type)) {
      this.audio.play('error');
      return this.ui.toast('炭炭：先做食台！客人来了得有地方坐。');
    }
    if (!pay(st, def.cost)) {
      this.audio.play('error');
      return this.ui.toast('材料不够');
    }
    st.furniture[type] = (st.furniture[type] || 0) + 1;
    this.audio.play('build');
    this.ui.toast(`做好了「${def.name}」，已经放进背包`);
    this.markDirty();
    this.tutorial.onCraft();
  }

  // Pick a piece of furniture out of the bag (or the take-back tool) and go to the deck with it.
  place(arg) {
    const st = this.state;
    if (!st.flags.restaurant || this.cine || st.phase === 'night' && this.night.mode !== 'quiet') return;
    this.ui.closePanel();
    if (this.build.mode === 'place' && this.build.type === arg) this.build.stop();
    else this.build.start(arg);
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
    this.lhFlare = 1.4;
    for (let i = 0; i < 4; i++) setTimeout(() => this.fx.sparkle(this.world.lighthouse.lampWorld.clone().add(new THREE.Vector3(0, -i * 2.5, 0)), '#ffe08a', 16), i * 150);
    this.ui.closePanel();
    const lines = [
      { name: '', text: `灯塔升到了 Lv${st.lhLevel}「${next.name}」。灯光比以前照得更远了。` },
      { name: '炭炭', text: `${next.unlock} 从下一次退潮开始，沙滩上会出现以前见不到的东西！` },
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

  // ---------------- interaction ----------------
  // Whatever the keeper is standing next to and could act on, shown as a floating button in the world.
  findInteract() {
    const st = this.state;
    if (this.mode !== 'play' || this.cine || this.build.mode || this.construct.active) return null;
    if (st.phase === 'night' && this.night.mode !== 'quiet') return null;
    const p = this.player.pos;
    let best = null;
    const add = (x, z, range, f, bias = 0) => {
      const d = Math.hypot(p.x - x, p.z - z);
      if (d >= range) return;
      const score = d / range + bias;
      if (!best || score < best.score) best = { ...f, score };
    };
    const world = this.world;

    if (!st.flags.stash) {
      const s = world.stash;
      add(s.pos.x, s.pos.z, 3.0, { id: 'stash', pos: s.anchor, label: '打开箱子', sub: '妈妈留下的东西', icon: 'chest', act: () => this.tutorial.onStash() });
    }

    for (const gu of this.restaurant.guests) {
      if (!gu.waiting) continue;
      const ip = gu.interactPos();
      const r = RECIPES[gu.order];
      const has = dishCount(st, gu.order) > 0;
      // Small guests carry their order above their head, so the button hangs below them.
      const pos = gu.big ? new THREE.Vector3(ip.x, DECK.h + 1.9, ip.z) : gu.pos.clone().setY(gu.pos.y - 0.45);
      add(ip.x, ip.z, gu.big ? 4.4 : 2.2, has
        ? { id: `g${gu.t0 || (gu.t0 = Math.random())}`, pos, below: !gu.big, label: `上菜 · ${r.name}`, sub: `端给${gu.def.name}`, icon: gu.order, tint: r.color, act: () => gu.serve() }
        : { id: `g${gu.t0 || (gu.t0 = Math.random())}`, pos, below: !gu.big, warn: true, label: `还没有「${r.name}」`, sub: '打开炉灵去做', icon: gu.order, tint: r.color, act: () => this.openStove('cook') },
      -0.15);
    }

    const door = world.lighthouse.doorWorld;
    const doorPos = this._doorPos || (this._doorPos = door.clone().setY(door.y + 2.5));
    if (!st.flags.repaired) {
      if (st.flags.stash) add(door.x, door.z, 3.0, { id: 'lh', pos: doorPos, label: '修复灯塔', sub: '灯已经灭了很久', icon: 'hammer', act: () => this.ui.openPanel('lighthouse') });
    } else {
      const lh = LIGHTHOUSE[st.lhLevel];
      const next = LIGHTHOUSE[st.lhLevel + 1];
      const up = next && canAfford(st, next.cost);
      const sub = up ? '可以升级了！' : st.oil < lh.need ? `今晚灯油还差 ${lh.need - st.oil}` : '添灯油 · 升级';
      add(door.x, door.z, 3.0, { id: 'lh', pos: doorPos, label: '灯塔', sub, icon: 'lighthouse', act: () => this.ui.openPanel('lighthouse') });
    }

    if (this.merchant.present) {
      const s = this.merchant.standPos;
      add(s.x, s.z, 3.2, { id: 'merchant', pos: s.clone().setY(s.y + 2.2), label: '行商', sub: '用宝贝和灵贝换东西', icon: 'coin', act: () => this.talkMerchant() });
    }

    if (DECK.built) {
      const pos = this._hutPos || (this._hutPos = HUT_DOOR.clone().setY(DECK.h + 2.3));
      if (st.phase === 'night') {
        add(HUT_DOOR.x, HUT_DOOR.z, 3.5, { id: 'bed', pos, label: '睡觉', sub: '一觉睡到天亮', icon: 'sleep', act: () => this.sleepNow() });
      } else if (st.phase === 'ebb' && this.tutorial.step === 'done') {
        add(HUT_DOOR.x, HUT_DOOR.z, 3.5, { id: 'rest', pos, label: '休息到天黑', sub: '不捡了，直接入夜', icon: 'sleep', act: () => this.restTillDark() });
      }
    }

    const it = this.tide.nearest(p, 2.1);
    if (it) {
      let label = '拾取';
      let sub = '';
      let ic = it.id;
      let tint = '#fff3d6';
      if (it.kind === 'item') {
        sub = `${it.q > 0 ? `${QUALITY[it.q].name} ` : ''}${ITEMS[it.id].name}`;
        tint = ITEMS[it.id].color;
      } else if (it.kind === 'gift') {
        label = '打开回礼';
        sub = `${it.payload.from}留下的`;
        ic = 'favor';
      } else {
        label = '打开木箱';
        sub = '好像是被偷走的东西';
        ic = 'chest';
      }
      add(it.pos.x, it.pos.z, 2.1, { id: `t${it.phase}`, pos: it.pos.clone().setY(it.base + 0.95), label, sub, icon: ic, tint, act: () => this.tide.pickup(it, this.player) }, 0.12);
    }
    return best;
  }

  get busy() {
    return this.mode !== 'play' || this.paused || this.ui.dialogOpen || this.ui.modalOpen;
  }

  interact() {
    if (this.busy || this.ui.panel) return;
    const f = this.findInteract();
    if (f) f.act();
  }

  talkMerchant() {
    const st = this.state;
    if (st.flags.metMerchant) return this.ui.openPanel('merchant');
    st.flags.metMerchant = true;
    this.ui.dialog([
      { name: '行商', text: '哟，灯又亮了？我就说嘛，这座岛不会一直黑着。我是跑这条航线的行商。' },
      { name: '行商', text: '妖怪的宝贝我都收。每样宝贝都有识货的行当：做机器的、开馆子的、打渔的……我替他们捎来了好东西。' },
      { name: '行商', text: '还有妖怪回礼里夹的「灵贝」——它们不稀罕，我们人可稀罕得很。攒着，拿来跟我换灯油和材料。' },
    ], () => this.ui.openPanel('merchant'));
    this.markDirty();
  }

  updatePrompt() {
    const ui = this.ui;
    const b = this.build;
    if (b.mode === 'place') return ui.prompt(`<em>摆放 · ${BUILDINGS[b.type].name} ×${b.stock(b.type)}</em><kbd>左键</kbd>放下　<kbd>R</kbd>旋转　<kbd>右键</kbd>结束`);
    if (b.mode === 'remove') return ui.prompt('<em>收回家具</em><kbd>左键</kbd>收回背包　<kbd>右键</kbd>结束');
    if (this.state.phase === 'night' && this.night.mode === 'raid') return ui.prompt('<kbd>空格</kbd>挥灯驱散黑潮');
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
        if (rotate && d.moved > 4 && !this.cine) {
          this.cam.tyaw -= dx * 0.006;
          this.cam.tpitch = clamp(this.cam.tpitch + dy * 0.004, 0.12, 1.2);
        }
      }
    });
    el.addEventListener('pointerup', (e) => {
      const d = this.input.drag;
      this.input.drag = null;
      if (!d || d.moved > 6 || this.busy || this.cine) return;
      if (d.button === 0) {
        if (this.build.mode) this.build.click();
        else if (this.state.phase === 'night') this.night.playerAttack();
      } else if (d.button === 2 && this.build.mode) {
        this.build.stop();
        this.markDirty();
      }
    });
    el.addEventListener('wheel', (e) => {
      this.cam.tdist = clamp(this.cam.tdist + e.deltaY * 0.012, 6, 34);
    }, { passive: true });
  }

  onKey(e) {
    const ui = this.ui;
    const code = e.code;
    if (this.mode === 'cutscene') {
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        this.cutscene.next();
      } else if (code === 'Escape') this.cutscene.skip();
      return;
    }
    if (this.mode !== 'play') return;
    if (ui.dialogOpen) {
      if (['Space', 'Enter', 'KeyE', 'KeyF'].includes(code)) ui.nextDialog();
      e.preventDefault();
      return;
    }
    if (ui.modalOpen) {
      if (code === 'Escape' && this.pauseOpen) this.action('resume');
      else if (['Space', 'Enter', 'KeyE'].includes(code) && this.tutorial.step === 'letter') {
        e.preventDefault();
        this.action('letter');
      }
      return;
    }
    if (this.cine) return;
    if (ui.panel) {
      if (['Escape', 'KeyE', 'KeyF'].includes(code)) ui.closePanel();
      else if (code === 'KeyC' || code === 'KeyB') {
        const tab = code === 'KeyC' ? 'cook' : 'build';
        if (ui.panel === 'stove' && ui.tab === tab) ui.closePanel();
        else this.openStove(tab);
      } else if (ui.panel === 'stove' && ui.tab === 'cook' && /^Digit[1-6]$/.test(code)) {
        this.cook(Object.keys(RECIPES)[Number(code.slice(5)) - 1]);
      }
      return;
    }
    switch (code) {
      case 'KeyE':
      case 'KeyF': this.interact(); break;
      case 'KeyC': this.openStove('cook'); break;
      case 'KeyB': this.openStove('build'); break;
      case 'KeyR': if (this.build.mode) this.build.rotate(); break;
      case 'Space':
        e.preventDefault();
        if (this.state.phase === 'night') this.night.playerAttack();
        break;
      case 'Escape':
        if (this.build.mode) {
          this.build.stop();
          this.markDirty();
        } else this.openPause();
        break;
      default:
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
    this.cutscene.resize();
  }

  // ---------------- loop ----------------
  targetClock() {
    const st = this.state;
    const p = clamp(this.phaseT / this.phaseDur, 0, 1);
    if (this.mode === 'title') return 0.72;
    switch (st.phase) {
      case 'day': return this.tutorial.dayClock() ?? 0.3 + 0.34 * p;
      case 'ebb': return 0.66 + 0.125 * p;
      case 'night': return this.night.mode === 'raid' ? 0.92 : 0.87 + 0.1 * p;
      default: return 0.5;
    }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    const rawDt = Math.min(this.clock.getDelta(), 0.05);
    const playing = this.mode === 'play';
    const blocked = this.busy;
    const dt = blocked ? 0 : rawDt * this.timeScale;
    this.t += rawDt;
    const st = this.state;
    const cut = this.mode === 'cutscene';

    if (!blocked) this.updateSim(dt);
    // The sim stands still behind a dialog, but the camera may not: keep the guests' bubbles where the guests are.
    else if (playing) for (const gu of this.restaurant.guests) gu.updateBubble();
    if (cut) this.cutscene.update(rawDt, this.t);
    else this.clockVal = damp(this.clockVal, this.targetClock(), 2.5, rawDt);
    const night = this.env.update(this.clockVal, this.world, this.camera.position, this.t);

    const lh = this.world.lighthouse;
    const need = LIGHTHOUSE[st.lhLevel].need;
    let power = st.flags.repaired ? Math.max(0.08, clamp(st.oil / need, 0, 1)) : 0;
    if (st.flags.repaired && st.phase === 'night' && this.night.mode) power = this.night.mode === 'quiet' ? 1 : Math.max(0.08, this.night.power);
    if (this.mode === 'title') power = 1;
    if (this.lhForce !== null) power = this.lhForce;
    if (!cut) this.lhFlare = Math.max(0, this.lhFlare - rawDt * 0.14);
    const beamNight = Math.max(night, Math.min(1, this.lhFlare));
    lh.setLight(power, beamNight, this.t);
    lh.beams.rotation.y += rawDt * 0.55;
    const ry = lh.beams.rotation.y;
    this.world.water.uniforms.uBeamDir.value.set(Math.sin(ry), 0, Math.cos(ry));
    this.world.water.uniforms.uBeam.value = night * power;
    this.world.water.uniforms.uTime.value = this.t;
    this.world.water.uniforms.uLevel.value = this.waterLevel;
    // The wet line follows the water up instantly and dries back down slowly.
    this.wetLevel = Math.max(this.waterLevel, (this.wetLevel ?? this.waterLevel) - rawDt * 0.03);
    this.world.terrain.userData.wet.value = this.wetLevel;
    const spring = this.mode !== 'title' && isBigTideDay(st.day);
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
    const legend = cut && this.cutscene.stage === 'legend';
    this.bloom.strength = legend ? 0.55 : lerp(0.22, 0.85, night);
    this.bloom.threshold = legend ? 0.85 : lerp(1.6, 0.75, night);
    this.audio.update(rawDt, night);
    this.fx.update(dt || rawDt * 0.3);

    if (!cut) this.updateCamera(rawDt);
    if (playing) {
      this.ui.updateHUD();
      if (this.dirty) {
        this.ui.renderInventory();
        this.ui.renderPanel();
        this.dirty = false;
      }
      this.ui.tickPanel();
      this.focus = blocked || this.ui.panel ? null : this.findInteract();
      this.ui.setInteract(this.focus);
      if (!blocked) this.updatePrompt();
      else this.ui.prompt('');
    }
    this.ui.tick(rawDt);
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
    if (this.seq.length) {
      const due = [];
      this.seq = this.seq.filter((s) => {
        s.t -= dt;
        if (s.t <= 0) due.push(s);
        return s.t > 0;
      });
      for (const s of due) s.fn();
    }
    if (st.phase === 'day') {
      if (!this.tutorial.holdDay()) this.phaseT += dt;
      if (this.phaseT >= this.phaseDur) this.startPhase('ebb');
    } else if (st.phase === 'ebb') {
      this.phaseT += dt;
      if (this.phaseT >= this.phaseDur) this.startPhase('night');
    } else if (this.night.mode) {
      this.phaseT += dt;
      const res = this.night.update(dt);
      if (res) this.endNight(res);
    }
    if (this.merchantAt > 0 && st.phase === 'day' && this.phaseT > this.merchantAt) {
      this.merchantAt = -1;
      this.merchant.arrive();
    }
    const canMove = this.night.mode !== 'sleep' && !this.cine && !this.ui.panel;
    this.player.update(dt, this.input, this.cam.yaw, canMove);
    // Holding E keeps gathering whatever the keeper walks past.
    if ((this.input.keys.KeyE || this.input.keys.KeyF) && canMove && !this.build.mode) {
      this.holdE += dt;
      if (this.holdE > 0.2) {
        const it = this.tide.nearest(this.player.pos, 2.1);
        if (it) this.tide.pickup(it, this.player);
      }
    } else this.holdE = 0;
    this.stove.update(dt, this.player, this.t);
    this.updateStove(dt);
    this.tide.update(dt, this.t);
    this.restaurant.update(dt);
    this.merchant.update(dt);
    this.robot.update(dt);
    this.build.update(dt, this.t);
    this.tutorial.update(dt);
    this.construct.update(dt, this.t);
    this.world.stash.update(dt);
    if (this.build.mode) {
      this.raycaster.setFromCamera(this.mouse, this.camera);
      this.build.pointer(this.raycaster);
    }
  }

  pose(target, yaw, pitch, dist, out) {
    return out.set(
      target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
      target.y + Math.sin(pitch) * dist,
      target.z + Math.cos(yaw) * Math.cos(pitch) * dist,
    );
  }

  updateCamera(dt) {
    const c = this.cam;
    c.yaw = damp(c.yaw, c.tyaw, 10, dt);
    c.pitch = damp(c.pitch, c.tpitch, 10, dt);
    c.dist = damp(c.dist, c.tdist, 8, dt);
    let target;
    if (this.mode === 'title') {
      c.tyaw += dt * 0.04;
      target = new THREE.Vector3(-2, 4, 0);
      c.dist = 44;
      c.pitch = 0.32;
    } else {
      target = this.player.pos.clone().add(new THREE.Vector3(0, 1.4, 0));
    }
    c.target.lerp(target, 1 - Math.exp(-8 * dt));
    const pos = this.pose(c.target, c.yaw, c.pitch, c.dist, new THREE.Vector3());
    const look = c.target.clone();

    // A staged shot (repairing the lamp, raising the hall) or the overhead view used for placing furniture.
    let shot = this.cine;
    if (!shot && this.build.mode && this.mode === 'play') {
      shot = this.buildView || (this.buildView = { target: DECK_VIEW, pitch: 0.92, dist: 19 });
      shot.yaw = c.yaw;
    }
    if (shot) {
      if (shot.orbit) shot.yaw += shot.orbit * dt;
      this.shot = shot;
    }
    this.cineK = damp(this.cineK, shot ? 1 : 0, shot ? 3.2 : 4.5, dt);
    if (this.cineK > 0.002 && this.shot) {
      const s = this.shot;
      const k = smoothstep(0, 1, this.cineK);
      pos.lerp(this.pose(s.target, s.yaw, s.pitch, s.dist, new THREE.Vector3()), k);
      look.lerp(s.target, k);
    }
    const floor = Math.max(groundAt(pos.x, pos.z), this.waterLevel) + 0.6;
    if (pos.y < floor) pos.y = floor;
    if (this.shake > 0) {
      this.shake -= dt;
      pos.x += (Math.random() - 0.5) * this.shake * 0.6;
      pos.y += (Math.random() - 0.5) * this.shake * 0.6;
    }
    this.camera.position.copy(pos);
    this.camera.lookAt(look);
  }
}

window.game = new Game();
