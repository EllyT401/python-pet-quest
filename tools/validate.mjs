// Validates lesson content by running it through real Python.
// Usage: node tools/validate.mjs                        (everything)
//        node tools/validate.mjs js/content/world2.js   (one world or project file)
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

let worlds = [];
let projects = [];
if (args.length) {
  for (const f of args) {
    const mod = (await import(pathToFileURL(path.resolve(f)).href)).default;
    (mod.lessons ? worlds : projects).push(mod);
  }
} else {
  const idx = await import(pathToFileURL(path.join(root, 'js/content/index.js')).href);
  worlds = idx.WORLDS;
  projects = idx.PROJECTS || [];
}

const errors = [];
const jobs = [];
const ids = new Set();
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const norm = s => String(s).replace(/\r\n/g, '\n').split('\n').map(l => l.trimEnd()).join('\n').replace(/\n+$/, '');
const job = (where, code, options, expect) => jobs.push({ where, code, options, expect });

const HANDS_ON = new Set(['code', 'fix', 'order', 'pet']);
const TYPES = new Set(['learn', 'mcq', 'predict', 'order', 'code', 'fix', 'pet']);
const TRICKS = ['wiggle', 'roll', 'sing', 'backflip', 'fetch', 'fly', 'paint', 'build', 'magic'];

function uniqueId(id, where) {
  if (!id) return err(where, 'missing id');
  if (ids.has(id)) err(where, `duplicate id ${id}`);
  ids.add(id);
}

function checkStep(s, where) {
  if (!TYPES.has(s.type)) return err(where, 'unknown type');
  const opts = { inputs: s.inputs || [], pet_stats: s.petStats || {}, files: s.files || {} };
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
}

for (const w of worlds) {
  for (const k of ['id', 'title', 'emoji', 'color', 'blurb', 'lessons']) if (!w[k]) err(w.id || '?', `world missing ${k}`);
  uniqueId(w.id, 'world');
  if (w.trick && !TRICKS.includes(w.trick)) err(w.id, `unknown trick ${w.trick}`);
  for (const l of w.lessons || []) {
    for (const k of ['id', 'title', 'emoji', 'steps']) if (!l[k]) err(l.id || '?', `lesson missing ${k}`);
    uniqueId(l.id, `${w.id} lesson`);
    if (!(l.steps || []).some(s => HANDS_ON.has(s.type))) err(l.id, 'no hands-on step');
    (l.steps || []).forEach((s, i) => checkStep(s, `${l.id} step ${i + 1} (${s.type})`));
    if (!l.cheat) err(l.id, 'missing cheat (cheat sheet entry)');
    else {
      if (!l.cheat.text || !l.cheat.code) err(l.id, 'cheat needs text and code');
      else job(`${l.id} cheat`, l.cheat.code, { inputs: l.cheat.inputs || [], files: l.cheat.files || {} }, 'runs');
    }
  }
}

for (const p of projects) {
  for (const k of ['id', 'world', 'title', 'emoji', 'blurb', 'steps']) if (!p[k]) err(p.id || '?', `project missing ${k}`);
  uniqueId(p.id, 'project');
  if (!(p.steps || []).some(s => s.type === 'code' || s.type === 'pet' || s.type === 'fix')) err(p.id, 'project needs code steps');
  (p.steps || []).forEach((s, i) => checkStep(s, `${p.id} step ${i + 1} (${s.type})`));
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

const nProjects = projects.length;
const lessons = worlds.reduce((n, w) => n + (w.lessons || []).length, 0);
const steps = worlds.reduce((n, w) => n + (w.lessons || []).reduce((m, l) => m + (l.steps || []).length, 0), 0);
if (errors.length) {
  console.log(errors.join('\n'));
  console.log(`\n✗ ${errors.length} problem(s) in ${worlds.length} world(s), ${lessons} lessons, ${steps} steps.`);
  process.exit(1);
}
console.log(`✓ All good: ${worlds.length} world(s), ${lessons} lessons, ${nProjects} project(s), ${steps} lesson steps, ${jobs.length} Python runs.`);
