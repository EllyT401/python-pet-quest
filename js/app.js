// PyPet Quest: screens and navigation.
import { WORLDS, COMING_SOON } from './content/index.js';
import * as S from './state.js';
import { SPECIES, STAGES, PetStage, petSVG, stageFor, nextStage } from './pet.js';
import { playSteps, renderOutput } from './lesson.js';
import { createEditor } from './editor.js';
import { runPython, ensurePython, onPythonStatus } from './python.js';
import { esc, md } from './markup.js';
import { sfx, buzz, confetti, toast } from './fx.js';

const app = document.getElementById('app');
const ALL_LESSONS = WORLDS.flatMap(w => w.lessons.map(l => ({ ...l, world: w })));
const lessonById = id => ALL_LESSONS.find(l => l.id === id);

const ROOM_DECOR = {
  meadow: ['🌼', '🌷', '🦋', '☁️', '🌿'],
  beach: ['🌴', '🐚', '🦀', '☀️', '🌊'],
  bedroom: ['🖼️', '🪴', '🧸', '💡', '📚'],
  forest: ['🌲', '🍄', '🌳', '🐿️', '🌲'],
  city: ['🏙️', '🌙', '✨', '🏢', '⭐'],
  space: ['🪐', '⭐', '🚀', '🌙', '✨'],
};
const TAP_LINES = ['Hehe!', 'print("I love you")', 'More Python please!', 'You\'re doing great!', 'Wheee!', 'Let\'s learn!', 'Snack time?', 'Boop!', 'I believe in you!'];

let current = null; // active screen's cleanup
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });

// ---------- helpers ----------
const st = () => S.getState();
const look = () => {
  const s = st();
  const p = s.pet || { species: 'blob' };
  return { species: p.species, color: p.color, hat: p.hat, stage: stageFor(s.xp, s.hatched).id, mood: S.petMood() };
};
const petName = () => (st().pet && st().pet.name) || 'Pet';

function isUnlocked(idx) {
  return idx === 0 || !!st().completed[ALL_LESSONS[idx - 1].id] || !!st().completed[ALL_LESSONS[idx].id];
}
function nextLesson() {
  const i = ALL_LESSONS.findIndex(l => !st().completed[l.id]);
  return i === -1 ? null : ALL_LESSONS[i];
}
const starsHTML = n => [1, 2, 3].map(k => `<span class="star ${k <= n ? 'on' : ''}">★</span>`).join('');

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function mount(html, cls = '') {
  if (current) { current(); current = null; }
  document.querySelectorAll('.confetti').forEach(c => c.remove());
  app.className = cls;
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function topBar() {
  const s = st();
  const lv = S.levelInfo();
  const streak = S.currentStreak();
  const doneToday = S.daysSinceActive() === 0;
  return `<header class="topbar">
    <div class="stat streak ${doneToday ? 'lit' : ''}" title="Day streak">🔥 <b>${streak}</b></div>
    <div class="stat lvl" title="Level"><span class="lvl-badge">Lv ${lv.level}</span><span class="mini-bar"><i style="width:${(lv.into / lv.need) * 100}%"></i></span></div>
    <div class="stat coins" title="Coins">🪙 <b>${s.coins}</b></div>
  </header>`;
}

function navBar(active) {
  const items = [['home', '🏠', 'Home'], ['map', '🗺️', 'Learn'], ['pet', '🎨', 'Pet'], ['me', '📊', 'Me']];
  return `<nav class="navbar">${items.map(([id, ic, label]) =>
    `<a href="#/${id}" class="nav-item ${active === id ? 'active' : ''}"><span class="nav-ic">${ic}</span><span>${label}</span></a>`).join('')}</nav>`;
}

function roomHTML(room, extra = '') {
  const decor = (ROOM_DECOR[room] || ROOM_DECOR.meadow).map((e, k) => `<span class="decor d${k}">${e}</span>`).join('');
  return `<div class="room room-${room}">${decor}<div class="room-floor"></div>${extra}</div>`;
}

// ---------- onboarding ----------
function screenWelcome() {
  let chosen = 'snake';
  mount(`<div class="onboard">
    <div class="ob-step ob-1">
      <div class="logo-pets">${['snake', 'blob', 'dragon', 'bird'].map(sp => `<div>${petSVG({ species: sp, stage: 'baby', mood: 'happy' })}</div>`).join('')}</div>
      <h1 class="logo">PyPet Quest</h1>
      <p class="lead">Learn Python in bite-sized lessons and raise a pet that grows as you learn.</p>
      <button class="btn big start">Let's go!</button>
      <p class="small muted">No account needed. Your progress is saved on this device.</p>
    </div>
  </div>`, 'screen-onboard');

  app.querySelector('.start').onclick = () => { sfx('tap'); chooseSpecies(); };

  function chooseSpecies() {
    app.querySelector('.onboard').innerHTML = `<div class="ob-step">
      <h1>Choose your pet</h1>
      <p class="lead">They'll hatch when you finish your first lesson.</p>
      <div class="species-grid">${Object.entries(SPECIES).map(([id, sp]) => `
        <button class="species ${id === chosen ? 'selected' : ''}" data-id="${id}">
          ${petSVG({ species: id, stage: 'child', mood: 'happy' })}
          <b>${sp.short}</b><small>${esc(sp.blurb)}</small>
        </button>`).join('')}</div>
      <button class="btn big next">Next</button>
    </div>`;
    app.querySelectorAll('.species').forEach(b => b.onclick = () => {
      chosen = b.dataset.id;
      sfx('tap');
      app.querySelectorAll('.species').forEach(x => x.classList.toggle('selected', x === b));
    });
    app.querySelector('.next').onclick = nameIt;
  }

  function nameIt() {
    const sp = SPECIES[chosen];
    app.querySelector('.onboard').innerHTML = `<div class="ob-step">
      <div class="ob-pet">${petSVG({ species: chosen, stage: 'egg' })}</div>
      <h1>Name your ${sp.short.toLowerCase()}</h1>
      <input class="name-input" maxlength="16" value="${esc(sp.defaultName)}" aria-label="Pet name" autocomplete="off">
      <button class="btn big next">Get my egg 🥚</button>
    </div>`;
    const inp = app.querySelector('.name-input');
    inp.focus();
    inp.select();
    const done = () => {
      const name = inp.value.trim().replace(/[^\p{L}\p{N} _'-]/gu, '').slice(0, 16) || sp.defaultName;
      S.setPet({ species: chosen, name });
      sfx('win');
      confetti(50);
      go('#/home');
    };
    app.querySelector('.next').onclick = done;
    inp.onkeydown = e => { if (e.key === 'Enter') done(); };
  }
}

// ---------- home ----------
function screenHome() {
  const s = st();
  const stage = stageFor(s.xp, s.hatched);
  const nxt = nextStage(s.xp, s.hatched);
  const lesson = nextLesson();
  const today = S.todayXP();
  const goalPct = Math.min(100, (today / s.dailyGoal) * 100);
  const nStage = nxt ? `Grows into a <b>${nxt.name}</b> at ${nxt.xp} XP` : 'Fully grown. What a legend!';
  const stagePct = nxt ? Math.min(100, ((s.xp - stage.xp) / (nxt.xp - stage.xp)) * 100) : 100;

  mount(`${topBar()}
    <main class="home">
      <section class="pet-card">
        ${roomHTML(s.pet.room, '<div class="home-stage"></div>')}
        <div class="pet-info">
          <div class="pet-name">${esc(s.pet.name)} <span class="stage-pill">${s.hatched ? stage.name : 'Egg'}</span></div>
          <p class="mood">${esc(S.moodMessage(s.pet.name))}</p>
          ${s.hatched ? `<div class="grow"><div class="grow-bar"><i style="width:${stagePct}%"></i></div><small>${nStage}</small></div>` : ''}
        </div>
      </section>

      <section class="goal-card">
        <div class="ring" style="--p:${goalPct}"><span>${goalPct >= 100 ? '✅' : '🎯'}</span></div>
        <div><b>Daily goal</b><div class="muted">${today} / ${s.dailyGoal} XP today</div></div>
        <div class="streak-big ${S.daysSinceActive() === 0 ? 'lit' : ''}">🔥 ${S.currentStreak()}<small>day${S.currentStreak() === 1 ? '' : 's'}</small></div>
      </section>

      ${lesson ? `<button class="continue-card" style="--world:${lesson.world.color}">
          <span class="cc-emoji">${lesson.emoji}</span>
          <span class="cc-text"><small>${lesson.world.emoji} ${esc(lesson.world.title)}</small><b>${esc(lesson.title)}</b></span>
          <span class="cc-go">${s.hatched ? 'Continue' : 'Start'} ▶</span>
        </button>` : `<div class="continue-card done"><span class="cc-emoji">🏆</span><span class="cc-text"><b>All lessons complete!</b><small>New worlds coming soon. Keep your streak with practice.</small></span></div>`}

      <div class="quick-row">
        <button class="quick practice" ${Object.keys(s.completed).length ? '' : 'disabled'}>⚡<b>Quick practice</b><small>${Object.keys(s.completed).length ? '2 minutes' : 'Unlocks after a lesson'}</small></button>
        <button class="quick playground">🎮<b>Playground</b><small>Free coding with ${esc(s.pet.name)}</small></button>
      </div>
      ${deferredInstall ? '<button class="install-banner">📲 Install PyPet Quest on your home screen</button>' : ''}
    </main>${navBar('home')}`, 'screen-home');

  const stageEl = app.querySelector('.home-stage');
  const ps = new PetStage(stageEl, look);
  stageEl.onclick = () => {
    if (!s.hatched) { stageEl.querySelector('.pet-wrap').className = 'pet-wrap wobble'; setTimeout(() => ps.stop(), 800); return; }
    const acts = [{ a: 'jump' }, { a: 'spin' }, { a: 'dance' }, { a: 'wave' }];
    sfx('tap');
    ps.play([acts[Math.floor(Math.random() * acts.length)], { a: 'say', text: TAP_LINES[Math.floor(Math.random() * TAP_LINES.length)] }]);
  };
  const cc = app.querySelector('button.continue-card');
  if (cc) cc.onclick = () => go('#/lesson/' + lesson.id);
  app.querySelector('.practice').onclick = () => go('#/practice');
  app.querySelector('.playground').onclick = () => go('#/play');
  const ib = app.querySelector('.install-banner');
  if (ib) ib.onclick = installApp;
  current = () => ps.stop();
}

// ---------- map ----------
function screenMap() {
  const s = st();
  let idx = 0;
  const worlds = WORLDS.map(w => {
    const done = w.lessons.filter(l => s.completed[l.id]).length;
    const nodes = w.lessons.map((l, k) => {
      const gi = idx++;
      const c = s.completed[l.id];
      const unlocked = isUnlocked(gi);
      const isNext = nextLesson() && nextLesson().id === l.id;
      return `<button class="node ${c ? 'done' : ''} ${unlocked ? '' : 'locked'} ${isNext ? 'next' : ''} pos${k % 4}" data-id="${l.id}" ${unlocked ? '' : 'disabled'} aria-label="${esc(l.title)}">
        <span class="node-circle">${unlocked ? l.emoji : '🔒'}</span>
        <span class="node-label">${esc(l.title)}</span>
        ${c ? `<span class="node-stars">${starsHTML(c.stars)}</span>` : ''}
      </button>`;
    }).join('');
    return `<section class="world" style="--world:${w.color}">
      <div class="world-head"><span class="world-emoji">${w.emoji}</span><div><h2>${esc(w.title)}</h2><p>${esc(w.blurb)}</p></div><span class="world-count">${done}/${w.lessons.length}</span></div>
      <div class="path">${nodes}</div>
    </section>`;
  }).join('');
  const soon = COMING_SOON.map(w => `<section class="world soon"><div class="world-head"><span class="world-emoji">${w.emoji}</span><div><h2>${esc(w.title)}</h2><p>${esc(w.blurb)}</p></div><span class="world-count">Soon</span></div></section>`).join('');
  mount(`${topBar()}<main class="map"><h1 class="page-title">Your quest</h1>${worlds}${soon}</main>${navBar('map')}`, 'screen-map');
  app.querySelectorAll('.node:not(.locked)').forEach(b => b.onclick = () => go('#/lesson/' + b.dataset.id));
  const n = app.querySelector('.node.next');
  if (n) n.scrollIntoView({ block: 'center' });
}

// ---------- lesson ----------
function screenLesson(id) {
  const lesson = lessonById(id);
  const gi = ALL_LESSONS.findIndex(l => l.id === id);
  if (!lesson || !isUnlocked(gi)) return go('#/map');
  mount('<div class="lesson-root"></div>', 'screen-lesson');
  const player = playSteps(app.querySelector('.lesson-root'), lesson.steps, {
    color: lesson.world.color,
    getLook: look,
    petName: petName(),
    onExit: () => go('#/home'),
    onDone: ({ results, steps }) => finishLesson(lesson, results, steps),
  });
  current = () => player.destroy();
}

function finishLesson(lesson, results, steps) {
  const scored = steps.map((s, i) => ({ s, r: results[i] })).filter(x => x.s.type !== 'learn');
  const mistakes = scored.filter(x => !x.r.firstTry).length;
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const before = st().completed[lesson.id];
  let xp = scored.reduce((n, x) => n + (x.r.firstTry ? 10 : 5), 0) + (before ? 10 : 20);
  const coins = before ? (stars === 3 ? 3 : 1) : 10 + (stars === 3 ? 5 : 0);
  const { hatchedNow } = S.completeLesson(lesson.id, stars);
  const info = S.addXP(xp);
  S.addCoins(coins);
  const accuracy = scored.length ? Math.round(((scored.length - mistakes) / scored.length) * 100) : 100;
  const next = nextLesson();

  const events = [];
  if (hatchedNow) events.push(`<div class="event">🐣 <b>${esc(petName())} hatched!</b> Say hello to your new friend.</div>`);
  if (info.evolved) events.push(`<div class="event">✨ <b>${esc(petName())} grew into a ${STAGES.find(x => x.id === info.stage).name}!</b></div>`);
  if (info.levelUp) events.push(`<div class="event">⬆️ <b>Level ${info.level}!</b></div>`);
  if (info.streakUp) events.push(`<div class="event">🔥 <b>${S.currentStreak()} day streak!</b>${S.currentStreak() > 1 ? ' Keep it going tomorrow.' : ' Come back tomorrow to build it.'}</div>`);
  if (info.goalJustMet) events.push('<div class="event">🎯 <b>Daily goal reached!</b></div>');

  mount(`<main class="complete" style="--world:${lesson.world.color}">
    <h1>${hatchedNow ? 'It\'s hatching!' : 'Lesson complete!'}</h1>
    <div class="stars-big">${starsHTML(stars)}</div>
    <div class="complete-stage"></div>
    <div class="tiles">
      <div class="tile"><b>+${xp}</b><small>XP</small></div>
      <div class="tile"><b>+${coins}</b><small>🪙 coins</small></div>
      <div class="tile"><b>${accuracy}%</b><small>first try</small></div>
    </div>
    <div class="events">${events.join('')}</div>
    <div class="complete-actions">
      ${next ? `<button class="btn big next-lesson">Next: ${esc(next.title)} ▶</button>` : ''}
      <button class="btn big ${next ? 'ghost' : ''} home">Back home</button>
    </div>
  </main>`, 'screen-complete');

  const stageEl = app.querySelector('.complete-stage');
  if (hatchedNow) {
    stageEl.innerHTML = `<div class="hatch">${petSVG({ species: st().pet.species, stage: 'egg' })}</div>`;
    setTimeout(() => {
      if (!stageEl.isConnected) return;
      stageEl.innerHTML = '';
      const ps = new PetStage(stageEl, look);
      ps.wrap.classList.add('pop');
      sfx('levelup');
      confetti(120);
      setTimeout(() => ps.play([{ a: 'jump' }, { a: 'say', text: `Hi! I'm ${petName()}!` }]), 700);
    }, 1600);
  } else {
    const ps = new PetStage(stageEl, look);
    sfx(info.levelUp || info.evolved ? 'levelup' : 'win');
    confetti(info.evolved || info.levelUp ? 140 : 70);
    setTimeout(() => ps.play([{ a: 'jump' }, { a: 'dance' }, { a: 'say', text: stars === 3 ? 'Perfect!' : 'Yay, we did it!' }]), 400);
  }
  const nb = app.querySelector('.next-lesson');
  if (nb) nb.onclick = () => go('#/lesson/' + next.id);
  app.querySelector('.home').onclick = () => go('#/home');
}

// ---------- quick practice ----------
function screenPractice() {
  const s = st();
  const pool = ALL_LESSONS.filter(l => s.completed[l.id]).flatMap(l => l.steps.filter(x => ['mcq', 'predict', 'order'].includes(x.type)).map(x => ({ ...x, _w: l.world })));
  if (!pool.length) return go('#/home');
  const picks = [];
  const copy = pool.slice();
  while (picks.length < 6 && copy.length) picks.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  mount('<div class="lesson-root"></div>', 'screen-lesson');
  const player = playSteps(app.querySelector('.lesson-root'), picks, {
    color: '#ec4899', getLook: look, petName: petName(), requeue: false,
    onExit: () => go('#/home'),
    onDone: ({ results }) => {
      const right = results.filter(r => r.firstTry).length;
      const xp = right * 5 + 5;
      const coins = right === picks.length ? 5 : 2;
      const info = S.addXP(xp);
      S.addCoins(coins);
      mount(`<main class="complete" style="--world:#ec4899">
        <h1>Practice done!</h1>
        <div class="complete-stage"></div>
        <div class="tiles"><div class="tile"><b>${right}/${picks.length}</b><small>correct</small></div><div class="tile"><b>+${xp}</b><small>XP</small></div><div class="tile"><b>+${coins}</b><small>🪙 coins</small></div></div>
        <div class="events">${info.streakUp ? `<div class="event">🔥 <b>${S.currentStreak()} day streak!</b></div>` : ''}${info.goalJustMet ? '<div class="event">🎯 <b>Daily goal reached!</b></div>' : ''}${info.levelUp ? `<div class="event">⬆️ <b>Level ${info.level}!</b></div>` : ''}</div>
        <div class="complete-actions"><button class="btn big again">Practise again</button><button class="btn big ghost home">Back home</button></div>
      </main>`, 'screen-complete');
      const ps = new PetStage(app.querySelector('.complete-stage'), look);
      sfx('win');
      confetti(50);
      setTimeout(() => ps.play([{ a: 'spin' }, { a: 'say', text: right === picks.length ? 'Flawless!' : 'Practice makes perfect!' }]), 300);
      app.querySelector('.again').onclick = () => screenPractice();
      app.querySelector('.home').onclick = () => go('#/home');
    },
  });
  current = () => player.destroy();
}

// ---------- playground ----------
const SNIPPETS = [
  ['Trick show', 'pet.say("Welcome to the show!")\nfor i in range(3):\n    pet.jump()\npet.spin()\npet.say("Ta-da!")'],
  ['Snack time', 'snacks = ["apple", "carrot", "cake"]\nfor food in snacks:\n    pet.eat(food)\nprint("Hunger is now", pet.hunger)'],
  ['Check-up', 'print("Hunger:", pet.hunger)\nprint("Energy:", pet.energy)\nif pet.is_hungry():\n    pet.eat("pizza")\nelse:\n    pet.play("ball")'],
  ['Dance party', 'for i in range(4):\n    pet.dance()\n    pet.say(f"Move {i + 1}!")'],
];

function screenPlay() {
  const s = st();
  mount(`<header class="subbar"><a href="#/home" class="icon-btn" aria-label="Back">←</a><h1>Playground</h1><span></span></header>
    <main class="playground">
      <p class="muted">Write any Python you like. Your pet knows: <code>say</code> <code>jump</code> <code>spin</code> <code>dance</code> <code>wave</code> <code>eat</code> <code>play</code> <code>sleep</code></p>
      <div class="mini-stage big-stage"></div>
      <div class="snips">${SNIPPETS.map((x, k) => `<button class="chip" data-k="${k}">${x[0]}</button>`).join('')}</div>
      <div class="pg-editor"></div>
      <button class="btn big run" disabled>Loading Python…</button>
      <div class="output-area"></div>
    </main>`, 'screen-play');
  ensurePython().catch(() => {});
  const stage = new PetStage(app.querySelector('.mini-stage'), look);
  const saved = localStorage.getItem('pypet-playground');
  const editor = createEditor(app.querySelector('.pg-editor'), { value: saved ?? SNIPPETS[0][1], onRun: () => run() });
  const btn = app.querySelector('.run');
  const out = app.querySelector('.output-area');
  const off = onPythonStatus(r => { if (!btn.dataset.busy) { btn.disabled = !r; btn.textContent = r ? '▶ Run code' : 'Loading Python…'; } });
  app.querySelectorAll('.snips .chip').forEach(b => b.onclick = () => { editor.value = SNIPPETS[+b.dataset.k][1]; sfx('tap'); });
  async function run() {
    if (btn.disabled) return;
    localStorage.setItem('pypet-playground', editor.value);
    btn.dataset.busy = '1';
    btn.disabled = true;
    btn.textContent = 'Running…';
    const res = await runPython(editor.value, { pet_name: s.pet.name }).catch(err => ({ ok: false, output: '', actions: [], error: { type: 'Error', message: String(err.message || err), hint: '' } }));
    delete btn.dataset.busy;
    btn.disabled = false;
    btn.textContent = '▶ Run code';
    renderOutput(out, res);
    stage.play(res.actions || []);
  }
  btn.onclick = run;
  current = () => { off(); stage.stop(); localStorage.setItem('pypet-playground', editor.value); };
}

// ---------- pet customise ----------
function screenPet(tab = 'color') {
  const s = st();
  const items = S.SHOP.filter(i => i.type === tab);
  const equipped = i => (i.type === 'room' ? s.pet.room : s.pet[i.type]) === i.value || (i.type === 'color' && !s.pet.color && i.value === 'classic');
  mount(`${topBar()}<main class="petpage">
    <section class="pet-card">${roomHTML(tab === 'room' && s.preview ? s.preview : s.pet.room, '<div class="home-stage"></div>')}
      <div class="pet-info"><div class="pet-name">${esc(s.pet.name)} <button class="link rename">✏️ rename</button></div></div></section>
    ${s.hatched ? '' : '<p class="note">🥚 Your pet is still an egg. Finish a lesson to hatch it, then dress it up!</p>'}
    <div class="tabs">${[['color', '🎨 Colours'], ['hat', '🎩 Hats'], ['room', '🏡 Rooms']].map(([id, l]) => `<button class="tab ${tab === id ? 'active' : ''}" data-tab="${id}">${l}</button>`).join('')}</div>
    <div class="shop-grid">${items.map(i => {
      const own = S.owns(i.id);
      const eq = equipped(i);
      const vis = i.type === 'color' ? `<span class="swatch" style="background:${i.swatch}"></span>` : `<span class="shop-ic">${i.icon}</span>`;
      return `<button class="shop-item ${eq ? 'equipped' : ''} ${own ? 'owned' : ''}" data-id="${i.id}">${vis}<b>${esc(i.name)}</b>
        <small>${eq ? '✓ Wearing' : own ? 'Tap to use' : `🪙 ${i.cost}`}</small></button>`;
    }).join('')}</div>
    <p class="muted center small">Earn coins by finishing lessons and practice. Perfect lessons earn bonus coins!</p>
  </main>${navBar('pet')}`, 'screen-pet');
  const ps = new PetStage(app.querySelector('.home-stage'), look);
  app.querySelectorAll('.tab').forEach(b => b.onclick = () => { sfx('tap'); screenPet(b.dataset.tab); });
  app.querySelector('.rename').onclick = () => {
    const n = prompt('New name for your pet:', s.pet.name);
    if (n && n.trim()) { S.updatePet({ name: n.trim().slice(0, 16) }); screenPet(tab); }
  };
  app.querySelectorAll('.shop-item').forEach(b => b.onclick = () => {
    const item = S.SHOP.find(i => i.id === b.dataset.id);
    if (!S.owns(item.id)) {
      if (st().coins < item.cost) { buzz([30, 40, 30]); toast(`You need 🪙 ${item.cost - st().coins} more coins. Finish a lesson to earn some!`); return; }
      if (!confirm(`Buy ${item.name} for ${item.cost} coins?`)) return;
      S.buy(item);
      sfx('coin');
      confetti(30);
    }
    S.equip(item);
    sfx('tap');
    screenPet(tab);
    if (st().hatched) setTimeout(() => app.querySelector('.home-stage') && new PetStage(app.querySelector('.home-stage'), look).play([{ a: 'spin' }]), 50);
  });
  current = () => ps.stop();
}

// ---------- me / settings ----------
function screenMe() {
  const s = st();
  const lv = S.levelInfo();
  const done = Object.keys(s.completed).length;
  const perfect = Object.values(s.completed).filter(c => c.stars === 3).length;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  mount(`${topBar()}<main class="me">
    <h1 class="page-title">Your progress</h1>
    <div class="stat-grid">
      <div class="tile"><b>${lv.level}</b><small>Level</small></div>
      <div class="tile"><b>${s.xp}</b><small>Total XP</small></div>
      <div class="tile"><b>${done}/${ALL_LESSONS.length}</b><small>Lessons</small></div>
      <div class="tile"><b>${perfect}</b><small>Perfect ★★★</small></div>
      <div class="tile"><b>🔥 ${S.currentStreak()}</b><small>Streak</small></div>
      <div class="tile"><b>${s.streak.best}</b><small>Best streak</small></div>
    </div>
    ${calendarHTML()}
    <section class="card">
      <h2>Daily goal</h2>
      <div class="seg">${S.DAILY_GOALS.map(g => `<button class="seg-btn ${s.dailyGoal === g ? 'active' : ''}" data-g="${g}">${g} XP<small>${g === 20 ? 'Casual' : g === 40 ? 'Regular' : 'Keen'}</small></button>`).join('')}</div>
    </section>
    <section class="card">
      <h2>Settings</h2>
      <label class="row"><span>🔊 Sound effects</span><input type="checkbox" class="toggle sound" ${s.sound ? 'checked' : ''}></label>
      ${standalone ? '<p class="muted small">✅ Installed on your home screen.</p>' : `
        <div class="install-help"><b>📲 Put it on your home screen</b>
        ${deferredInstall ? '<button class="btn install">Install app</button>' : isIOS
          ? '<p>In Safari, tap the <b>Share</b> button (square with an arrow), then <b>Add to Home Screen</b>.</p>'
          : '<p>Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>'}</div>`}
    </section>
    <section class="card">
      <h2>Backup</h2>
      <p class="muted small">Your progress lives on this device. Save a backup file to move it to another phone.</p>
      <div class="btn-row"><button class="btn ghost export">⬇️ Save backup</button><label class="btn ghost">⬆️ Load backup<input type="file" accept=".json,application/json" class="import" hidden></label></div>
    </section>
    <button class="link danger reset">Reset all progress</button>
    <p class="muted small center">PyPet Quest · runs real Python on your phone with Pyodide</p>
  </main>${navBar('me')}`, 'screen-me');
  app.querySelectorAll('.seg-btn').forEach(b => b.onclick = () => { S.setSetting('dailyGoal', +b.dataset.g); sfx('tap'); screenMe(); });
  app.querySelector('.sound').onchange = e => { S.setSetting('sound', e.target.checked); sfx('tap'); };
  const ib = app.querySelector('.install');
  if (ib) ib.onclick = installApp;
  app.querySelector('.export').onclick = () => {
    const blob = new Blob([S.exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `pypet-quest-backup-${S.dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  app.querySelector('.import').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    try { S.importData(await f.text()); toast('✅ Backup loaded!'); go('#/home'); } catch (err) { toast('⚠️ ' + esc(err.message)); }
  };
  app.querySelector('.reset').onclick = () => {
    if (confirm('Reset ALL progress, coins and your pet? This cannot be undone.') && confirm('Are you really sure?')) { S.resetAll(); go('#/home'); }
  };
}

function calendarHTML() {
  const days = new Set(st().activeDays);
  const cells = [];
  const d = new Date();
  d.setDate(d.getDate() - 27);
  for (let k = 0; k < 28; k++) {
    const key = S.dayKey(d);
    cells.push(`<i class="${days.has(key) ? 'on' : ''} ${k === 27 ? 'today' : ''}" title="${key}"></i>`);
    d.setDate(d.getDate() + 1);
  }
  return `<section class="card"><h2>Last 4 weeks</h2><div class="cal">${cells.join('')}</div></section>`;
}

async function installApp() {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice.catch(() => {});
  deferredInstall = null;
  route();
}

// ---------- router ----------
function route() {
  const s = st();
  const h = location.hash.replace(/^#\/?/, '');
  const [name, arg] = h.split('/');
  if (!s.pet) return screenWelcome();
  switch (name) {
    case 'map': return screenMap();
    case 'lesson': return screenLesson(arg);
    case 'practice': return screenPractice();
    case 'play': return screenPlay();
    case 'pet': return screenPet();
    case 'me': return screenMe();
    default: return screenHome();
  }
}

window.addEventListener('hashchange', route);
route();

// Warm up Python quietly once the app has settled, so the first code step is instant.
setTimeout(() => { if (st().pet) ensurePython().catch(() => {}); }, 2500);

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Exposed for debugging in the browser console
window.pypet = { state: S, md };
