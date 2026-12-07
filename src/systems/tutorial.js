import * as THREE from 'three';
import { DECK, SHOP_POS } from '../world/terrain.js';
import { LIGHTHOUSE, RECIPES, STARTER, ITEMS, TOKENS, RAIDERS, BUILDINGS, DAY1_ATMOS, isMerchantDay } from '../data.js';
import { addItem, canAfford, dishCount, itemCount } from '../state.js';
import { icon } from '../ui/icons.js';

// The opening two days are a fixed story told by the stove spirit. Day 1 has no clock of its own:
// the sun moves only when the keeper finishes a step.
const DAY1 = ['letter', 'stash', 'waking', 'repair', 'hall', 'craft', 'place', 'decor', 'decor2', 'guest1', 'guests', 'wrap'];
const CLOCK = { letter: 0.262, stash: 0.262, waking: 0.268, repair: 0.285, hall: 0.32, craft: 0.37, place: 0.405, decor: 0.43, decor2: 0.45, guest1: 0.47, guests: 0.53, wrap: 0.6 };
// What the keeper is asked to dress the hall with before the first guest: one of each, to learn the two ways
// of placing things. After that ('decor2') anything goes, as long as the atmosphere reaches DAY1_ATMOS.
const DECOR = ['fence', 'flowerBox'];
const fmt = (n) => `${Math.round(n * 10) / 10}`;
const S = (text) => ({ name: '炭炭', text });
const W = (text) => ({ name: '白鲸灵', text });
const HUT_DOOR = new THREE.Vector3(SHOP_POS.x, DECK.h + 1.9, SHOP_POS.z + 3.1);
export class Tutorial {
  constructor(game) {
    this.game = game;
    this.pending = [];
    this.checkT = 0;
  }

  get step() {
    return this.game.state.tut;
  }

  set(step) {
    this.game.state.tut = step;
    this.game.markDirty();
  }

  get day1() {
    return this.game.state.day === 1 && DAY1.includes(this.step);
  }

  // While true the day phase does not run down.
  holdDay() {
    return this.day1 || this.step === 'whale';
  }

  dayClock() {
    return this.day1 ? CLOCK[this.step] : null;
  }

  dayProgress() {
    if (this.day1) return DAY1.indexOf(this.step) / DAY1.length;
    if (this.step === 'whale' && this.game.state.phase === 'day') return 0;
    return null;
  }

  phaseName() {
    if (!this.day1) return '';
    const i = DAY1.indexOf(this.step);
    if (i <= 3) return '清晨 · 上岛';
    if (i <= DAY1.indexOf('decor2')) return '上午 · 开张准备';
    return '白天 · 涨潮营业';
  }

  // The atmosphere the spirit is asking for right now (first morning only), or null.
  atmosGoal() {
    return this.step === 'decor2' ? DAY1_ATMOS : null;
  }

  // Only tables may be made until the two needed for the first guests exist, then only the first decorations.
  // Returns the spirit's objection, or '' when the piece may be made.
  craftLocked(type) {
    if (this.step === 'craft' && type !== 'table') return '炭炭：先做食台！客人来了得有地方坐。';
    if (this.step === 'place' && type !== 'table') return '炭炭：先把两张食台摆上去再说！';
    if (this.step === 'decor' && !DECOR.includes(type) && type !== 'table') return '炭炭：先做一段栏杆和一盆花箱，学学怎么摆！别的等会儿随你挑。';
    return '';
  }

  // Timber is spoken for until the hall is standing and furnished.
  fuelLocked() {
    return ['hall', 'craft', 'place', 'decor', 'decor2'].includes(this.step);
  }

  owned(type) {
    const st = this.game.state;
    return (st.furniture[type] || 0) + this.placed(type);
  }

  placed(type) {
    return this.game.state.buildings.filter((b) => b.type === type).length;
  }

  tablesOwned() {
    const g = this.game;
    return (g.state.furniture.table || 0) + this.tablesPlaced();
  }

  tablesPlaced() {
    return this.game.state.buildings.filter((b) => b.type === 'table').length;
  }

  // ------------------------------------------------------------ story beats
  begin() {
    const g = this.game;
    this.pending = [];
    this.set('letter');
    g.audio.play('page');
    g.ui.modal(`<div class="seal-dot">${icon('lighthouse')}</div>
      <div class="to">小五：</div>
      <p>岛上的灯塔下面，我给你留了一些作为守塔人需要的东西。</p>
      <p>你去找到它们，然后你就知道，你需要做些什么了。</p>
      <div class="from">——妈妈</div>
      <div class="btns"><button class="primary" data-act="letter">把信收好</button></div>`, 'letter');
  }

  onLetterClosed() {
    this.set('stash');
  }

  onStash() {
    const g = this.game;
    const st = g.state;
    if (this.step !== 'stash' && this.step !== 'letter') return;
    this.set('waking');
    g.audio.play('yawn');
    g.world.stash.open();
    g.stove.wake();
    g.ui.dialog([
      S('呼啊——谁呀，一大早的，吵我睡觉……'),
      S('等等。这条红围巾……这副呆呆的表情……小五？！'),
      S('你终于来啦！我在这只箱子上，都快睡成一块真的炭了！'),
      S('我是炭炭，住在炉子里的炉灵。你妈妈让我在这儿等你——往后做饭、盖房子，都包在我身上。'),
      S('箱子里是她留给你的家当：木头、铁、铜、石头，还有一点吃的。喏，都拿好。'),
    ], () => {
      for (const id in STARTER) addItem(st, id, 0, STARTER[id]);
      st.flags.stash = true;
      g.audio.play('notify');
      const p = g.player.pos.clone().setY(g.player.pos.y + 1.6);
      ['wood', 'iron', 'copper', 'stone'].forEach((id, i) => setTimeout(() => g.ui.floatText(p, `+${STARTER[id]} ${ITEMS[id].name}`, '#fff8e8', false, id), i * 260));
      g.ui.banner('收下了妈妈留下的家当', 'gift', '木头、铁、铜、石头，还有一点食材', 4.5);
      g.ui.dialog([S('那就先干正事——这座灯塔的灯，灭了太久啦。去塔门口，把它修好！')], () => this.set('repair'));
      g.markDirty();
    });
  }

  onRepair() {
    const g = this.game;
    g.ui.dialog([
      S('亮了亮了！你看——海那边的家伙们，肯定也看见了。'),
      S('灯一亮，妖怪们就知道这里又有人守着了，它们会来做客的。可你瞧瞧这岛上，光秃秃的，连个坐的地方都没有！'),
      S('按 B 打开「建造」页，把交界食堂盖起来。放心，力气活儿我来。'),
    ], () => this.set('hall'));
  }

  onHallBuilt() {
    const g = this.game;
    g.ui.dialog([
      S('锵锵——！怎么样，这可是炉灵的看家本事～'),
      S('不过食堂里还空着呢。再按 B 打开「建造」页，做两张食台，做好的东西会先放进你的背包。'),
    ], () => {
      this.set('craft');
      this.onCraft();
    });
  }

  onCraft() {
    if (this.step === 'craft' && this.tablesOwned() >= 2) {
      this.set('place');
      this.onPlace();
    }
  }

  onPlace() {
    const g = this.game;
    if (this.step === 'place' && this.tablesPlaced() >= 2) {
      this.set('decor');
      g.build.stop();
      g.ui.dialog([
        S('像模像样了嘛！不过——光有桌子，可算不上馆子。'),
        S('妖怪们讲究着呢：馆子越好看，它们越爱来，吃完留下的好感也越多。这叫「氛围」。'),
        S('再按 B 到「建造」页，做一段「朱漆栏杆」和一盆「花箱」。栏杆是装在格子的边线上的，不占地方，凑近哪条边，它就自己贴过去。'),
        S('木头不够用的时候，岛上的树可以砍：走到树跟前按空格，砍倒了第二天还会再长出来。'),
      ]);
      return;
    }
    if (this.step === 'decor' && DECOR.every((t) => this.placed(t) >= 1)) {
      g.build.stop();
      const have = g.build.atmos();
      if (have >= DAY1_ATMOS) return this.openDoors();
      this.set('decor2');
      g.ui.dialog([
        S(`好看！你瞧右上角那朵小花——「氛围」已经有 ${fmt(have)} 了。`),
        S('氛围可不是摆着好看的：每高 1 点，客人上门就快一分，每道菜留下的好感也多一分。花一点木头，天天都赚回来。'),
        S(`你妈妈留的木头还多着呢。再挑几样喜欢的摆上去，把氛围凑到 ${DAY1_ATMOS}——花箱、盆栽、灯笼、栏杆，哪样都行，我就开门迎客！`),
      ]);
      return;
    }
    if (this.step === 'decor2' && g.build.atmos() >= DAY1_ATMOS) {
      g.build.stop();
      this.openDoors();
    }
  }

  // The deck is dressed: the first guest is let in.
  openDoors() {
    const g = this.game;
    this.set('guest1');
    g.ui.dialog([
      S('这才像样嘛！往后攒了木头就接着摆，氛围越高越好。地方不够了，「建造」页最上面还能把木台扩大。'),
      S('嘘——你闻，潮水的味道变了。有客人循着灯光来了！'),
    ], () => this.queueGuest('jelly', ['skewer'], 0.5));
  }

  queueGuest(type, orders, delay) {
    this.pending.push({ type, orders, delay });
  }

  onGuestArrive(gu) {
    const g = this.game;
    if (gu.typeId === 'whale' && this.step === 'whale') {
      g.state.flags.metWhale = true;
      g.audio.play('big');
      this.whaleShot(gu);
      g.ui.dialog([
        W('哇——小五！是小五吧？你来啦！'),
        W('还记得我吗？小时候我们见过的。那时候你才那么小一只，站在礁石上冲我挥手，还没有我的一片鳍高呢。'),
        W('现在都长这么大啦……灯塔也重新亮了。真好，真好。'),
        W('那就像从前一样——给我来一碗海带花蛤汤，再加一串烤鱼吧。'),
      ], () => (g.cine = null));
    }
  }

  // Frames the big guest across the deck while it talks. The camera stands east of the hall, clear of its roof and of the tower.
  whaleShot(gu) {
    const g = this.game;
    const p = g.player.pos;
    g.player.facing = Math.atan2(gu.target.x - p.x, gu.target.z - p.z);
    g.cine = { target: new THREE.Vector3(gu.target.x, gu.target.y - 1.1, gu.target.z - 0.6), yaw: Math.PI - 0.66, pitch: 0.17, dist: 12.8, orbit: -0.01 };
  }

  // A small guest has finished a dish.
  onServed() {
    const g = this.game;
    const st = g.state;
    if (this.step === 'guest1') {
      this.set('guests');
      st.flags.favorTold = true;
      g.ui.dialog([
        S('看到那颗爱心了吗？妖怪吃开心了，可不给钱——它们给的是「好感」。'),
        S('钱在这片海上没什么用。好感才是好东西：今天攒的好感越多，明天退潮的时候，潮水给你留下的东西就越多。'),
        S('又有客人来了，后面还跟着一位。招待完它们，今天就收工！'),
      ], () => {
        this.queueGuest('puffer', ['soup'], 0.5);
        this.queueGuest('jelly', ['skewer'], 7);
      });
    } else if (this.step === 'guests' && st.stats.served >= 3) {
      this.set('wrap');
      g.ui.dialog([
        S('收工——才怪！你看海那边，退潮啦！'),
        S('赶在天黑之前，去沙滩上把有用的东西都捡回来。走到东西旁边按 E 就行，按住不放能一路捡过去。'),
        S('捡到的木头和萤藻还能拿去灯塔添灯油。今晚的油是够的，明后天就得靠你自己攒啦。'),
      ], () => {
        this.set('ebb1');
        g.startPhase('ebb');
      });
    }
  }

  // Returns true when the tutorial tells the story of this visit itself.
  onBigDone(gu, rw) {
    const g = this.game;
    if (this.step !== 'whale' || gu.typeId !== 'whale') return false;
    g.audio.play('upgrade');
    this.whaleShot(gu);
    g.ui.dialog([
      W('嗯——就是这个味道。和你妈妈做的，一模一样。'),
      W(`这个你收好：「${TOKENS[rw.token].name}」。它很珍贵，只有我们大妖身上才有。`),
      W('用它可以让灯塔进化。灯照得更远，就会有更多妖怪知道你这里开张了，愿意过来坐一坐。'),
      W('而且，更亮的灯会把更深处的东西引上岸。退潮之后，你能捡到以前见不到的稀罕东西。'),
      W('灯要一直亮着啊，小五。等这座岛再热闹些，我还来。'),
    ], () => (g.cine = null));
    const goal = g.state.goal;
    g.ui.dialog([
      { name: '', text: `获得了「${TOKENS[rw.token].name}」，还有白鲸灵的 ${rw.favor} 点好感。` },
      S('记住咯，就两件事——'),
      S('好感，决定退潮后东西的「多少」；灯塔的等级，决定东西的「稀有」。灯塔没升级之前，稀罕货是不会上岸的。'),
      S('等木头和铁件攒够了，就带着鳞片去灯塔把它升上去！'),
      S('还有一件要紧事。白鲸灵是看着你长大的，今天的大潮才把它头一个送来捧场。往后可没有白来的大潮——岛上得够热闹、够好看，大潮才会再来，把下一位大妖送上岸。'),
      S(`要看两个数：好感要攒到 ${goal.favor}。氛围要摆到 ${goal.atmos}。目标我写在右上角了，就在好感和氛围的数字旁边。`),
      S('好感不难，把今天上门的小客人一位位招待好，就差不多了。氛围得靠你自己摆：灯笼、行灯、盆栽、栏杆，按 B 多做几样，木头不够就去砍树。'),
      S('两样都够的那天，第二天一早就是大潮；没够之前，天天都是小潮。好啦，小客人们也该到了——听说今天还有两位带着宝贝的稀客，开张！'),
    ], () => {
      this.set('done');
      g.state.flags.tutorialDone = true;
    });
    return true;
  }

  onDayStart() {
    const g = this.game;
    const st = g.state;
    if (st.day === 2 && ['ebb1', 'night1', 'whale'].includes(this.step)) {
      this.set('whale');
      g.ui.banner('第 2 天 · 大潮', 'big', '潮水正在涨上来，到中午会比平时高得多', 5);
      g.ui.dialog([
        S('早上好，小五！你看海——今天是大潮，到了中午，水会涨得比昨天高得多。'),
        S('每天一早，潮水都还没涨满，沙滩上会留着一小批东西。手快就去捡，水一漫上来可就没了。'),
        S('大潮的日子，会有「大妖怪」顺着潮水来做客。它们可不是普通客人，得好好招待，听见没？'),
      ]);
      return true;
    }
    if (st.day > 2 && this.step !== 'done') this.set('done');
    return false;
  }

  onNight(quiet) {
    const g = this.game;
    if (this.step !== 'ebb1') return false;
    this.set('night1');
    if (quiet) {
      g.ui.dialog([
        S('天黑啦。灯油够用，今晚会很太平。'),
        S('回小屋睡觉吧，走到门口按 E。要是不困……陪我看会儿海也行，天总会亮的。'),
      ]);
    }
    return true;
  }

  // Never let the scripted guests starve the player out: the spirit keeps a secret pantry.
  rescue(gu) {
    const g = this.game;
    const st = g.state;
    const id = gu.order;
    const r = RECIPES[id];
    if (!r || dishCount(st, id) > 0 || canAfford(st, r.need)) return;
    if (g.stove.current?.id === id || g.stove.queue.some((q) => q.id === id)) return;
    // Once the lessons are over the pantry opens once per guest: a bearer who is still not fed by
    // nightfall leaves the treasure with the spirit instead (Restaurant.handOver).
    if (this.step === 'done') {
      if (gu.rescued) return;
      gu.rescued = true;
    }
    for (const k in r.need) addItem(st, k, 0, r.need[k]);
    g.markDirty();
    g.ui.dialog([S(`哎呀，做「${r.name}」的食材不够了？……好吧好吧，我肚子里还藏着一点私货，先拿去用！`)]);
  }

  update(dt) {
    const g = this.game;
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const p = this.pending[i];
      p.delay -= dt;
      if (p.delay > 0) continue;
      const gu = g.restaurant.spawn(p.type, { orders: p.orders, patience: 9999, dist: 30, scripted: true });
      if (gu) this.pending.splice(i, 1);
      else p.delay = 1;
    }
    this.checkT -= dt;
    if (this.checkT <= 0) {
      this.checkT = 1.5;
      // Long after the first two days as well: a treasure-bearer must never leave hungry.
      for (const gu of g.restaurant.guests) if (gu.scripted && gu.waiting) this.rescue(gu);
    }
  }

  // ------------------------------------------------------------ what the spirit is saying right now
  objective() {
    const g = this.game;
    const st = g.state;
    const lh = g.world.lighthouse;
    const door = this._door || (this._door = lh.doorWorld.clone().setY(lh.doorWorld.y + 2.2));
    switch (this.step) {
      case 'letter':
      case 'stash':
        return { who: 'letter', text: '去岛上的灯塔下面，找到妈妈留下的东西。', target: g.world.stash.anchor };
      case 'waking':
        return { who: 'spirit', text: '' };
      case 'repair':
        return { who: 'spirit', text: '灯塔的灯灭太久啦。去塔门口，按 E 把它修好！', target: door };
      case 'hall':
        return { who: 'spirit', text: '按 B 打开「建造」页，把交界食堂盖起来！' };
      case 'craft':
        return { who: 'spirit', text: `按 B 打开「建造」页，做两张食台。（${Math.min(2, this.tablesOwned())}/2）` };
      case 'place':
        if (!g.build.mode) return { who: 'spirit', voiced: true, text: '做好啦！点一下背包里的食台，把它们摆到木台上。', tail: `（${this.tablesPlaced()}/2）` };
        return { who: 'spirit', text: `在木台的格子上点左键放下，R 可以转方向。（${this.tablesPlaced()}/2）` };
      case 'decor': {
        const made = DECOR.filter((t) => this.owned(t) >= 1).length;
        const put = DECOR.filter((t) => this.placed(t) >= 1).length;
        if (made < DECOR.length) return { who: 'spirit', text: `按 B 打开「建造」页，做一段朱漆栏杆和一盆花箱。（${made}/2）` };
        if (!g.build.mode) return { who: 'spirit', voiced: true, text: '做好啦！点背包里的栏杆和花箱，把它们摆上去。', tail: `（${put}/2）` };
        if (g.build.type === 'fence') return { who: 'spirit', text: `栏杆装在格子的边线上：鼠标凑近哪条边，它就贴到哪条边。（${put}/2）` };
        return { who: 'spirit', text: `在木台的格子上点左键放下。（${put}/2）` };
      }
      case 'decor2': {
        const have = fmt(g.build.atmos());
        const inBag = Object.keys(st.furniture).some((t) => st.furniture[t] > 0 && BUILDINGS[t] && !BUILDINGS[t].seat);
        if (g.build.mode) return { who: 'spirit', text: `放下它，氛围就涨上去了。（氛围 ${have}/${DAY1_ATMOS}）` };
        if (inBag) return { who: 'spirit', text: `做好的装饰在背包里，点一下，再摆到木台上。（氛围 ${have}/${DAY1_ATMOS}）` };
        return { who: 'spirit', voiced: true, text: `再做几样装饰摆上去，把氛围凑到 ${DAY1_ATMOS}：花箱、盆栽、灯笼、栏杆都行。`, tail: `（氛围 ${have}/${DAY1_ATMOS}）` };
      }
      case 'guest1':
      case 'guests': {
        if (this.pending.length && !g.build.seats().length) return { who: 'spirit', text: '食台都收起来啦？客人没地方坐，快摆一张回去！' };
        const waiting = g.restaurant.guests.filter((x) => x.waiting);
        const gu = waiting.find((x) => dishCount(st, x.order) > 0) || waiting[0];
        if (gu) {
          const r = RECIPES[gu.order];
          const at = gu.pos.clone().setY(gu.pos.y + 1.2);
          // The marker only helps from far away; up close the guest's own order bubble says it all.
          if (dishCount(st, gu.order) > 0) return { who: 'spirit', voiced: true, text: `「${r.name}」做好啦！走到${gu.def.name}身边，按 E 端给它。`, target: at, near: 13 };
          if (g.stove.current || g.stove.queue.length) return { who: 'spirit', text: '火候正好，再等一小会儿……' };
          return { who: 'spirit', voiced: true, text: `${gu.def.name}想吃「${r.name}」。按 C 打开我，在「做菜」页开火。`, target: at, near: 13 };
        }
        if (g.restaurant.guests.some((x) => x.state === 'eat')) return { who: 'spirit', text: '嘘，让它慢慢吃。' };
        return { who: 'spirit', text: this.step === 'guest1' ? '客人正往这边来呢。' : '下一位客人马上就到。' };
      }
      case 'wrap':
        return { who: 'spirit', text: '' };
      case 'ebb1': {
        const it = g.tide.nearest(g.player.pos, 200);
        return { who: 'spirit', text: '退潮啦！天黑前把沙滩上的东西捡回来。走到旁边按 E，按住能一路捡。', target: it ? it.pos.clone().setY(it.pos.y + 1) : null };
      }
      case 'night1':
        return { who: 'spirit', text: '天黑了。回小屋睡觉吧，走到门口按 E。', target: HUT_DOOR };
      case 'whale': {
        const whale = g.restaurant.guests.find((x) => x.big);
        if (!whale) return { who: 'spirit', text: '今天是大潮，大妖怪就要到了。' };
        if (whale.waiting) {
          const r = RECIPES[whale.order];
          return dishCount(st, whale.order) > 0
            ? { who: 'spirit', text: `「${r.name}」做好了，走到白鲸灵跟前，按 E 端给它。`, target: whale.interactPos().clone().setY(DECK.h + 1.4), near: 5 }
            : { who: 'spirit', text: `白鲸灵想吃「${r.name}」。按 C 开炉。` };
        }
        if (whale.state === 'arrive') return { who: 'spirit', text: '快看海上——有个大家伙顺着潮水过来了！' };
        return { who: 'spirit', text: '好好招待白鲸灵，它可是看着你长大的。' };
      }
      default:
        return this.idleHint(door);
    }
  }

  idleHint(door) {
    const g = this.game;
    const st = g.state;
    const lh = LIGHTHOUSE[st.lhLevel];
    const next = LIGHTHOUSE[st.lhLevel + 1];
    if (st.phase === 'night') {
      if (g.night.mode === 'raid') return { who: 'spirit', text: `${RAIDERS}上岸了！靠近它们，挥灯把它们赶回海里！` };
      if (g.night.mode === 'quiet') return { who: 'spirit', text: '今夜平安。回小屋睡一觉，或者等天亮。', target: HUT_DOOR };
      if (g.night.mode === 'sleep') return { who: 'spirit', text: `灯暗着呢……但愿那些${RAIDERS}手下留情。` };
      return { who: 'spirit', text: `灯油不够！今晚还差 ${Math.max(0, lh.need - st.oil)}。` };
    }
    if (next && st.tokens[next.cost.token] && canAfford(st, next.cost)) return { who: 'spirit', voiced: true, text: '材料齐啦！快去灯塔，把它升上去！', target: door };
    // What the brighter lamp brings ashore and the keeper has yet to pick up: no guest asks for it until then.
    const fresh = Object.keys(ITEMS)
      .filter((k) => ITEMS[k].kind === 'food' && ITEMS[k].lv > 1 && ITEMS[k].lv <= st.lhLevel && st.found[k] === undefined)
      .map((k) => ITEMS[k].name)
      .join('和');
    if (st.phase === 'ebb') {
      if (st.oil < lh.need) return { who: 'spirit', voiced: true, text: `今晚的灯油还差 ${lh.need - st.oil}！把木头或萤藻拿去灯塔添上，不然${RAIDERS}要摸上岸了。`, target: door };
      if (fresh) return { who: 'spirit', text: `退潮啦！灯塔亮了，潮水会送来${fresh}。捡到了，想吃新菜的客人才会上门。` };
      return { who: 'spirit', text: '退潮啦，天黑前把沙滩上的东西捡回来。' };
    }
    const big = g.restaurant.guests.find((x) => x.big && x.state !== 'leave');
    if (big) return { who: 'spirit', text: `${big.def.name}来了！先把它招待好，小客人们会等一等的。` };
    if (st.spring && g.restaurant.bigAt > 0) return { who: 'spirit', text: '今天是大潮，大妖怪就要到了。' };
    const bearer = g.restaurant.guests.find((x) => x.gift && x.waiting);
    if (bearer) return { who: 'spirit', voiced: true, text: `${bearer.def.name}是带着宝贝来的稀客！把它想吃的菜端上去，宝贝就是你的——那是换机器人用的。` };
    const lack = g.goalLack();
    if (g.merchant.present) return { who: 'spirit', text: '人类的商船靠岸了，行商在码头尽头等着呢。' };
    if (isMerchantDay(st.day) && g.merchantAt > 0) return { who: 'spirit', text: '听说今天会有人类的商船经过。' };
    if (g.morning && g.tide.remaining() > 0) return { who: 'spirit', text: '潮水还没涨满，沙滩上还留着些东西。趁水漫上来之前去捡！' };
    if (fresh) return { who: 'spirit', text: `${fresh}还没捡到过。等退潮去沙滩上找找——捡到了，想吃新菜的客人才会上门。` };
    if (!g.restaurant.guests.length && itemCount(st, 'wood') < 4) return { who: 'spirit', text: '木头不多了。走到树跟前按空格，可以砍树。' };
    if (lack) return { who: 'spirit', text: `想引来大潮和下一位大妖：${lack}。${this.lackTip()}够了，第二天就是大潮。` };
    if (!st.spring && g.springTomorrow()) return { who: 'spirit', text: '好感和氛围都够啦！明天一早就是大潮，备好食材等大妖上岛。' };
    return { who: 'spirit', text: '涨潮营业中。客人头上是它想吃的菜，按 C 开炉。' };
  }

  // What to do about whichever of the two targets is still short.
  lackTip() {
    const v = this.game.goalView();
    if (!v || v.met) return '';
    if (!v.atmosOk && !v.favorOk) return '多招待客人，再按 B 多摆些装饰。';
    return v.atmosOk ? '把上门的客人都招待好就够了。' : '按 B 再做几样装饰摆上去。';
  }
}
