// End-to-end test: plays every lesson through the real UI with real Python (Pyodide).
// Start a server first:  python3 -m http.server 8123
// Then run:              node tools/e2e.mjs        (or: node tools/e2e.mjs w3   for one world)
import { execSync } from 'node:child_process';
const pw = await import(execSync('npm root -g').toString().trim() + '/playwright/index.mjs');
const { WORLDS, PROJECTS } = await import(new URL('../js/content/index.js', import.meta.url).href);
const SHOTS = new URL('./.shots/', import.meta.url).pathname;
import { mkdirSync } from 'node:fs'; mkdirSync(SHOTS, { recursive: true });
const only = process.argv[2]; // optional lesson id prefix
const b = await pw.chromium.launch();
const ctx = await b.newContext({ ...pw.devices['iPhone 13'] });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('dialog', d => d.accept());

await page.goto('http://localhost:8123/');
// onboarding
await page.click('.start');
await page.click('.species[data-id="dragon"]');
await page.screenshot({ path: SHOTS + '01-species.png' });
await page.click('.next');
await page.fill('.name-input', 'Ember');
await page.click('.next');
await page.waitForSelector('.home');
await page.waitForTimeout(500);
await page.screenshot({ path: SHOTS + '02-home-egg.png' });

const problems = [];
let shotCount = 0;
const ITEMS = [...WORLDS.flatMap(w => w.lessons.map(l => ({ ...l, url: '#/lesson/' + l.id }))), ...PROJECTS.map(p => ({ ...p, url: '#/project/' + p.id }))];
for (const l of ITEMS) {
  if (only && !l.id.startsWith(only)) { // mark complete quickly
    if (l.id.startsWith('p')) continue;
    await page.evaluate(id => { const s = window.pypet.state.getState(); s.completed[id] = { stars: 3, times: 1 }; s.hatched = true; window.pypet.state.save(); }, l.id);
    continue;
  }
  await page.goto('http://localhost:8123/' + l.url);
  await page.waitForSelector('.lesson-body .step');
  const seen = new Set();
  for (let guard = 0; guard < 40; guard++) {
    if (await page.$('.screen-complete')) break;
    const idxText = await page.textContent('.lesson-count');
    const stepEl = await page.$('.lesson-body .step');
    const cls = await stepEl.getAttribute('class');
    const type = cls.match(/step-(\w+)/)[1];
    // find which step this is by matching heading/question text
    const pos = parseInt(idxText) - 1;
    const s = l.steps[pos];
    const where = `${l.id} step ${pos + 1} (${type})`;
    if (!s || s.type !== type) { problems.push(where + ': step mismatch'); break; }
    const snap = async tag => { if (shotCount < 14 && !seen.has(type)) { seen.add(type); shotCount++; await page.screenshot({ path: `${SHOTS}${l.id}-${pos + 1}-${type}${tag}.png` }); } };
    if (type === 'learn') {
      if (s.run) {
        await page.waitForSelector('.run-small:not([disabled])', { timeout: 60000 });
        await page.click('.run-small');
        await page.waitForSelector('.step .console', { timeout: 15000 });
        const hasErr = !!(await page.$('.step .error-box'));
        if (hasErr !== !!s.expectError) problems.push(where + `: error=${hasErr} expected ${!!s.expectError}: ` + (await page.textContent('.step .output-area')));
      }
      await snap('');
      await page.click('.foot-row .go');
    } else if (type === 'mcq' || type === 'predict') {
      await page.click(`.option[data-k="${s.answer}"]`);
      await snap('');
      await page.click('.foot-row .go');
      await page.waitForSelector('.sheet.good', { timeout: 3000 }).catch(() => problems.push(where + ': not marked correct'));
      await page.click('.foot-row .go');
    } else if (type === 'order') {
      for (const line of s.lines) {
        const btns = await page.$$('.order-pool .chip-line');
        let clicked = false;
        for (const bt of btns) { if ((await bt.textContent()) === line) { await bt.click(); clicked = true; break; } }
        if (!clicked) problems.push(where + ': line not found ' + line);
      }
      await snap('');
      await page.click('.foot-row .go');
      await page.waitForSelector('.sheet.good', { timeout: 3000 }).catch(() => problems.push(where + ': order not marked correct'));
      await page.click('.foot-row .go');
    } else {
      await page.waitForSelector('.run:not([disabled])', { timeout: 60000 });
      // first check starter fails in the browser too
      await page.fill('.step textarea', s.solution);
      await page.click('.run');
      const r = await Promise.race([
        page.waitForSelector('.sheet.good', { timeout: 12000 }).then(() => 'ok'),
        page.waitForSelector('.step .feedback', { timeout: 12000 }).then(() => 'fail'),
      ]).catch(() => 'timeout');
      if (r !== 'ok') { problems.push(where + ': solution did not pass in browser: ' + (await page.textContent('.step .output-area').catch(() => ''))); await page.screenshot({ path: `${SHOTS}FAIL-${l.id}-${pos + 1}.png` }); break; }
      await snap('');
      await page.click('.foot-row .go');
    }
    await page.waitForTimeout(80);
  }
  const done = await page.waitForSelector('.screen-complete', { timeout: 5000 }).then(() => true).catch(() => false);
  if (!done) problems.push(l.id + ': lesson did not complete');
  else if (l.id === 'w1l1') { await page.waitForTimeout(2600); await page.screenshot({ path: SHOTS + '03-hatched.png' }); }
  process.stdout.write(done ? '.' : 'x');
}
console.log();
await page.goto('http://localhost:8123/#/home'); await page.waitForTimeout(600);
await page.screenshot({ path: SHOTS + '90-home.png' });
await page.goto('http://localhost:8123/#/map'); await page.waitForTimeout(400);
await page.screenshot({ path: SHOTS + '91-map.png' });
await page.goto('http://localhost:8123/#/pet'); await page.waitForTimeout(400);
await page.screenshot({ path: SHOTS + '92-pet.png' });
await page.goto('http://localhost:8123/#/notes'); await page.waitForTimeout(400);
await page.screenshot({ path: SHOTS + '95-notes.png' });
await page.goto('http://localhost:8123/#/pet'); await page.waitForTimeout(300); await page.click('.tab[data-tab="tricks"]'); await page.waitForTimeout(300);
await page.screenshot({ path: SHOTS + '96-tricks.png' });
await page.goto('http://localhost:8123/#/me'); await page.waitForTimeout(400);
await page.screenshot({ path: SHOTS + '93-me.png', fullPage: true });
await page.goto('http://localhost:8123/#/play'); await page.waitForSelector('.run:not([disabled])', { timeout: 60000 });
await page.click('.run'); await page.waitForTimeout(1500);
await page.screenshot({ path: SHOTS + '94-play.png' });
console.log('state', JSON.stringify(await page.evaluate(() => { const s = window.pypet.state.getState(); return { xp: s.xp, coins: s.coins, done: Object.keys(s.completed).length, streak: s.streak }; })));
console.log('PROBLEMS', problems.length ? '\n' + problems.join('\n') : 'none');
console.log('JS ERRORS', errors.length ? '\n' + [...new Set(errors)].join('\n') : 'none');
await b.close();
