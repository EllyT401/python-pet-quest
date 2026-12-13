// Validates lesson content by running it through real Python.
// Usage: node tools/validate.mjs                 (all worlds)
//        node tools/validate.mjs js/content/world2.js   (one world)
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

let worlds;
if (args.length) {
  worlds = [];
  for (const f of args) worlds.push((await import(pathToFileURL(path.resolve(f)).href)).default);
} else {
  worlds = (await import(pathToFileURL(path.join(root, 'js/content/index.js')).href)).WORLDS;
}

const errors = [];
const jobs = [];
const ids = new Set();
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const norm = s => String(s).replace(/\r\n/g, '\n').split('\n').map(l => l.trimEnd()).join('\n').replace(/\n+$/, '');
const job = (where, code, options, expect) => jobs.push({ where, code, options, expect });

const HANDS_ON = new Set(['code', 'fix', 'order', 'pet']);
const TYPES = new Set(['learn', 'mcq', 'predict', 'order', 'code', 'fix', 'pet']);

for (const w of worlds) {
  for (const k of ['id', 'title', 'emoji', 'color', 'blurb', 'lessons']) if (!w[k]) err(w.id || '?', `world missing ${k}`);
  if (ids.has(w.id)) err(w.id, 'duplicate world id');
  ids.add(w.id);
  for (const l of w.lessons || []) {
    const lw = `${l.id}`;
    for (const k of ['id', 'title', 'emoji', 'steps']) if (!l[k]) err(lw, `lesson missing ${k}`);
    if (ids.has(l.id)) err(lw, 'duplicate lesson id');
    ids.add(l.id);
    if (!(l.steps || []).some(s => HANDS_ON.has(s.type))) err(lw, 'no hands-on step');
    (l.steps || []).forEach((s, i) => {
      const where = `${l.id} step ${i + 1} (${s.type})`;
      if (!TYPES.has(s.type)) return err(where, 'unknown type');
      const opts = { inputs: s.inputs || [], pet_stats: s.petStats || {} };
      if (s.type === 'learn') {
        if (!s.text) err(where, 'missing text');
        if (s.run && s.code) job(where, s.code, opts, s.expectError ? 'errors' : 'runs');
        if (s.run && !s.code) err(where, 'run:true but no code');
      }
      if (s.type === 'mcq' || s.type === 'predict') {
        if (!s.explain) err(where, 'missing explain');
        if (!Array.isArray(s.options) || s.options.length < 2) err(where, 'needs 2+ options');
        else {
          if (new Set(s.options.map(String)).size !== s.options.length) err(where, 'duplicate options');
          if (!(s.answer >= 0 && s.answer < s.options.length)) err(where, 'answer index out of range');
        }
        if (s.type === 'mcq' && !s.q) err(where, 'missing q');
        if (s.type === 'predict') {
          if (!s.code) err(where, 'missing code');
          else job(where, s.code, opts, { predict: s.options, answer: s.answer });
        }
      }
      if (s.type === 'order') {
        if (!s.q || !s.explain) err(where, 'missing q or explain');
        if (!Array.isArray(s.lines) || s.lines.length < 2) err(where, 'needs 2+ lines');
        else if (new Set(s.lines).size !== s.lines.length) err(where, 'duplicate lines');
        else if (s.runnable !== false) job(where, s.lines.join('\n'), opts, 'runs');
      }
      if (s.type === 'code' || s.type === 'fix' || s.type === 'pet') {
        for (const k of ['q', 'solution', 'check', 'hints', 'explain']) if (!s[k]) err(where, `missing ${k}`);
        if (!Array.isArray(s.hints) || !s.hints.length) err(where, 'needs hints');
        if (s.type === 'fix' && !s.starter) err(where, 'fix needs a broken starter');
        if (s.check && !Object.keys(s.check).length) err(where, 'empty check');
        const o = { ...opts, check: s.check || {} };
        if (s.solution) job(where + ' solution', s.solution, o, 'pass');
        job(where + ' starter', s.starter || '', o, 'fail');
      }
    });
  }
}

const py = spawnSync('python3', [path.join(root, 'tools/run_jobs.py')], {
  input: JSON.stringify(jobs.map(j => ({ code: j.code, options: j.options }))),
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});
if (py.status !== 0) {
  console.error(py.stderr);
  process.exit(2);
}
const results = JSON.parse(py.stdout);
jobs.forEach((j, i) => {
  const r = results[i];
  const e = r.error ? `${r.error.type}: ${r.error.message} (line ${r.error.line})` : '';
  if (j.expect === 'errors' && r.ok) err(j.where, 'expectError but the code ran fine');
  if (j.expect === 'runs' && !r.ok) err(j.where, `code errors: ${e}`);
  if (j.expect === 'pass' && !r.passed) err(j.where, `should pass but failed: ${e || r.feedback} | output: ${JSON.stringify(r.output)}`);
  if (j.expect === 'fail' && r.passed) err(j.where, 'starter already passes the check (make the check stricter)');
  if (j.expect && j.expect.predict) {
    const out = r.ok ? norm(r.output) : `Error`;
    const want = norm(j.expect.predict[j.expect.answer]);
    if (!r.ok && want !== 'Error') err(j.where, `code errors: ${e}`);
    else if (out !== want) err(j.where, `real output ${JSON.stringify(out)} != answer ${JSON.stringify(want)}`);
    j.expect.predict.forEach((o, k) => {
      if (k !== j.expect.answer && norm(o) === out) err(j.where, `option ${k} also matches the real output`);
    });
  }
});

const lessons = worlds.reduce((n, w) => n + (w.lessons || []).length, 0);
const steps = worlds.reduce((n, w) => n + (w.lessons || []).reduce((m, l) => m + (l.steps || []).length, 0), 0);
if (errors.length) {
  console.log(errors.join('\n'));
  console.log(`\n✗ ${errors.length} problem(s) in ${worlds.length} world(s), ${lessons} lessons, ${steps} steps.`);
  process.exit(1);
}
console.log(`✓ All good: ${worlds.length} world(s), ${lessons} lessons, ${steps} steps, ${jobs.length} Python runs.`);
