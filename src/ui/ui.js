import * as THREE from 'three';
import {
  ITEMS, RECIPES, QUALITY, LIGHTHOUSE, BUILDINGS, TREASURES, TOKENS, TOOLS, MERCHANT_GOODS, PHASES,
  isBigTideDay, isMerchantDay,
} from '../data.js';
import { itemCount, dishCount, canAfford } from '../state.js';

const h = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

const ITEM_ORDER = ['fish', 'kelp', 'clam', 'shrimp', 'grape', 'snail', 'moonfish', 'wood', 'iron', 'algae'];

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
          <div class="card clock"><div class="day" id="h-day"></div><div class="phase" id="h-phase"></div><div class="timebar"><div id="h-time"></div></div></div>
          <div class="ctrls interactive">
            <button data-act="speed" data-arg="1">1×</button><button data-act="speed" data-arg="2">2×</button><button data-act="speed" data-arg="3">3×</button>
            <button data-act="mute" id="h-mute">声音 开</button>
          </div>
        </div>
        <div class="objective card" id="h-obj"></div>
        <div class="hud-tr">
          <div class="card stats">
            <div class="stat"><div class="v" id="h-coins">0</div><div class="k">灵贝</div></div>
            <div class="stat"><div class="v" id="h-oil">0</div><div class="oilbar"><div id="h-oilbar"></div><i id="h-oilneed"></i></div><div class="k" id="h-oilk">灯油</div></div>
            <div class="stat"><div class="v" id="h-lv">1</div><div class="k" id="h-lvk">灯塔</div></div>
            <div class="stat"><div class="v" id="h-atmos">0</div><div class="k">氛围</div></div>
          </div>
          <button class="primary interactive hidden" id="h-night" data-act="night">入夜 ›</button>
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

  // ---------- HUD ----------
  updateHUD() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    this.$('h-day').textContent = `第 ${st.day} 天`;
    const tags = [];
    if (isBigTideDay(st.day)) tags.push('<span class="tag big">大潮</span>');
    if (isMerchantDay(st.day)) tags.push('<span class="tag merchant">商船</span>');
    let phaseName = PHASES[st.phase]?.name || '';
    if (st.phase === 'night' && g.night.mode === 'raid') phaseName = '夜晚 · 守夜';
    const phaseHTML = `${phaseName} ${tags.join('')}`;
    if (this._phaseHTML !== phaseHTML) {
      this.$('h-phase').innerHTML = phaseHTML;
      this._phaseHTML = phaseHTML;
    }
    this.$('h-time').style.width = `${Math.min(100, (g.phaseT / g.phaseDur) * 100)}%`;
    this.$('h-coins').textContent = st.coins;
    const oilEl = this.$('h-oil');
    oilEl.textContent = `${st.oil}`;
    oilEl.classList.toggle('warn', st.oil < lh.need);
    this.$('h-oilbar').style.width = `${(st.oil / lh.cap) * 100}%`;
    this.$('h-oilneed').style.left = `${(lh.need / lh.cap) * 100}%`;
    this.$('h-oilk').textContent = `灯油 · 今晚需 ${lh.need}`;
    this.$('h-lv').textContent = `${st.lhLevel}`;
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
      raid.innerHTML = `守夜中 · 黑潮还剩 ${g.night.activeCount()} 只 · ${Math.ceil(g.night.timer)} 秒后天亮<small>靠近它们按 空格 / 鼠标左键 挥灯驱散，被抢走的东西能抢回来</small>`;
    } else raid.classList.add('hidden');
    this.root.querySelectorAll('[data-act="speed"]').forEach((b) => b.classList.toggle('on', Number(b.dataset.arg) === g.timeScale));
    this.$('h-mute').textContent = g.audio.muted ? '声音 关' : '声音 开';
  }

  renderInventory() {
    const st = this.game.state;
    const slot = (icon, color, n, tip, qs = null, empty = false) => {
      const dots = qs ? `<span class="q">${qs[1] ? `<i style="background:${QUALITY[1].color}"></i>` : ''}${qs[2] ? `<i style="background:${QUALITY[2].color}"></i>` : ''}</span>` : '';
      return `<div class="slot ${empty ? 'empty' : ''}" style="background:${color}">${icon}<span class="n">${n}</span>${dots}<span class="tip">${tip}</span></div>`;
    };
    const items = ITEM_ORDER.filter((id) => ITEMS[id].lv <= st.lhLevel || itemCount(st, id) > 0);
    const food = items.filter((id) => ITEMS[id].kind === 'food');
    const mats = items.filter((id) => ITEMS[id].kind !== 'food');
    const tipFor = (id) => {
      const a = st.items[id] || [0, 0, 0];
      const parts = [0, 1, 2].filter((q) => a[q]).map((q) => `${QUALITY[q].name}${a[q]}`);
      return `${ITEMS[id].name}${parts.length ? `：${parts.join(' / ')}` : ''} · ${ITEMS[id].desc}`;
    };
    const itemSlots = (ids) => ids.map((id) => slot(ITEMS[id].icon, ITEMS[id].color, itemCount(st, id), tipFor(id), st.items[id], !itemCount(st, id))).join('');
    const dishes = Object.keys(RECIPES).filter((id) => dishCount(st, id) > 0);
    const dishSlots = dishes.length
      ? dishes.map((id) => {
        const a = st.dishes[id];
        return slot(RECIPES[id].icon, RECIPES[id].color, dishCount(st, id), `${RECIPES[id].name}（普通${a[0]} 优质${a[1]} 异彩${a[2]}）`, a);
      }).join('')
      : '<div class="slot empty" style="width:auto;padding:0 8px;font-size:12px;font-family:var(--sans)">按 C 做菜</div>';
    const precious = [];
    for (const id in st.treasures) if (st.treasures[id] > 0) precious.push(slot(TREASURES[id].icon, '#f6d6a8', st.treasures[id], `${TREASURES[id].name} · ${TREASURES[id].hint}`));
    for (const id in st.tokens) if (st.tokens[id] > 0) precious.push(slot('信', '#ffd0c4', st.tokens[id], `${TOKENS[id].name} · ${TOKENS[id].desc}`));
    for (const id in st.tools) if (st.tools[id]) precious.push(slot('具', '#d4e4f0', '', `${TOOLS[id].name} · ${TOOLS[id].desc}`));
    this.$('h-inv').innerHTML = `
      <div class="inv-group"><div class="label">食材</div><div class="inv-row">${itemSlots(food)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">材料</div><div class="inv-row">${itemSlots(mats)}</div></div>
      <div class="inv-sep"></div>
      <div class="inv-group"><div class="label">菜品</div><div class="inv-row">${dishSlots}</div></div>
      ${precious.length ? `<div class="inv-sep"></div><div class="inv-group"><div class="label">宝贝 · 信物 · 工具</div><div class="inv-row">${precious.join('')}</div></div>` : ''}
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
    const el = h(`<div class="card banner ${kind}" style="--life:${life}s">${title}${sub ? `<div class="sub">${sub}</div>` : ''}</div>`);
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

  floatText(pos, text, color = '#fff', big = false) {
    const p = this.project(pos);
    if (!p.visible) return;
    const el = h(`<div class="floater ${big ? 'big' : ''}" style="left:${p.x}px;top:${p.y}px;color:${color}">${text}</div>`);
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
    this.renderPanel();
  }

  closePanel() {
    this.panel = null;
    this.$('panelHost').innerHTML = '';
  }

  renderPanel() {
    if (!this.panel) return;
    const fn = { cook: this.cookHTML, lighthouse: this.lighthouseHTML, merchant: this.merchantHTML, build: this.buildHTML }[this.panel];
    const html = fn.call(this);
    const host = this.$('panelHost');
    const scroll = host.firstElementChild?.scrollTop || 0;
    host.innerHTML = `<div class="card panel">${html}</div>`;
    host.firstElementChild.scrollTop = scroll;
  }

  needHTML(need) {
    const st = this.game.state;
    return Object.entries(need).map(([k, n]) => {
      if (k === 'coins') return `<span class="${st.coins >= n ? 'ok' : 'lack'}">灵贝 ${st.coins}/${n}</span>`;
      if (k === 'token') return `<span class="${st.tokens[n] ? 'ok' : 'lack'}">信物「${TOKENS[n].name}」</span>`;
      const have = itemCount(st, k);
      return `<span class="${have >= n ? 'ok' : 'lack'}">${ITEMS[k].name} ${have}/${n}</span>`;
    }).join(' ');
  }

  cookHTML() {
    const g = this.game;
    const st = g.state;
    const stove = g.stove;
    const rows = Object.entries(RECIPES).map(([id, r], i) => {
      const locked = r.lv > st.lhLevel;
      const ok = !locked && canAfford(st, r.need);
      const time = (r.time * (st.tools.pot ? 0.5 : 1)).toFixed(1);
      return `<div class="row ${locked ? 'locked' : ''}">
        <div class="ic" style="background:${r.color}">${r.icon}</div>
        <div class="body"><div class="name">${r.name}<small>${r.price} 灵贝 · ${time} 秒</small></div>
        <div class="need">${locked ? `灯塔 Lv${r.lv}「${LIGHTHOUSE[r.lv].name}」后，潮水才会带来食材` : this.needHTML(r.need)}</div></div>
        <button ${ok ? '' : 'disabled'} data-act="cook" data-arg="${id}">${locked ? '未解锁' : `做 [${i + 1}]`}</button>
      </div>`;
    }).join('');
    const q = [];
    if (stove.current) q.push(`<span class="qi cur">${RECIPES[stove.current.id].name}</span>`);
    stove.queue.forEach((x) => q.push(`<span class="qi">${RECIPES[x.id].name}</span>`));
    const prog = stove.current ? `<div class="prog"><div style="width:${(stove.current.t / stove.current.dur) * 100}%"></div></div>` : '';
    return `<h2>随身炉 <button class="x" data-act="close">关闭 C</button></h2>
      <div class="hint">炉子会跟着你走，边走边做。菜品的品质取决于食材的品质，异彩菜价格是普通的 3 倍。</div>
      <div class="queue">${q.length ? `正在做：${q.join('')}` : '炉子空着'}</div>${prog}
      ${rows}`;
  }

  lighthouseHTML() {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    const next = LIGHTHOUSE[st.lhLevel + 1];
    const woodN = itemCount(st, 'wood');
    const algaeN = itemCount(st, 'algae');
    const full = st.oil >= lh.cap;
    let up = '<div class="hint">灯塔已经是最亮的「明灯」了。远处，似乎有另一座灯塔也在闪烁。</div>';
    if (next) {
      const ok = canAfford(st, next.cost);
      up = `<div class="hint">升到 Lv${st.lhLevel + 1}「${next.name}」：${next.unlock} 每晚耗油变为 ${next.need}，油箱上限 ${next.cap}。</div>
        <div class="cost">${this.needHTML(next.cost)}</div>
        <button class="primary" ${ok ? '' : 'disabled'} data-act="upgrade">升级灯塔</button>
        ${st.tokens[next.cost.token] ? '' : `<div class="hint" style="margin-top:6px">信物只有大妖才有。大潮的日子，大妖会顺着潮水上岛。</div>`}`;
    }
    return `<h2>灯塔 · Lv${st.lhLevel}「${lh.name}」 <button class="x" data-act="close">关闭</button></h2>
      <div class="hint">灯光越亮，潮水带来的东西越好，也会有更高级的妖怪循光而来。灯油不够的夜晚，灯会变暗，不怀好意的妖怪会上岸捣乱。</div>
      <div class="lh-oil"><b>灯油 ${st.oil}/${lh.cap}</b><div class="bar"><div style="width:${(st.oil / lh.cap) * 100}%"></div><i style="left:${(lh.need / lh.cap) * 100}%"></i></div></div>
      <div class="hint">红线是今晚需要的量（${lh.need}）。</div>
      <div class="btns">
        <button ${woodN && !full ? '' : 'disabled'} data-act="fuel" data-arg="wood">投入漂流木（+1）· 有 ${woodN}</button>
        <button ${algaeN && !full ? '' : 'disabled'} data-act="fuel" data-arg="algae">投入萤藻（+3）· 有 ${algaeN}</button>
        <button ${st.oil < lh.need && (woodN || algaeN) ? '' : 'disabled'} data-act="fuel" data-arg="auto">补到今晚够用</button>
      </div>
      <h3>升级</h3>${up}`;
  }

  merchantHTML() {
    const st = this.game.state;
    const tr = Object.keys(TREASURES).map((id) => {
      const n = st.treasures[id] || 0;
      const t = TREASURES[id];
      const tool = TOOLS[t.trade];
      return `<div class="row ${n ? '' : 'locked'}"><div class="ic" style="background:#f6d6a8">${t.icon}</div>
        <div class="body"><div class="name">${t.name}<small>持有 ${n}</small></div><div class="need">${t.hint}<br>可换：<b>${tool.name}</b>（${tool.desc}）${st.tools[t.trade] ? ' · 已拥有' : ''}</div></div>
        <button ${n ? '' : 'disabled'} data-act="trade" data-arg="${id}">交换</button></div>`;
    }).join('');
    const goods = MERCHANT_GOODS.map((x) => {
      const owned = x.once && st.tools[x.id];
      return `<div class="row ${owned ? 'locked' : ''}"><div class="ic" style="background:#e8dcc4">商</div>
        <div class="body"><div class="name">${x.name}<small>${x.cost} 灵贝</small></div><div class="need">${x.desc}</div></div>
        <button ${!owned && st.coins >= x.cost ? '' : 'disabled'} data-act="buy" data-arg="${x.id}">${owned ? '已有' : '购买'}</button></div>`;
    }).join('');
    return `<h2>行商的货摊 <button class="x" data-act="close">关闭</button></h2>
      <div class="hint">「妖怪的宝贝我都收。每样宝贝都有识货的行当，我替他们捎来了好东西。」</div>
      <h3>用宝贝交换</h3>${tr}<h3>用灵贝购买</h3>${goods}`;
  }

  buildHTML() {
    const g = this.game;
    const st = g.state;
    const b = g.build;
    const rows = Object.entries(BUILDINGS).map(([id, d]) => {
      const ok = canAfford(st, d.cost);
      return `<div class="row ${b.mode === 'place' && b.type === id ? 'sel' : ''}">
        <div class="body"><div class="name">${d.name}</div><div class="need">${d.desc}<br>${this.needHTML(d.cost)}</div></div>
        <button ${ok ? '' : 'disabled'} data-act="buildSel" data-arg="${id}">选择</button></div>`;
    }).join('');
    return `<h2>建造 <button class="x" data-act="close">完成 B</button></h2>
      <div class="hint">在木台的格子上摆放。<b>R</b> 旋转，<b>左键</b> 放置，<b>右键/Esc</b> 取消选择。食台越多，能同时接待的客人越多；装饰提高氛围，客人来得更勤、付得更多。</div>
      <div class="btns" style="margin-bottom:8px"><button data-act="buildSel" data-arg="remove" class="${b.mode === 'remove' ? 'primary' : ''}">拆除模式</button><button data-act="rotate">旋转 R</button></div>
      ${rows}`;
  }
}
