import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

import { createTerrain, groundAt, TIDE_HIGH, TIDES, LIGHTHOUSE_POS, SHOP_POS, DECK, DOCK, deckSize } from './world/terrain.js';
import { createWater } from './world/water.js';
import { createSky } from './world/sky.js';
import { createEnvironment } from './world/env.js';
import { makeSpiritTown, makeFireflies, makeSeaLanterns } from './world/props.js';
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
import { Chef } from './systems/chef.js';
import { Tutorial } from './systems/tutorial.js';
import { Construction } from './systems/construct.js';
import { Intro } from './cutscene.js';
import { UI } from './ui/ui.js';
import { icon } from './ui/icons.js';
import { AudioFX } from './audio.js';
import { Voice } from './voice.js';
import { FX } from './fx.js';
import {
  PHASES, LIGHTHOUSE, RECIPES, NIGHT, BUILDINGS, ITEMS, QUALITY, HALL, EXPAND, TREE, TIDE, RAIDERS,
  isMerchantDay, favorBonus, nextGoal,
} from './data.js';
import {
  newState, save, load, clearSave, canAfford, takeItem, addItem, addDish, itemCount, dishCount, pay,
} from './state.js';
import { clamp, damp, lerp, smoothstep } from './util.js';

const HUT_DOOR = new THREE.Vector3(SHOP_POS.x, DECK.h, SHOP_POS.z + 2.9);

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
    this.clockVal = 0.42;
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
    // Neutral keeps the painted colours as they were mixed; filmic curves grey the sky and the grass.
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    document.getElementById('app').appendChild(renderer.domElement);
    this.renderer = renderer;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1200);
    this.cam = { yaw: 0.25, pitch: 0.5, dist: 14, tyaw: 0.25, tpitch: 0.5, tdist: 14, target: new THREE.Vector3() };

    const composer = new EffectComposer(renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    composer.addPass(this.renderPass);
    // The bloom blurs across the whole frame, so a single bad pixel in the scene (a NaN out of some shader,
    // or a highlight past what the half-float buffer can hold) would black the entire picture out for a
    // frame. Nothing gets past this pass that is not a plain, finite colour.
    composer.addPass(new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){
          vec4 c = texture2D(tDiffuse, vUv);
          // min/max hand back the other operand when one of them is a NaN.
          vec3 rgb = min(max(c.rgb, vec3(0.0)), vec3(40.0));
          if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) rgb = vec3(0.0);
          gl_FragColor = vec4(rgb, 1.0);
        }`,
    }));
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
    this.chef = new Chef(this);
    this.tutorial = new Tutorial(this);
    this.construct = new Construction(this);
    this.cutscene = new Intro(this);
    // The title shows the island as it will be: the bathhouse standing, the great lamp lit.
    this.showcase();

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
    const sky = createSky(water);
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
    this.world.scenery = makeScenery(scene, this.world.shop.wingRect);
    this.world.scenery.onFell = (tree, at) => this.onTreeFell(tree, at);
    this.world.town = makeSpiritTown(scene);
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
    if (DECK.built) o.push(...this.world.shop.obstacles);
    return o;
  }

  // What the title screen (and nothing else) shows: the finished island, dressed.
  showcase() {
    const st = this.state;
    const B = (type, col, row, rot = 0) => ({ type, col, row, rot });
    const F = (e, col, row) => ({ type: 'fence', e, col, row });
    st.buildings = [
      B('table', 1, 4), B('table', 3, 4), B('table', 5, 4), B('table', 7, 4), B('table', 2, 2), B('table', 6, 2),
      B('sakuraPot', 0, 6), B('sakuraPot', 8, 6), B('pine', 0, 1), B('pine', 8, 1),
      B('andon', 2, 6), B('andon', 6, 6), B('lanternPost', 0, 3), B('lanternPost', 8, 3),
      B('flowerBox', 1, 6), B('flowerBox', 7, 6), B('stoneLantern', 4, 2), B('chime', 4, 5),
    ];
    for (let c = 0; c < 9; c++) if (c < 3 || c > 5) st.buildings.push(F('h', c, 7));
    for (let r = 2; r < 7; r++) st.buildings.push(F('v', 0, r), F('v', 9, r));
    this.construct.apply(true, 3);
    this.world.lighthouse.setLevel(3);
    this.build.rebuild();
  }

  // Today's tide.
  tideLevels() {
    return this.state.spring ? TIDES.spring : TIDES.neap;
  }

  // Will tomorrow be a spring tide? Day 2 always is; after that only once the island has earned it.
  springTomorrow() {
    const st = this.state;
    return st.day === 1 || !!(st.goal && st.goal.due);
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

  // ---------------- what the next big yokai wants to see ----------------
  // The targets shown beside the favour and atmosphere figures: the stove spirit's on the first morning,
  // and after the first big guest whatever the next one asks for. Null when there is nothing to aim at.
  goalView() {
    const st = this.state;
    const atmos = this.build.atmos();
    const day1 = this.tutorial.atmosGoal();
    if (day1) return { favor: null, atmos: day1, haveAtmos: atmos, atmosOk: atmos >= day1, favorOk: true, met: atmos >= day1, day1: true };
    const goal = st.goal;
    if (!goal) return null;
    // Once reached it stays reached: the tide is already on its way, whatever is carried off in the night.
    const due = !!goal.due;
    const favorOk = due || st.favor >= goal.favor;
    const atmosOk = due || atmos >= goal.atmos;
    return { favor: goal.favor, atmos: goal.atmos, haveAtmos: atmos, favorOk, atmosOk, met: favorOk && atmosOk, due };
  }

  // The moment both figures are reached, tomorrow's spring tide is settled.
  checkGoal() {
    const st = this.state;
    const goal = st.goal;
    if (!goal || goal.due || st.tut !== 'done' || this.mode !== 'play') return;
    if (st.favor < goal.favor || this.build.atmos() < goal.atmos) return;
    goal.due = true;
    this.ui.banner('好感和氛围都够了！', 'big', '明天一早就是大潮，大妖会顺着潮水上岛。记得备好食材', 7);
    this.audio.play('big');
    this.markDirty();
  }

  // "好感还差 30、氛围还差 2.5", or '' when nothing is missing.
  goalLack() {
    const v = this.goalView();
    if (!v || v.met) return '';
    const parts = [];
    if (!v.favorOk) parts.push(`好感还差 ${v.favor - this.state.favor}`);
    if (!v.atmosOk) parts.push(`氛围还差 ${Math.round((v.atmos - v.haveAtmos) * 10) / 10}`);
    return parts.join('、');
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
    this.construct.apply(!!st.flags.restaurant, st.deckLevel || 1);
    this.world.lighthouse.setLevel(st.lhLevel);
    const scenery = this.world.scenery;
    scenery.reset();
    for (const id in st.trees) scenery.setTree(id, true);
    this.morning = false;
    this.chopT = 0;
    this.world.stash.setOpened(!!st.flags.stash);
    const stove = this.stove;
    stove.queue = [];
    stove.current = null;
    stove.channel = null;
    stove.asleep = false;
    stove.m.root.rotation.set(0, 0, 0);
    stove.m.body.scale.set(1, 1, 1);
    if (!st.flags.stash) stove.sleepAt(this.world.stash.seat);
    this.robot.reset();
    this.robot.m.root.visible = !!st.tools.robot;
    if (st.tools.robot) this.robot.enable();
    this.chef.reset();
    if (st.tools.chef) this.chef.enable();
    // Saves from before the big-yokai targets existed: hand them the gentlest one, so the figures are there to aim at.
    if (!st.goal && st.tut === 'done' && st.day >= 3) {
      st.bigServed = Math.max(1, st.bigServed || 0);
      st.goal = nextGoal(st.favor, 1);
    }
    // Saves from when the next big yokai asked for more: set its target again from where the count started.
    if (st.goal && !st.goal.v) {
      const was = st.goal;
      const served = Math.max(1, st.bigServed || 1);
      st.goal = nextGoal(Math.max(0, was.favor - [100, 180, 280][Math.min(2, served - 1)]), served);
      if (was.due) st.goal.due = true;
    }
    this.cine = null;
    this.cineK = 0;
    this.seq = [];
    this.lhFlare = 0;
    this.lhForce = null;
    this.pauseOpen = false;
    this.paused = false;
    this.timeScale = 1;
    this.waterAnim = null;
    this.waterLevel = this.dawnLevel();
    this.markDirty();
  }

  // Where the sea stands when a day begins. The first day is the scripted one and opens at the high mark;
  // after that every morning starts part-way out and climbs to its peak around noon.
  dawnLevel() {
    const st = this.state;
    if (st.day < 2) return this.tideLevels().high;
    return TIDE.morningLevel[st.spring ? 'spring' : 'neap'];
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
    const big = !!st.spring;
    const tides = this.tideLevels();
    if (name === 'day') {
      this.backCount = 0;
      this.morning = st.day > 1;
      if (this.morning) {
        // The tide is still coming in: a little is left on the sand until the water covers it toward noon.
        this.waterLevel = Math.min(this.waterLevel, this.dawnLevel());
        this.animateWater(this.waterLevel, tides.high, PHASES.day.dur * TIDE.morningRise);
        this.tide.spawnMorning();
      } else this.animateWater(this.waterLevel, tides.high, 8);
      this.restaurant.startDay();
      this.merchantAt = isMerchantDay(st.day) ? 10 : -1;
      if (!this.tutorial.onDayStart() && st.day > 1) {
        ui.banner(`第 ${st.day} 天 · 清晨`, 'day', '潮水还没涨满：沙滩上留着不少食材，客人也陆续上岛了', 4.5);
        if (big) {
          this.after(1.2, () => {
            ui.banner('今天是大潮！', 'big', '大妖会最先上岛。招待好它，小客人们才会跟着来', 7);
            this.audio.play('big');
          });
        }
        if (isMerchantDay(st.day)) {
          this.after(big ? 9 : 2.4, () => ui.banner('听说今天会有人类商船经过', 'human', '它会停在码头尽头，一直待到天黑', 5));
        }
      }
    } else if (name === 'ebb') {
      this.morning = false;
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
      // A robot's treasure whose bearer went unfed today is left with the stove spirit.
      const left = this.restaurant.handOver();
      if (left.length) {
        this.after(6.5, () => {
          ui.banner(`炭炭替稀客转交了宝贝：${left.map((n) => `「${n}」`).join('、')}`, 'gift', '没吃上饭的稀客临走把它留下了。商船靠岸那天拿给行商，能换到会干活的机器人', 7);
          this.audio.play('notify');
        });
      }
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
        <div class="gap">${RAIDERS}<br><b>×${n}</b></div>
      </div>
      <p>灯光会变暗，不怀好意的${RAIDERS}会趁黑摸上岸，偷走食台、装饰和食材。</p>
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
    const big = this.springTomorrow();
    const merchant = isMerchantDay(next);
    const bonus = favorBonus(st.log.favor);
    const goal = this.goalView();
    const lack = this.goalLack();
    const ship = '<b>明天会有人类商船靠岸。</b>带着宝贝去码头找行商吧。';
    let fc = lack ? `明天还是小潮。<b>${lack}</b>——够了，第二天就是大潮。` : '明天是普通的小潮。';
    if (big) fc = `<b>明天是大潮！</b>大妖会最先上岛，记得备好食材。${merchant ? `<br>${ship}` : ''}`;
    else if (merchant) fc = `${ship}${lack ? `<br>想引来大潮：${lack}。` : ''}`;
    const tick = (ok) => (ok ? icon('check', 'xs') : '');
    const goalLine = goal && !goal.day1
      ? `<p class="rule goal">${icon('tide_spring', 'xs')}引来大潮和下一位大妖：${icon('favor', 'xs')}好感 <b>${st.favor} / ${goal.favor}</b>${tick(goal.favorOk)}　${icon('atmos', 'xs')}氛围 <b>${Math.round(goal.haveAtmos * 10) / 10} / ${goal.atmos}</b>${tick(goal.atmosOk)}</p>`
      : '';
    let nightLine = '灯塔整夜亮着，海面很安静。';
    if (result.mode === 'raid') nightLine = `你提着灯守了一夜，赶跑了 ${result.defeated}/${result.total} 只${RAIDERS}。`;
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
      ${goalLine}
      <div class="forecast ${big ? 'big' : ''}">${icon(big ? 'tide_spring' : merchant ? 'coin' : 'tide_neap')}<div>${fc}</div></div>
      <div class="btns"><button class="primary" data-act="nextday">迎接第 ${next} 天</button></div>`);
  }

  nextDay() {
    const st = this.state;
    this.ui.closeModal();
    this.ui.fade(true);
    setTimeout(() => {
      // Overnight the tide comes all the way back in and takes whatever was left on the sand.
      this.robot.flush();
      this.tide.clear();
      this.restaurant.clearAll();
      this.waterAnim = null;
      this.ui._tideDir = 0;
      st.favorYesterday = st.log.favor;
      // The tide answers to the island: a spring tide the morning after it has been earned, a neap tide otherwise.
      st.spring = this.springTomorrow();
      st.day += 1;
      this.waterLevel = this.dawnLevel();
      st.log = { favor: 0, served: 0, lost: [] };
      st.phase = 'day';
      // Felled trees grow back overnight.
      for (const id in st.trees) {
        if (--st.trees[id] <= 0) {
          delete st.trees[id];
          this.world.scenery.regrow(id);
        }
      }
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
      case 'expand': return this.expand();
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
        this.ui.banner('守夜开始', 'big', `靠近${RAIDERS}，按空格或鼠标左键挥灯，把它们赶回海里`, 4);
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

  // Takes what a dish needs out of the bag (best ingredients first) and returns the quality it will come out at,
  // or null when the bag cannot cover it.
  takeIngredients(id) {
    const st = this.state;
    const r = RECIPES[id];
    if (!r || r.lv > st.lhLevel || !canAfford(st, r.need)) return null;
    const qs = [];
    for (const k in r.need) qs.push(...takeItem(st, k, r.need[k], 'high'));
    const avg = qs.reduce((a, b) => a + b, 0) / qs.length;
    return Math.floor(avg + 0.49);
  }

  // Puts a dish on the stove spirit's fire. `chef` marks an order placed by the cooking robot, which
  // collects it itself when it is done. Returns whether the order went on.
  cook(id, chef = false) {
    const st = this.state;
    const r = RECIPES[id];
    if (!r || r.lv > st.lhLevel) return false;
    if (!canAfford(st, r.need)) {
      if (!chef) {
        this.audio.play('error');
        this.ui.toast('食材不够');
      }
      return false;
    }
    if (this.stove.queue.length + (this.stove.current ? 1 : 0) >= 5) {
      if (!chef) this.ui.toast('炉子忙不过来了');
      return false;
    }
    const q = this.takeIngredients(id);
    this.stove.queue.push({ id, q, dur: r.time * (st.tools.pot ? 0.5 : 1), t: 0, chef });
    this.markDirty();
    return true;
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
        // An order from the cooking robot goes straight onto its tray; anything else into the bag.
        const handed = c.chef && this.chef.receive(c);
        if (!handed) addDish(this.state, c.id, c.q);
        s.current = null;
        this.audio.play('cookDone');
        const qn = c.q > 0 ? QUALITY[c.q].name : '';
        const sp = s.m.root.position;
        this.ui.floatText(sp.clone().setY(sp.y + 1.3), `${qn}${RECIPES[c.id].name} ${handed ? '交给机器人了' : '做好了'}`, c.q ? '#ffd36a' : '#fff8e8', false, c.id);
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
    const why = this.tutorial.craftLocked(type);
    if (why) {
      this.audio.play('error');
      return this.ui.toast(why);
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
    if (arg === 'remove' && this.build.mode !== 'remove' && !this.build.objs.length) return this.ui.toast('木台上还没有摆东西');
    this.ui.closePanel();
    // Asking for the tool already in hand puts it down again.
    if (arg === 'remove' ? this.build.mode === 'remove' : this.build.mode === 'place' && this.build.type === arg) this.build.stop();
    else this.build.start(arg);
    this.markDirty();
  }

  // Timber only: the deck gains a column and a row, and the stove spirit adds a storey to the hall behind it.
  expand() {
    const st = this.state;
    const next = (st.deckLevel || 1) + 1;
    const def = EXPAND[next];
    if (!def || !st.flags.restaurant || this.construct.active || this.cine) return;
    const refuse = (msg) => {
      this.audio.play('error');
      this.ui.toast(msg);
    };
    if (this.tutorial.step !== 'done') return refuse('炭炭：先把眼前的事忙完，再扩建也不迟！');
    if (this.restaurant.guests.some((gu) => gu.big)) return refuse('炭炭：大妖怪还在呢！等它吃完再施法。');
    if (!pay(st, def.cost)) return refuse('木头不够。岛上的树可以砍：走到树跟前按空格');
    st.deckLevel = next;
    const oldCols = DECK.cols;
    const oldRows = DECK.rows;
    this.ui.closePanel();
    this.build.stop();
    // The keeper watches from the grass south of where the new deck will end.
    const size = deckSize(next);
    const cx = DECK.x0 + size.w / 2;
    this.placePlayer(cx - 1.6, DECK.z0 + size.d + 3.4, Math.PI, 0.3);
    this.cine = {
      target: new THREE.Vector3(cx, DECK.h + 1.6 + next * 1.1, DECK.z0 + size.d / 2 - 2.4),
      yaw: 0.6, pitch: 0.36, dist: 24 + next * 3.5, orbit: -0.07,
    };
    this.construct.expand(next, () => {
      this.build.onExpand(oldCols, oldRows);
      this.markDirty();
      this.after(2.0, () => {
        this.cine = null;
        const S = (text) => ({ name: '炭炭', text });
        this.ui.dialog(next === 2 ? [
          S('锵锵——二层楼！木台也宽出了一圈，能多摆好几张桌子。'),
          S('原来贴着东边和南边的栏杆，我顺手给你挪到新的边上去啦。'),
        ] : [
          S('看！这才叫「汤屋」——三层金顶，东厢起楼，整片海上找不出第二家！'),
          S('妖怪们老远就能看见这片屋顶。往后的客人，只会越来越多。'),
        ]);
      });
    });
    this.markDirty();
  }

  // A new lighthouse: the old tower comes apart and a taller one goes up in its place, ring by ring.
  upgrade() {
    const st = this.state;
    const to = st.lhLevel + 1;
    const next = LIGHTHOUSE[to];
    if (!next || this.construct.active || this.cine) return;
    if (!pay(st, next.cost)) {
      this.audio.play('error');
      return;
    }
    this.ui.closePanel();
    this.build.stop();
    const lh = this.world.lighthouse;
    const base = LIGHTHOUSE_POS;
    const H = lh.models[to].H;
    // Step the keeper back from the door so the tower has room to change.
    const d = lh.doorWorld;
    const out = new THREE.Vector3(d.x - base.x, 0, d.z - base.z).normalize();
    this.placePlayer(d.x + out.x * 3.0, d.z + out.z * 3.0, Math.atan2(-out.x, -out.z), 0.7);
    // Seen from the south and from above the treetops, so neither the hall nor the grove gets in the way.
    this.cine = { target: new THREE.Vector3(base.x, base.y + H * 0.5, base.z), yaw: 0.55, pitch: 0.2, dist: 14 + H * 1.2, orbit: -0.035 };
    this.lhForce = 0;
    this.construct.raiseTower(to, () => {
      st.lhLevel = to;
      st.oil = Math.min(st.oil + 2, next.cap);
      this.lhForce = null;
      this.lhFlare = 1.6;
      this.audio.play('ignite');
      const lamp = lh.lampWorld;
      this.fx.ring(lamp.clone(), 7 + to, '#ffe9a8');
      for (let i = 0; i < 5; i++) this.fx.sparkle(lamp.clone().add(new THREE.Vector3(0, -i * 2.4, 0)), '#ffe08a', 16);
      this.ui.banner(`灯塔 Lv${to} ·「${next.name}」`, 'gift', '灯光比以前照得更远了', 4.5);
      this.markDirty();
      this.after(3.2, () => {
        this.cine = null;
        const lines = [
          { name: '炭炭', text: '妖怪的伟力，很神奇吧～' },
          { name: '', text: `灯塔升到了 Lv${to}「${next.name}」。灯光比以前照得更远了。` },
          { name: '炭炭', text: next.unlock },
          { name: '炭炭', text: `别急，新客人不会今天就来——${next.foods}得先被潮水送上岸。下一次傍晚退潮沙滩上就有，等你捡到了材料，想吃新菜的客人第二天才会循着光过来。` },
        ];
        if (to === 3) {
          st.flags.finished = true;
          lines.push(
            { name: '', text: '那一晚，交界的海面被照得通亮。' },
            { name: '', text: '远处海平线上，另一座熄灭多年的灯塔，似乎也轻轻闪了一下。' },
            { name: '', text: '（原型的主线到这里结束。你可以继续经营这座岛，招待更多的妖怪。）' },
          );
        }
        this.ui.dialog(lines);
      });
    });
    this.markDirty();
  }

  // ---------------- trees ----------------
  // Space in front of a tree: a few blows of the hatchet bring it down. It grows back overnight.
  chop() {
    const st = this.state;
    if (this.busy || this.ui.panel || this.cine || this.build.mode || this.construct.active || !st.flags.stash) return false;
    if (st.phase === 'night' && this.night.mode !== 'quiet') return false;
    const sc = this.world.scenery;
    const p = this.player.pos;
    const tree = sc.nearestTree(p);
    if (!tree) return false;
    if (!this.player.attack(true)) return true;
    this.player.facing = Math.atan2(tree.x - p.x, tree.z - p.z);
    this.audio.play('swing');
    this.after(0.15, () => {
      if (tree.down || tree.fall) return;
      const felled = sc.hitTree(tree, p);
      const n = TREE.woodPerHit + (felled ? TREE.fellBonus : 0);
      addItem(st, 'wood', 0, n);
      if (felled) st.trees[tree.id] = TREE.regrowDays;
      this.audio.play('chop');
      const at = new THREE.Vector3(tree.x, tree.y + 1.1, tree.z).lerp(new THREE.Vector3(p.x, tree.y + 1.1, p.z), 0.35);
      this.fx.puff(at, '#e9cf9c', 5, 1.1, 0.4);
      this.ui.floatText(at.clone().setY(at.y + 0.9), `+${n} ${ITEMS.wood.name}`, '#fff8e8', false, 'wood');
      this.shake = Math.max(this.shake, 0.05);
      this.markDirty();
    });
    return true;
  }

  onTreeFell(tree, at) {
    this.audio.play('timber');
    this.shake = Math.max(this.shake, 0.16);
    this.fx.puff(at, '#cfe8a0', 12, 2.2, 0.7);
    this.fx.puff(at.clone().setY(at.y - 0.2), '#f0e2c0', 8, 1.8, 0.5);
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

    // A tree within reach is only offered when nothing else is: it answers to Space, not E.
    if (!best && st.flags.stash) {
      const tree = world.scenery.nearestTree(p);
      if (tree) {
        best = {
          id: `tree${tree.id}`, key: '空格', pos: new THREE.Vector3(tree.x, tree.y + 2.3, tree.z), label: '砍树',
          sub: `还要 ${tree.hp} 下 · 明天会再长出来`, icon: 'axe', tint: '#e4f0c8', act: () => this.chop(), score: 1,
        };
      }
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
    if (b.mode === 'place') {
      const def = BUILDINGS[b.type];
      const how = def.edge ? '<kbd>左键</kbd>装在最近的边线上' : '<kbd>左键</kbd>放下　<kbd>R</kbd>旋转';
      return ui.prompt(`<em>摆放 · ${def.name} ×${b.stock(b.type)}</em>${how}　<kbd>右键</kbd>结束`);
    }
    if (b.mode === 'remove') return ui.prompt('<em>收回家具</em><kbd>左键</kbd>点哪件，哪件就回背包　<kbd>X</kbd> / <kbd>右键</kbd>结束');
    if (this.state.phase === 'night' && this.night.mode === 'raid') return ui.prompt(`<kbd>空格</kbd>挥灯驱赶${RAIDERS}`);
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
        // Either button held and dragged turns the camera, placing furniture or not: a press that
        // travels is never a click (see pointerup).
        if (d.moved > 4 && !this.cine) {
          this.cam.tyaw -= dx * 0.006;
          this.cam.tpitch = clamp(this.cam.tpitch + dy * 0.004, 0.12, 1.2);
        }
      }
    });
    el.addEventListener('pointerup', (e) => {
      const d = this.input.drag;
      this.input.drag = null;
      if (!d || d.moved > 6) return;
      // A click anywhere on the scene moves a conversation on, not only one on the speech box.
      if (this.mode === 'play' && this.ui.dialogOpen && !this.ui.modalOpen) {
        if (d.button === 0) this.ui.nextDialog();
        return;
      }
      if (this.busy || this.cine) return;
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
      case 'KeyX': this.place('remove'); break;
      case 'Space':
        e.preventDefault();
        // At a tree it is the hatchet; anywhere else a hop (over her own railings, for one). On a raid
        // night the hop comes with a swing of the lantern.
        if (this.state.phase === 'night' && this.night.mode === 'raid') {
          this.night.playerAttack();
          this.player.jump();
        } else if (!this.chop() && this.night.mode !== 'sleep') this.player.jump();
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
    if (this.mode === 'title') return 0.42;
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
    else if (playing) {
      for (const gu of this.restaurant.guests) gu.updateBubble();
      if (st.tools.chef) this.chef.updateBubble();
    }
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
    const spring = this.mode !== 'title' && !!st.spring;
    this.wave = damp(this.wave ?? 1, spring ? TIDES.spring.wave : 1, 0.6, rawDt);
    this.world.water.uniforms.uWave.value = this.wave;
    const sky = this.world.sky.uniforms;
    sky.uMoonSize.value = damp(sky.uMoonSize.value, spring ? 2.7 : 1, 1.5, rawDt);
    sky.uMoonDay.value = damp(sky.uMoonDay.value, spring ? 0.85 : 0, 1.5, rawDt);
    this.world.shop.update(this.t, night);
    this.world.town.update(night);
    this.world.sky.renderPano(this.renderer);
    this.world.fireflies.update(this.t, night);
    this.world.scenery.update(this.t, dt);
    this.world.seaLanterns.update(this.t, rawDt, night, this.waterLevel);
    this.player.setNight(night, this.night.mode === 'raid');
    const legend = cut && this.cutscene.stage === 'legend';
    this.bloom.strength = legend ? 0.55 : lerp(0.22, 0.85, night);
    this.bloom.threshold = legend ? 0.85 : lerp(1.6, 0.75, night);
    this.audio.update(rawDt, night);
    this.fx.update(dt || (cut ? rawDt : rawDt * 0.3));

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
    // The sun's shadow map covers the whole island from a fixed spot, and drawing it costs nearly as
    // much as the picture itself: it is redrawn every other frame, which only the shadows of things on
    // the move could ever show, and they trail by a single frame.
    this.frame = (this.frame || 0) + 1;
    this.renderer.shadowMap.autoUpdate = false;
    if (this.frame & 1) this.renderer.shadowMap.needsUpdate = true;
    this.composer.render();
    this.governRes(rawDt);
  }

  // On a machine that cannot hold ~30 fps the picture is rendered a little smaller rather than the
  // game running in slow motion. Only ever steps down, and only while the page really has the screen
  // (a background tab is throttled by the browser, which says nothing about the GPU).
  governRes(rawDt) {
    if (!document.hasFocus() || document.visibilityState !== 'visible' || this.t < 6) {
      this.resT = 0;
      this.resN = 0;
      this.resSlow = 0;
      return;
    }
    this.resT = (this.resT || 0) + rawDt;
    this.resN = (this.resN || 0) + 1;
    if (this.resT < 2.5) return;
    const avg = this.resT / this.resN;
    this.resT = 0;
    this.resN = 0;
    this.resSlow = avg > 0.031 ? (this.resSlow || 0) + 1 : 0;
    const ratio = this.renderer.getPixelRatio();
    if (this.resSlow < 2 || ratio <= 0.7) return;
    this.resSlow = 0;
    const next = Math.max(0.7, ratio * 0.82);
    this.renderer.setPixelRatio(next);
    this.composer.setPixelRatio(next);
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
    // Holding Space keeps the hatchet going until the tree is down.
    if (this.input.keys.Space && canMove && this.night.mode !== 'raid' && this.player.cooldown <= 0) this.chop();
    if (this.morning && !this.waterAnim) this.morning = false;
    this.stove.update(dt, this.player, this.t);
    this.updateStove(dt);
    this.tide.update(dt, this.t);
    this.restaurant.update(dt);
    this.merchant.update(dt);
    this.robot.update(dt);
    this.chef.update(dt);
    this.checkGoal();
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

  // What the follow camera may not pass through: the tower and the hall, as boxes with a roof height.
  cameraBlockers() {
    const lh = this.world.lighthouse;
    const out = [{ x: LIGHTHOUSE_POS.x, z: LIGHTHOUSE_POS.z, hw: 2.9, hd: 2.9, top: LIGHTHOUSE_POS.y + lh.models[lh.level].H + 4.5 }];
    if (DECK.built) {
      const shop = this.world.shop;
      const top = SHOP_POS.y + [0, 5.6, 9.2, 12.6][shop.level];
      shop.obstacles.forEach((o, i) => out.push({ x: o.x, z: o.z, hw: o.hw + 0.9, hd: o.hd + 0.9, top: i ? top - 3 : top }));
    }
    return out;
  }

  inBlocker(o, p) {
    return p.y < o.top && Math.abs(p.x - o.x) < o.hw && Math.abs(p.z - o.z) < o.hd;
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
    // Never leave the follow camera inside or behind the hall or the tower: slide it in toward the keeper instead.
    if (this.mode === 'play') {
      const blockers = this.cameraBlockers().filter((o) => !this.inBlocker(o, c.target));
      const probe = new THREE.Vector3();
      let k = 1;
      for (let s = 0.12; s <= 1.0001 && k === 1; s += 0.04) {
        probe.lerpVectors(c.target, pos, s);
        if (blockers.some((o) => this.inBlocker(o, probe))) k = Math.max(0.1, s - 0.08);
      }
      this.camPull = damp(this.camPull ?? 1, k, k < (this.camPull ?? 1) ? 16 : 2.5, dt);
      pos.lerpVectors(c.target, pos, this.camPull);
    }

    // A staged shot (repairing the lamp, raising the hall) or the overhead view used for placing furniture.
    let shot = this.cine;
    if (!shot && this.build.mode && this.mode === 'play') {
      // Recomputed whenever the deck changes size (construct.apply clears it).
      shot = this.buildView || (this.buildView = {
        target: new THREE.Vector3(DECK.cx, DECK.h + 0.4, DECK.cz + 0.6), pitch: 0.92, dist: 19 + (DECK.level - 1) * 2.6,
      });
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
    if (this.mode === 'title') {
      // The island sits in the right half of the frame; the title has the open sea on the left to itself.
      const side = 9.5;
      pos.x -= Math.cos(c.yaw) * side;
      pos.z += Math.sin(c.yaw) * side;
      look.x -= Math.cos(c.yaw) * side;
      look.z += Math.sin(c.yaw) * side;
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
