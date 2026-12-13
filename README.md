# 🐍 PyPet Quest

A fun, phone-first game for learning Python from zero. Short lessons, quizzes,
bug hunts and real code that actually runs, plus a pet that hatches, grows and
learns tricks as you learn.

## What's inside

- **9 worlds, 72 lessons, 467 steps:** Hello Island (print, strings, errors),
  Variable Valley, String Springs, Decision Desert (if/else), Loop Lagoon
  (lists and loops), Function Forest, Dictionary Docks, File Factory (files and
  CSVs) and Data Dunes (stats, sorting, grouping, text charts).
- **9 real-world projects,** one unlocked by each world: Pet Show Poster, Pay
  Calculator, Email Signature Generator, Shipping Quote Bot, Weekly Sales Report,
  Invoice Helper, Stock Tracker, Weekly Report Generator and Budget Analyser.
  Each builds one program a few lines at a time.
- **Notes tab:** a searchable cheat sheet. Every finished lesson adds a card,
  with a "Try it in the Playground" button.
- **Smart review:** spaced repetition. Questions you get wrong come back
  tomorrow, and ones you get right come back after longer and longer gaps.
- **Pet tricks:** finishing each world teaches a new trick (`wiggle`, `roll`,
  `sing`, `backflip`, `fetch`, `fly`, `paint`, `build`, `magic`). Collect them
  in the trick book on the Pet tab.
- **Mixed step types:** explanation cards with code you can edit and run,
  multiple choice, "what will this print?", tap-to-order puzzles, bug hunts and
  write-your-own-code challenges.
- **Real Python on your phone:** code runs in the browser with
  [Pyodide](https://pyodide.org). It works offline once loaded.
- **Your pet:** choose a snake, blob, dragon or bird. It hatches after your
  first lesson and grows through 5 stages as you earn XP (baby, kid, teen,
  grown-up, and a glowing Legend at 4500 XP). Pet challenges let you
  control it with code (`pet.jump()`, `for i in range(3): pet.spin()`). It gets
  sleepy if you skip days.
- **Game layer:** XP, levels, daily streak, daily goal, 1–3 stars per lesson,
  coins to spend in the pet shop (15 colours, 17 hats, 13 rooms and 11 toys;
  some unlock at higher levels and a few only for Legends), 2-minute quick practice and a free
  Playground.
- **Phone friendly:** a key bar for awkward symbols (`( ) " : = [ ]` and indent),
  auto-indent after `:`, and smart-quote fixing.
- **Private:** progress is saved on your device only. No account, no tracking.
  There's a backup file option on the **Me** tab.

## Put it on your phone

1. Open the GitHub Pages link in Safari (iPhone) or Chrome (Android).
2. iPhone: tap **Share**, then **Add to Home Screen**. Android: tap **Install app**
   (or ⋮, then **Add to Home screen**).
3. Open it once while online so the Python engine (about 13 MB) downloads. After
   that it works offline.

### Turning on GitHub Pages (one time)

Repo **Settings → Pages → Build and deployment**: Source **Deploy from a branch**,
branch **main**, folder **/ (root)**, then **Save**. After a minute the site is at
`https://<your-username>.github.io/python-pet-quest/`.

## Working on it

There's no build step. It's plain HTML, CSS and JavaScript modules.

```bash
python3 -m http.server 8000      # then open http://localhost:8000
node tools/validate.mjs          # checks every lesson by running it through real Python
node tools/e2e.mjs               # plays every lesson and project in a headless phone browser (needs Playwright)
```

- Lessons live in `js/content/world*.js`, projects in `js/content/project*.js` and
  pet tricks in `js/content/tricks.js`. See **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)**
  for the format and how to add more.
- `py/harness.py` runs learner code, records pet actions, explains errors in
  plain English and checks answers. The app and the validator both use it.
- `sw.js` makes it work offline. Bump `VERSION` there when you change app files
  if an update doesn't show up.

## Credits

- Python in the browser: [Pyodide](https://github.com/pyodide/pyodide) (MPL-2.0),
  in `vendor/pyodide/`.
- Font: [Nunito](https://github.com/googlefonts/nunito) (SIL Open Font License),
  in `fonts/`.
