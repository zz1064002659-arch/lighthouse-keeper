import { ITEMS } from './data.js';

const SAVE_KEY = 'lighthouse-keeper-save-v2';

export function newState() {
  return {
    day: 1,
    phase: 'day',
    tut: 'letter',
    coins: 0,
    favor: 0,
    favorYesterday: 0,
    oil: 0,
    lhLevel: 1,
    deckLevel: 1,
    trees: {},
    items: {},
    dishes: {},
    furniture: {},
    treasures: {},
    tokens: {},
    tools: { robot: false, chef: false, pot: false, net: false, bell: false },
    robotLv: 1,
    chefLv: 1,
    // Today is a spring tide. Decided overnight: day 2 always is, after that only once `goal` has been met.
    spring: false,
    // What the island must show before the next spring tide brings a big yokai: { favor, atmos, due }.
    // Null until the first one has been served; `due` latches the moment both figures are reached.
    goal: null,
    bigServed: 0,
    // The day each thing first came into the bag. Guests only ask for a dish once every one of its
    // ingredients has been found, and go easy on it for the first days after (see `demand` in data.js).
    found: {},
    // The lighthouse level of the last evening ebb: the first ebb under a brighter lamp leaves a
    // starter stock of the new ingredients (see Tide.spawnEbb).
    stockLv: 1,
    buildings: [],
    gifts: [],
    stolen: [],
    flags: {
      stash: false, repaired: false, restaurant: false, favorTold: false,
      metWhale: false, metMerchant: false, tutorialDone: false, finished: false,
    },
    stats: { served: 0, favor: 0 },
    log: { favor: 0, served: 0, lost: [] },
  };
}

const triple = () => [0, 0, 0];

export function itemCount(st, id) {
  const a = st.items[id];
  return a ? a[0] + a[1] + a[2] : 0;
}

export function addItem(st, id, q = 0, n = 1) {
  (st.items[id] ||= triple())[q] += n;
  if (st.found && st.found[id] === undefined) st.found[id] = st.day;
}

export function takeItem(st, id, n, prefer = 'high') {
  if (itemCount(st, id) < n) return null;
  const a = st.items[id];
  const order = prefer === 'high' ? [2, 1, 0] : [0, 1, 2];
  const taken = [];
  for (const q of order) {
    while (a[q] > 0 && taken.length < n) {
      a[q]--;
      taken.push(q);
    }
  }
  return taken;
}

export function dishCount(st, id) {
  const a = st.dishes[id];
  return a ? a[0] + a[1] + a[2] : 0;
}

export function addDish(st, id, q) {
  (st.dishes[id] ||= triple())[q] += 1;
}

export function takeDish(st, id) {
  const a = st.dishes[id];
  if (!a) return null;
  for (const q of [2, 1, 0]) {
    if (a[q] > 0) {
      a[q]--;
      return q;
    }
  }
  return null;
}

export function canAfford(st, cost) {
  for (const k in cost) {
    if (k === 'coins') {
      if (st.coins < cost.coins) return false;
    } else if (k === 'token') {
      if (!st.tokens[cost.token]) return false;
    } else if (itemCount(st, k) < cost[k]) return false;
  }
  return true;
}

export function pay(st, cost) {
  if (!canAfford(st, cost)) return false;
  for (const k in cost) {
    if (k === 'coins') st.coins -= cost.coins;
    else if (k === 'token') st.tokens[cost.token]--;
    else takeItem(st, k, cost[k], 'low');
  }
  return true;
}

export function save(st) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(st));
  } catch (e) {
    /* storage may be unavailable */
  }
}

export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const st = JSON.parse(raw);
    // Saves from before the tide followed the goal: keep the day they were on as it was.
    if (st.spring === undefined) st.spring = st.day % 3 === 2;
    if (st.stockLv === undefined) st.stockLv = st.lhLevel || 1;
    // Saves from before finds were dated: whatever guests were already asking for, or is in the bag, is old news.
    if (!st.found) {
      st.found = {};
      for (const id in ITEMS) if (ITEMS[id].lv <= (st.menuLv || 1) || itemCount(st, id) > 0) st.found[id] = -99;
    }
    const base = newState();
    return { ...base, ...st, flags: { ...base.flags, ...st.flags }, tools: { ...base.tools, ...st.tools } };
  } catch (e) {
    return null;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (e) {
    /* ignore */
  }
}
