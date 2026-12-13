// Draws the pet as SVG and plays its action animations.

export const SPECIES = {
  snake: { label: 'Noodle the snake', short: 'Snake', defaultName: 'Noodle', blurb: 'Curious and wiggly. Loves Python (obviously).' },
  blob: { label: 'Gloop the blob', short: 'Blob', defaultName: 'Gloop', blurb: 'Squishy, bouncy and always cheerful.' },
  dragon: { label: 'Ember the dragon', short: 'Dragon', defaultName: 'Ember', blurb: 'Tiny now, mighty later. Grows wings!' },
  bird: { label: 'Pip the bird', short: 'Bird', defaultName: 'Pip', blurb: 'Chirpy, clever and a little bit fancy.' },
};

const BASE = {
  snake: { body: '#4ade80', belly: '#dcfce7', dark: '#16a34a' },
  blob: { body: '#60a5fa', belly: '#dbeafe', dark: '#2563eb' },
  dragon: { body: '#fb7185', belly: '#ffe4e6', dark: '#e11d48' },
  bird: { body: '#facc15', belly: '#fef9c3', dark: '#ca8a04' },
};

export const PALETTES = {
  classic: null,
  pink: { body: '#f472b6', belly: '#fce7f3', dark: '#db2777' },
  mint: { body: '#34d399', belly: '#d1fae5', dark: '#059669' },
  sky: { body: '#38bdf8', belly: '#e0f2fe', dark: '#0284c7' },
  purple: { body: '#a78bfa', belly: '#ede9fe', dark: '#7c3aed' },
  gold: { body: '#fbbf24', belly: '#fef3c7', dark: '#d97706' },
  midnight: { body: '#64748b', belly: '#e2e8f0', dark: '#1e293b' },
  rainbow: { body: 'url(#rainbow)', belly: '#ffffff', dark: '#7c3aed' },
  ocean: { body: '#06b6d4', belly: '#cffafe', dark: '#0e7490' },
  forest: { body: '#65a30d', belly: '#ecfccb', dark: '#3f6212' },
  sunset: { body: 'url(#sunset)', belly: '#fff7ed', dark: '#c2410c' },
  lava: { body: 'url(#lava)', belly: '#fef3c7', dark: '#991b1b' },
  galaxy: { body: 'url(#galaxy)', belly: '#e9d5ff', dark: '#312e81' },
  candy: { body: 'url(#candy)', belly: '#ffffff', dark: '#be123c' },
  legendgold: { body: 'url(#legendgold)', belly: '#fffbeb', dark: '#a16207' },
};

// XP needed for each growth stage
export const STAGES = [
  { id: 'egg', name: 'Egg', xp: 0, scale: 1 },
  { id: 'baby', name: 'Baby', xp: 1, scale: 0.62 },
  { id: 'child', name: 'Kid', xp: 300, scale: 0.76 },
  { id: 'teen', name: 'Teen', xp: 1000, scale: 0.9 },
  { id: 'adult', name: 'Grown-up', xp: 2200, scale: 1 },
  { id: 'legend', name: 'Legend', xp: 4500, scale: 1 },
];

export function stageFor(xp, hatched) {
  if (!hatched) return STAGES[0];
  let s = STAGES[1];
  for (const st of STAGES.slice(1)) if (xp >= st.xp) s = st;
  return s;
}

export function nextStage(xp, hatched) {
  const cur = stageFor(xp, hatched);
  const i = STAGES.indexOf(cur);
  return STAGES[i + 1] || null;
}

const RAINBOW_DEF = `<defs><linearGradient id="rainbow" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#f87171"/><stop offset=".25" stop-color="#fbbf24"/>
  <stop offset=".5" stop-color="#4ade80"/><stop offset=".75" stop-color="#60a5fa"/>
  <stop offset="1" stop-color="#c084fc"/></linearGradient>
  <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f472b6"/><stop offset=".55" stop-color="#fb923c"/><stop offset="1" stop-color="#facc15"/></linearGradient>
  <linearGradient id="lava" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset=".5" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient>
  <radialGradient id="galaxy" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#a78bfa"/><stop offset=".5" stop-color="#6d28d9"/><stop offset="1" stop-color="#1e1b4b"/></radialGradient>
  <pattern id="candy" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="22" height="22" fill="#fff1f2"/><rect width="11" height="22" fill="#f43f5e"/></pattern>
  <linearGradient id="legendgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset=".45" stop-color="#facc15"/><stop offset=".7" stop-color="#fef9c3"/><stop offset="1" stop-color="#d97706"/></linearGradient>
  <radialGradient id="aura" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#fde047" stop-opacity=".75"/><stop offset=".6" stop-color="#facc15" stop-opacity=".25"/><stop offset="1" stop-color="#facc15" stop-opacity="0"/></radialGradient></defs>`;

function eyes(x1, x2, y, mood, r = 7) {
  const one = (x) => {
    if (mood === 'sleep' || mood === 'sleepy') {
      return `<path d="M${x - r} ${y} q${r} ${r * 0.8} ${r * 2} 0" fill="none" stroke="#2b2350" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    if (mood === 'happy') {
      return `<path d="M${x - r} ${y + 2} q${r} ${-r * 1.6} ${r * 2} 0" fill="none" stroke="#2b2350" stroke-width="4" stroke-linecap="round"/>`;
    }
    const brow = mood === 'sad'
      ? `<path d="M${x - r} ${y - r - 6} l${r * 2} ${x < 100 ? 4 : -4}" stroke="#2b2350" stroke-width="3" stroke-linecap="round" transform="scale(${x < 100 ? 1 : 1})"/>`
      : '';
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2350"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/>${brow}`;
  };
  return one(x1) + one(x2);
}

function mouth(x, y, mood, w = 10) {
  if (mood === 'happy') return `<path d="M${x - w} ${y} q${w} ${w * 1.2} ${w * 2} 0 z" fill="#9f1239"/><path d="M${x - w * 0.5} ${y + w * 0.55} q${w * 0.5} ${w * 0.4} ${w} 0" fill="#fb7185"/>`;
  if (mood === 'sad') return `<path d="M${x - w * 0.7} ${y + 5} q${w * 0.7} ${-w * 0.8} ${w * 1.4} 0" fill="none" stroke="#2b2350" stroke-width="3" stroke-linecap="round"/>`;
  if (mood === 'sleep' || mood === 'sleepy') return `<ellipse cx="${x}" cy="${y + 2}" rx="${w * 0.35}" ry="${w * 0.3}" fill="#2b2350"/>`;
  return `<path d="M${x - w * 0.7} ${y} q${w * 0.7} ${w * 0.8} ${w * 1.4} 0" fill="none" stroke="#2b2350" stroke-width="3" stroke-linecap="round"/>`;
}

const cheeks = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="8" ry="5" fill="#fb7185" opacity=".45"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="5" fill="#fb7185" opacity=".45"/>`;

function drawBlob(p, stage, mood) {
  const big = stage === 'teen' || stage === 'adult';
  let s = '';
  if (big) s += `<path d="M100 64 Q96 44 104 32" stroke="${p.dark}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="105" cy="30" r="7" fill="${p.dark}"/>`;
  if (stage === 'adult') s += `<path d="M78 72 Q66 52 72 40" stroke="${p.dark}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="72" cy="38" r="6" fill="#facc15"/>`;
  s += `<path d="M38 172 C34 110 62 62 100 62 C138 62 166 110 162 172 Q150 182 135 174 Q118 184 100 175 Q82 184 65 174 Q50 182 38 172 Z" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="148" rx="36" ry="22" fill="${p.belly}" opacity=".55"/>`;
  s += `<ellipse cx="72" cy="92" rx="12" ry="18" fill="#fff" opacity=".45" transform="rotate(25 72 92)"/>`;
  s += eyes(82, 118, 112, mood, 8) + cheeks(66, 134, 128) + mouth(100, 130, mood, 11);
  return { svg: s, hatY: 64 };
}

function drawSnake(p, stage, mood) {
  const coils = { baby: 1, child: 2, teen: 2, adult: 3 }[stage];
  const pattern = stage === 'teen' || stage === 'adult';
  let s = '';
  let y = 166;
  let rx = 62;
  for (let i = 0; i < coils; i++) {
    s += `<ellipse cx="100" cy="${y}" rx="${rx}" ry="18" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
    s += `<ellipse cx="100" cy="${y + 5}" rx="${rx - 14}" ry="8" fill="${p.belly}" opacity=".6"/>`;
    if (pattern) s += [-0.6, -0.2, 0.2, 0.6].map(f => `<circle cx="${100 + f * rx}" cy="${y - 6}" r="4" fill="${p.dark}" opacity=".7"/>`).join('');
    y -= 22; rx -= 10;
  }
  const hy = y - 22;
  s += `<path d="M86 ${y + 14} Q84 ${hy + 20} 92 ${hy + 10} L108 ${hy + 10} Q116 ${hy + 20} 114 ${y + 14} Z" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="${hy}" rx="36" ry="30" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="86" cy="${hy - 14}" rx="9" ry="6" fill="#fff" opacity=".4"/>`;
  if (mood === 'happy' || mood === 'ok') s += `<path d="M100 ${hy + 22} l0 12 l-5 6 M100 ${hy + 34} l5 6" stroke="#e11d48" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s += eyes(86, 114, hy - 4, mood, 7) + cheeks(74, 126, hy + 10) + mouth(100, hy + 12, mood, 9);
  return { svg: s, hatY: hy - 28 };
}

function drawDragon(p, stage, mood) {
  const wing = { baby: 0, child: 0.55, teen: 0.75, adult: 0.92 }[stage];
  let s = '';
  // tail
  s += `<path d="M135 160 Q175 160 172 128" stroke="${p.body}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M164 124 L172 108 L182 126 Z" fill="${p.dark}"/>`;
  if (wing) {
    const w = (dir) => `<path d="M${100 + dir * 30} 120 Q${100 + dir * (30 + 50 * wing)} ${110 - 55 * wing} ${100 + dir * (30 + 62 * wing)} ${118 - 20 * wing} Q${100 + dir * (30 + 40 * wing)} ${124} ${100 + dir * (30 + 44 * wing)} ${142} Q${100 + dir * 40} 136 ${100 + dir * 30} 140 Z" fill="${p.dark}" opacity=".85" stroke="${p.dark}" stroke-width="2"/>`;
    s += w(-1) + w(1);
  }
  s += `<ellipse cx="100" cy="142" rx="44" ry="38" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="150" rx="27" ry="26" fill="${p.belly}"/>`;
  s += `<path d="M88 136 h24 M86 148 h28 M88 160 h24" stroke="${p.body}" stroke-width="2" opacity=".5"/>`;
  s += `<ellipse cx="78" cy="178" rx="13" ry="7" fill="${p.dark}"/><ellipse cx="122" cy="178" rx="13" ry="7" fill="${p.dark}"/>`;
  if (stage !== 'baby') s += `<path d="M76 66 L70 42 L88 60 Z M124 66 L130 42 L112 60 Z" fill="#fde68a" stroke="#d97706" stroke-width="2"/>`;
  if (stage === 'adult') s += `<path d="M100 52 l-6 -10 l6 3 l6 -3 z" fill="${p.dark}"/>`;
  s += `<circle cx="100" cy="86" r="34" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="100" rx="20" ry="13" fill="${p.belly}"/><circle cx="93" cy="98" r="2.2" fill="${p.dark}"/><circle cx="107" cy="98" r="2.2" fill="${p.dark}"/>`;
  s += `<ellipse cx="86" cy="70" rx="8" ry="5" fill="#fff" opacity=".4"/>`;
  s += eyes(85, 115, 80, mood, 7) + cheeks(72, 128, 94) + mouth(100, 106, mood, 7);
  return { svg: s, hatY: 54 };
}

function drawBird(p, stage, mood) {
  let s = '';
  if (stage === 'adult') s += `<path d="M130 150 L170 140 L162 156 L176 162 L136 166 Z" fill="${p.dark}"/>`;
  s += `<path d="M85 176 l-4 8 M85 176 l4 8 M115 176 l-4 8 M115 176 l4 8" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>`;
  if (stage === 'teen' || stage === 'adult') s += `<path d="M100 82 Q92 58 84 56 Q98 60 100 74 Q100 54 108 48 Q104 62 104 76 Q114 60 124 60 Q110 70 106 84 Z" fill="${p.dark}"/>`;
  s += `<circle cx="100" cy="128" r="50" fill="${p.body}" stroke="${p.dark}" stroke-width="3"/>`;
  s += `<ellipse cx="100" cy="146" rx="30" ry="28" fill="${p.belly}"/>`;
  s += `<ellipse cx="52" cy="134" rx="12" ry="24" fill="${p.dark}" transform="rotate(18 52 134)" class="wing-l"/><ellipse cx="148" cy="134" rx="12" ry="24" fill="${p.dark}" transform="rotate(-18 148 134)" class="wing-r"/>`;
  s += `<ellipse cx="80" cy="100" rx="10" ry="6" fill="#fff" opacity=".45"/>`;
  s += eyes(84, 116, 114, mood, 7) + cheeks(70, 130, 128);
  s += `<path d="M90 124 L110 124 L100 ${mood === 'happy' ? 140 : 136} Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>`;
  return { svg: s, hatY: 80 };
}

function drawEgg(species, p) {
  return `<ellipse cx="100" cy="128" rx="46" ry="56" fill="#fffbeb" stroke="#e7d7b8" stroke-width="3"/>
    <circle cx="82" cy="110" r="9" fill="${p.body}" opacity=".8"/><circle cx="116" cy="138" r="12" fill="${p.body}" opacity=".8"/>
    <circle cx="94" cy="158" r="7" fill="${p.body}" opacity=".8"/><circle cx="118" cy="98" r="5" fill="${p.body}" opacity=".8"/>
    <ellipse cx="80" cy="94" rx="9" ry="14" fill="#fff" opacity=".8" transform="rotate(20 80 94)"/>`;
}

const DRAW = { blob: drawBlob, snake: drawSnake, dragon: drawDragon, bird: drawBird };

// Returns an SVG string for the pet.
export function petSVG({ species = 'blob', color = 'classic', hat = null, stage = 'baby', mood = 'ok' } = {}) {
  const p = PALETTES[color] || BASE[species];
  const st = STAGES.find(s => s.id === stage) || STAGES[1];
  let inner;
  if (stage === 'egg') {
    inner = `<g class="pet-body">${drawEgg(species, p)}</g>`;
  } else {
    // A Legend is a grown-up with a golden glow and sparkles.
    const legend = stage === 'legend';
    const { svg, hatY } = DRAW[species](p, legend ? 'adult' : stage, mood);
    const hatSvg = hat ? `<text x="100" y="${hatY + 8}" text-anchor="middle" font-size="46" class="pet-hat">${hat}</text>` : '';
    const aura = legend ? '<ellipse cx="100" cy="118" rx="96" ry="84" fill="url(#aura)" class="legend-aura"/>' : '';
    const sparks = legend ? [[28, 60, 9], [172, 74, 7], [40, 150, 6], [166, 140, 8], [100, 18, 6]].map(([x, y, r], k) =>
      `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z" fill="#facc15" class="legend-spark ls${k}"/>`).join('') : '';
    inner = `${aura}<g class="pet-body" transform="translate(100 186) scale(${st.scale}) translate(-100 -186)">${svg}${hatSvg}</g>${sparks}`;
  }
  return `<svg viewBox="0 0 200 200" class="pet-svg" aria-hidden="true">${RAINBOW_DEF}
    <ellipse cx="100" cy="188" rx="${stage === 'egg' ? 42 : 58 * st.scale}" ry="7" fill="#000" opacity=".12" class="pet-shadow"/>${inner}</svg>`;
}

const FOOD_EMOJI = { apple: '🍎', carrot: '🥕', banana: '🍌', pizza: '🍕', cake: '🍰', cookie: '🍪', fish: '🐟', berries: '🫐', berry: '🫐', cheese: '🧀', bread: '🍞', icecream: '🍦', 'ice cream': '🍦', sushi: '🍣', taco: '🌮', burger: '🍔', watermelon: '🍉', strawberry: '🍓', grapes: '🍇', egg: '🥚', seeds: '🌻', worm: '🪱', mango: '🥭', pear: '🍐', orange: '🍊', lemon: '🍋', cherry: '🍒', donut: '🍩', toast: '🍞', salad: '🥗', soup: '🍲', popcorn: '🍿', chocolate: '🍫', candy: '🍬', pie: '🥧', noodles: '🍜', rice: '🍚', corn: '🌽', broccoli: '🥦', peas: '🫛' };
const TOY_EMOJI = { ball: '⚽', frisbee: '🥏', kite: '🪁', yoyo: '🪀', blocks: '🧱', teddy: '🧸', drum: '🥁', guitar: '🎸', balloon: '🎈', duck: '🦆', puzzle: '🧩', robot: '🤖', bubbles: '🫧', game: '🎮', tennis: '🎾', basketball: '🏀', football: '🏈' };

const ITEM_EMOJI = { ...TOY_EMOJI, stick: '🦴', bone: '🦴', newspaper: '📰', paper: '📰', slipper: '🥿', shoe: '👟', sock: '🧦', key: '🔑', keys: '🔑', hat: '🧢', book: '📕', letter: '✉️', mail: '✉️', email: '📧', coffee: '☕', phone: '📱', pen: '🖊️', apple: '🍎', star: '⭐', gem: '💎', coin: '🪙', flower: '🌸', leaf: '🍃', shell: '🐚', report: '📄', file: '📄' };
const BUILD_EMOJI = { tower: '🗼', bridge: '🌉', castle: '🏰', house: '🏠', home: '🏠', rocket: '🚀', boat: '⛵', car: '🚗', robot: '🤖', snowman: '⛄', tent: '⛺', wall: '🧱', fort: '🏯', igloo: '🛖', school: '🏫', office: '🏢', shop: '🏪', stadium: '🏟️', temple: '🛕' };
const PAINT = { red: '#ef4444', orange: '#f97316', yellow: '#facc15', green: '#22c55e', blue: '#3b82f6', purple: '#a855f7', pink: '#ec4899', black: '#1f2937', white: '#f8fafc', brown: '#92400e', grey: '#9ca3af', gray: '#9ca3af', gold: '#eab308', teal: '#14b8a6', navy: '#1e3a8a', silver: '#cbd5e1' };

export function itemEmoji(name) {
  const k = String(name || '').toLowerCase().trim();
  return ITEM_EMOJI[k] || ITEM_EMOJI[k.replace(/s$/, '')] || FOOD_EMOJI[k] || '🎁';
}
export function buildEmoji(name) {
  const k = String(name || '').toLowerCase().trim();
  return BUILD_EMOJI[k] || BUILD_EMOJI[k.replace(/s$/, '')] || '🧱';
}
export function paintColour(name) {
  const k = String(name || '').toLowerCase().trim();
  if (PAINT[k]) return PAINT[k];
  if (/^#[0-9a-f]{3,8}$/i.test(k)) return k;
  return 'linear-gradient(135deg,#f87171,#fbbf24,#4ade80,#60a5fa,#c084fc)';
}

export function foodEmoji(name) {
  const k = String(name || '').toLowerCase().trim();
  return FOOD_EMOJI[k] || FOOD_EMOJI[k.replace(/s$/, '')] || '🍽️';
}
export function toyEmoji(name) {
  const k = String(name || '').toLowerCase().trim();
  return TOY_EMOJI[k] || TOY_EMOJI[k.replace(/s$/, '')] || '🎁';
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// A stage element (div.pet-stage) that can render the pet and play actions on it.
export class PetStage {
  constructor(el, getLook) {
    this.el = el;
    this.getLook = getLook;
    this.token = 0;
    el.classList.add('pet-stage');
    el.innerHTML = '<div class="pet-wrap idle"></div><div class="pet-fx"></div><div class="pet-bubble" hidden></div>';
    this.wrap = el.querySelector('.pet-wrap');
    this.fx = el.querySelector('.pet-fx');
    this.bubble = el.querySelector('.pet-bubble');
    this.render();
  }

  render(moodOverride) {
    const look = this.getLook();
    this.wrap.innerHTML = petSVG({ ...look, mood: moodOverride || look.mood });
  }

  stop() {
    this.token++;
    this.bubble.hidden = true;
    this.fx.innerHTML = '';
    this.wrap.className = 'pet-wrap idle';
    this.render();
  }

  async play(actions = []) {
    this.stop();
    const my = this.token;
    const list = actions.slice(0, 40);
    for (const act of list) {
      if (my !== this.token) return;
      await this.doAction(act);
      await wait(120);
    }
    if (my !== this.token) return;
    this.render();
    this.wrap.className = 'pet-wrap idle';
    if (list.length) setTimeout(() => { if (my === this.token) this.bubble.hidden = true; }, 1600);
  }

  async celebrate() {
    await this.doAction({ a: 'jump' });
    await this.doAction({ a: 'spin' });
  }

  async doAction(act) {
    const a = act.a;
    const anim = (cls, ms) => {
      this.wrap.className = 'pet-wrap ' + cls;
      return wait(ms);
    };
    this.bubble.hidden = true;
    if (a === 'say') {
      this.render('happy');
      this.bubble.textContent = act.text;
      this.bubble.hidden = false;
      await anim('talk', 1100);
    } else if (a === 'eat') {
      this.fxItem(foodEmoji(act.food), 'fx-food');
      this.render('happy');
      await anim('chomp', 900);
    } else if (a === 'play') {
      this.fxItem(toyEmoji(act.toy), 'fx-toy');
      this.render('happy');
      await anim('jump', 900);
    } else if (a === 'sleep') {
      this.render('sleep');
      this.fxItem('💤', 'fx-zzz');
      await anim('snooze', 1300);
      this.render();
    } else if (a === 'jump' || a === 'spin' || a === 'dance' || a === 'wave') {
      this.render('happy');
      await anim(a, a === 'dance' ? 1000 : 700);
    } else if (a === 'wiggle' || a === 'roll' || a === 'backflip') {
      this.render('happy');
      await anim(a, a === 'roll' ? 1000 : 900);
    } else if (a === 'sing') {
      this.render('happy');
      this.bubble.textContent = '🎵 ' + act.text + ' 🎶';
      this.bubble.hidden = false;
      this.fxItem('🎵', 'fx-note');
      setTimeout(() => this.fxItem('🎶', 'fx-note fx-note2'), 350);
      await anim('sway', 1300);
    } else if (a === 'fetch') {
      this.fxItem(itemEmoji(act.item), 'fx-fetch');
      this.render('happy');
      await anim('fetchrun', 1200);
    } else if (a === 'fly') {
      this.render('happy');
      await anim('fly', 1300);
    } else if (a === 'paint') {
      const sp = document.createElement('span');
      sp.className = 'fx fx-paint';
      sp.style.background = paintColour(act.colour);
      this.fx.appendChild(sp);
      setTimeout(() => sp.remove(), 1400);
      this.fxItem('🖌️', 'fx-brush');
      this.render('happy');
      await anim('wave', 900);
    } else if (a === 'build') {
      this.fxItem(buildEmoji(act.thing), 'fx-build');
      this.render('happy');
      await anim('chomp', 1000);
    } else if (a === 'magic') {
      ['✨', '⭐', '✨', '💫'].forEach((e, k) => setTimeout(() => this.fxItem(e, `fx-spark fx-spark${k}`), k * 150));
      this.render('happy');
      await anim('spin', 1100);
    }
    this.wrap.className = 'pet-wrap';
  }

  fxItem(emoji, cls) {
    const s = document.createElement('span');
    s.className = 'fx ' + cls;
    s.textContent = emoji;
    this.fx.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}
