import { c } from './util.js';

// Helper for checks: runs the learner's code again with one number in the
// list swapped, so hard-coded answers can't pass.
// rerun('600', '250') -> (lines, variables, acts)
const RERUN = c`
  import io, contextlib
  def rerun(old, new):
      buf = io.StringIO()
      acts2 = []
      g = {'pet': type(pet)('Pet', acts2)}
      with contextlib.redirect_stdout(buf):
          exec(code.replace(old, new), g)
      return buf.getvalue().strip().split('\n'), g, [a['a'] for a in acts2]
`;

// The program after each step. Each step's starter is the one before.
const S0 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
`;
const S1 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
  sales.append(330)
  total = sum(sales)
  print("Total:", total)
`;
const S2 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
  sales.append(330)
  total = sum(sales)
  print("Total:", total)
  print("Average:", round(total / len(sales), 1))
`;
const S3 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
  sales.append(330)
  total = sum(sales)
  print("Total:", total)
  print("Average:", round(total / len(sales), 1))
  best = 0
  for s in sales:
      if s > best:
          best = s
  print("Best day:", best)
`;
const S4 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
  sales.append(330)
  total = sum(sales)
  print("Total:", total)
  print("Average:", round(total / len(sales), 1))
  best = 0
  for s in sales:
      if s > best:
          best = s
  print("Best day:", best)
  hits = 0
  for s in sales:
      if s >= 400:
          hits += 1
  print("Days on target:", hits)
`;
const S5 = c`
  # Weekly sales report
  sales = [420, 380, 510, 290, 600, 450]
  sales.append(330)
  total = sum(sales)
  print("Total:", total)
  print("Average:", round(total / len(sales), 1))
  best = 0
  for s in sales:
      if s > best:
          best = s
  print("Best day:", best)
  hits = 0
  for s in sales:
      if s >= 400:
          hits += 1
          pet.backflip()
  print("Days on target:", hits)
`;

// Whole-program checks, built up step by step.
const C1 = RERUN + '\n' + c`
  assert ns.get('sales') == [420, 380, 510, 290, 600, 450, 330], "Add Sunday's 330 to the end of sales with .append(330)"
  assert '.append(' in code, "Use sales.append(330)"
  assert ns.get('total') == 2980, "total should be sum(sales)."
  assert len(lines) >= 1 and lines[0] == 'Total: 2980', 'The first line should be "Total: 2980".'
  assert '2980' not in code, "Let Python add up the list."
`;
const C2 = C1 + '\n' + c`
  assert len(lines) >= 2 and lines[1] == 'Average: 425.7', 'Line 2 should be "Average: 425.7".'
  assert 'len(sales)' in code, "Divide by len(sales), so it works for any number of days."
  assert '425' not in code, "Let Python work out the average."
`;
const C3 = C2 + '\n' + c`
  assert 'for ' in code and 'if ' in code, "Use a for loop with an if inside to find the best day."
  assert 'max(' not in code, "Find it with your own loop this time (no max)."
  assert ns.get('best') == 600, "best should end up as 600."
  assert len(lines) >= 3 and lines[2] == 'Best day: 600', 'Line 3 should be "Best day: 600".'
  l2, g2, _ = rerun('600', '250')
  assert g2.get('best') == 510 and l2[2] == 'Best day: 510', "Your loop should find the biggest sale, whatever the numbers are."
`;
const C4 = C3 + '\n' + c`
  assert code.count('for ') >= 2, "Use a second for loop to count the target days."
  assert ns.get('hits') == 4, "hits should count the days with sales of 400 or more (that's 4)."
  assert len(lines) >= 4 and lines[3] == 'Days on target: 4', 'Line 4 should be "Days on target: 4".'
  l2, g2, _ = rerun('420', '120')
  assert g2.get('hits') == 3 and l2[3] == 'Days on target: 3', "Count with your loop, so it works for any week."
`;
const C5 = C4 + '\n' + c`
  assert acts == ['backflip'] * 4, "Your pet should backflip once for each target day (4 times)."
  _, _, a2 = rerun('420', '120')
  assert a2 == ['backflip'] * 3, "Put pet.backflip() inside the if, so it happens once per target day."
`;

export default {
  id: 'p5',
  world: 'w5',
  title: 'Weekly Sales Report',
  emoji: '📈',
  blurb: 'Turn a week of sales into a report, and celebrate the big days.',
  steps: [
    {
      type: 'learn',
      title: 'How did the week go?',
      text: 'Every Monday, someone in an office somewhere adds up last week\'s sales by hand. Let\'s make Python do it!\n\nYou\'ll build a **sales report** from a list of daily sales: the total, the average, the best day, and how many days hit the **target of 400**. Your pet will celebrate every good day.\n\nThe checks will swap numbers in the list and re-run your code, so it must really do the work.',
      code: c`
        sales = [420, 380, 510]
        for s in sales:
            print(s)
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'Sunday\'s sales came in late. Add `330` to the end of `sales` with `.append()`. Then set `total = sum(sales)` and print `Total:` and the total.',
      starter: S0,
      solution: S1,
      check: { py: C1 },
      hints: [
        'sales.append(330)',
        'total = sum(sales)',
        'print("Total:", total)',
      ],
      explain: 'Seven days, one list, one line to add it all up.',
    },
    {
      type: 'code',
      q: 'Add a line that prints `Average:` and the total divided by the number of days, rounded to 1 decimal place.',
      starter: S1,
      solution: S2,
      check: { py: C2 },
      hints: [
        'The number of days is len(sales).',
        'total / len(sales) is the average. Wrap it in round(..., 1).',
        'print("Average:", round(total / len(sales), 1))',
      ],
      explain: 'Using `len(sales)` instead of 7 means it still works for a fortnight, or a whole year.',
    },
    {
      type: 'predict',
      q: 'Here\'s a trick for finding the biggest number: keep the **best so far**, and swap it whenever you see a bigger one. What prints?',
      code: c`
        best = 0
        for n in [3, 8, 5]:
            if n > best:
                best = n
        print(best)
      `,
      options: ['8', '5', '3'],
      answer: 0,
      explain: 'best goes 0, then 3, then 8. 5 isn\'t bigger than 8, so best stays 8.',
    },
    {
      type: 'code',
      q: 'Use that trick on `sales`. Start `best = 0`, loop through the sales, and swap in any sale bigger than `best`. After the loop, print `Best day:` and `best`.',
      starter: S2,
      solution: S3,
      check: { py: C3 },
      hints: [
        'best = 0\nfor s in sales:',
        'Inside the loop (4 spaces): if s > best:\nInside the if (8 spaces): best = s',
        'After the loop, not indented: print("Best day:", best)',
      ],
      explain: 'Loop, compare, keep the winner. The same pattern finds the hottest day, the cheapest quote or the longest email.',
    },
    {
      type: 'code',
      q: 'How many days hit the target? Start `hits = 0`, loop through `sales` again, and add 1 for every sale of `400` or more. Print `Days on target:` and `hits`.',
      starter: S3,
      solution: S4,
      check: { py: C4 },
      hints: [
        'hits = 0\nfor s in sales:',
        'Inside the loop:\n    if s >= 400:\n        hits += 1',
        'After the loop: print("Days on target:", hits)',
      ],
      explain: 'A counter that starts at 0 and goes up by 1 inside an if. You\'ll use this one forever.',
    },
    {
      type: 'pet',
      q: 'Party time! Make your pet do a `backflip()` once for **every** target day. One line, but put it in the right place.',
      starter: S4,
      solution: S5,
      check: { py: C5 },
      hints: [
        'It should happen each time a sale hits the target.',
        'Put it inside the if, under hits += 1, with the same 8 spaces.',
        '        pet.backflip()',
      ],
      explain: 'Four target days, four backflips. Indentation decided exactly when it happens.',
    },
    {
      type: 'learn',
      title: 'Report ready!',
      text: 'Here\'s your finished sales report. Tap **Run it** and count the backflips.',
      code: S5,
      run: true,
      pet: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'You turned a list of numbers into a real report, with a celebration built in. Next Monday, swap in new numbers and it\'s done in a second.\n\n**Try this yourself:** change the target from `400` to `500` and see how many backflips you get. Or find the worst day too, by keeping `worst = 1000` and swapping in anything smaller.',
    },
  ],
};
