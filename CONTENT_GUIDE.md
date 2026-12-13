# Writing lessons for PyPet Quest

Lessons live in `js/content/worldN.js`. Each file default-exports one **world**.
Run `node tools/validate.mjs` after every change: it runs every solution,
starter and "what prints?" question through real Python and fails loudly.

## Audience and tone

- A **total beginner** learning on a **phone**, in sessions from 2 to 30 minutes.
- Their goals are **fundamentals**, **automating work tasks** (files, emails,
  schedules, spreadsheets) and **data** (numbers, totals, averages, CSV-like rows).
  Use examples from those areas and from their **pet**.
- Warm, encouraging, plain English (Australian spelling: colour, favourite,
  organise). Short sentences. Explain every new symbol the first time.
- Phone typing is slow: keep code answers to **1–6 short lines**.
- Only use concepts already taught in this or earlier worlds.

## World shape

```js
import { c } from './util.js';

export default {
  id: 'w2',                      // unique
  title: 'Variable Valley',
  emoji: '🏞️',
  color: '#22c55e',              // bright theme colour for the world card
  blurb: 'Store things in boxes called variables.',
  lessons: [ /* 8 lessons */ ],
};
```

## Lesson shape

```js
{
  id: 'w2l1',                    // world id + l + number, unique
  title: 'Boxes with names',
  emoji: '📦',
  steps: [ /* 5–7 steps */ ],
  cheat: {                       // REQUIRED: the lesson's cheat-sheet card (Notes tab)
    text: 'A variable is a named box. `=` puts a value in it.',   // 1–2 short sentences
    code: c`
      name = "Noodle"
      age = 3
      print(name, age)
    `,                           // 2–6 lines, must run without errors
    // inputs: ['Sam'],          // optional, if the code uses input()
    // files: { 'notes.txt': 'hi' }, // optional, if the code reads a file
  },
}
```

The cheat sheet is what the learner looks things up in later, on a phone.
Make `code` a tiny, copyable example of the lesson's key idea(s), with a
`# comment` where it helps. Keep `text` to plain, short sentences.

A lesson should mix step types: start with a `learn` card, then a check
question, then hands-on work. Every lesson needs at least one hands-on step
(`code`, `fix`, `order` or `pet`). The final lesson of a world is a "boss"
review lesson mixing everything in that world.

## Step types

Text fields support `` `inline code` ``, `**bold**` and blank-line paragraphs
(`\n\n`). Code fields use the `` c`...` `` tag so you can write Python naturally.

### learn: explanation card
```js
{ type: 'learn', title: 'What is a variable?',
  text: 'A **variable** is a labelled box...\n\nUse `=` to put something in it.',
  code: c`
    name = "Noodle"
    print(name)
  `,
  run: true,        // optional: adds a "Run it" button (code must run without errors)
  pet: false,       // optional: true if the code uses the pet and should animate it
  expectError: false, // optional: true if the code is meant to show an error
}
```

### Files (any step that runs code)

Add `files: { 'sales.csv': 'day,amount\n...' }` to a step and those files
exist in the current folder when the code runs (a fresh folder every run, so
nothing leaks between steps). Learner code can `open()`, read and write them.
In a `py` check, `read_file('report.txt')` returns the text of a file the
learner wrote (or `None`). Available on `learn` (with `run: true`),
`predict`, `order`, `code`, `fix` and `pet` steps, and on `cheat`.

### mcq: multiple choice
```js
{ type: 'mcq', q: 'Which line stores 5 in a variable called score?',
  code: c`...`,     // optional code shown above the options
  options: ['score = 5', '5 = score', 'score == 5'],
  answer: 0,        // index of the correct option
  explain: 'The name goes on the left of = and the value on the right.' }
```

### predict: "What will this print?"
```js
{ type: 'predict',
  code: c`
    x = 3
    print(x + 2)
  `,
  options: ['5', 'x + 2', '32'],
  answer: 0,
  explain: 'x holds 3, and 3 + 2 is 5.' }
```
The validator runs the code and checks `options[answer]` matches the real
output exactly (multi-line output: join lines with `\n`). No other option may
match. Add `inputs: ['Sam']` if the code uses `input()`.

### order: tap the lines into the right order
```js
{ type: 'order', q: 'Put these lines in order so it prints 10.',
  lines: ['price = 4', 'total = price + 6', 'print(total)'],  // CORRECT order
  explain: 'A variable must be created before it is used.' }
```
Lines keep their leading spaces (indentation), and indentation is part of the
answer. The joined lines must run without errors unless you set `runnable: false`.
Keep it to 3–6 lines. Lines must all be different.

### code: write code from scratch (or from a starter)
```js
{ type: 'code',
  q: 'Make a variable called `food` that holds "pizza", then print it.',
  starter: '',                  // optional starting code
  solution: c`
    food = "pizza"
    print(food)
  `,
  check: { output: 'pizza', contains: ['food'] },
  hints: ['Start with food = ...', 'Text needs quotes: "pizza"', 'Then print(food)'],
  explain: 'You stored text in a variable and printed it.' }
```

### fix: a bug hunt
Same fields as `code`, but `starter` is broken code. Say what it should do in `q`.
The validator checks the starter **fails** and the solution **passes**.

### pet: control the pet with code
Same fields as `code`. The app shows the pet acting out what the code did.
```js
{ type: 'pet',
  q: 'Make your pet jump twice, then say "Ta-da!"',
  starter: 'pet.jump()\n',
  solution: c`
    pet.jump()
    pet.jump()
    pet.say("Ta-da!")
  `,
  check: { py: c`
    assert acts == ['jump', 'jump', 'say'], "Jump twice, then say."
    assert actions[2]['text'] == 'Ta-da!', 'Say exactly "Ta-da!"'
  ` },
  petStats: { hunger: 8 },       // optional starting stats (0–10)
  hints: ['...'], explain: '...' }
```

## Checks (for code / fix / pet)

All keys are optional; use as many as needed. The **starter must fail** the check.

| key           | meaning |
|---------------|---------|
| `output`      | Exact printed output (trailing spaces/blank lines ignored). |
| `contains`    | List of snippets that must appear in the learner's code, e.g. `['for ']`. |
| `notContains` | Snippets that must NOT appear (e.g. stop them just printing the answer). |
| `py`          | Python assertions. Fail with `assert cond, "friendly message"`. |
| (step) `inputs` | List of strings fed to `input()` calls, in order. |

Names available inside `py`: `output` (str), `lines` (list of output lines),
`code` (learner's source), `ns` (dict of the learner's variables, e.g.
`ns.get('total')`), `actions` (list of dicts like `{'a': 'say', 'text': 'Hi'}`),
`acts` (just the action names), `pet` (the pet object after running).

Prefer checks that accept any correct answer. When the learner could cheat by
just printing the answer, also check the variable (`ns`) or use `contains`.

## Pet API (available as `pet` in every code step)

| Python | effect |
|--------|--------|
| `pet.name` | the learner's pet name (validator uses `"Pet"`) |
| `pet.hunger`, `pet.happiness`, `pet.energy` | numbers 0–10 (defaults 6, 5, 7) |
| `pet.say(text)` | speech bubble |
| `pet.jump()`, `pet.spin()` | tricks (energy −1) |
| `pet.dance()` | energy −1, happiness +1 |
| `pet.wave()` | waves |
| `pet.eat(food)` | food is text, e.g. `"apple"`; hunger −2, happiness +1 |
| `pet.play(toy)` | toy is text; happiness +2, energy −1 |
| `pet.sleep()` | energy back to 10 |
| `pet.is_hungry()` | True if hunger > 5 |
| `pet.is_tired()` | True if energy < 4 |

Stats stay between 0 and 10. Don't rely on `pet.name` having a particular value
in output checks.

### Unlockable tricks

Finishing each world teaches the pet a new trick (see `js/content/tricks.js`,
which also adds a bonus step to the end of each world). A lesson may use the
tricks from **earlier** worlds, never its own world's or later ones.

| Unlocked by | Python | effect |
|-------------|--------|--------|
| w1 Hello Island | `pet.wiggle()` | wiggle |
| w2 Variable Valley | `pet.roll()` | energy −1 |
| w3 String Springs | `pet.sing(text)` | sings the text; happiness +1 |
| w4 Decision Desert | `pet.backflip()` | energy −2, happiness +1 |
| w5 Loop Lagoon | `pet.fetch(item)` | energy −1; **returns** the item string |
| w6 Function Forest | `pet.fly()` | energy −2 |
| w7 Dictionary Docks | `pet.paint(colour)` | paints a colour |
| w8 File Factory | `pet.build(thing)` | energy −1 |
| w9 Data Dunes | `pet.magic()` | happiness to 10 |

Actions record extra data: `say`/`sing` → `text`, `eat` → `food`,
`play` → `toy`, `fetch` → `item`, `paint` → `colour`, `build` → `thing`.

## What Python is available

Python 3.13+ with the standard library (`csv`, `statistics`, `math`,
`datetime`, `json`, etc.). No third-party packages (no pandas). Don't use
`random` or the current date/time in anything that is checked or predicted:
results must be the same every run.

## Projects

A project is a longer, guided build that unlocks when a world is finished.
Each lives in its own file `js/content/projectN.js`:

```js
import { c } from './util.js';

export default {
  id: 'p2',
  world: 'w2',                   // unlocks when this world is complete
  title: 'Pay Calculator',
  emoji: '💰',
  blurb: 'Build a tool that works out a week of pay.',   // one line
  steps: [ /* 6–9 steps, same step types as lessons */ ],
};
```

- Start with a `learn` step that sets the scene (what we're building and why
  it's useful at work or home).
- Then mostly `code` steps that **grow one program**: each step's `starter` is
  the previous step's `solution`, and the learner adds a few lines.
- The checks for each step should check the whole program so far.
- End with a step that runs the finished program, and a closing `learn` step
  celebrating it and suggesting one way they could change it themselves.
- Only use concepts from this world and earlier ones. Projects can be a bit
  longer than lesson code (up to ~15 lines by the end) because the learner only
  adds a few lines at a time.
