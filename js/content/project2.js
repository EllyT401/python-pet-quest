import { c } from './util.js';

// The program after each step. Each step's starter is the one before.
const S0 = '# Pay calculator\n';
const S1 = c`
  # Pay calculator
  hours = 38
  rate = 32.5
  pay = hours * rate
  print("Weekly pay:", pay)
`;
const S2 = c`
  # Pay calculator
  hours = 38
  rate = 32.5
  pay = hours * rate
  print("Weekly pay:", pay)
  days = hours // 8
  extra = hours % 8
  print("That's", days, "days and", extra, "hours")
`;
const S3 = c`
  # Pay calculator
  hours = 38
  rate = 32.5
  pay = hours * rate
  print("Weekly pay:", pay)
  days = hours // 8
  extra = hours % 8
  print("That's", days, "days and", extra, "hours")
  tax = pay * 0.2
  take_home = pay - tax
  print("Take home:", round(take_home, 2))
`;
const S4 = c`
  # Pay calculator
  hours = 38
  rate = 32.5
  pay = hours * rate
  print("Weekly pay:", pay)
  days = hours // 8
  extra = hours % 8
  print("That's", days, "days and", extra, "hours")
  tax = pay * 0.2
  take_home = pay - tax
  print("Take home:", round(take_home, 2))
  yearly = take_home * 52
  yearly += 1000
  print("Monthly:", round(yearly / 12, 2))
`;
const S5 = c`
  # Pay calculator
  hours = 38
  rate = 32.5
  pay = hours * rate
  print("Weekly pay:", pay)
  days = hours // 8
  extra = hours % 8
  print("That's", days, "days and", extra, "hours")
  tax = pay * 0.2
  take_home = pay - tax
  print("Take home:", round(take_home, 2))
  yearly = take_home * 52
  yearly += 1000
  print("Monthly:", round(yearly / 12, 2))
  new_rate = rate * 1.03 ** 2
  print("Rate in 2 years:", round(new_rate, 2))
`;

// Whole-program checks, built up step by step.
const C1 = c`
  assert ns.get('hours') == 38, "Make a variable hours that holds 38."
  assert ns.get('rate') == 32.5, "Make a variable rate that holds 32.5."
  assert ns.get('pay') == 38 * 32.5, "pay should be hours * rate."
  assert len(lines) >= 1 and lines[0] == 'Weekly pay: 1235.0', 'The first line should be "Weekly pay: 1235.0".'
  assert '1235' not in code, "Let Python work out the pay from hours and rate."
`;
const C2 = C1 + '\n' + c`
  assert ns.get('days') == 4, "days should be hours // 8 (that's 4)."
  assert ns.get('extra') == 6, "extra should be hours % 8 (that's 6)."
  assert '//' in code and '%' in code, "Use // for whole days and % for the hours left over."
  assert len(lines) >= 2 and lines[1] == "That's 4 days and 6 hours", 'Line 2 should be "That\'s 4 days and 6 hours".'
`;
const C3 = C2 + '\n' + c`
  assert abs(ns.get('tax', 0) - 247) < 0.01, "tax should be pay * 0.2 (20% of pay)."
  assert abs(ns.get('take_home', 0) - 988) < 0.01, "take_home should be pay - tax."
  assert 'round(' in code, "Use round(take_home, 2) when you print it."
  assert len(lines) >= 3 and lines[2] == 'Take home: 988.0', 'Line 3 should be "Take home: 988.0".'
  assert '988' not in code and '247' not in code, "Let Python do the tax maths."
`;
const C4 = C3 + '\n' + c`
  assert abs(ns.get('yearly', 0) - 52376) < 0.01, "yearly should be take_home * 52, then += 1000 for the bonus."
  assert '+=' in code, "Add the bonus with yearly += 1000"
  assert len(lines) >= 4 and lines[3] == 'Monthly: 4364.67', 'Line 4 should be "Monthly: 4364.67".'
  assert '4364' not in code, "Let Python work out the monthly amount."
`;
const C5 = C4 + '\n' + c`
  assert abs(ns.get('new_rate', 0) - 34.47925) < 0.0001, "new_rate should be rate * 1.03 ** 2"
  assert '**' in code, "Use ** for the power: 1.03 ** 2"
  assert len(lines) >= 5 and lines[4] == 'Rate in 2 years: 34.48', 'Line 5 should be "Rate in 2 years: 34.48".'
`;

export default {
  id: 'p2',
  world: 'w2',
  title: 'Pay Calculator',
  emoji: '💰',
  blurb: 'Build a tool that works out a week of pay, tax and more.',
  steps: [
    {
      type: 'learn',
      title: 'Where does my pay go?',
      text: 'Payslips are full of maths: hours, rates, tax, take-home pay. Let\'s build a **pay calculator** that does it all for you.\n\nThe trick is to keep every number in a **variable**. Change the hours or the rate at the top, and every answer below updates by itself.',
      code: c`
        hours = 38
        rate = 32.5
        print(hours * rate)
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'You work `38` hours at `32.5` dollars an hour. Make variables `hours` and `rate`, then `pay = hours * rate`, then print `Weekly pay:` and the pay.',
      starter: S0,
      solution: S1,
      check: { py: C1 },
      hints: [
        'hours = 38 and rate = 32.5, each on its own line.',
        'pay = hours * rate',
        'print("Weekly pay:", pay)',
      ],
      explain: 'Your first payslip line. `*` with a decimal gives a float, so you see `1235.0`.',
    },
    {
      type: 'code',
      q: 'How many full 8-hour days is that? Add `days = hours // 8` and `extra = hours % 8`, then print `That\'s 4 days and 6 hours` using the variables.',
      starter: S1,
      solution: S2,
      check: { py: C2 },
      hints: [
        '`//` gives whole days, `%` gives the hours left over.',
        'days = hours // 8\nextra = hours % 8',
        'print("That\'s", days, "days and", extra, "hours")',
      ],
      explain: '`//` and `%` are a team: one counts the full groups, the other finds what\'s left.',
    },
    {
      type: 'code',
      q: 'Tax time. Take 20% tax with `tax = pay * 0.2`, then work out `take_home = pay - tax`. Print `Take home:` and `round(take_home, 2)`.',
      starter: S2,
      solution: S3,
      check: { py: C3 },
      hints: [
        '20% is 0.2, so tax = pay * 0.2',
        'take_home = pay - tax',
        'print("Take home:", round(take_home, 2))',
      ],
      explain: 'Rounding money to 2 places keeps it tidy, even when float maths gets messy.',
    },
    {
      type: 'code',
      q: 'There are 52 weeks a year. Set `yearly = take_home * 52`, add a `1000` dollar bonus with `+=`, then print `Monthly:` and `round(yearly / 12, 2)`.',
      starter: S3,
      solution: S4,
      check: { py: C4 },
      hints: [
        'yearly = take_home * 52',
        'yearly += 1000',
        'print("Monthly:", round(yearly / 12, 2))',
      ],
      explain: '`+=` adds to what\'s already in the box. Handy for bonuses, totals and tallies.',
    },
    {
      type: 'predict',
      q: 'Before the last step: what does this print?',
      code: c`print(2 ** 3)`,
      options: ['8', '6', '5'],
      answer: 0,
      explain: '`**` means "to the power of": 2 × 2 × 2 is 8.',
    },
    {
      type: 'code',
      q: 'You get a 3% raise each year. Your rate in 2 years is `rate * 1.03 ** 2`. Store it in `new_rate` and print `Rate in 2 years:` with it rounded to 2 places.',
      starter: S4,
      solution: S5,
      check: { py: C5 },
      hints: [
        'new_rate = rate * 1.03 ** 2',
        'print("Rate in 2 years:", round(new_rate, 2))',
      ],
      explain: 'Python does `**` before `*`, so it works out 1.03 squared first, then multiplies.',
    },
    {
      type: 'learn',
      title: 'Payday!',
      text: 'Here\'s your finished calculator. Tap **Run it** to see the full report.',
      code: S5,
      run: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'You built a real pay calculator. Every answer comes from two numbers at the top.\n\n**Try this yourself:** change `hours` to `20` or `rate` to your own hourly rate, run it, and watch every line update. Or add a line for 11.5% super: `super_pay = pay * 0.115`.',
    },
  ],
};
