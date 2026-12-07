// 所有可调数值集中在这里。

export const QUALITY = [
  { name: '普通', color: '#e8dcc4', mult: 1 },
  { name: '优质', color: '#f2c14e', mult: 1.6 },
  { name: '异彩', color: '#d08cff', mult: 3 },
];

export const ITEMS = {
  fish: { name: '小鱼', kind: 'food', lv: 1, color: '#8fc3e6', icon: '鱼', desc: '潮水带来的小银鱼。' },
  kelp: { name: '海带', kind: 'food', lv: 1, color: '#5f9a55', icon: '藻', desc: '厚实的海带，可以煮汤。' },
  clam: { name: '花蛤', kind: 'food', lv: 1, color: '#e6cda8', icon: '蛤', desc: '藏在湿沙里的花蛤。' },
  shrimp: { name: '红虾', kind: 'food', lv: 2, color: '#ef7d5e', icon: '虾', desc: '灯光照得更远后，才会被潮水带来。' },
  grape: { name: '海葡萄', kind: 'food', lv: 2, color: '#86cf72', icon: '葡', desc: '一串串亮晶晶的海葡萄。' },
  snail: { name: '星螺', kind: 'food', lv: 3, color: '#f3bd74', icon: '螺', desc: '壳上有星星纹路的深海螺。' },
  moonfish: { name: '月光鱼', kind: 'food', lv: 3, color: '#d6e8ff', icon: '月', desc: '只在明灯下出现，会微微发光。' },
  wood: { name: '漂流木', kind: 'mat', lv: 1, color: '#b08a5e', icon: '木', fuel: 1, desc: '建材，也能当灯油烧（+1）。' },
  iron: { name: '沉船铁件', kind: 'mat', lv: 1, color: '#8a94a3', icon: '铁', desc: '误入妖怪海域的船留下的零件。' },
  algae: { name: '萤藻', kind: 'fuel', lv: 1, color: '#a8f5df', icon: '萤', fuel: 3, desc: '会发光的海藻，上好的灯油（+3）。' },
  // Starter materials from Mum's chest; the tide never brings these.
  copper: { name: '铜料', kind: 'mat', lv: 99, color: '#eaa56a', desc: '妈妈留下的铜料，修灯座用的。' },
  stone: { name: '石料', kind: 'mat', lv: 99, color: '#c2bdb2', desc: '妈妈留下的石料，打地基用的。' },
};

// What Mum left under the lighthouse: enough to repair the lamp, raise the hall, furnish it,
// and still have a good pile over for dressing the deck on the first morning.
export const STARTER = { wood: 44, iron: 5, copper: 2, stone: 6, fish: 4, kelp: 4, clam: 4 };

// How much atmosphere the stove spirit asks for before it lets the first guest in.
export const DAY1_ATMOS = 5;

// The spring tide is not on a calendar: it comes the morning after the island has earned it, and brings
// a big yokai with it. Until then every day is a neap tide. The first one (the whale, day 2) comes for old
// times' sake; every big guest after that sets the bar for the next. The figures are totals, the same ones
// shown at the top of the screen. The second big guest asks for 160 favour and 10 atmosphere: the whale
// usually leaves the island at about 100, so that is another handful of dishes and four or five more things
// set out on the deck. After that the favour asked is a batch of dishes of the tier the lighthouse has
// reached (120 more at Lv2, 180 more at Lv3) on top of what the island had when the last big guest left.
// (floor: never less than this; step: never less than this much more than the island has now.)
export const GOAL = { floor: [160], favorStep: [40, 120, 180], atmos: [10, 13, 16, 18], v: 2 };
export function nextGoal(favor, served) {
  const i = Math.max(0, served - 1);
  const step = GOAL.favorStep[Math.min(i, GOAL.favorStep.length - 1)];
  const target = Math.max(GOAL.floor[i] || 0, Math.ceil((favor + step) / 10) * 10);
  return { favor: target, atmos: GOAL.atmos[Math.min(i, GOAL.atmos.length - 1)], v: GOAL.v };
}

export const HALL = {
  name: '交界食堂',
  cost: { wood: 8, stone: 6 },
  desc: '一片给客人坐的木台，加一间能做饭、也能睡觉的小屋。',
};

// Enlarging the deck: timber only. The hall behind it grows a storey each time.
export const EXPAND = {
  2: { name: '扩建 · 二层楼', cost: { wood: 24 }, size: '8 × 6', desc: '木台向东、向南各扩一排；食堂加盖二层和东厢。' },
  3: { name: '扩建 · 汤屋楼阁', cost: { wood: 45 }, size: '9 × 7', desc: '木台再扩一圈；食堂加盖三层金顶，东厢起楼，烟囱也跟着长高。' },
};

// Trees on the island can be felled for timber and grow back overnight.
export const TREE = { hits: 3, woodPerHit: 1, fellBonus: 1, regrowDays: 1 };

// Yesterday's favour turns into extra finds on the next ebb.
export const favorBonus = (favor) => Math.min(14, Math.round(Math.sqrt(Math.max(0, favor)) * 1.1));

// Weighted by what the menu of each tier eats. A soup takes a kelp AND a clam, so the pair has to run a
// little ahead of the fish for as many soups as skewers to come out of a tide, and the clams ahead of
// the kelp: shells also go into the wind chime and the potted cherry. From the second tier on fish and
// kelp go into the rice bowls as well.
export const TIDE_WEIGHTS = {
  1: { fish: 3, kelp: 3.4, clam: 4, wood: 5.5, iron: 1.1, algae: 1.2 },
  2: { fish: 2.8, kelp: 2.8, clam: 3, wood: 5, iron: 1.6, algae: 1.5, shrimp: 3, grape: 2.2 },
  3: { fish: 2.6, kelp: 2.8, clam: 2.8, wood: 5, iron: 2, algae: 1.8, shrimp: 2.5, grape: 2, snail: 2, moonfish: 1.8 },
};

export const TIDE = {
  baseCount: 13,
  perLevel: 3,
  bigTideMult: 1.6,
  netMult: 1.4,
  quality: { normal: [0.17, 0.04], big: [0.3, 0.1] },
  giftChance: 0.4,
  stolenReturnChance: 0.35,
  // The tide is still on its way in when the hall opens: a batch lies on the sand until noon, mostly
  // things to cook with, so that a keeper who is short can top up before the guests' patience runs out.
  morningCount: 15,
  morningPerLevel: 2,
  morningFood: 2.4, // how much likelier a find is to be an ingredient in the morning
  // The first ebb after the lighthouse has been raised always leaves this many of each new ingredient.
  firstStock: 4,
  morningRise: 0.45, // share of the day phase the water takes to reach its high mark
  morningLevel: { neap: -0.6, spring: -1.0 },
};

export const RECIPES = {
  skewer: { name: '烤鱼串', lv: 1, need: { fish: 1 }, price: 6, time: 2.5, icon: '串', color: '#d99a5b' },
  soup: { name: '海带花蛤汤', lv: 1, need: { kelp: 1, clam: 1 }, price: 10, time: 3, icon: '汤', color: '#cfd9a6' },
  tempura: { name: '红虾天妇罗', lv: 2, need: { shrimp: 2 }, price: 18, time: 3.5, icon: '炸', color: '#f0c460' },
  bowl: { name: '海葡萄鱼饭', lv: 2, need: { grape: 1, fish: 1, kelp: 1 }, price: 24, time: 4, icon: '饭', color: '#a6d585' },
  snailyaki: { name: '星螺烧', lv: 3, need: { snail: 1, clam: 1 }, price: 32, time: 4, icon: '烧', color: '#ee9c52' },
  chazuke: { name: '月光茶泡饭', lv: 3, need: { moonfish: 1, kelp: 1 }, price: 38, time: 4.5, icon: '月', color: '#dce9ff' },
};

export const YOKAI = {
  jelly: {
    name: '水母灵', kind: 'normal', lv: 1, model: 'jelly', orders: ['skewer', 'soup'], tip: 1,
    hello: ['咕噜……好香。', '这里的灯，暖暖的。'], thanks: ['好吃，身体都变透明了。', '明天还来。'],
  },
  puffer: {
    name: '河豚丸', kind: 'normal', lv: 1, model: 'puffer', orders: ['soup', 'skewer'], tip: 1.1,
    hello: ['快点快点，饿得要鼓起来了！'], thanks: ['呼——舒服了。'],
  },
  octo: {
    name: '章鱼小僧', kind: 'normal', lv: 2, model: 'octo', orders: ['tempura', 'bowl', 'soup'], tip: 1.2,
    hello: ['施主，贫僧化个缘。'], thanks: ['善哉，善哉。'],
  },
  angler: {
    name: '灯笼鱼', kind: 'normal', lv: 2, model: 'angler', orders: ['bowl', 'tempura', 'skewer'], tip: 1.2,
    hello: ['我也提着一盏小灯哦。'], thanks: ['你的灯比我的亮多了。'],
  },
  seabunny: {
    name: '海兔仙', kind: 'normal', lv: 3, model: 'seabunny', orders: ['chazuke', 'snailyaki', 'bowl'], tip: 1.4,
    hello: ['听说明灯下有好吃的。'], thanks: ['月光的味道……'],
  },
  hermit: {
    name: '寄居蟹宝宝', kind: 'special', lv: 1, model: 'hermit', orders: ['soup', 'skewer', 'tempura'], tip: 1,
    hello: ['背、背着宝贝走了好远……'], thanks: ['这个给你，是我在海底捡到的！'],
  },
  xiaoxi: {
    name: '小汐', kind: 'special', lv: 1, model: 'seahorse', orders: ['soup'], tip: 1.2, tutorial: true,
    hello: ['灯……亮了呢。好久没有看见这座塔亮起来了。'], thanks: ['好好喝！'],
  },
  whale: {
    name: '白鲸灵', kind: 'big', model: 'whale', orders: ['soup', 'skewer'], reward: { favor: 40, token: 'whaleScale' },
    hello: ['小五，我又循着光来了。'],
    thanks: ['还是这个味道。', '灯要一直亮着啊，小五。'],
  },
  dragon: {
    name: '龙之子', kind: 'big', model: 'dragon', orders: ['tempura', 'bowl'], reward: { favor: 80, token: 'dragonTear' },
    hello: ['听说这里有人类的灯？哼，我才不是专门来吃饭的。'],
    thanks: ['……再来一份也不是不行。', '这个给你，「龙泪珠」。别弄丢了，笨蛋守塔人。'],
  },
};

export const NORMAL_POOL = ['jelly', 'puffer', 'octo', 'angler', 'seabunny'];

export const TOKENS = {
  whaleScale: { name: '鲸歌之鳞', desc: '白鲸灵的信物。可以让灯塔升到第 2 级。' },
  dragonTear: { name: '龙泪珠', desc: '龙之子的信物。可以让灯塔升到第 3 级。' },
};

// In the order the special guests hand them out: the two robots first.
export const TREASURES = {
  bell: { name: '醒神铃', hint: '据说做机器的工坊很想要它：摇一摇，整夜都不困。', trade: 'robot', icon: '铃' },
  conch: { name: '潮音螺', hint: '据说做机器的工坊也想要它：贴在耳边，能听见客人心里想吃什么。', trade: 'chef', icon: '螺' },
  pearl: { name: '忆往珠', hint: '据说开馆子的老厨子很想要它：能尝到过去的味道。', trade: 'pot', icon: '珠' },
  mirage: { name: '蜃气贝', hint: '据说跑船的渔队很想要它：能看见海里藏着什么。', trade: 'net', icon: '贝' },
};

export const TOOLS = {
  robot: { name: '赶海机器人', from: '机械工坊', desc: '退潮时自己去沙滩捡东西。背篓很小，装满就得送回木台西边的货箱，再回去捡。' },
  chef: { name: '掌勺机器人', from: '机械工坊', desc: '看得懂客人想吃什么：有灶台就上灶台做，没有就找炭炭做，做好了自己端上桌。刚出厂手脚慢。' },
  pot: { name: '名厨铜锅', from: '老厨子', desc: '做菜速度翻倍（炭炭和灶台都算）。' },
  net: { name: '大渔网', from: '渔队', desc: '每次潮水带来的东西多 40%。' },
  bell: { name: '驱妖铃', from: '行商', desc: '守夜时挥灯的范围更大、威力翻倍。' },
};

// The gleaner starts out with a one-find basket; the merchant fits bigger ones, a size at a time.
export const ROBOT = {
  speed: 3.4,
  carry: [1, 2, 4],
  upgrades: [{ cost: 40, name: '双格背篓' }, { cost: 90, name: '四格大背篓' }],
};
export const robotCarry = (lv) => ROBOT.carry[Math.min(ROBOT.carry.length, Math.max(1, lv || 1)) - 1];

// The cook starts out as a slow apprentice; the merchant fits it up a grade at a time.
// `speed` is how fast it walks, `cook` multiplies the time a dish takes on its own range.
export const CHEF = {
  speed: [2.2, 3.0, 3.8],
  cook: [1.6, 1.0, 0.65],
  grades: ['学徒', '熟手', '主厨'],
  upgrades: [{ cost: 45, name: '快火灶芯' }, { cost: 100, name: '主厨机芯' }],
};
const grade = (lv, n) => Math.min(n, Math.max(1, lv || 1)) - 1;
export const chefSpeed = (lv) => CHEF.speed[grade(lv, CHEF.speed.length)];
export const chefCook = (lv) => CHEF.cook[grade(lv, CHEF.cook.length)];

export const MERCHANT_GOODS = [
  { id: 'oil', name: '灯油桶', desc: '灯油 +4', cost: 8 },
  { id: 'wood', name: '木料一捆', desc: '漂流木 ×3', cost: 6 },
  { id: 'iron', name: '铁件一捆', desc: '沉船铁件 ×2', cost: 9 },
  { id: 'bell', name: '驱妖铃', desc: TOOLS.bell.desc, cost: 30, once: true },
  // Priced and described by the robots' current levels (see ROBOT.upgrades, CHEF.upgrades).
  { id: 'robotUp', name: '背篓改装', desc: '', cost: 0, workshop: true },
  { id: 'chefUp', name: '掌勺改装', desc: '', cost: 0, workshop: true },
];

export const LIGHTHOUSE = {
  1: { name: '残灯', cap: 10, need: 3, repair: { wood: 4, iron: 2, copper: 2 }, repairOil: 6, unlock: '' },
  2: {
    name: '重燃', cap: 14, need: 5,
    cost: { wood: 6, iron: 2, token: 'whaleScale' },
    unlock: '潮水开始带来红虾和海葡萄；解锁天妇罗和鱼饭；章鱼小僧、灯笼鱼会循光而来。',
    foods: '红虾和海葡萄',
  },
  3: {
    name: '明灯', cap: 18, need: 7,
    cost: { wood: 10, iron: 5, token: 'dragonTear' },
    unlock: '潮水开始带来星螺和月光鱼；解锁星螺烧和茶泡饭；海兔仙会循光而来。',
    foods: '星螺和月光鱼',
  },
};

export const BUILDINGS = {
  table: { name: '食台', cost: { wood: 3 }, seat: true, atmos: 0, desc: '矮桌加坐垫，可以接待一位客人。' },
  lanternPost: { name: '红灯笼柱', cost: { wood: 2, iron: 1 }, atmos: 2, desc: '夜里会亮起来。氛围 +2' },
  stoneLantern: { name: '石灯笼', cost: { iron: 2 }, atmos: 2, desc: '老派的石灯笼。氛围 +2' },
  pine: { name: '盆栽小松', cost: { wood: 1, kelp: 1 }, atmos: 1, desc: '海风吹不倒的小松。氛围 +1' },
  chime: { name: '风铃架', cost: { iron: 1, clam: 2 }, atmos: 1, desc: '贝壳做的风铃。氛围 +1' },
  fence: { name: '朱漆栏杆', cost: { wood: 1 }, atmos: 0.5, edge: true, desc: '装在格子的边线上，不占格子。氛围 +0.5' },
  flowerBox: { name: '花箱', cost: { wood: 2 }, atmos: 1, desc: '一箱岛上的野花。氛围 +1' },
  andon: { name: '行灯', cost: { wood: 1, algae: 1 }, atmos: 2, desc: '纸糊的落地灯，夜里很暖。氛围 +2' },
  sakuraPot: { name: '盆栽樱', cost: { wood: 2, clam: 1 }, atmos: 2, desc: '一小株四季都开的樱。氛围 +2' },
  kamado: { name: '灶台', cost: { wood: 3, iron: 2 }, atmos: 1, stove: true, desc: '掌勺机器人的灶：它在这里自己开火，不用排炭炭的队。氛围 +1' },
};
export const BUILD_ORDER = ['table', 'fence', 'flowerBox', 'andon', 'lanternPost', 'stoneLantern', 'pine', 'sakuraPot', 'chime', 'kamado'];

// A day runs: high tide and business -> evening ebb and beachcombing -> night.
export const PHASES = {
  day: { name: '白天 · 满潮营业', morning: '上午 · 潮水渐涨', dur: 150 },
  ebb: { name: '傍晚 · 退潮赶海', dur: 75, springDur: 105 },
  night: { name: '夜晚', dur: 45 },
};

export const RESTAURANT = {
  spawnInterval: 13,
  // The first days are for finding one's feet: guests come further apart (the interval is multiplied
  // by this, by day), and the hall fills up to its everyday pace over the first week.
  earlyPace: { 2: 1.6, 3: 1.45, 4: 1.3, 5: 1.15 },
  // Word of a bare larder gets round: how fast the next guest is on the way when the kitchen has
  // nothing, one or two helpings to spare beyond what is already ordered (everyday pace from three).
  leanPace: [0.4, 0.6, 0.8],
  // Guests lean towards what the kitchen has plenty of: how likely a dish is to be picked with one,
  // two, three or more helpings to spare, and (shortDish) with none.
  orderBySpare: [0.55, 0.8, 1],
  shortDish: 0.12,
  firstSpawn: 4,
  patience: 55,
  bigPatience: 95,
  eatTime: 4,
  atmosSpawnBonus: 0.03,
  atmosTipBonus: 0.03,
  atmosCap: 20,
  specialChance: 0.4,
  // How keen guests are on a dish made of something new, by the number of days since its last
  // ingredient was first found (the day of the find, the day after, the one after that); 1 from then on.
  // The larder of a new ingredient is thin at first.
  newDishEase: [0.3, 0.3, 0.55],
  // While a dish is still new, it is next to never ordered when the kitchen could not make it right now.
  newDishShort: 0.05,
};

// How keen guests are on a dish today. Nobody asks for one before every ingredient in it has been in the
// keeper's bag at least once (`found`: the day of each first find); the first tier is known from the start.
export function demand(st, id) {
  const r = RECIPES[id];
  if (!r) return 0;
  if (r.lv <= 1) return 1;
  let since = -Infinity;
  for (const k in r.need) {
    if (ITEMS[k].lv <= 1) continue;
    const day = st.found[k];
    if (day === undefined) return 0;
    since = Math.max(since, day);
  }
  const ease = RESTAURANT.newDishEase[Math.max(0, st.day - since)];
  return ease === undefined ? 1 : ease;
}

export const NIGHT = {
  raidDuration: 55,
  hitCooldown: 0.42,
  radius: 2.5,
  bellRadius: 3.4,
  fleeSpeed: 2.3,
  grabTime: 2.6,
  // Shrimp soldiers are quick and brittle; a crab general shrugs off the first blows and goes for the furniture.
  kinds: {
    shrimp: { name: '虾兵', hp: 2, speed: 1.75, coins: [2, 5], furniture: 0.5 },
    crab: { name: '蟹将', hp: 4, speed: 1.2, coins: [5, 9], furniture: 0.85 },
  },
};
export const RAIDERS = '虾兵蟹将';

// The merchant keeps a calendar; the spring tide does not (see GOAL, and `spring` in the save).
export const isMerchantDay = (day) => day % 3 === 0;
