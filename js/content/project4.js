import { c } from './util.js';

// Helper for checks: runs the learner's code again with different inputs,
// so a hard-coded answer can't pass. again('3', 'perth') -> (lines, acts)
const AGAIN = c`
  import io, contextlib
  def again(*vals, **stats):
      feed = [str(v) for v in vals]
      buf = io.StringIO()
      acts2 = []
      def fake(prompt=''):
          buf.write(str(prompt))
          v = feed.pop(0)
          buf.write(v + '\n')
          return v
      p2 = type(pet)('Pet', acts2, **stats)
      with contextlib.redirect_stdout(buf):
          exec(code, {'input': fake, 'pet': p2})
      out = buf.getvalue().strip()
      return out.split('\n'), [a['a'] for a in acts2]
  def quote(*vals):
      return again(*vals)[0][-1]
`;
const chk = body => AGAIN + '\n' + body;

// The program after each step. Each step's starter is the one before.
const S0 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  price = 10
  print(f"Quote: {price} dollars")
`;
const S1 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  else:
      price = 18
  print(f"Quote: {price} dollars")
`;
const S2 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  elif weight <= 10:
      price = 18
  else:
      price = 30
  print(f"Quote: {price} dollars")
`;
const S3 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  elif weight <= 10:
      price = 18
  else:
      price = 30
  place = input("Destination? ").strip().lower()
  if place == "perth" or place == "darwin":
      price += 7
  print(f"Quote: {price} dollars")
`;
const S4 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  elif weight <= 10:
      price = 18
  else:
      price = 30
  place = input("Destination? ").strip().lower()
  if place == "perth" or place == "darwin":
      price += 7
  if weight < 1 and place == "melbourne":
      price = 0
  print(f"Quote: {price} dollars")
`;
const S5 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  elif weight <= 10:
      price = 18
  else:
      price = 30
  place = input("Destination? ").strip().lower()
  if place == "perth" or place == "darwin":
      price += 7
  if weight < 1 and place == "melbourne":
      price = 0
  express = input("Express? ").lower()
  if express == "yes":
      price += 12
  print(f"Quote: {price} dollars")
`;
const S6 = c`
  # Shipping quote bot
  weight = float(input("Weight in kg? "))
  if weight <= 2:
      price = 10
  elif weight <= 10:
      price = 18
  else:
      price = 30
  place = input("Destination? ").strip().lower()
  if place == "perth" or place == "darwin":
      price += 7
  if weight < 1 and place == "melbourne":
      price = 0
  express = input("Express? ").lower()
  if express == "yes":
      price += 12
  print(f"Quote: {price} dollars")
  if price == 0:
      pet.sing("Free shipping!")
`;

// Whole-program checks: each re-runs the code with other answers.
const C1 = c`
  assert 'if ' in code and 'else' in code, "Use if and else to choose the price."
  assert lines[-1] == 'Quote: 18 dollars', "A 3 kg parcel should cost 18."
  assert quote('1.5') == 'Quote: 10 dollars', "A 1.5 kg parcel should cost 10."
  assert quote('2') == 'Quote: 10 dollars', "Exactly 2 kg should still cost 10 (use <=)."
`;
const C2 = c`
  assert 'elif ' in code, "Add an elif for the middle price."
  assert lines[-1] == 'Quote: 18 dollars', "A 3 kg parcel should cost 18."
  assert quote('1.5') == 'Quote: 10 dollars', "A 1.5 kg parcel should cost 10."
  assert quote('10') == 'Quote: 18 dollars', "Exactly 10 kg should cost 18."
  assert quote('12') == 'Quote: 30 dollars', "A 12 kg parcel should cost 30."
`;
const C3 = c`
  assert ' or ' in code, "Use or to check for either city."
  assert lines[-1] == 'Quote: 25 dollars', "3 kg to Perth should be 18 + 7 = 25."
  assert quote('3', 'sydney') == 'Quote: 18 dollars', "Sydney has no extra fee: 18."
  assert quote('12', 'DARWIN') == 'Quote: 37 dollars', "12 kg to Darwin should be 30 + 7 = 37. (Did you use .lower()?)"
  assert quote('1', '  perth ') == 'Quote: 17 dollars', "Clean the destination with .strip().lower()"
`;
const C4 = c`
  assert ' and ' in code, "Use and: the parcel must be light AND going to Melbourne."
  assert lines[-1] == 'Quote: 25 dollars', "3 kg to Perth should still be 25."
  assert quote('0.5', 'Melbourne') == 'Quote: 0 dollars', "Under 1 kg to Melbourne ships free."
  assert quote('0.5', 'sydney') == 'Quote: 10 dollars', "Under 1 kg to Sydney still costs 10."
  assert quote('3', 'melbourne') == 'Quote: 18 dollars', "3 kg to Melbourne isn't free: 18."
  assert quote('12', 'darwin') == 'Quote: 37 dollars', "12 kg to Darwin should still be 37."
`;
const C5 = c`
  assert lines[-1] == 'Quote: 37 dollars', "3 kg to Perth, express: 18 + 7 + 12 = 37."
  assert quote('3', 'perth', 'no') == 'Quote: 25 dollars', "Without express, 3 kg to Perth is 25."
  assert quote('0.5', 'melbourne', 'Yes') == 'Quote: 12 dollars', "Free shipping, plus express, should be 12. (Did you use .lower()?)"
  assert quote('0.5', 'melbourne', 'no') == 'Quote: 0 dollars', "Under 1 kg to Melbourne, no express, is still free."
  assert quote('12', 'sydney', 'yes') == 'Quote: 42 dollars', "12 kg to Sydney, express: 30 + 12 = 42."
`;
const C6 = C5 + '\n' + c`
  assert acts == [], "No song for a 37 dollar quote. Only sing when the price is 0."
  l2, a2 = again('0.5', 'melbourne', 'no')
  assert a2 == ['sing'], "When the price is 0, your pet should sing."
  assert 'Free shipping' in code, 'Sing "Free shipping!"'
  assert again('12', 'sydney', 'yes')[1] == [], "Only sing when shipping is free."
`;

export default {
  id: 'p4',
  world: 'w4',
  title: 'Shipping Quote Bot',
  emoji: '📦',
  blurb: 'Build a bot that prices a parcel by weight, place and speed.',
  steps: [
    {
      type: 'learn',
      title: 'How much to post it?',
      text: 'Online shops answer the same question all day: **how much will shipping cost?** It depends on the weight, where it\'s going and how fast.\n\nLet\'s build a **quote bot** that asks a few questions and makes the decisions with `if`, `elif` and `else`.\n\nThe checks will re-run your bot with lots of different answers, so it has to work for any parcel, not just one.',
      code: c`
        weight = 3
        if weight <= 2:
            print("Small parcel")
        else:
            print("Big parcel")
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'Right now every parcel costs 10. Make it smarter: parcels up to 2 kg cost `10`, anything heavier costs `18`. Turn `price = 10` into an `if`/`else`. (The app types `3`.)',
      inputs: ['3'],
      starter: S0,
      solution: S1,
      check: { py: chk(C1) },
      hints: [
        'Start with: if weight <= 2:',
        'Indent price = 10 under the if, then add else: with price = 18 under it.',
        'if weight <= 2:\n    price = 10\nelse:\n    price = 18',
      ],
      explain: 'The quote line isn\'t indented, so it always runs, whichever price was chosen.',
    },
    {
      type: 'code',
      q: 'Add a middle tier with `elif`: up to 2 kg is `10`, up to 10 kg is `18`, and anything heavier is `30`.',
      inputs: ['3'],
      starter: S1,
      solution: S2,
      check: { py: chk(C2) },
      hints: [
        'Put the elif between the if part and the else.',
        'elif weight <= 10:\n    price = 18',
        'Then change the price under else to 30.',
      ],
      explain: 'Python checks from the top and stops at the first True one. That\'s why the smallest weight goes first.',
    },
    {
      type: 'code',
      q: 'Far-away places cost more. Before the quote, ask `Destination? ` and clean it with `.strip().lower()` into `place`. If it\'s `"perth"` **or** `"darwin"`, add 7 to the price. (The app types `3`, then ` Perth `.)',
      inputs: ['3', ' Perth '],
      starter: S2,
      solution: S3,
      check: { py: chk(C3) },
      hints: [
        'place = input("Destination? ").strip().lower()',
        'Each side of or needs a full comparison: place == "perth" or place == "darwin"',
        'if place == "perth" or place == "darwin":\n    price += 7',
      ],
      explain: 'Cleaning the answer first means " Perth ", "PERTH" and "perth" all match.',
    },
    {
      type: 'code',
      q: 'Your shop is in Melbourne. Light parcels (under 1 kg) going to `"melbourne"` ship **free**. Add an `if` with `and` that sets `price = 0`.',
      inputs: ['3', ' Perth '],
      starter: S3,
      solution: S4,
      check: { py: chk(C4) },
      hints: [
        'Both things must be True, so use and.',
        'if weight < 1 and place == "melbourne":',
        'Under it (indented): price = 0',
      ],
      explain: '`and` only lets the free deal through when **both** conditions are True.',
    },
    {
      type: 'code',
      q: 'Last question: ask `Express? ` and store it in `express` (use `.lower()`). If it\'s `"yes"`, add 12. Put it after the free shipping rule, so express always costs extra. (The app types `yes`.)',
      inputs: ['3', ' Perth ', 'yes'],
      starter: S4,
      solution: S5,
      check: { py: chk(C5) },
      hints: [
        'express = input("Express? ").lower()',
        'if express == "yes":\n    price += 12',
        'Both lines go just above the print line.',
      ],
      explain: 'Order matters! Because express comes after the free rule, a free parcel sent express costs 12, not 0.',
    },
    {
      type: 'pet',
      q: 'Your pet loves a bargain. At the very end, if the price is `0`, make it `sing("Free shipping!")`.',
      inputs: ['3', ' Perth ', 'yes'],
      starter: S5,
      solution: S6,
      check: { py: chk(C6) },
      hints: [
        'Two equals signs to compare: price == 0',
        'if price == 0:\n    pet.sing("Free shipping!")',
      ],
      explain: 'This time nothing sings, because the quote was 37. The checks tried a free parcel too, and your pet sang.',
    },
    {
      type: 'learn',
      title: 'Ship it!',
      text: 'Here\'s your finished bot, quoting a free little parcel. Tap **Run it** to hear your pet.',
      code: S6,
      inputs: ['0.5', 'Melbourne', 'no'],
      run: true,
      pet: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'Your bot makes five decisions in a row, and the checks proved it works for any parcel. That\'s real business logic.\n\n**Try this yourself:** add `"hobart"` to the far-away places with another `or`, or make parcels over 20 kg cost 50 with one more `elif`.',
    },
  ],
};
