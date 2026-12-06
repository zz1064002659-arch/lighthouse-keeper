import * as THREE from 'three';
import {
  ITEMS, RECIPES, QUALITY, LIGHTHOUSE, BUILDINGS, TREASURES, TOKENS, TOOLS, MERCHANT_GOODS, PHASES,
  isBigTideDay, isMerchantDay,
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

const ITEM_ORDER = ['fish', 'kelp', 'clam', 'shrimp', 'grape', 'snail', 'moonfish', 'wood', 'iron', 'algae'];
const GOOD_ICON = { oil: 'barrel', wood: 'wood', iron: 'iron', bell: 'tool_bell' };
const BUILD_TINT = { table: '#f0d9b8', lanternPost: '#ffd6c8', stoneLantern: '#e2e0d8', pine: '#d4e8cc', chime: '#d6ecf8' };
const BANNER_ICON = { big: 'tide_spring', human: 'coin', gift: 'q1', special: 'q2' };
const PHASE_ICON = { morning: 'ph_morning', day: 'ph_day', dusk: 'ph_dusk', night: 'ph_night' };
const TIDE_SPAN = TIDES.spring.high - TIDES.spring.low;
const tidePct = (level) => clamp((level - TIDES.spring.low) / TIDE_SPAN, 0, 1) * 100;

export class UI {
  constructor(game) {
    this.game = game;
    this.root = document.getElementById('ui');
    this.panel = null;
    this.dialogQueue = [];
    this.root.innerHTML = `
      <div class="layer" id="bubbles"></div>
      <div class="layer" id="floaters"></div>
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
            <button data-act="speed" data-arg="1">1×</button><button data-act="speed" data-arg="2">2×</button><button data-act="speed" data-arg="3">3×</button>
            <button data-act="mute" id="h-mute">声音 开</button>
          </div>
          <div class="objective card" id="h-obj"></div>
        </div>
        <div class="hud-tr">
          <div class="card stats">
            <div class="stat">${icon('coin')}<div class="sv"><div class="v" id="h-coins">0</div><div class="k">灵贝</div></div></div>
            <div class="stat">${icon('oil')}<div class="sv"><div class="v"><span id="h-oil">0</span><small id="h-oilcap"></small></div><div class="oilbar"><div id="h-oilbar"></div><i id="h-oilneed"></i></div><div class="k" id="h-oilk">灯油</div></div></div>
            <div class="stat">${icon('lighthouse')}<div class="sv"><div class="v" id="h-lv">1</div><div class="k" id="h-lvk">灯塔</div></div></div>
            <div class="stat">${icon('atmos')}<div class="sv"><div class="v" id="h-atmos">0</div><div class="k">氛围</div></div></div>
          </div>
          <button class="primary interactive hidden" id="h-night" data-act="night">${icon('ph_night', 'sm')}入夜</button>
        </div>
        <div class="keys" id="h-keys">
          <div><b>WASD</b>移动<b>Shift</b>跑<b>拖动</b>视角<b>滚轮</b>缩放</div>
          <div><b>F</b>互动<b>C</b>随身炉<b>B</b>建造<b>Esc</b>暂停</div>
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
      if (e.target.closest('.interactive, .panel, .modal, .dialog, .title, button, .veil')) e.stopPropagation();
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
      <div class="tagline">你辞去工作，回到小时候来过的外海孤岛，成了新的守塔人。<br>这座灯塔守着人与妖怪世界的边界，而它的灯，就快灭了。</div>
      <div class="btns">
        ${hasSave ? `<button class="primary" data-act="continue">继续（第 ${saveDay} 天）</button>` : ''}
        <button class="${hasSave ? '' : 'primary'}" data-act="newgame">${hasSave ? '重新开始' : '开始'}</button>
      </div>
      <div class="help"><b>WASD</b>移动<b>拖动</b>转视角<b>F</b>互动<b>C</b>做菜<b>B</b>建造<b>空格</b>守夜挥灯</div>
      <div class="credit">一个 3D 模拟经营原型</div>
    </div>`);
    this.titleEl = el;
    this.$('modalHost').appendChild(el);
  }

  hideTitle() {
    this.titleEl?.remove();
    this.titleEl = null;
  }

  fade(on) {
    this.$('fade').classList.toggle('on', on);
  }

  setHTML(id, html) {
    const key = `_h_${id}`;
    if (this[key] === html) return;
    this[key] = html;
    this.$(id).innerHTML = html;
  }

  // ---------- HUD ----------
  updateHUD() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    this.$('h-day').textContent = `第 ${st.day} 天`;
    const tags = [];
    if (isMerchantDay(st.day)) tags.push('<span class="tag merchant">商船</span>');
    let phaseName = PHASES[st.phase]?.name || '';
    if (st.phase === 'night' && g.night.mode === 'raid') phaseName = '夜晚 · 守夜';
    this.setHTML('h-phase', `${phaseName} ${tags.join('')}`);
    this.setHTML('h-phaseic', icon(PHASE_ICON[st.phase] || 'ph_day'));
    this.$('h-time').style.width = `${Math.min(100, (g.phaseT / g.phaseDur) * 100)}%`;

    // Tide gauge: where the waterline sits between the far flats and the grass.
    const big = isBigTideDay(st.day);
    const level = g.waterLevel;
    const prev = this._tidePrev ?? level;
    if (Math.abs(level - prev) > 0.0004) this._tideDir = level > prev ? 1 : -1;
    else if (!g.waterAnim) this._tideDir = 0;
    this._tidePrev = level;
    const pct = tidePct(level);
    this.$('h-tidefill').style.width = `${pct}%`;
    this.$('h-tide').classList.toggle('spring', big);
    this.setHTML('h-tideic', icon(big ? 'tide_spring' : 'tide_neap'));
    this.setHTML('h-tidename', big ? '大潮' : '小潮');
    const dir = this._tideDir > 0 ? '涨潮中' : this._tideDir < 0 ? '退潮中' : pct > 60 ? '满潮' : '低潮';
    this.setHTML('h-tidedir', big && this._tideDir < 0 ? '退潮中 · 远滩露出来了' : big && pct > 90 ? '满潮 · 沙滩被淹没' : dir);

    this.$('h-coins').textContent = st.coins;
    const oilEl = this.$('h-oil');
    oilEl.textContent = `${st.oil}`;
    oilEl.classList.toggle('warn', st.oil < lh.need);
    this.$('h-oilcap').textContent = `/${lh.cap}`;
    this.$('h-oilbar').style.width = `${(st.oil / lh.cap) * 100}%`;
    this.$('h-oilneed').style.left = `${(lh.need / lh.cap) * 100}%`;
    this.$('h-oilk').textContent = `灯油 · 今晚需 ${lh.need}`;
    this.$('h-lv').textContent = `Lv${st.lhLevel}`;
    this.$('h-lvk').textContent = `灯塔 · ${lh.name}`;
    this.$('h-atmos').textContent = g.build.atmos();
    this.$('h-night').classList.toggle('hidden', st.phase !== 'dusk');
    const obj = g.tutorial.objective();
    if (this._obj !== obj) {
      this.$('h-obj').textContent = obj;
      this._obj = obj;
    }
    const raid = this.$('h-raid');
    if (st.phase === 'night' && g.night.mode === 'raid') {
      raid.classList.remove('hidden');
      this.setHTML('h-raid', `${icon('raider')}<div><b>守夜中</b> · 黑潮还剩 ${g.night.activeCount()} 只 · ${Math.ceil(g.night.timer)} 秒后天亮<small>靠近它们按 空格 / 鼠标左键 挥灯驱散，被抢走的东西能抢回来</small></div>`);
    } else raid.classList.add('hidden');
    this.root.querySelectorAll('[data-act="speed"]').forEach((b) => b.classList.toggle('on', Number(b.dataset.arg) === g.timeScale));
    this.$('h-mute').textContent = g.audio.muted ? '声音 关' : '声音 开';
  }

  qualityLine(a) {
    if (!a) return '';
    const parts = [];
    if (a[0]) parts.push(`<em>普通 ×${a[0]}</em>`);
    if (a[1]) parts.push(`<em class="q1">${icon('q1', 'xs')}优质 ×${a[1]}</em>`);
    if (a[2]) parts.push(`<em class="q2">${icon('q2', 'xs')}异彩 ×${a[2]}</em>`);
    return parts.length ? `<div class="tip-q">${parts.join('')}</div>` : '';
  }

  slot(iconId, tint, n, title, desc, qs = null, empty = false) {
    const pips = qs && (qs[1] || qs[2]) ? `<span class="q">${qs[1] ? icon('q1', 'pip') : ''}${qs[2] ? icon('q2', 'pip') : ''}</span>` : '';
    return `<div class="slot ${empty ? 'empty' : ''}" style="--tint:${tint}">${icon(iconId)}<span class="n">${n}</span>${pips}
      <div class="tip"><b>${title}</b>${this.qualityLine(qs)}<span>${desc}</span></div></div>`;
  }

  renderInventory() {
    const st = this.game.state;
    const items = ITEM_ORDER.filter((id) => ITEMS[id].lv <= st.lhLevel || itemCount(st, id) > 0);
    const food = items.filter((id) => ITEMS[id].kind === 'food');
    const mats = items.filter((id) => ITEMS[id].kind !== 'food');
    const itemSlots = (ids) => ids.map((id) => {
      const n = itemCount(st, id);
      return this.slot(id, ITEMS[id].color, n || '', ITEMS[id].name, ITEMS[id].desc, st.items[id], !n);
    }).join('');
    const dishes = Object.keys(RECIPES).filter((id) => dishCount(st, id) > 0);
    const dishSlots = dishes.length
      ? dishes.map((id) => this.slot(id, RECIPES[id].color, dishCount(st, id), RECIPES[id].name, `端给点了这道菜的客人，${RECIPES[id].price} 灵贝起`, st.dishes[id])).join('')
      : '<div class="slot-hint"><b>C</b>开炉做菜</div>';
    const precious = [];
    for (const id in st.treasures) if (st.treasures[id] > 0) precious.push(this.slot(`tr_${id}`, '#f6d6a8', st.treasures[id], TREASURES[id].name, TREASURES[id].hint));
    for (const id in st.tokens) if (st.tokens[id] > 0) precious.push(this.slot(id, '#cfeef0', st.tokens[id], TOKENS[id].name, TOKENS[id].desc));
    for (const id in st.tools) if (st.tools[id]) precious.push(this.slot(`tool_${id}`, '#d4e4f0', '', TOOLS[id].name, TOOLS[id].desc));
    this.$('h-inv').innerHTML = `
      <div class="inv-group"><div class="label">食材</div><div class="inv-row">${itemSlots(food)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">材料</div><div class="inv-row">${itemSlots(mats)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">菜品</div><div class="inv-row">${dishSlots}</div></div>
      ${precious.length ? `<div class="inv-sep"></div><div class="inv-group"><div class="label">珍藏</div><div class="inv-row">${precious.join('')}</div></div>` : ''}
    `;
  }

  prompt(text) {
    const el = this.$('h-prompt');
    if (this._prompt === text) return;
    this._prompt = text;
    el.innerHTML = text || '';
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
  dialog(lines, onDone) {
    this.dialogQueue.push(...lines.map((l) => ({ ...l })));
    if (onDone) this.dialogQueue[this.dialogQueue.length - 1].onDone = onDone;
    if (!this.dialogEl) this.nextDialog();
  }

  get dialogOpen() {
    return !!this.dialogEl;
  }

  nextDialog() {
    const prev = this._curLine;
    if (this.dialogEl) this.dialogEl.remove();
    this.dialogEl = null;
    this._curLine = null;
    if (prev?.onDone) prev.onDone();
    const line = this.dialogQueue.shift();
    if (!line) return;
    this._curLine = line;
    const el = h(`<div class="card dialog"><div class="nm">${line.name || ''}</div>${line.text}<div class="next">点击 / 空格 继续 ▸</div></div>`);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      this.nextDialog();
    });
    this.dialogEl = el;
    this.$('dialogHost').appendChild(el);
  }

  // ---------- modal ----------
  modal(html) {
    this.closeModal();
    const el = h(`<div class="veil"><div class="card modal">${html}</div></div>`);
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
  openPanel(name) {
    this.panel = name;
    this._panelHTML = null;
    this.renderPanel();
  }

  closePanel() {
    this.panel = null;
    this._panelHTML = null;
    this.$('panelHost').innerHTML = '';
  }

  renderPanel() {
    if (!this.panel) return;
    const fn = { cook: this.cookHTML, lighthouse: this.lighthouseHTML, merchant: this.merchantHTML, build: this.buildHTML }[this.panel];
    const html = fn.call(this);
    if (html === this._panelHTML) return;
    const host = this.$('panelHost');
    const first = !this._panelHTML;
    this._panelHTML = html;
    const scroll = host.firstElementChild?.scrollTop || 0;
    host.innerHTML = `<div class="card panel p-${this.panel} ${first ? 'enter' : ''}">${html}</div>`;
    host.firstElementChild.scrollTop = scroll;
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
        <div class="rc-meta"><span>${icon('coin', 'xs')}${r.price}</span><span>${icon('time', 'xs')}${time} 秒</span></div>
        <div class="chips">${locked ? `<span class="chip note">${icon('lighthouse')}灯塔 Lv${r.lv} 解锁</span>` : this.chips(r.need)}</div>
        <button class="primary sm" ${ok ? '' : 'disabled'} data-act="cook" data-arg="${id}">${locked ? '未解锁' : ok ? '开火' : '食材不够'}</button>
      </div>`;
    }).join('');
    const q = [];
    if (stove.current) {
      const pct = Math.round((stove.current.t / stove.current.dur) * 20) * 5;
      q.push(`<div class="qi cur">${icon(stove.current.id)}<div class="qprog"><div style="width:${pct}%"></div></div></div>`);
    }
    stove.queue.forEach((x) => q.push(`<div class="qi">${icon(x.id)}</div>`));
    return `<h2><span>${icon('soup', 'hd')}随身炉</span><button class="x" data-act="close">关闭 <kbd>C</kbd></button></h2>
      <div class="stoveq">${q.length ? `<span class="lbl">炉上</span>${q.join('')}` : '<span class="lbl">炉子空着。选一道菜开火，它会跟着你边走边做。</span>'}</div>
      <div class="rgrid">${cards}</div>
      <div class="hint">菜的品质跟着食材走：${icon('q1', 'xs')}优质卖 1.6 倍，${icon('q2', 'xs')}异彩卖 3 倍。</div>`;
  }

  lighthouseHTML() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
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
        <div class="up-unlock"><span class="lbl">潮水会带来</span>${unl}</div>
        <div class="chips lg">${this.chips(next.cost)}</div>
        <button class="primary" ${ok ? '' : 'disabled'} data-act="upgrade">${icon('lighthouse', 'sm')}升级灯塔</button>
        ${st.tokens[next.cost.token] ? '' : `<div class="up-note">${icon(next.cost.token, 'xs')}信物只有大妖才有。大潮的日子，大妖会顺着潮水上岛。</div>`}
      </div>`;
    }
    return `<h2><span>${icon('lighthouse', 'hd')}灯塔</span><button class="x" data-act="close">关闭</button></h2>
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
      <div class="hint">灯越亮，潮水带来的东西越好，也会有更高级的妖怪循光而来。油不够的夜里灯会变暗，黑潮会上岸捣乱。</div>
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
    const goods = MERCHANT_GOODS.map((x) => {
      const owned = x.once && st.tools[x.id];
      const can = !owned && st.coins >= x.cost;
      return `<div class="good ${owned ? 'locked' : ''}">
        <div class="tile" style="--tint:#efe4cc">${icon(GOOD_ICON[x.id])}</div>
        <div class="name">${x.name}</div><div class="need">${x.desc}</div>
        <button class="sm price ${can ? '' : 'short'}" ${can ? '' : 'disabled'} data-act="buy" data-arg="${x.id}">${owned ? '已有' : `${icon('coin', 'xs')}${x.cost}`}</button></div>`;
    }).join('');
    return `<h2><span>${icon('coin', 'hd')}行商的货摊</span><button class="x" data-act="close">关闭</button></h2>
      <div class="hint quote">「妖怪的宝贝我都收。每样宝贝都有识货的行当，我替他们捎来了好东西。」</div>
      <h3>以物易物</h3>${tr}<h3>灵贝购买</h3><div class="ggrid">${goods}</div>`;
  }

  buildHTML() {
    const g = this.game;
    const st = g.state;
    const b = g.build;
    const cards = Object.entries(BUILDINGS).map(([id, d]) => {
      const ok = canAfford(st, d.cost);
      const sel = b.mode === 'place' && b.type === id;
      return `<div class="bcard ${sel ? 'sel' : ''} ${ok ? '' : 'short'}" ${ok ? `data-act="buildSel" data-arg="${id}"` : ''} title="${d.desc}">
        <div class="tile" style="--tint:${BUILD_TINT[id]}">${icon(id)}</div>
        <div class="bc-body"><div class="name">${d.name}</div>
        <div class="badge">${d.seat ? `${icon('seat', 'xs')}座位 +1` : `${icon('atmos', 'xs')}氛围 +${d.atmos}`}</div>
        <div class="chips">${this.chips(d.cost)}</div></div>
      </div>`;
    }).join('');
    return `<h2><span>${icon('table', 'hd')}建造</span><button class="x" data-act="close">完成 <kbd>B</kbd></button></h2>
      <div class="btools"><button data-act="buildSel" data-arg="remove" class="${b.mode === 'remove' ? 'primary' : ''}">拆除模式</button><button data-act="rotate">旋转 <kbd>R</kbd></button></div>
      <div class="bgrid">${cards}</div>
      <div class="hint">选一样，在木台的格子上<b>左键</b>摆放，<b>右键 / Esc</b> 取消。食台越多，能同时接待的客人越多；装饰提高氛围，客人来得更勤、付得更多。</div>`;
  }
}
