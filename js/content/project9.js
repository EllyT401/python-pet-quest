import { c } from './util.js';

const FILES = {
  'expenses.csv':
    'week,category,amount\n' +
    '1,food,85\n1,transport,30\n1,fun,45\n' +
    '2,food,92\n2,bills,150\n2,fun,20\n' +
    '3,food,78\n3,transport,30\n' +
    '4,food,105\n4,fun,65\n',
};

const S1 = c`
  import csv

  total = 0
  with open("expenses.csv") as f:
      for row in csv.DictReader(f):
          amount = float(row["amount"])
          total = total + amount
  print(f"Total: ${'$'}{total}")
`;

const S2 = c`
  import csv

  total = 0
  totals = {}
  with open("expenses.csv") as f:
      for row in csv.DictReader(f):
          amount = float(row["amount"])
          total = total + amount
          cat = row["category"]
          totals[cat] = totals.get(cat, 0) + amount
  print(f"Total: ${'$'}{total}")
`;

const S3 = c`
  import csv

  total = 0
  totals = {}
  with open("expenses.csv") as f:
      for row in csv.DictReader(f):
          amount = float(row["amount"])
          total = total + amount
          cat = row["category"]
          totals[cat] = totals.get(cat, 0) + amount
  biggest = max(totals, key=totals.get)
  print(f"Total: ${'$'}{total}")
  print(f"Biggest: {biggest}")
`;

const S4 = c`
  import csv

  total = 0
  weeks = 0
  totals = {}
  with open("expenses.csv") as f:
      for row in csv.DictReader(f):
          amount = float(row["amount"])
          total = total + amount
          cat = row["category"]
          totals[cat] = totals.get(cat, 0) + amount
          weeks = max(weeks, int(row["week"]))
  biggest = max(totals, key=totals.get)
  per_week = total / weeks
  print(f"Total: ${'$'}{total}")
  print(f"Biggest: {biggest}")
  print(f"Per week: ${'$'}{per_week}")
`;

const S5 = S4 + '\n' + c`
  for cat, amt in totals.items():
      print(f"{cat:<10}" + "#" * int(amt / 20))
`;

const S6 = S5 + '\n' + c`
  if per_week < 200:
      print("Verdict: under budget, nice work!")
      pet.backflip()
  else:
      print("Verdict: over budget, time to save.")
      pet.say("Let's save!")
`;

const SUMMARY = 'Total: $700.0\nBiggest: food\nPer week: $175.0';
const CHART = 'food      ##################\ntransport ###\nfun       ######\nbills     #######';

export default {
  id: 'p9',
  world: 'w9',
  title: 'Budget Analyser',
  emoji: '💸',
  blurb: 'Turn a month of expenses into totals, a chart and a verdict.',
  steps: [
    {
      type: 'learn',
      title: 'Where did the money go?',
      text: 'You\'ve got a month of spending in `expenses.csv`: the week, a category and an amount.\n\nLet\'s build a **Budget Analyser** that adds it all up, finds the biggest spend, works out the cost per week, draws a chart and gives a verdict. Your pet will react too!\n\nHere\'s the file.',
      files: FILES,
      code: c`
        with open("expenses.csv") as f:
            print(f.read())
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'Step 1: the grand total. Inside the loop, the starter prints each amount. Instead, add `amount` to `total`. Then (not indented) print `f"Total: ${total}"`. The `$` before the `{` is just a dollar sign.',
      files: FILES,
      starter: c`
        import csv

        total = 0
        with open("expenses.csv") as f:
            for row in csv.DictReader(f):
                amount = float(row["amount"])
                print(amount)
      `,
      solution: S1,
      check: {
        output: 'Total: $700.0',
        contains: ['amount'],
        py: c`assert ns.get('total') == 700, "Add each amount to total inside the loop."`,
      },
      hints: [
        'Swap print(amount) for total = total + amount',
        'The print goes after the loop, with no spaces in front.',
        '        total = total + amount\nprint(f"Total: ${total}")',
      ],
      explain: '$700 in a month. Now let\'s see where it went.',
    },
    {
      type: 'code',
      q: 'Step 2: totals per category. Make an empty `totals = {}` above the loop. Inside the loop, grab `cat = row["category"]` and add `amount` to `totals[cat]`.',
      files: FILES,
      starter: S1,
      solution: S2,
      check: {
        output: 'Total: $700.0',
        contains: ['.get('],
        py: c`
          assert ns.get('total') == 700, "Keep adding to total."
          assert ns.get('totals') == {'food': 360, 'transport': 60, 'fun': 130, 'bills': 150}, "totals should hold the spending per category."
        `,
      },
      hints: [
        'totals = {} goes next to total = 0',
        'Inside the loop: cat = row["category"]',
        '        cat = row["category"]\n        totals[cat] = totals.get(cat, 0) + amount',
      ],
      explain: 'Every row is now sorted into its category, in the same single pass through the file.',
    },
    {
      type: 'code',
      q: 'Step 3: the biggest spend. After the loop, make `biggest` with `max(totals, key=totals.get)` and print `f"Biggest: {biggest}"` under the total.',
      files: FILES,
      starter: S2,
      solution: S3,
      check: {
        output: 'Total: $700.0\nBiggest: food',
        contains: ['max('],
        py: c`assert ns.get('biggest') == 'food', "biggest should be the category with the largest total."`,
      },
      hints: [
        'biggest = max(totals, key=totals.get)',
        'Add print(f"Biggest: {biggest}") after the Total print.',
        'biggest = max(totals, key=totals.get)\n(and at the end:)\nprint(f"Biggest: {biggest}")',
      ],
      explain: 'Food wins. No surprise, but now you have proof!',
    },
    {
      type: 'code',
      q: 'Step 4: cost per week. Start `weeks = 0` at the top. `max()` also works on two numbers and gives back the bigger one. In the loop, keep the biggest week number with `weeks = max(weeks, int(row["week"]))`. After the loop make `per_week = total / weeks` and print `f"Per week: ${per_week}"`.',
      files: FILES,
      starter: S3,
      solution: S4,
      check: {
        output: SUMMARY,
        contains: ['int(row["week"])'],
        py: c`
          assert ns.get('weeks') == 4, "weeks should end up as the biggest week number in the file."
          assert ns.get('per_week') == 175, "per_week is total divided by weeks."
        `,
      },
      hints: [
        'weeks = 0 goes up with total = 0',
        'In the loop: weeks = max(weeks, int(row["week"]))',
        'per_week = total / weeks\nprint(f"Per week: ${per_week}")',
      ],
      explain: '`max()` with two numbers keeps whichever is bigger, so `weeks` ends on the last week. No typing in 4 by hand!',
    },
    {
      type: 'code',
      q: 'Step 5: the chart. At the end, loop over `totals.items()`. Print each category padded to 10 wide, then one `#` for every $20 (`int(amt / 20)`).',
      files: FILES,
      starter: S4,
      solution: S5,
      check: {
        output: SUMMARY + '\n' + CHART,
        contains: ['for cat', ':<10', 'int('],
      },
      hints: [
        'for cat, amt in totals.items():',
        'The bar is "#" * int(amt / 20). The label is f"{cat:<10}"',
        'for cat, amt in totals.items():\n    print(f"{cat:<10}" + "#" * int(amt / 20))',
      ],
      explain: 'Food\'s bar is three times longer than anything else. A picture says it all.',
    },
    {
      type: 'pet',
      q: 'Step 6: the verdict. If `per_week` is under 200, print `Verdict: under budget, nice work!` and `pet.backflip()`. Otherwise print `Verdict: over budget, time to save.` and `pet.say("Let\'s save!")`.',
      files: FILES,
      starter: S5,
      solution: S6,
      check: {
        output: SUMMARY + '\n' + CHART + '\nVerdict: under budget, nice work!',
        contains: ['if per_week', 'else'],
        py: c`assert acts == ['backflip'], "$175 a week is under 200, so your pet should backflip."`,
      },
      petStats: { energy: 8 },
      hints: [
        'Start with if per_week < 200:',
        'Indent the print and pet.backflip() under it, then add else: with the other two lines.',
        'if per_week < 200:\n    print("Verdict: under budget, nice work!")\n    pet.backflip()\nelse:\n    print("Verdict: over budget, time to save.")\n    pet.say("Let\'s save!")',
      ],
      explain: 'Under budget, and your pet is thrilled about it!',
    },
    {
      type: 'learn',
      title: 'Your Budget Analyser',
      text: 'Here\'s the whole thing. Run it and enjoy the report!',
      files: FILES,
      code: S6,
      run: true,
      pet: true,
    },
    {
      type: 'learn',
      title: 'You built a data tool! 🎉',
      text: 'You read a CSV, grouped the spending, found the biggest category, worked out a weekly cost, drew a chart and gave a verdict. That\'s a real analysis, the kind people do in spreadsheets every day.\n\n**Try this yourself:** change the budget to 150 and see how the verdict (and your pet) changes. Or point it at your own spending, exported from your bank as a CSV.',
    },
  ],
};
