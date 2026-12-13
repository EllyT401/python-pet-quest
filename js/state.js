// Progress saved on this device (localStorage): XP, streak, coins, pet, completed lessons.
import { stageFor } from './pet.js';

const KEY = 'pypet-quest-v1';

export const SHOP = [
  // colours
  { id: 'color:classic', type: 'color', value: 'classic', name: 'Classic', cost: 0, swatch: 'linear-gradient(135deg,#4ade80,#60a5fa,#fb7185,#facc15)' },
  { id: 'color:pink', type: 'color', value: 'pink', name: 'Bubblegum', cost: 30, swatch: '#f472b6' },
  { id: 'color:mint', type: 'color', value: 'mint', name: 'Mint', cost: 30, swatch: '#34d399' },
  { id: 'color:sky', type: 'color', value: 'sky', name: 'Sky', cost: 30, swatch: '#38bdf8' },
  { id: 'color:purple', type: 'color', value: 'purple', name: 'Grape', cost: 40, swatch: '#a78bfa' },
  { id: 'color:gold', type: 'color', value: 'gold', name: 'Gold', cost: 60, swatch: '#fbbf24' },
  { id: 'color:midnight', type: 'color', value: 'midnight', name: 'Midnight', cost: 60, swatch: '#475569' },
  { id: 'color:rainbow', type: 'color', value: 'rainbow', name: 'Rainbow', cost: 150, swatch: 'linear-gradient(135deg,#f87171,#fbbf24,#4ade80,#60a5fa,#c084fc)' },
  // hats
  { id: 'hat:none', type: 'hat', value: null, name: 'No hat', cost: 0, icon: '🚫' },
  { id: 'hat:bow', type: 'hat', value: '🎀', name: 'Bow', cost: 20, icon: '🎀' },
  { id: 'hat:flower', type: 'hat', value: '🌸', name: 'Flower', cost: 20, icon: '🌸' },
  { id: 'hat:cap', type: 'hat', value: '🧢', name: 'Cap', cost: 35, icon: '🧢' },
  { id: 'hat:party', type: 'hat', value: '🥳', name: 'Party face', cost: 35, icon: '🥳' },
  { id: 'hat:headphones', type: 'hat', value: '🎧', name: 'Headphones', cost: 45, icon: '🎧' },
  { id: 'hat:tophat', type: 'hat', value: '🎩', name: 'Top hat', cost: 60, icon: '🎩' },
  { id: 'hat:grad', type: 'hat', value: '🎓', name: 'Graduate', cost: 80, icon: '🎓' },
  { id: 'hat:crown', type: 'hat', value: '👑', name: 'Crown', cost: 120, icon: '👑' },
  // rooms
  { id: 'room:meadow', type: 'room', value: 'meadow', name: 'Meadow', cost: 0, icon: '🌼' },
  { id: 'room:beach', type: 'room', value: 'beach', name: 'Beach', cost: 40, icon: '🏖️' },
  { id: 'room:bedroom', type: 'room', value: 'bedroom', name: 'Cosy room', cost: 40, icon: '🛏️' },
  { id: 'room:forest', type: 'room', value: 'forest', name: 'Forest', cost: 60, icon: '🌲' },
  { id: 'room:city', type: 'room', value: 'city', name: 'City lights', cost: 80, icon: '🌃' },
  { id: 'room:space', type: 'room', value: 'space', name: 'Outer space', cost: 120, icon: '🚀' },
];

export const DAILY_GOALS = [20, 40, 60];

const fresh = () => ({
  version: 1,
  pet: null, // { species, name, color, hat, room }
  hatched: false,
  xp: 0,
  coins: 0,
  completed: {}, // lessonId -> { stars, times, last }
  streak: { count: 0, best: 0, last: null },
  activeDays: [],
  today: { date: null, xp: 0 },
  dailyGoal: 40,
  owned: ['color:classic', 'hat:none', 'room:meadow'],
  review: {}, // stepKey -> { box, due, seen, wrong }
  projects: {}, // projectId -> { stars, times, last }
  sound: true,
  createdAt: Date.now(),
});

let state = load();
const subs = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...fresh(), ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return fresh();
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or private mode */ }
  subs.forEach(fn => fn(state));
}

export const getState = () => state;
export function subscribe(fn) { subs.add(fn); return () => subs.delete(fn); }

export function resetAll() {
  state = fresh();
  save();
}

// ----- dates -----
export function dayKey(d = new Date()) {
  const z = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export function addDays(key, n) {
  const d = new Date(key + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
function daysBetween(a, b) {
  const pa = new Date(a + 'T00:00:00');
  const pb = new Date(b + 'T00:00:00');
  return Math.round((pb - pa) / 86400000);
}
export function daysSinceActive() {
  if (!state.streak.last) return null;
  return daysBetween(state.streak.last, dayKey());
}

// Streak shown on screen: drops to 0 if a day was missed.
export function currentStreak() {
  const d = daysSinceActive();
  if (d === null || d > 1) return 0;
  return state.streak.count;
}

export function todayXP() {
  return state.today.date === dayKey() ? state.today.xp : 0;
}

// ----- level -----
export function levelInfo(xp = state.xp) {
  // Each level needs a bit more XP than the last: 100, 120, 140, ...
  let level = 1;
  let need = 100;
  let rest = xp;
  while (rest >= need) { rest -= need; level++; need += 20; }
  return { level, into: rest, need };
}

// ----- mood -----
export function petMood() {
  const d = daysSinceActive();
  if (d === null) return 'ok';
  if (d === 0) return todayXP() >= state.dailyGoal ? 'happy' : 'ok';
  if (d === 1) return 'ok';
  if (d === 2) return 'sleepy';
  return 'sad';
}

export function moodMessage(name) {
  const d = daysSinceActive();
  const n = name || 'Your pet';
  if (!state.hatched) return 'Your egg is wobbling… finish a lesson to hatch it!';
  if (d === 0 && todayXP() >= state.dailyGoal) return `${n} is over the moon. Daily goal smashed! 🎉`;
  if (d === 0) return `${n} is happy you're here. Keep going to hit today's goal!`;
  if (d === 1) return `${n} missed you! Do a lesson today to keep your streak alive. 🔥`;
  if (d === 2) return `${n} is getting sleepy… a quick lesson would perk them up.`;
  return `${n} is a bit sad. A 2-minute practice would cheer them right up!`;
}

// ----- earning -----
// Records activity for today (streak + daily XP). Returns info about what changed.
export function addXP(amount) {
  const before = { level: levelInfo().level, stage: stageFor(state.xp, state.hatched).id };
  const today = dayKey();
  if (state.today.date !== today) state.today = { date: today, xp: 0 };
  const wasGoalMet = state.today.xp >= state.dailyGoal;
  state.today.xp += amount;
  state.xp += amount;

  let streakUp = false;
  if (state.streak.last !== today) {
    const gap = state.streak.last ? daysBetween(state.streak.last, today) : null;
    state.streak.count = gap === 1 ? state.streak.count + 1 : 1;
    state.streak.last = today;
    state.streak.best = Math.max(state.streak.best, state.streak.count);
    streakUp = true;
    if (!state.activeDays.includes(today)) state.activeDays.push(today);
    if (state.activeDays.length > 400) state.activeDays = state.activeDays.slice(-400);
  }
  const after = { level: levelInfo().level, stage: stageFor(state.xp, state.hatched).id };
  save();
  return {
    streakUp,
    levelUp: after.level > before.level,
    level: after.level,
    evolved: after.stage !== before.stage && before.stage !== 'egg',
    stage: after.stage,
    goalJustMet: !wasGoalMet && state.today.xp >= state.dailyGoal,
  };
}

// ----- smart review (spaced repetition) -----
// Each quiz question sits in a "box". Right answers move it up a box and push
// the next review further away; a wrong answer sends it back to box 0 (tomorrow).
const INTERVALS = [1, 2, 4, 8, 16, 32];

export function recordReview(key, correct) {
  const r = state.review[key] || { box: 0, seen: 0, wrong: 0 };
  r.seen++;
  if (correct) r.box = Math.min(r.box + 1, INTERVALS.length - 1);
  else { r.box = 0; r.wrong++; }
  r.due = addDays(dayKey(), INTERVALS[r.box]);
  state.review[key] = r;
}

// Adds questions that aren't in the deck yet, spread over the next few days.
export function seedReview(keys) {
  let n = 0;
  for (const k of keys) {
    if (state.review[k]) continue;
    state.review[k] = { box: 1, seen: 0, wrong: 0, due: addDays(dayKey(), 1 + (n++ % 4)) };
  }
  if (n) save();
}

export function dueReviewKeys() {
  const today = dayKey();
  return Object.entries(state.review)
    .filter(([, r]) => r.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].box - b[1].box))
    .map(([k]) => k);
}

// Questions you find hardest, for topping up a practice round.
export function weakReviewKeys() {
  return Object.entries(state.review)
    .filter(([, r]) => r.wrong > 0 || r.box <= 1)
    .sort((a, b) => a[1].box - b[1].box || b[1].wrong - a[1].wrong)
    .map(([k]) => k);
}

export function completeProject(id, stars) {
  const prev = state.projects[id];
  state.projects[id] = { stars: Math.max(stars, prev ? prev.stars : 0), times: (prev ? prev.times : 0) + 1, last: dayKey() };
  save();
  return { first: !prev };
}

export function addCoins(n) { state.coins += n; save(); }

export function completeLesson(lessonId, stars) {
  const prev = state.completed[lessonId];
  const first = !prev;
  state.completed[lessonId] = {
    stars: Math.max(stars, prev ? prev.stars : 0),
    times: (prev ? prev.times : 0) + 1,
    last: dayKey(),
  };
  let hatchedNow = false;
  if (!state.hatched) { state.hatched = true; hatchedNow = true; }
  save();
  return { first, hatchedNow };
}

// ----- pet & shop -----
export function setPet(pet) { state.pet = { color: 'classic', hat: null, room: 'meadow', ...pet }; save(); }
export function updatePet(patch) { state.pet = { ...state.pet, ...patch }; save(); }
export const owns = id => state.owned.includes(id);
export function buy(item) {
  if (owns(item.id) || state.coins < item.cost) return false;
  state.coins -= item.cost;
  state.owned.push(item.id);
  save();
  return true;
}
export function equip(item) {
  if (!owns(item.id)) return;
  updatePet({ [item.type]: item.value });
}
export function setSetting(k, v) { state[k] = v; save(); }

export function exportData() { return JSON.stringify(state); }
export function importData(text) {
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || !('xp' in data)) throw new Error('Not a PyPet Quest backup');
  state = { ...fresh(), ...data };
  save();
}
