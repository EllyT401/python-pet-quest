import { c } from './util.js';

const SALES = { 'sales.csv': 'day,amount\nMon,120\nTue,95\nWed,210\nThu,150\nFri,185\n' };

const S1 = c`
  import csv

  sales = {}
  with open("sales.csv") as f:
      for row in csv.DictReader(f):
          sales[row["day"]] = int(row["amount"])
  print(len(sales), "days loaded")
`;

const S2 = S1 + '\n\n' + c`
  total = 0
  for day in sales:
      total += sales[day]
`;

const S3 = S2 + '\n\n' + c`
  best_day = ""
  best_amount = 0
  for day, amount in sales.items():
      if amount > best_amount:
          best_day = day
          best_amount = amount
`;

const S4 = S3 + '\n\n' + c`
  average = total / len(sales)
`;

// Plain strings here so the $ signs stay literal.
const S5 = S4 + '\n\n' + [
  'with open("report.txt", "w") as f:',
  '    f.write("Weekly Sales Report\\n")',
  '    f.write(f"Total: ${total}\\n")',
  '    f.write(f"Best day: {best_day} (${best_amount})\\n")',
  '    f.write(f"Average: ${average}\\n")',
].join('\n');

const S6 = S5 + '\n\n' + c`
  with open("report.txt") as f:
      print(f.read())
`;

const LOADED = c`assert ns.get('sales') == {'Mon': 120, 'Tue': 95, 'Wed': 210, 'Thu': 150, 'Fri': 185}, "sales should map each day to its amount as a number. Did you use int()?"`;
const TOTAL = c`assert ns.get('total') == 760, "total should be 760: add up every amount in sales."`;
const BEST = c`assert ns.get('best_day') == 'Wed' and ns.get('best_amount') == 210, "best_day should be 'Wed' and best_amount 210."`;
const AVG = c`assert ns.get('average') == 152, "average should be total divided by the number of days: 152.0"`;
const REPORT = c`
  text = read_file('report.txt')
  assert text is not None, "Write the report to a file called report.txt."
  assert text == 'Weekly Sales Report\nTotal: $760\nBest day: Wed ($210)\nAverage: $152.0\n', "report.txt should have the 4 lines shown, each ending in \\n."
`;

export default {
  id: 'p8',
  world: 'w8',
  title: 'Weekly Report Generator',
  emoji: '📈',
  blurb: 'Turn a week of sales data into a neat report file, automatically.',
  steps: [
    {
      type: 'learn',
      title: 'Your Friday report, done in a second',
      text: 'Lots of jobs have a weekly chore: open the sales spreadsheet, add it up, find the best day, type a summary for the boss.\n\nLet\'s build a script that does it for you. It reads `sales.csv`, works out the total, best day and average, then writes a tidy `report.txt`.\n\nHere\'s the data it will read:',
      files: SALES,
      code: c`
        with open("sales.csv") as f:
            print(f.read())
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'First, load the data. Use `csv.DictReader` to fill the `sales` dictionary so each day maps to its amount **as a number**, like `sales["Mon"] = 120`. Then print `5 days loaded` using `len(sales)`.',
      files: SALES,
      starter: c`
        import csv

        sales = {}
      `,
      solution: S1,
      check: {
        output: '5 days loaded',
        contains: ['DictReader', 'len('],
        py: LOADED,
      },
      hints: [
        'Open sales.csv with with, then loop: for row in csv.DictReader(f):',
        'Store each row: sales[row["day"]] = int(row["amount"])',
        'After the with block: print(len(sales), "days loaded")',
      ],
      explain: 'The whole week now lives in a dictionary, ready to crunch.',
    },
    {
      type: 'code',
      q: 'Add up the week. At the bottom, make `total` start at 0, then loop over `sales` and add each day\'s amount.',
      files: SALES,
      starter: S1,
      solution: S2,
      check: {
        output: '5 days loaded',
        contains: ['for day in sales'],
        py: LOADED + '\n' + TOTAL,
      },
      hints: [
        'total = 0 goes after the print line, not indented.',
        'Looping over a dictionary gives you each key (the day).',
        'for day in sales:\n    total += sales[day]',
      ],
      explain: 'Total sales: done. That\'s the number the boss always asks for first.',
    },
    {
      type: 'code',
      q: 'Find the best day. Start `best_day` as `""` and `best_amount` as `0`. Loop over `sales.items()`, and whenever an amount beats `best_amount`, remember that day and amount.',
      files: SALES,
      starter: S2,
      solution: S3,
      check: {
        contains: ['.items()', 'if '],
        py: LOADED + '\n' + TOTAL + '\n' + BEST,
      },
      hints: [
        'for day, amount in sales.items(): gives you both at once.',
        'if amount > best_amount: then update both variables inside.',
        'if amount > best_amount:\n    best_day = day\n    best_amount = amount',
      ],
      explain: 'This "keep the best so far" pattern finds the top of any list: biggest sale, highest score, longest call.',
    },
    {
      type: 'code',
      q: 'Work out the `average` sale per day: the total divided by how many days there are.',
      files: SALES,
      starter: S3,
      solution: S4,
      check: {
        contains: ['len(sales)'],
        py: LOADED + '\n' + TOTAL + '\n' + BEST + '\n' + AVG,
      },
      hints: [
        'You already have total, and len(sales) counts the days.',
        'Dividing with / gives a decimal answer.',
        'average = total / len(sales)',
      ],
      explain: '760 divided by 5 days is 152.0 a day.',
    },
    {
      type: 'code',
      q: 'Now write `report.txt` in `"w"` mode with these 4 lines (use f-strings for the numbers):\n\n`Weekly Sales Report`\n`Total: $760`\n`Best day: Wed ($210)`\n`Average: $152.0`',
      files: SALES,
      starter: S4,
      solution: S5,
      check: {
        contains: ['open(', 'f"'],
        py: LOADED + '\n' + TOTAL + '\n' + BEST + '\n' + AVG + '\n' + REPORT,
      },
      hints: [
        'Open report.txt with with open("report.txt", "w") as f:',
        'Write one line at a time, each ending in \\n. A $ in an f-string is just a normal character.',
        'f.write(f"Total: ${total}\\n")\nf.write(f"Best day: {best_day} (${best_amount})\\n")',
      ],
      explain: 'The report file exists now. You could email it, print it or drop it in a shared folder.',
    },
    {
      type: 'code',
      q: 'Finish it off: open `report.txt` again, read it and print it so you can see the finished report.',
      files: SALES,
      starter: S5,
      solution: S6,
      check: {
        output: '5 days loaded\nWeekly Sales Report\nTotal: $760\nBest day: Wed ($210)\nAverage: $152.0',
        contains: ['.read()'],
        py: REPORT,
      },
      hints: [
        'Open it with no mode (that means read).',
        'Use f.read() inside a print().',
        'with open("report.txt") as f:\n    print(f.read())',
      ],
      explain: 'Run it any week with a new sales.csv and the report writes itself!',
    },
    {
      type: 'learn',
      title: 'You built a report generator! 🎉',
      text: 'Your script reads a spreadsheet, crunches the numbers and writes a report, in about 25 lines. Next Friday, that\'s one tap instead of twenty minutes.\n\n**Make it yours:** add a `Worst day:` line, using the same "best so far" idea but with `<`. Or open `log.txt` in `"a"` mode and add a line each time the report runs.',
    },
  ],
};
