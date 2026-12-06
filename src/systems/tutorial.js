import { itemCount, dishCount } from '../state.js';
import { LIGHTHOUSE, isBigTideDay, isMerchantDay } from '../data.js';

// Day 1 is the tutorial; later days show a short goal line.
export class Tutorial {
  constructor(game) {
    this.game = game;
    this.woodPicked = 0;
    this.lit = false;
  }

  get st() {
    return this.game.state;
  }

  reset() {
    this.woodPicked = 0;
    this.lit = this.st.day > 1 || this.st.oil >= LIGHTHOUSE[1].need;
  }

  holdMorning() {
    return this.st.day === 1 && !this.lit;
  }

  onPickup(it) {
    if (it.kind === 'item' && it.id === 'wood') this.woodPicked++;
  }

  onFuel() {
    if (this.st.day === 1 && !this.lit && this.st.oil >= LIGHTHOUSE[1].need) {
      this.lit = true;
      const g = this.game;
      g.ui.dialog([
        { name: '', text: '灯塔重新亮了起来。微弱，但确实亮着。' },
        { name: '', text: '潮水马上要涨上来了，没捡完的东西会被冲走。抓紧再捡一些，然后回到食堂前的木台等客人。' },
      ]);
      g.phaseT = Math.max(g.phaseT, g.phaseDur - 15);
    }
  }

  onServed() {}

  onBuild() {}

  objective() {
    const g = this.game;
    const st = this.st;
    const need = LIGHTHOUSE[st.lhLevel].need;
    if (st.day === 1) {
      if (st.phase === 'morning') {
        if (!this.lit && this.woodPicked < 2 && itemCount(st, 'wood') < 2) return `灯塔的灯快灭了。去沙滩上捡些漂流木（${Math.min(2, itemCount(st, 'wood'))}/2）`;
        if (!this.lit) return '回到灯塔门口按 F，把漂流木添进灯里（今晚需要 3 灯油）';
        return '潮水要涨了，抓紧再捡一些东西';
      }
      if (st.phase === 'day') {
        const waiting = g.restaurant.guests.find((gu) => gu.waiting);
        if (st.stats.served === 0) {
          if (!waiting) return '有妖怪循着灯光来了……在木台上等等它';
          if (dishCount(st, waiting.order) === 0) return `按 C 打开随身炉，做一份「${this.recipeName(waiting.order)}」`;
          return '走到客人身边，按 F 上菜';
        }
        return '继续招待客人。有空时去灯塔多添些灯油，晚上才不会变暗';
      }
      if (st.phase === 'dusk') return st.oil >= need ? '黄昏了。按 B 可以建造食台和装饰；准备好了就点右上角「入夜」' : `灯油不够（${st.oil}/${need}），去灯塔添油，否则夜里会有东西上岸捣乱`;
      return '';
    }
    if (st.phase === 'morning') {
      if (isBigTideDay(st.day)) return '今天是大潮！东西更多更好，大妖会上岛，先多做几道菜备着';
      if (isMerchantDay(st.day)) return '今天会有人类商船靠岸，宝贝可以拿去交换';
      return '退潮了，去沙滩赶海';
    }
    if (st.phase === 'day') {
      if (st.tokens.whaleScale && st.lhLevel === 1) return '你有了鲸歌之鳞！去灯塔门口按 F 升级灯塔';
      if (st.tokens.dragonTear && st.lhLevel === 2) return '你有了龙泪珠！去灯塔门口按 F 升级灯塔';
      if (g.merchant.present && Object.values(st.treasures).some((n) => n > 0)) return '行商在码头尽头，去用宝贝换东西吧';
      return '招待客人，空闲时添灯油、建造';
    }
    if (st.phase === 'dusk') return st.oil >= need ? '黄昏了，可以建造和升级；准备好了点「入夜」' : `灯油不够（${st.oil}/${need}）。不添油的话，今晚灯会变暗`;
    return '';
  }

  recipeName(id) {
    return this.game.recipes[id]?.name || '';
  }
}
