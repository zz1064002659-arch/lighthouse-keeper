import * as THREE from 'three';
import {
  ITEMS, RECIPES, LIGHTHOUSE, BUILDINGS, BUILD_ORDER, EXPAND, RAIDERS, RESTAURANT, TREASURES, TOKENS, TOOLS, MERCHANT_GOODS, PHASES, HALL,
  ROBOT, CHEF, robotCarry, isMerchantDay, favorBonus,
} from '../data.js';
import { itemCount, dishCount, canAfford } from '../state.js';
import { TIDES } from '../world/terrain.js';
import { clamp } from '../util.js';
import { icon, lighthouseArt } from './icons.js';

const h = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

const ITEM_ORDER = ['fish', 'kelp', 'clam', 'shrimp', 'grape', 'snail', 'moonfish', 'wood', 'iron', 'copper', 'stone', 'algae'];
const GOOD_ICON = { oil: 'barrel', wood: 'wood', iron: 'iron', bell: 'tool_bell', robotUp: 'tool_robot' };
const BUILD_TINT = {
  table: '#f0d9b8', lanternPost: '#ffd6c8', stoneLantern: '#e2e0d8', pine: '#d4e8cc', chime: '#d6ecf8',
  fence: '#ffd9cc', flowerBox: '#dff0d0', andon: '#fff0c8', sakuraPot: '#ffe0ea', kamado: '#f4e2c4',
};
// Twelve ticks round the clock face, the quarters a little longer.
const DIAL_TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const r0 = i % 3 ? 33.5 : 31;
  const pt = (r) => `${(42 + Math.sin(a) * r).toFixed(1)} ${(42 - Math.cos(a) * r).toFixed(1)}`;
  return `<path d="M${pt(r0)}L${pt(37)}" stroke-width="${i % 3 ? 1.6 : 2.6}"/>`;
}).join('');
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const fmt = (n) => `${Math.round(n * 10) / 10}`;
const BANNER_ICON = { big: 'tide_spring', human: 'coin', gift: 'q1', special: 'q2', favor: 'favor', ebb: 'tide_neap' };
const SPEAKERS = {
  炭炭: { who: 'spirit', portrait: 'spirit', blip: 880 },
  白鲸灵: { who: 'whale', blip: 240 },
  龙之子: { who: 'dragon', blip: 420 },
  小汐: { who: 'xiaoxi', blip: 760 },
  行商: { who: 'merchant', blip: 360 },
};
const TIDE_SPAN = TIDES.spring.high - TIDES.spring.low;
const tidePct = (level) => clamp((level - TIDES.spring.low) / TIDE_SPAN, 0, 1) * 100;
const TYPE_SPEED = 30;

export class UI {
  constructor(game) {
    this.game = game;
    this.root = document.getElementById('ui');
    this.panel = null;
    this.tab = 'cook';
    this.dialogQueue = [];
    this.root.innerHTML = `
      <div class="layer" id="bubbles"></div>
      <div class="layer" id="floaters"></div>
      <div class="layer" id="marks">
        <div class="way hidden" id="way"><i class="way-arrow"></i><span id="way-d"></span></div>
        <button class="ibtn hidden" id="ibtn"></button>
      </div>
      <div class="hud hidden" id="hud">
        <div class="hud-tl">
          <div class="card clock">
            <div class="clock-top">
              <div class="phase-ic" id="h-phaseic"></div>
              <div class="clock-txt"><div class="day" id="h-day"></div><div class="phase" id="h-phase"></div></div>
            </div>
            <div class="timebar"><div id="h-time"></div></div>
            <div class="tide" id="h-tide">
              <div class="tide-ic" id="h-tideic"></div>
              <div class="tide-body">
                <div class="tide-name"><b id="h-tidename"></b><span id="h-tidedir"></span></div>
                <div class="tide-gauge">
                  <div class="tide-fill" id="h-tidefill"></div>
                  <i class="band" style="left:${tidePct(TIDES.neap.low)}%;width:${tidePct(TIDES.neap.high) - tidePct(TIDES.neap.low)}%"></i>
                </div>
                <div class="tide-scale"><span>远滩</span><span>平日潮线</span><span>岸</span></div>
              </div>
            </div>
          </div>
          <div class="ctrls interactive">
            <button data-act="speed" data-arg="1">1×</button><button data-act="speed" data-arg="2">2×</button>
            <button data-act="mute" id="h-mute">声音 开</button>
          </div>
          <div class="guide" id="h-guide">
            <div class="g-face" id="h-gface"></div>
            <div class="card g-bubble"><b id="h-gname"></b><span id="h-obj"></span></div>
          </div>
        </div>
        <div class="dial" id="h-dial">
          <div class="dial-body">
            <i class="dial-bell l"></i><i class="dial-bell r"></i><i class="dial-foot l"></i><i class="dial-foot r"></i>
            <div class="dial-face">
              <div class="dial-sweep" id="h-dialsweep"></div>
              <svg viewBox="0 0 84 84" class="dial-ticks">${DIAL_TICKS}</svg>
              <div class="dial-ic" id="h-dialic"></div>
              <i class="dial-hand" id="h-dialhand"></i>
              <i class="dial-sec" id="h-dialsec"></i>
              <i class="dial-pin"></i>
            </div>
          </div>
          <div class="dial-cap" id="h-dialcap"></div>
        </div>
        <div class="hud-tr">
          <div class="card stats" id="h-stats">
            <div class="stat">${icon('favor')}<div class="sv"><div class="v"><span id="h-favor">0</span><small class="goal" id="h-favorgoal"></small></div><div class="k" id="h-favork">好感</div></div></div>
            <div class="stat" id="h-coinstat">${icon('coin')}<div class="sv"><div class="v" id="h-coins">0</div><div class="k">灵贝</div></div></div>
            <div class="stat">${icon('oil')}<div class="sv"><div class="v"><span id="h-oil">0</span><small id="h-oilcap"></small></div><div class="oilbar"><div id="h-oilbar"></div><i id="h-oilneed"></i></div><div class="k" id="h-oilk">灯油</div></div></div>
            <div class="stat">${icon('lighthouse')}<div class="sv"><div class="v" id="h-lv">1</div><div class="k" id="h-lvk">灯塔</div></div></div>
            <div class="stat">${icon('atmos')}<div class="sv"><div class="v"><span id="h-atmos">0</span><small class="goal" id="h-atmosgoal"></small></div><div class="k">氛围</div></div></div>
          </div>
          <div class="goalchip hidden" id="h-goalchip"></div>
          <button class="stovebtn interactive" id="h-stovebtn" data-act="stove">${icon('spirit')}<span>炉灵</span><kbd>C</kbd></button>
        </div>
        <div class="keys" id="h-keys">
          <div><b>WASD</b>移动<b>Shift</b>跑<b>拖动</b>视角<b>滚轮</b>缩放</div>
          <div><b>E</b>互动<b>空格</b>跳 · 砍树<b>C</b>做菜<b>B</b>建造<b>X</b>收回<b>Esc</b>暂停</div>
        </div>
        <div class="card inv interactive" id="h-inv"></div>
        <div class="prompt" id="h-prompt"></div>
        <div class="raid hidden" id="h-raid"></div>
      </div>
      <div class="banners" id="banners"></div>
      <div class="toasts" id="toasts"></div>
      <div id="panelHost"></div>
      <div id="dialogHost"></div>
      <div id="modalHost"></div>
      <div class="cine hidden" id="cine">
        <div class="bar top"></div><div class="bar bottom"></div>
        <div class="cine-sub" id="cine-sub"></div>
        <button class="cine-skip" data-act="skipcut">跳过 ▸</button>
        <div class="cine-next">点击 / 空格 继续</div>
      </div>
      <div class="fade" id="fade"></div>
    `;
    this.$ = (id) => this.root.querySelector(`#${id}`);
    this.bubbles = this.$('bubbles');
    this.floaters = this.$('floaters');
    this.root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-act]');
      if (!el || el.disabled) return;
      e.stopPropagation();
      game.audio.play('click');
      game.action(el.dataset.act, el.dataset.arg);
    });
    this.root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.interactive, .panel, .pveil, .modal, .dialog-wrap, .title, button, .veil, .cine')) e.stopPropagation();
    });
    this.$('ibtn').addEventListener('click', (e) => {
      e.stopPropagation();
      game.interact();
    });
    this.$('cine').addEventListener('click', (e) => {
      if (e.target.closest('[data-act]')) return;
      game.cutscene.next();
    });
    this.tmp = new THREE.Vector3();
  }

  showHUD(v) {
    this.$('hud').classList.toggle('hidden', !v);
  }

  // ---------- title ----------
  showTitle(hasSave, saveDay) {
    const el = h(`<div class="title">
      <div class="mark"><h1>守塔人</h1><div class="seal">交界食堂</div></div>
      <div class="sub">人与妖怪的边境</div>
      <div class="tagline">灯塔连成一圈，圈住的是妖怪的海。<br>家里世代守着其中一座。现在，轮到你了。</div>
      <div class="btns">
        ${hasSave ? `<button class="primary" data-act="continue">继续（第 ${saveDay} 天）</button>` : ''}
        <button class="${hasSave ? '' : 'primary'}" data-act="newgame">${hasSave ? '重新开始' : '开始'}</button>
      </div>
      <div class="help"><b>WASD</b>移动<b>拖动</b>转视角<b>E</b>互动<b>C</b>做菜<b>B</b>建造<b>空格</b>跳 · 砍树 · 守夜挥灯</div>
      <div class="credit">一个 3D 模拟经营原型</div>
    </div>`);
    this.titleEl = el;
    this.$('modalHost').appendChild(el);
  }

  hideTitle() {
    this.titleEl?.remove();
    this.titleEl = null;
  }

  fade(on, instant = false) {
    const el = this.$('fade');
    if (instant) el.style.transition = 'none';
    el.classList.toggle('on', on);
    if (instant) {
      void el.offsetWidth;
      el.style.transition = '';
    }
  }

  setHTML(id, html) {
    const key = `_h_${id}`;
    if (this[key] === html) return;
    this[key] = html;
    this.$(id).innerHTML = html;
  }

  // ---------- cutscene chrome ----------
  cine(on) {
    this.$('cine').classList.toggle('hidden', !on);
    if (!on) this.subtitle('');
  }

  subtitle(text) {
    if (this._sub === text) return;
    this._sub = text;
    const el = this.$('cine-sub');
    el.classList.remove('show');
    if (!text) {
      el.textContent = '';
      return;
    }
    el.textContent = text;
    // Restart the fade for each new line.
    void el.offsetWidth;
    el.classList.add('show');
  }

  // ---------- HUD ----------
  updateHUD() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    const hud = this.$('hud');
    hud.classList.toggle('pre-stash', !st.flags.stash);
    hud.classList.toggle('pre-repair', !st.flags.repaired);
    hud.classList.toggle('cinematic', !!g.cine);
    this.$('h-day').textContent = `第 ${st.day} 天`;
    const tags = [];
    if (isMerchantDay(st.day)) tags.push('<span class="tag merchant">商船</span>');
    let phaseName = g.tutorial.phaseName() || PHASES[st.phase]?.name || '';
    if (st.phase === 'day' && g.morning && !g.tutorial.day1) phaseName = PHASES.day.morning;
    if (st.phase === 'night' && g.night.mode === 'raid') phaseName = '夜晚 · 守夜';
    this.setHTML('h-phase', `${phaseName} ${tags.join('')}`);
    const pic = st.phase === 'night' ? 'ph_night' : st.phase === 'ebb' ? 'ph_dusk' : g.clockVal < 0.34 ? 'ph_morning' : 'ph_day';
    this.setHTML('h-phaseic', icon(pic));
    const prog = g.tutorial.dayProgress() ?? g.phaseT / g.phaseDur;
    this.$('h-time').style.width = `${Math.min(100, prog * 100)}%`;
    this.updateDial(clamp(prog, 0, 1), pic);

    // Tide gauge: where the waterline sits between the far flats and the grass.
    const big = !!st.spring;
    const level = g.waterLevel;
    const prev = this._tidePrev ?? level;
    // A jump (a new day's dawn level) says nothing about which way the water is going.
    if (g.morning) this._tideDir = 1;
    else if (Math.abs(level - prev) > 0.2) this._tideDir = 0;
    else if (Math.abs(level - prev) > 0.0004) this._tideDir = level > prev ? 1 : -1;
    else if (!g.waterAnim) this._tideDir = 0;
    this._tidePrev = level;
    const pct = tidePct(level);
    this.$('h-tidefill').style.width = `${pct}%`;
    this.$('h-tide').classList.toggle('spring', big);
    this.setHTML('h-tideic', icon(big ? 'tide_spring' : 'tide_neap'));
    this.setHTML('h-tidename', big ? '大潮' : '小潮');
    const dir = this._tideDir > 0 ? '涨潮中' : this._tideDir < 0 ? '退潮中' : pct > 60 ? '满潮' : '低潮';
    this.setHTML(
      'h-tidedir',
      g.morning && this._tideDir > 0 ? '涨潮中 · 趁早去沙滩捡东西' : big && this._tideDir < 0 ? '退潮中 · 远滩露出来了' : big && pct > 90 ? '满潮 · 沙滩被淹没' : dir,
    );

    this.$('h-favor').textContent = st.favor;
    const bonus = favorBonus(st.log.favor);
    this.$('h-favork').textContent = bonus > 0 ? `好感 · 明日潮获 +${bonus}` : '好感';
    this.$('h-coins').textContent = st.coins;
    this.$('h-coinstat').classList.toggle('hidden', st.coins <= 0 && !st.flags.metMerchant);
    const oilEl = this.$('h-oil');
    oilEl.textContent = `${st.oil}`;
    oilEl.classList.toggle('warn', st.oil < lh.need);
    this.$('h-oilcap').textContent = `/${lh.cap}`;
    this.$('h-oilbar').style.width = `${(st.oil / lh.cap) * 100}%`;
    this.$('h-oilneed').style.left = `${(lh.need / lh.cap) * 100}%`;
    this.$('h-oilk').textContent = `灯油 · 今晚需 ${lh.need}`;
    this.$('h-lv').textContent = st.flags.repaired ? `Lv${st.lhLevel}` : '—';
    this.$('h-lvk').textContent = st.flags.repaired ? `灯塔 · ${lh.name}` : '灯塔 · 熄灭';
    const atmos = g.build.atmos();
    this.$('h-atmos').textContent = fmt(atmos);

    // What the next big yokai wants to see, written right beside the two figures it is measured against.
    const goal = g.goalView();
    const mark = (id, target, ok) => {
      const el = this.$(id);
      el.classList.toggle('met', !!ok);
      this.setHTML(id, target === null || target === undefined ? '' : `/ ${target}${ok ? icon('check', 'xs') : ''}`);
    };
    mark('h-favorgoal', goal?.favor, goal?.favorOk);
    mark('h-atmosgoal', goal?.atmos, goal?.atmosOk);
    const chip = this.$('h-goalchip');
    chip.classList.toggle('hidden', !goal);
    if (goal) {
      chip.classList.toggle('met', goal.met);
      let text;
      if (goal.day1) text = `${icon('spirit', 'xs')}炭炭：氛围摆到 <b>${goal.atmos}</b> 就开门迎客`;
      else if (goal.met) text = `${icon('tide_spring', 'xs')}${big && st.phase === 'day' && g.restaurant.bigBusy ? '今天大潮：先招待好大妖' : '好感、氛围都够了：<b>明天就是大潮</b>'}`;
      else text = `${icon('tide_spring', 'xs')}引来大潮和大妖：<b>${g.goalLack()}</b>`;
      this.setHTML('h-goalchip', text);
    }

    const obj = g.tutorial.objective();
    const key = `${obj.who}|${obj.text}|${obj.tail || ''}`;
    if (this._obj !== key) {
      const fresh = this._objText !== obj.text;
      this._obj = key;
      this._objText = obj.text;
      const guide = this.$('h-guide');
      guide.classList.toggle('hidden', !obj.text);
      this.$('h-gface').innerHTML = icon(obj.who === 'letter' ? 'letter' : 'spirit');
      this.$('h-gname').textContent = obj.who === 'letter' ? '妈妈的信' : '炭炭';
      this.$('h-obj').textContent = obj.text + (obj.tail || '');
      if (fresh) {
        guide.classList.remove('pop');
        void guide.offsetWidth;
        guide.classList.add('pop');
        if (obj.text && obj.voiced && !this.dialogOpen && !this.modalOpen) g.voice.speak(obj.text);
      }
    }
    this.setWaypoint(obj.target || null, obj.near);

    const raid = this.$('h-raid');
    hud.classList.toggle('raiding', st.phase === 'night' && g.night.mode === 'raid');
    if (st.phase === 'night' && g.night.mode === 'raid') {
      raid.classList.remove('hidden');
      this.setHTML('h-raid', `${icon('raider')}<div><b>守夜中</b> · ${RAIDERS}还剩 ${g.night.activeCount()} 只 · ${Math.ceil(g.night.timer)} 秒后天亮<small>靠近它们按 <kbd>空格</kbd> 或鼠标左键挥灯驱散，被抢走的东西能抢回来</small></div>`);
    } else raid.classList.add('hidden');
    this.root.querySelectorAll('[data-act="speed"]').forEach((b) => b.classList.toggle('on', Number(b.dataset.arg) === g.timeScale));
    this.$('h-mute').textContent = g.audio.muted ? '声音 关' : '声音 开';
  }

  // The clock in the middle of the top edge: one turn of the long hand is the current stretch of the day
  // (business, ebb or night), the red hand ticks off the seconds, and the caption says what comes next.
  updateDial(prog, phaseIcon) {
    const g = this.game;
    const st = g.state;
    const dial = this.$('h-dial');
    const held = st.phase === 'day' && g.tutorial.holdDay();
    const nightIdle = st.phase === 'night' && !g.night.mode;
    const left = Math.max(0, g.phaseDur - g.phaseT);
    const running = !held && !nightIdle;
    dial.dataset.phase = st.phase;
    dial.classList.toggle('held', !running);
    dial.classList.toggle('urgent', running && st.phase !== 'night' && left <= 15);
    this.$('h-dialhand').style.transform = `rotate(${(prog * 360).toFixed(1)}deg)`;
    this.$('h-dialsweep').style.setProperty('--p', `${(prog * 360).toFixed(1)}deg`);
    // The seconds hand steps once a second of game time and never runs backwards within a phase.
    const tickN = Math.floor(g.phaseT);
    if (this._dialTick !== tickN) {
      this._dialTick = tickN;
      this.$('h-dialsec').style.transform = `rotate(${tickN * 6}deg)`;
    }
    this.setHTML('h-dialic', icon(phaseIcon));
    let cap;
    if (held) cap = g.tutorial.day1 ? '<span>不限时 · 跟着炭炭慢慢来</span>' : '<span>时间暂停 · 先招待好大妖</span>';
    else if (nightIdle) cap = '<span>入夜了</span>';
    else {
      const next = st.phase === 'day' ? '后退潮' : st.phase === 'ebb' ? '后天黑' : '后天亮';
      cap = `<b>${mmss(Math.ceil(left))}</b><span>${next}</span>`;
    }
    this.setHTML('h-dialcap', cap);
  }

  qualityLine(a) {
    if (!a) return '';
    const parts = [];
    if (a[0]) parts.push(`<em>普通 ×${a[0]}</em>`);
    if (a[1]) parts.push(`<em class="q1">${icon('q1', 'xs')}优质 ×${a[1]}</em>`);
    if (a[2]) parts.push(`<em class="q2">${icon('q2', 'xs')}异彩 ×${a[2]}</em>`);
    return parts.length ? `<div class="tip-q">${parts.join('')}</div>` : '';
  }

  slot(iconId, tint, n, title, desc, qs = null, empty = false, act = '') {
    const pips = qs && (qs[1] || qs[2]) ? `<span class="q">${qs[1] ? icon('q1', 'pip') : ''}${qs[2] ? icon('q2', 'pip') : ''}</span>` : '';
    return `<div class="slot ${empty ? 'empty' : ''} ${act ? 'act' : ''}" style="--tint:${tint}" ${act}>${icon(iconId)}<span class="n">${n}</span>${pips}
      <div class="tip"><b>${title}</b>${this.qualityLine(qs)}<span>${desc}</span></div></div>`;
  }

  renderInventory() {
    const g = this.game;
    const st = g.state;
    const items = ITEM_ORDER.filter((id) => ITEMS[id].lv <= st.lhLevel || itemCount(st, id) > 0);
    const food = items.filter((id) => ITEMS[id].kind === 'food');
    const mats = items.filter((id) => ITEMS[id].kind !== 'food');
    const itemSlots = (ids) => ids.map((id) => {
      const n = itemCount(st, id);
      return this.slot(id, ITEMS[id].color, n || '', ITEMS[id].name, ITEMS[id].desc, st.items[id], !n);
    }).join('');
    const dishes = Object.keys(RECIPES).filter((id) => dishCount(st, id) > 0);
    const dishSlots = dishes.length
      ? dishes.map((id) => this.slot(id, RECIPES[id].color, dishCount(st, id), RECIPES[id].name, '走到点了这道菜的客人身边，按 E 端给它', st.dishes[id])).join('')
      : '<div class="slot-hint" data-act="stove" data-arg="cook"><b>C</b>开炉做菜</div>';
    const furn = BUILD_ORDER.filter((id) => st.furniture[id] > 0);
    const furnSlots = furn.map((id) => {
      const sel = g.build.mode === 'place' && g.build.type === id;
      const how = BUILDINGS[id].edge ? '点一下，然后贴到木台格子的边线上' : '点一下，然后在木台的格子上摆放';
      return this.slot(id, BUILD_TINT[id], st.furniture[id], BUILDINGS[id].name, how, null, false, `data-act="place" data-arg="${id}"`)
        .replace('class="slot ', `class="slot ${sel ? 'sel ' : ''}`);
    }).join('');
    // Taking furniture back: first thing right of the dishes, for as long as anything stands on the deck.
    const takeBack = g.build.objs.length
      ? `<div class="slot-hint ${g.build.mode === 'remove' ? 'sel' : ''}" data-act="place" data-arg="remove"><b>X</b>收回家具</div>`
      : '';
    const precious = [];
    for (const id in st.treasures) if (st.treasures[id] > 0) precious.push(this.slot(`tr_${id}`, '#f6d6a8', st.treasures[id], TREASURES[id].name, TREASURES[id].hint));
    for (const id in st.tokens) if (st.tokens[id] > 0) precious.push(this.slot(id, '#cfeef0', st.tokens[id], TOKENS[id].name, TOKENS[id].desc));
    for (const id in st.tools) {
      if (!st.tools[id] || !TOOLS[id]) continue;
      const robot = id === 'robot';
      const carry = robotCarry(st.robotLv);
      let badge = '';
      let desc = TOOLS[id].desc;
      if (robot) {
        badge = `×${carry}`;
        desc = `${desc}现在一趟能带 ${carry} 件；行商那里能换更大的背篓。`;
      } else if (id === 'chef') {
        const grade = CHEF.grades[Math.min(CHEF.grades.length, st.chefLv || 1) - 1];
        badge = grade;
        desc = `${desc}现在是「${grade}」；行商那里能改装得更快。`;
      }
      precious.push(this.slot(`tool_${id}`, '#d4e4f0', badge, TOOLS[id].name, desc));
    }
    this.$('h-inv').innerHTML = `
      <div class="inv-group"><div class="label">食材</div><div class="inv-row">${itemSlots(food)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">材料</div><div class="inv-row">${itemSlots(mats)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">菜品</div><div class="inv-row">${dishSlots}</div></div>
      ${furn.length || takeBack ? `<div class="inv-sep"></div><div class="inv-group"><div class="label">${furn.length ? '家具 · 点击摆放' : '家具'}</div><div class="inv-row">${takeBack}${furnSlots}</div></div>` : ''}
      ${precious.length ? `<div class="inv-sep"></div><div class="inv-group"><div class="label">珍藏</div><div class="inv-row">${precious.join('')}</div></div>` : ''}
    `;
  }

  // Key hints for modes that take over the mouse (placing furniture, the night watch).
  prompt(html) {
    const el = this.$('h-prompt');
    if (this._prompt === html) return;
    this._prompt = html;
    el.innerHTML = html || '';
  }

  // ---------- world-anchored interaction button ----------
  setInteract(f) {
    const el = this.$('ibtn');
    if (!f) {
      if (this._ibtn) {
        this._ibtn = null;
        el.classList.add('hidden');
      }
      return;
    }
    const p = this.project(f.pos);
    if (!p.visible) {
      el.classList.add('hidden');
      this._ibtn = null;
      return;
    }
    el.style.left = `${Math.round(p.x)}px`;
    el.style.top = `${Math.round(p.y)}px`;
    const key = `${f.id}|${f.label}|${f.warn ? 1 : 0}|${f.sub || ''}`;
    if (this._ibtn !== key) {
      const fresh = !this._ibtn || this._ibtn.split('|')[0] !== String(f.id);
      this._ibtn = key;
      el.className = `ibtn ${f.warn ? 'warn' : ''} ${f.below ? 'below' : ''} ${fresh ? 'pop' : 'float'}`;
      el.innerHTML = `<kbd>${f.key || 'E'}</kbd><span class="ib-ic" style="--tint:${f.tint || '#fff3d6'}">${icon(f.icon)}</span><span class="ib-txt"><b>${f.label}</b>${f.sub ? `<small>${f.sub}</small>` : ''}</span>`;
    }
  }

  // Where the current objective is, as a marker that sticks to the screen edge when it is out of view.
  setWaypoint(pos, near = 3.2) {
    const el = this.$('way');
    const g = this.game;
    if (!pos || g.cine || g.build.mode || this.dialogOpen || this.modalOpen || this.panel) {
      el.classList.add('hidden');
      return;
    }
    const d = Math.hypot(pos.x - g.player.pos.x, pos.z - g.player.pos.z);
    if (d < near) {
      el.classList.add('hidden');
      return;
    }
    this.tmp.copy(pos).project(g.camera);
    let x = this.tmp.x;
    let y = this.tmp.y;
    const behind = this.tmp.z > 1;
    if (behind) {
      x = -x;
      y = -y;
    }
    const k = Math.max(Math.abs(x) / 0.9, Math.abs(y) / 0.8);
    const off = behind || k > 1;
    if (off) {
      const s = Math.max(k, 0.001);
      x /= s;
      y /= s;
    }
    el.classList.remove('hidden');
    el.classList.toggle('off', off);
    el.style.left = `${(x * 0.5 + 0.5) * window.innerWidth}px`;
    el.style.top = `${(-y * 0.5 + 0.5) * window.innerHeight}px`;
    el.style.setProperty('--rot', `${Math.atan2(-y, x)}rad`);
    this.$('way-d').textContent = `${Math.round(d)} 米`;
  }

  // ---------- notices ----------
  banner(title, kind = 'info', sub = '', life = 5) {
    const ic = BANNER_ICON[kind] ? icon(BANNER_ICON[kind], 'bn') : '';
    const el = h(`<div class="card banner ${kind}" style="--life:${life}s">${ic}<div>${title}${sub ? `<div class="sub">${sub}</div>` : ''}</div></div>`);
    const host = this.$('banners');
    host.appendChild(el);
    while (host.children.length > 3) host.firstChild.remove();
    setTimeout(() => el.remove(), (life + 0.7) * 1000);
  }

  toast(text) {
    const el = h(`<div class="toast">${text}</div>`);
    const host = this.$('toasts');
    host.appendChild(el);
    while (host.children.length > 3) host.firstChild.remove();
    setTimeout(() => el.remove(), 2800);
  }

  project(pos) {
    const cam = this.game.camera;
    this.tmp.copy(pos).project(cam);
    const visible = this.tmp.z < 1 && Math.abs(this.tmp.x) < 1.2 && Math.abs(this.tmp.y) < 1.2;
    return { x: (this.tmp.x * 0.5 + 0.5) * window.innerWidth, y: (-this.tmp.y * 0.5 + 0.5) * window.innerHeight, visible };
  }

  floatText(pos, text, color = '#fff', big = false, iconId = null) {
    const p = this.project(pos);
    if (!p.visible) return;
    const el = h(`<div class="floater ${big ? 'big' : ''}" style="left:${p.x}px;top:${p.y}px;color:${color}">${iconId ? icon(iconId, 'fl') : ''}${text}</div>`);
    this.floaters.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }

  makeBubble() {
    const el = h('<div class="bubble"></div>');
    this.bubbles.appendChild(el);
    return el;
  }

  placeBubble(el, pos, html) {
    const p = this.project(pos);
    el.style.display = p.visible && html ? 'flex' : 'none';
    if (!p.visible) return;
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    if (el._html !== html) {
      el.innerHTML = html;
      el._html = html;
    }
  }

  removeBubble(el) {
    el.remove();
  }

  // ---------- dialog ----------
  // One box that stays put for the whole conversation; only its text changes between lines.
  dialog(lines, onDone) {
    this.dialogQueue.push(...lines.map((l) => ({ ...l })));
    for (const l of lines) if (SPEAKERS[l.name]?.who === 'spirit') this.game.voice.warm(l.text);
    if (onDone) this.dialogQueue[this.dialogQueue.length - 1].onDone = onDone;
    if (!this.dialogEl) this.nextDialog();
  }

  get dialogOpen() {
    return !!this.dialogEl;
  }

  nextDialog() {
    const ty = this._typing;
    if (ty && ty.n < ty.text.length) {
      ty.n = ty.text.length;
      ty.el.textContent = ty.text;
      this.dialogEl.classList.add('done');
      return;
    }
    const prev = this._curLine;
    this._curLine = null;
    this._typing = null;
    this.game.voice.stop();
    if (prev?.onDone) prev.onDone();
    const line = this.dialogQueue.shift();
    if (!line) {
      this.dialogEl?.remove();
      this.dialogEl = null;
      return;
    }
    this._curLine = line;
    if (!this.dialogEl) {
      const el = h(`<div class="dialog-wrap"><div class="card dialog">
        <div class="portrait"></div><div class="nm"></div><div class="tx"></div><div class="next">点击 / 空格 继续 ▸</div></div></div>`);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.nextDialog();
      });
      this.dialogEl = el;
      this.$('dialogHost').appendChild(el);
    }
    const sp = SPEAKERS[line.name] || {};
    const el = this.dialogEl;
    el.classList.remove('done');
    el.classList.toggle('narr', !line.name);
    el.classList.toggle('has-portrait', !!sp.portrait);
    el.querySelector('.portrait').innerHTML = sp.portrait ? icon(sp.portrait) : '';
    el.querySelector('.nm').textContent = line.name || '';
    const tx = el.querySelector('.tx');
    tx.textContent = '';
    const voiced = sp.who === 'spirit' && this.game.voice.speak(line.text);
    this._typing = { el: tx, text: line.text, n: 0, acc: 0, blip: voiced ? 0 : sp.blip || (line.name ? 520 : 0) };
    if (sp.portrait) {
      const pt = el.querySelector('.portrait');
      pt.classList.remove('hop');
      void pt.offsetWidth;
      pt.classList.add('hop');
    }
  }

  // Advances the typewriter; called every frame.
  tick(dt) {
    const ty = this._typing;
    if (!ty || ty.n >= ty.text.length) return;
    ty.acc += dt * TYPE_SPEED;
    const add = Math.floor(ty.acc);
    if (!add) return;
    ty.acc -= add;
    const before = ty.n;
    ty.n = Math.min(ty.text.length, ty.n + add);
    ty.el.textContent = ty.text.slice(0, ty.n);
    if (ty.blip && Math.floor(before / 2) !== Math.floor(ty.n / 2)) this.game.audio.play('blip', ty.blip);
    if (ty.n >= ty.text.length) this.dialogEl?.classList.add('done');
  }

  // ---------- modal ----------
  modal(html, cls = '') {
    this.closeModal();
    const el = h(`<div class="veil"><div class="card modal ${cls}">${html}</div></div>`);
    this.modalEl = el;
    this.$('modalHost').appendChild(el);
  }

  closeModal() {
    this.modalEl?.remove();
    this.modalEl = null;
  }

  get modalOpen() {
    return !!this.modalEl;
  }

  // ---------- panels ----------
  openPanel(name, tab) {
    if (tab) this.tab = tab;
    if (this.panel !== name) this.closePanel();
    this.panel = name;
    this._panelHTML = null;
    this.renderPanel();
  }

  closePanel() {
    this.panel = null;
    this._panelHTML = null;
    this.panelEl = null;
    this.$('panelHost').innerHTML = '';
  }

  renderPanel() {
    if (!this.panel) return;
    const fn = { stove: this.stoveHTML, lighthouse: this.lighthouseHTML, merchant: this.merchantHTML }[this.panel];
    const html = fn.call(this);
    if (html === this._panelHTML) return;
    this._panelHTML = html;
    if (!this.panelEl) {
      const veil = h(`<div class="pveil"><div class="card panel p-${this.panel}"></div></div>`);
      veil.addEventListener('click', (e) => {
        if (e.target === veil) this.game.action('close');
      });
      this.$('panelHost').appendChild(veil);
      this.panelEl = veil.firstElementChild;
    }
    const scroll = this.panelEl.scrollTop;
    this.panelEl.innerHTML = html;
    this.panelEl.scrollTop = scroll;
    this.tickPanel();
  }

  // Live bits that change every frame are patched in place so buttons are never rebuilt under the cursor.
  tickPanel() {
    if (this.panel !== 'stove' || !this.panelEl) return;
    const cur = this.game.stove.current;
    const bar = this.panelEl.querySelector('.qprog > div');
    if (bar && cur) bar.style.width = `${Math.min(100, (cur.t / cur.dur) * 100)}%`;
  }

  // Cost / ingredient chips: icon + have/need, red when short.
  chips(need) {
    const st = this.game.state;
    return Object.entries(need).map(([k, n]) => {
      if (k === 'coins') return `<span class="chip ${st.coins >= n ? 'ok' : 'lack'}" title="灵贝">${icon('coin')}<b>${Math.min(st.coins, 999)}</b>/${n}</span>`;
      if (k === 'token') {
        const got = !!st.tokens[n];
        return `<span class="chip token ${got ? 'ok' : 'lack'}" title="${TOKENS[n].desc}">${icon(n)}${TOKENS[n].name}${got ? icon('check', 'xs') : ''}</span>`;
      }
      const have = itemCount(st, k);
      return `<span class="chip ${have >= n ? 'ok' : 'lack'}" title="${ITEMS[k].name}">${icon(k)}<b>${have}</b>/${n}</span>`;
    }).join('');
  }

  stoveHTML() {
    const tab = this.tab;
    return `<h2><span>${icon('spirit', 'hd')}炉灵 · 炭炭</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="tabs">
        <button class="tab ${tab === 'cook' ? 'on' : ''}" data-act="tab" data-arg="cook">${icon('soup', 'sm')}做菜<kbd>C</kbd></button>
        <button class="tab ${tab === 'build' ? 'on' : ''}" data-act="tab" data-arg="build">${icon('hammer', 'sm')}建造<kbd>B</kbd></button>
      </div>
      ${tab === 'cook' ? this.cookHTML() : this.buildHTML()}`;
  }

  cookHTML() {
    const g = this.game;
    const st = g.state;
    const stove = g.stove;
    const cards = Object.entries(RECIPES).map(([id, r], i) => {
      const locked = r.lv > st.lhLevel;
      const ok = !locked && canAfford(st, r.need);
      const time = (r.time * (st.tools.pot ? 0.5 : 1)).toFixed(1);
      const have = dishCount(st, id);
      return `<div class="rcard ${locked ? 'locked' : ''} ${ok ? '' : 'short'}">
        <div class="rc-art" style="--tint:${r.color}">${icon(id)}${locked ? `<div class="rc-lock">${icon('lock')}</div>` : `<span class="rc-key">${i + 1}</span>`}${have ? `<span class="rc-have">已有 ${have}</span>` : ''}</div>
        <div class="rc-name">${r.name}</div>
        <div class="rc-meta"><span>${icon('favor', 'xs')}${r.price}</span><span>${icon('time', 'xs')}${time} 秒</span></div>
        <div class="chips">${locked ? `<span class="chip note">${icon('lighthouse')}灯塔 Lv${r.lv} 解锁</span>` : this.chips(r.need)}</div>
        <button class="primary sm" ${ok ? '' : 'disabled'} data-act="cook" data-arg="${id}">${locked ? '未解锁' : ok ? '开火' : '食材不够'}</button>
      </div>`;
    }).join('');
    const q = [];
    if (stove.current) q.push(`<div class="qi cur">${icon(stove.current.id)}<div class="qprog"><div></div></div></div>`);
    stove.queue.forEach((x) => q.push(`<div class="qi">${icon(x.id)}</div>`));
    return `<div class="stoveq">${q.length ? `<span class="lbl">炉上</span>${q.join('')}` : '<span class="lbl">炉子空着。选一道菜开火，关掉面板它也会接着做。</span>'}</div>
      <div class="rgrid">${cards}</div>
      <div class="hint">客人吃得开心会留下${icon('favor', 'xs')}好感。食材越好，好感越多：${icon('q1', 'xs')}优质 1.6 倍，${icon('q2', 'xs')}异彩 3 倍。</div>`;
  }

  buildHTML() {
    const g = this.game;
    const st = g.state;
    const built = st.flags.restaurant;
    let hall = '';
    if (!built) {
      const ok = st.flags.repaired && canAfford(st, HALL.cost);
      hall = `<div class="hallcard">
        <div class="hall-art">${icon('hall')}</div>
        <div class="hall-body">
          <div class="name">${HALL.name}<em>木台 + 小屋</em></div>
          <div class="need">${HALL.desc}</div>
          <div class="chips lg">${this.chips(HALL.cost)}</div>
        </div>
        <button class="primary" ${ok ? '' : 'disabled'} data-act="hall">${icon('magic', 'sm')}${st.flags.repaired ? '施法建造' : '先修好灯塔'}</button>
      </div>`;
    }
    // Enlarging the deck: timber only, and the hall behind it grows a storey.
    const lv = st.deckLevel || 1;
    const ex = EXPAND[lv + 1];
    if (built && ex) {
      const ready = g.tutorial.step === 'done';
      const ok = ready && canAfford(st, ex.cost) && !g.construct.active;
      hall = `<div class="hallcard expand">
        <div class="hall-art">${icon('expand')}</div>
        <div class="hall-body">
          <div class="name">${ex.name}<em>木台扩到 ${ex.size} 格</em></div>
          <div class="need">${ex.desc}</div>
          <div class="chips lg">${this.chips(ex.cost)}</div>
        </div>
        <button class="primary" ${ok ? '' : 'disabled'} data-act="expand">${icon('magic', 'sm')}${ok ? '施法扩建' : ready ? '木头不够' : '招待过大妖再说'}</button>
      </div>`;
    } else if (built) {
      hall = `<div class="hallcard expand done"><div class="hall-art">${icon('hall')}</div><div class="hall-body"><div class="name">汤屋楼阁<em>木台 9 × 7 格</em></div><div class="need">食堂已经扩到最大了：三层金顶，东厢起楼。</div></div></div>`;
    }
    const cards = BUILD_ORDER.map((id) => {
      const d = BUILDINGS[id];
      const ok = built && canAfford(st, d.cost);
      const have = st.furniture[id] || 0;
      return `<div class="bcard ${built ? '' : 'locked'}" title="${d.desc}">
        <div class="tile" style="--tint:${BUILD_TINT[id]}">${icon(id)}${have ? `<span class="n">${have}</span>` : ''}</div>
        <div class="bc-body"><div class="name">${d.name}${d.edge ? '<em class="edge">贴边 · 不占格</em>' : ''}</div>
          <div class="badge">${d.seat ? `${icon('seat', 'xs')}座位 +1` : `${icon('atmos', 'xs')}氛围 +${d.atmos}`}${d.stove ? `<em class="edge">${st.tools.chef ? '掌勺机器人的灶' : '要有掌勺机器人'}</em>` : ''}</div>
          <div class="chips">${this.chips(d.cost)}</div>
        </div>
        <div class="bc-btns">
          <button class="primary sm" ${ok ? '' : 'disabled'} data-act="craft" data-arg="${id}">制作</button>
          <button class="sm" ${have && built ? '' : 'disabled'} data-act="place" data-arg="${id}">摆放</button>
        </div>
      </div>`;
    }).join('');
    return `${hall}
      <h3>家具${built ? '' : ' · 建好食堂后解锁'}</h3>
      <div class="bgrid">${cards}</div>
      <div class="btools"><button class="sm" ${built && g.build.objs.length ? '' : 'disabled'} data-act="place" data-arg="remove">收回摆好的家具</button></div>
      <div class="hint">做好的家具会先放进背包。点「摆放」或背包里的图标，再到木台的格子上放下；栏杆贴在格子的边线上，不占格子。食台越多，能同时招待的客人越多；装饰提高${icon('atmos', 'xs')}氛围（最多算到 ${RESTAURANT.atmosCap}），客人来得更勤，好感也更多。木头不够，就去砍树。</div>`;
  }

  lighthouseHTML() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    if (!st.flags.repaired) {
      const ok = canAfford(st, lh.repair);
      return `<h2><span>${icon('lighthouse', 'hd')}灯塔</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
        <div class="lh-top">
          <div class="lh-pic dark">${lighthouseArt(1, false)}<div class="lh-lv">熄灭的灯塔</div></div>
          <div class="lh-side repair">
            <p>灯座锈住了，灯芯断了，油箱也是空的。<br>这盏灯已经很久没有亮过。</p>
            <div class="lbl">修好它需要</div>
            <div class="chips lg">${this.chips(lh.repair)}</div>
            <button class="primary bigbtn" ${ok ? '' : 'disabled'} data-act="repair">${icon('hammer', 'sm')}${ok ? '修复灯塔' : '材料不够'}</button>
            ${ok ? '' : '<div class="up-note">妈妈在灯塔脚下留了一只箱子，材料都在里面。</div>'}
          </div>
        </div>
        <div class="hint">灯亮起来，海那边的妖怪才知道，这里又有人守着了。</div>`;
    }
    const next = LIGHTHOUSE[st.lhLevel + 1];
    const woodN = itemCount(st, 'wood');
    const algaeN = itemCount(st, 'algae');
    const full = st.oil >= lh.cap;
    const enough = st.oil >= lh.need;
    const steps = [1, 2, 3].map((lv) => `<div class="step ${lv === st.lhLevel ? 'cur' : lv < st.lhLevel ? 'done' : ''}"><i>${lv < st.lhLevel ? icon('check') : lv}</i><span>${LIGHTHOUSE[lv].name}</span></div>`).join('<div class="step-line"></div>');
    const cells = Array.from({ length: lh.cap }, (_, i) => `<i class="${i < st.oil ? 'on' : ''} ${i < lh.need ? 'req' : ''}"></i>`).join('');
    let up = `<div class="up-card max">${icon('lighthouse', 'lg')}<div>灯塔已经是最亮的「明灯」了。<br>远处，似乎有另一座灯塔也在闪烁。</div></div>`;
    if (next) {
      const ok = canAfford(st, next.cost);
      const lv = st.lhLevel + 1;
      const unl = [
        ...Object.keys(ITEMS).filter((id) => ITEMS[id].lv === lv).map((id) => `<span class="unl" title="${ITEMS[id].name}">${icon(id)}</span>`),
        ...Object.keys(RECIPES).filter((id) => RECIPES[id].lv === lv).map((id) => `<span class="unl dish" title="${RECIPES[id].name}">${icon(id)}</span>`),
      ].join('');
      up = `<div class="up-card">
        <div class="up-head"><b>Lv${lv} · ${next.name}</b><span>每晚耗油 ${next.need} · 油箱 ${next.cap}</span></div>
        <div class="up-unlock"><span class="lbl">退潮后会出现</span>${unl}</div>
        <div class="chips lg">${this.chips(next.cost)}</div>
        <button class="primary" ${ok ? '' : 'disabled'} data-act="upgrade">${icon('lighthouse', 'sm')}升级灯塔</button>
        ${st.tokens[next.cost.token] ? '' : `<div class="up-note">${icon(next.cost.token, 'xs')}信物只有大妖才有。大潮的日子，大妖会顺着潮水上岛。</div>`}
      </div>`;
    }
    return `<h2><span>${icon('lighthouse', 'hd')}灯塔</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="lh-top">
        <div class="lh-pic">${lighthouseArt(st.lhLevel, enough)}<div class="lh-lv">Lv${st.lhLevel} · ${lh.name}</div></div>
        <div class="lh-side">
          <div class="steps">${steps}</div>
          <div class="tank-head">${icon('oil')}<b>${st.oil}</b><span>/ ${lh.cap}</span><em class="${enough ? 'ok' : 'lack'}">${enough ? '今晚够用' : `今晚还差 ${lh.need - st.oil}`}</em></div>
          <div class="tank">${cells}<u style="left:${(lh.need / lh.cap) * 100}%"><span>今晚需 ${lh.need}</span></u></div>
          <div class="fuel">
            <button class="tile-btn" ${woodN && !full ? '' : 'disabled'} data-act="fuel" data-arg="wood">${icon('wood')}<span class="cnt">×${woodN}</span><span class="gain">${icon('oil', 'xs')}+1</span></button>
            <button class="tile-btn" ${algaeN && !full ? '' : 'disabled'} data-act="fuel" data-arg="algae">${icon('algae')}<span class="cnt">×${algaeN}</span><span class="gain">${icon('oil', 'xs')}+3</span></button>
            <button class="tile-btn auto" ${!enough && (woodN || algaeN) ? '' : 'disabled'} data-act="fuel" data-arg="auto">${icon('lantern')}<span class="cnt">一键</span><span class="gain">补到够用</span></button>
          </div>
        </div>
      </div>
      <div class="hint">${icon('favor', 'xs')}好感决定退潮后东西的<b>多少</b>，灯塔的等级决定东西的<b>稀有</b>。油不够的夜里灯会变暗，不怀好意的${RAIDERS}会趁黑摸上岸偷东西。</div>
      <h3>升级</h3>${up}`;
  }

  merchantHTML() {
    const st = this.game.state;
    const tr = Object.keys(TREASURES).map((id) => {
      const n = st.treasures[id] || 0;
      const t = TREASURES[id];
      const tool = TOOLS[t.trade];
      const owned = st.tools[t.trade];
      return `<div class="trade ${n ? '' : 'locked'}">
        <div class="tile" style="--tint:#f6d6a8" title="${t.hint}">${icon(`tr_${id}`)}<span class="n">${n}</span></div>
        <div class="tr-arrow">${icon('arrow')}</div>
        <div class="tile" style="--tint:#d4e4f0">${icon(`tool_${t.trade}`)}${owned ? `<span class="own">${icon('check')}</span>` : ''}</div>
        <div class="tr-body"><div class="name">${tool.name}</div><div class="need">${tool.desc}</div><div class="src">用「${t.name}」换${owned ? ' · 已拥有' : ''}</div></div>
        <button class="sm" ${n ? '' : 'disabled'} data-act="trade" data-arg="${id}">交换</button></div>`;
    }).join('');
    const goods = MERCHANT_GOODS.filter((x) => !x.workshop).map((x) => {
      const owned = x.once && st.tools[x.id];
      const can = !owned && st.coins >= x.cost;
      return `<div class="good ${owned ? 'locked' : ''}">
        <div class="tile" style="--tint:#efe4cc">${icon(GOOD_ICON[x.id])}</div>
        <div class="name">${x.name}</div><div class="need">${x.desc}</div>
        <button class="sm price ${can ? '' : 'short'}" ${can ? '' : 'disabled'} data-act="buy" data-arg="${x.id}">${owned ? '已有' : `${icon('coin', 'xs')}${x.cost}`}</button></div>`;
    }).join('');
    // The two robots start out slow and are fitted up a grade per purchase, priced by the grade they have now.
    const card = (o) => {
      const up = o.ups[o.lv - 1];
      const pips = o.pips.map((n, i) => `<i class="${i < o.lv ? 'on' : ''}">${n}</i>`).join('');
      let name = up ? up.name : o.maxName;
      let desc = up ? o.next : o.max;
      let btn = up ? `${icon('coin', 'xs')}${up.cost}` : '已是最高';
      if (!o.owned) {
        name = o.title;
        desc = o.pitch;
        btn = '先换到它';
      }
      const can = o.owned && up && st.coins >= up.cost;
      return `<div class="upg ${o.owned ? '' : 'locked'}">
        <div class="tile" style="--tint:#d4e4f0">${icon(o.icon)}</div>
        <div class="tr-body"><div class="name">${name}</div><div class="need">${desc}</div><div class="src sizes ${o.wide ? 'wide' : ''}">${pips}</div></div>
        <button class="sm price ${can ? '' : 'short'}" ${can ? '' : 'disabled'} data-act="buy" data-arg="${o.id}">${btn}</button></div>`;
    };
    const rlv = st.robotLv || 1;
    const clv = st.chefLv || 1;
    const upgrade = `<div class="upgs">${card({
      id: 'robotUp', icon: 'tool_robot', owned: st.tools.robot, lv: rlv, ups: ROBOT.upgrades, pips: ROBOT.carry,
      title: '背篓改装', pitch: '给赶海机器人换大背篓，一趟带回更多', maxName: '背篓已是最大',
      next: `赶海一趟 ${robotCarry(rlv)} 件 → <b>${robotCarry(rlv + 1)} 件</b>`, max: `赶海一趟能带回 ${robotCarry(rlv)} 件`,
    })}${card({
      id: 'chefUp', icon: 'tool_chef', owned: st.tools.chef, lv: clv, ups: CHEF.upgrades, pips: CHEF.grades, wide: true,
      title: '掌勺改装', pitch: '给掌勺机器人换机芯，走得快、出菜快', maxName: '已经是主厨了',
      next: `${CHEF.grades[clv - 1]} → <b>${CHEF.grades[clv] || ''}</b>：走得更快，出菜更快`, max: '走得最快，灶台上出菜也最快',
    })}</div>`;
    return `<h2><span>${icon('coin', 'hd')}行商的货摊</span><button class="x" data-act="close">关闭 <kbd>Esc</kbd></button></h2>
      <div class="hint quote">「妖怪的宝贝我都收。灵贝嘛……妖怪们不稀罕，我们人可稀罕得很。」</div>
      <h3>以物易物</h3>${tr}
      <h3>工坊改装 · 你有 ${icon('coin', 'xs')}${st.coins}</h3>${upgrade}
      <h3>灵贝购买</h3><div class="ggrid">${goods}</div>
      <div class="hint">灵贝是妖怪回礼里夹带的小玩意儿，赶走${RAIDERS}也会掉。在妖怪那儿不值钱，只有人类行商收。</div>`;
  }
}
