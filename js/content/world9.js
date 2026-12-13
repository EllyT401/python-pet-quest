import { c } from './util.js';

const SALES_CSV = 'day,amount\nMon,120.5\nTue,80\nWed,200\nThu,99.5\n';
const STEPS_CSV = 'day,steps\nMon,4000\nTue,6500\nWed,5200\nThu,8100\nFri,3700\n';
const EXPENSES_CSV = 'category,amount\nfood,120\nrent,450\nfun,60\nfood,80\ntransport,60\nfun,50\n';

export default {
  id: 'w9',
  title: 'Data Dunes',
  emoji: '📊',
  color: '#d97706',
  blurb: 'Crunch numbers, sort and group data, and find the patterns hiding in it.',
  lessons: [
    // ---------------------------------------------------------------
    {
      id: 'w9l1',
      title: 'Quick stats',
      emoji: '🧮',
      steps: [
        {
          type: 'learn',
          title: 'Four handy helpers',
          text: 'Python has built-in helpers for a list of numbers:\n\n`min()` the smallest\n\n`max()` the biggest\n\n`sum()` everything added up\n\n`len()` how many items',
          code: c`
            sales = [120, 80, 200, 100]
            print(min(sales))
            print(max(sales))
            print(sum(sales))
            print(len(sales))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            scores = [4, 9, 2, 7]
            print(max(scores) - min(scores))
          `,
          options: ['7', '9', '2', '22'],
          answer: 0,
          explain: '`max()` is 9 and `min()` is 2, so 9 - 2 is 7. That gap is called the **range** of the data.',
        },
        {
          type: 'learn',
          title: 'Average and round()',
          text: 'The **average** is the total divided by how many: `sum(nums) / len(nums)`.\n\n`/` always gives a decimal (a **float**), like `125.0`.\n\n`round(number, 1)` keeps 1 decimal place. `round(number)` gives a whole number.',
          code: c`
            sales = [120, 80, 200, 103]
            average = sum(sales) / len(sales)
            print(average)
            print(round(average, 1))
            print(round(average))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(round(7.46, 1))`,
          options: ['7.5', '7.46', '7', '7.4'],
          answer: 0,
          explain: 'Keeping 1 decimal place: 7.46 is closer to 7.5 than to 7.4.',
        },
        {
          type: 'code',
          q: 'Here are a week of step counts. Make `total` (the sum), `best` (the biggest day) and `average`. Print all three.',
          starter: c`
            steps = [4000, 6500, 5200, 8100, 3700]
          `,
          solution: c`
            steps = [4000, 6500, 5200, 8100, 3700]
            total = sum(steps)
            best = max(steps)
            average = total / len(steps)
            print(total, best, average)
          `,
          check: {
            contains: ['sum(', 'max(', 'len('],
            py: c`
              assert ns.get('total') == 27500, "total should be sum(steps)."
              assert ns.get('best') == 8100, "best should be max(steps)."
              assert ns.get('average') == 5500, "average is the total divided by len(steps)."
              assert '5500' in output, "Print your three answers."
            `,
          },
          hints: [
            'total = sum(steps) and best = max(steps)',
            'The average is total divided by how many: len(steps)',
            'average = total / len(steps)\nprint(total, best, average)',
          ],
          explain: 'Three numbers that sum up a whole week. Swap in a year of data and the code stays the same.',
        },
        {
          type: 'fix',
          q: 'This should print the average of **all** the hours, rounded to 1 decimal place. But someone typed the count by hand, and it\'s wrong. Fix it so it works for any length of list.',
          starter: c`
            hours = [7.5, 8, 6.5, 9, 8]
            average = sum(hours) / 4
            print(round(average, 1))
          `,
          solution: c`
            hours = [7.5, 8, 6.5, 9, 8]
            average = sum(hours) / len(hours)
            print(round(average, 1))
          `,
          check: {
            output: '7.8',
            contains: ['len(hours)'],
            py: c`assert ns.get('average') == 7.8, "Divide by len(hours), not a typed-in number."`,
          },
          hints: [
            'How many items are in hours? Count them.',
            'Let Python count for you with len(hours).',
            'average = sum(hours) / len(hours)',
          ],
          explain: 'Never type a count by hand. `len()` stays right even when the list grows.',
        },
      ],
      cheat: {
        text: '`min`, `max`, `sum` and `len` work on any list of numbers. Average = sum / len. `round(x, 1)` keeps 1 decimal place.',
        code: c`
          sales = [120, 80, 200, 103]
          print(min(sales), max(sales))
          average = sum(sales) / len(sales)
          print(round(average, 1))  # 125.8
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l2',
      title: 'Sorting',
      emoji: '🔀',
      steps: [
        {
          type: 'learn',
          title: 'sorted()',
          text: '`sorted(list)` gives you a **new** list in order, smallest first. Your original list stays as it was.\n\nAdd `reverse=True` to get biggest first.\n\nIt works on words too: they go in A to Z order.',
          code: c`
            sales = [300, 120, 450, 90]
            print(sorted(sales))
            print(sorted(sales, reverse=True))
            print(sales)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            nums = [5, 1, 4]
            print(sorted(nums))
            print(nums)
          `,
          options: ['[1, 4, 5]\n[5, 1, 4]', '[1, 4, 5]\n[1, 4, 5]', '[5, 4, 1]\n[5, 1, 4]'],
          answer: 0,
          explain: '`sorted()` makes a sorted **copy**. `nums` itself is untouched, so it still prints `[5, 1, 4]`.',
        },
        {
          type: 'learn',
          title: 'Top 3 with a slice',
          text: 'A **slice** grabs part of a list. `list[:3]` means "from the start, up to (not including) index 3", so the first 3 items.\n\nSort biggest first, then slice, and you have a top 3!',
          code: c`
            scores = [70, 95, 80, 60, 88]
            ranked = sorted(scores, reverse=True)
            print(ranked[:3])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            scores = [70, 95, 80, 60, 88]
            top = sorted(scores, reverse=True)
            print(top[:2])
          `,
          options: ['[95, 88]', '[70, 95]', '[60, 70]', '[95, 88, 80]'],
          answer: 0,
          explain: 'Biggest first gives `[95, 88, 80, 70, 60]`. The slice `[:2]` keeps the first two.',
        },
        {
          type: 'learn',
          title: '.sort() changes the list',
          text: 'Lists also have a `.sort()` method. It sorts the list **in place** (the list itself changes) and gives back nothing, which Python calls `None`.\n\nSo use `nums.sort()` on its own line. Never write `x = nums.sort()`: x would be `None`!\n\nNot sure which? `sorted()` is the safe choice.',
          code: c`
            nums = [3, 1, 2]
            nums.sort()
            print(nums)
          `,
          run: true,
        },
        {
          type: 'fix',
          q: 'This should print the top 3 sales, `[450, 300, 210]`, but it crashes. Fix it using `sorted()`.',
          starter: c`
            sales = [300, 120, 450, 90, 210]
            top = sales.sort(reverse=True)
            print(top[:3])
          `,
          solution: c`
            sales = [300, 120, 450, 90, 210]
            top = sorted(sales, reverse=True)
            print(top[:3])
          `,
          check: {
            output: '[450, 300, 210]',
            contains: ['sorted('],
            py: c`assert ns.get('top') == [450, 300, 210, 120, 90], "top should be the whole list, sorted biggest first."`,
          },
          hints: [
            '.sort() gives back None, so top ends up as None.',
            'sorted(sales, reverse=True) gives back a new sorted list.',
            'top = sorted(sales, reverse=True)',
          ],
          explain: '`sorted()` hands you the new list, so you can store it in a variable and slice it.',
        },
        {
          type: 'order',
          q: 'Put these in order to sort the race times (fastest = smallest) and print the 3 fastest.',
          lines: ['times = [42, 37, 51, 29]', 'times.sort()', 'fastest = times[:3]', 'print(fastest)'],
          explain: 'Make the list, sort it in place, slice the first 3, then print.',
        },
      ],
      cheat: {
        text: '`sorted()` makes a new sorted list. `reverse=True` puts the biggest first. `[:3]` takes the first 3. `.sort()` changes the list itself.',
        code: c`
          sales = [300, 120, 450, 90]
          top = sorted(sales, reverse=True)
          print(top[:3])  # top 3
          sales.sort()    # sorts sales itself
          print(sales)
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l3',
      title: 'Mean and median',
      emoji: '⚖️',
      steps: [
        {
          type: 'learn',
          title: 'The statistics module',
          text: 'Python comes with a **module** (a toolbox of extra code) called `statistics`. Like `csv`, you `import` it at the top first.\n\n`statistics.mean(nums)` is the average.\n\n`statistics.median(nums)` is the **middle** value once the numbers are sorted.',
          code: c`
            import statistics
            ages = [3, 9, 1, 5, 7]
            print(statistics.mean(ages))
            print(statistics.median(ages))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            import statistics
            print(statistics.median([3, 9, 1]))
          `,
          options: ['3', '9', '4.33', '1'],
          answer: 0,
          explain: 'Sorted, the list is `[1, 3, 9]`. The middle one is 3.',
        },
        {
          type: 'learn',
          title: 'An even number of items',
          text: 'With an even count there are **two** middle values. The median is halfway between them.\n\n`[2, 4, 6, 8]` has 4 and 6 in the middle, so the median is 5.0.',
          code: c`
            import statistics
            print(statistics.median([2, 4, 6, 8]))
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'When median wins',
          text: 'One huge number (an **outlier**) drags the mean up. The median barely notices.\n\nHere, five people earn about $50k, and one boss earns $500k. Which number tells you what a **typical** person earns?',
          code: c`
            import statistics
            pay = [50, 52, 55, 58, 500]
            print(statistics.mean(pay))
            print(statistics.median(pay))
          `,
          run: true,
        },
        {
          type: 'mcq',
          q: 'A street has house prices of $600k, $650k, $700k and one mansion at $9 million. Which gives the better idea of a **typical** house?',
          options: ['The median', 'The mean', 'The max'],
          answer: 0,
          explain: 'The mansion drags the mean way up. The median sits in the middle and ignores how extreme the mansion is.',
        },
        {
          type: 'predict',
          code: c`
            import statistics
            prices = [2, 3, 4, 100]
            print(statistics.median(prices))
          `,
          options: ['3.5', '27.25', '3', '4'],
          answer: 0,
          explain: 'Four items, so the middle two are 3 and 4. Halfway between is 3.5. (The mean would be 27.25, thanks to that 100!)',
        },
        {
          type: 'code',
          q: 'Wait times at a café, in minutes. One day the coffee machine broke! Make `avg` with `statistics.mean` and `mid` with `statistics.median`, then print both.',
          starter: c`
            import statistics
            waits = [5, 7, 6, 8, 59]
          `,
          solution: c`
            import statistics
            waits = [5, 7, 6, 8, 59]
            avg = statistics.mean(waits)
            mid = statistics.median(waits)
            print(avg, mid)
          `,
          check: {
            contains: ['statistics.mean(', 'statistics.median('],
            py: c`
              assert ns.get('avg') == 17, "avg should be statistics.mean(waits)."
              assert ns.get('mid') == 7, "mid should be statistics.median(waits)."
              assert '17' in output and '7' in output, "Print both avg and mid."
            `,
          },
          hints: [
            'avg = statistics.mean(waits)',
            'mid = statistics.median(waits)',
            'avg = statistics.mean(waits)\nmid = statistics.median(waits)\nprint(avg, mid)',
          ],
          explain: 'The mean says 17 minutes, but the median says 7. The broken-machine day is an outlier, so the median tells the truer story.',
        },
      ],
      cheat: {
        text: '`import statistics` first. `mean` is the average. `median` is the middle value, and is better when there is an outlier.',
        code: c`
          import statistics
          pay = [50, 52, 55, 58, 500]
          print(statistics.mean(pay))    # 143
          print(statistics.median(pay))  # 55
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l4',
      title: 'Filtering',
      emoji: '🔍',
      steps: [
        {
          type: 'learn',
          title: 'Keep only some items',
          text: 'To **filter** a list, start with an empty list, loop through, and `.append()` only the items that pass an `if`.',
          code: c`
            sales = [120, 80, 200, 95, 150]
            big = []
            for s in sales:
                if s > 100:
                    big.append(s)
            print(big)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            temps = [18, 31, 25, 33]
            hot = []
            for t in temps:
                if t > 30:
                    hot.append(t)
            print(len(hot))
          `,
          options: ['2', '4', '[31, 33]', '64'],
          answer: 0,
          explain: 'Only 31 and 33 are over 30, so `hot` has 2 items and `len(hot)` is 2.',
        },
        {
          type: 'learn',
          title: 'List comprehensions',
          text: 'Python has a one-line shortcut for that loop, called a **list comprehension**:\n\n`[s for s in sales if s > 100]`\n\nRead it as: "give me **s**, for each s in sales, if s is over 100". The square brackets mean the result is a new list.',
          code: c`
            sales = [120, 80, 200, 95, 150]
            big = [s for s in sales if s > 100]
            print(big)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            nums = [3, 8, 12, 5]
            print([n for n in nums if n > 4])
          `,
          options: ['[8, 12, 5]', '[3]', '[8, 12]', '3'],
          answer: 0,
          explain: '8, 12 and 5 are all over 4. They stay in their original order.',
        },
        {
          type: 'fix',
          q: 'This should keep only the sales **over** 100, giving `[120, 200, 150]`. Fix the comparison.',
          starter: c`
            sales = [120, 80, 200, 95, 150]
            big = [s for s in sales if s < 100]
            print(big)
          `,
          solution: c`
            sales = [120, 80, 200, 95, 150]
            big = [s for s in sales if s > 100]
            print(big)
          `,
          check: {
            output: '[120, 200, 150]',
            contains: [' for '],
            py: c`assert ns.get('big') == [120, 200, 150], "big should hold the sales over 100."`,
          },
          hints: [
            '< means "less than". You want "more than".',
            'Swap < for >',
            'big = [s for s in sales if s > 100]',
          ],
          explain: 'The `if` part of a comprehension is the filter. Flip the sign, flip the result.',
        },
        {
          type: 'code',
          q: 'Use a list comprehension to make `hot`: the days in `temps` that are **30 or more**. Then print how many hot days there were.',
          starter: c`
            temps = [28, 31, 25, 30, 35, 22]
          `,
          solution: c`
            temps = [28, 31, 25, 30, 35, 22]
            hot = [t for t in temps if t >= 30]
            print(len(hot))
          `,
          check: {
            output: '3',
            contains: [' for ', 'len('],
            py: c`assert ns.get('hot') == [31, 30, 35], "hot should hold the temps that are 30 or more (use >=)."`,
          },
          hints: [
            '"30 or more" is >= 30',
            'hot = [t for t in temps if ...]',
            'hot = [t for t in temps if t >= 30]\nprint(len(hot))',
          ],
          explain: 'Filter, then count. That one-two combo answers loads of questions: how many late orders, how many big sales...',
        },
        {
          type: 'pet',
          q: 'Your pet should only eat the treats under 100 calories. Make `small` with a list comprehension, then loop over it and `pet.eat("treat")` once for each.',
          starter: c`
            treats = [40, 120, 75, 200]
          `,
          solution: c`
            treats = [40, 120, 75, 200]
            small = [t for t in treats if t < 100]
            for t in small:
                pet.eat("treat")
          `,
          check: {
            contains: [' for '],
            py: c`
              assert ns.get('small') == [40, 75], "small should hold the treats under 100."
              assert acts == ['eat', 'eat'], "Your pet should eat once for each small treat."
            `,
          },
          petStats: { hunger: 9 },
          hints: [
            'small = [t for t in treats if t < 100]',
            'Then a normal loop: for t in small:',
            'small = [t for t in treats if t < 100]\nfor t in small:\n    pet.eat("treat")',
          ],
          explain: 'Two healthy snacks, zero junk. Filter first, then act on what is left.',
        },
      ],
      cheat: {
        text: 'Filter with a loop and `if`, or in one line with a list comprehension: `[x for x in list if test]`.',
        code: c`
          sales = [120, 80, 200, 95]
          big = [s for s in sales if s > 100]
          print(big)       # [120, 200]
          print(len(big))  # how many
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l5',
      title: 'Grouping',
      emoji: '🗂️',
      steps: [
        {
          type: 'learn',
          title: 'Totals per category',
          text: 'Got spending like `["food", 20]`? To add up each category, use a dictionary.\n\n`totals.get(cat, 0)` gives the total so far (or 0 the first time). Add the new amount and store it back.\n\n`for cat, amount in spends:` unpacks each pair into two names, just like `.items()` does.',
          code: c`
            spends = [["food", 20], ["toys", 15], ["food", 10]]
            totals = {}
            for cat, amount in spends:
                totals[cat] = totals.get(cat, 0) + amount
            print(totals)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            spends = [["vet", 50], ["food", 8], ["food", 12]]
            totals = {}
            for cat, amount in spends:
                totals[cat] = totals.get(cat, 0) + amount
            print(totals)
          `,
          options: ["{'vet': 50, 'food': 20}", "{'vet': 50, 'food': 12}", "{'vet': 50, 'food': 8, 'food': 12}", '70'],
          answer: 0,
          explain: 'The first food adds 8 to 0, the second adds 12 to 8, giving 20. A dictionary key appears only once.',
        },
        {
          type: 'learn',
          title: 'The biggest category',
          text: '`max(totals.values())` gives the biggest **amount**.\n\nTo get the **name** of the biggest, use `max(totals, key=totals.get)`. It means "the key whose value is biggest". Copy it as a recipe for now!',
          code: c`
            totals = {"food": 30, "toys": 45, "vet": 20}
            print(max(totals.values()))
            print(max(totals, key=totals.get))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            hours = {"web": 7, "app": 2, "docs": 9}
            print(max(hours, key=hours.get))
          `,
          options: ['docs', '9', 'web', 'app'],
          answer: 0,
          explain: '`docs` has the biggest value (9), and `key=hours.get` makes `max` give back the key, not the number.',
        },
        {
          type: 'order',
          q: 'Put these in order to add up the spending per category.',
          lines: [
            'spends = [["food", 5], ["toys", 3], ["food", 4]]',
            'totals = {}',
            'for cat, amount in spends:',
            '    totals[cat] = totals.get(cat, 0) + amount',
            'print(totals)',
          ],
          explain: 'Data first, then an empty dictionary, then the loop that fills it, then print once at the end.',
        },
        {
          type: 'code',
          q: 'Each pair is a project and some hours. Fill the `hours` dictionary with the total hours per project, then print it.',
          starter: c`
            logs = [["web", 3], ["app", 2], ["web", 4], ["docs", 1]]
            hours = {}
          `,
          solution: c`
            logs = [["web", 3], ["app", 2], ["web", 4], ["docs", 1]]
            hours = {}
            for job, h in logs:
                hours[job] = hours.get(job, 0) + h
            print(hours)
          `,
          check: {
            output: "{'web': 7, 'app': 2, 'docs': 1}",
            contains: ['for ', '.get('],
            py: c`assert ns.get('hours') == {'web': 7, 'app': 2, 'docs': 1}, "hours should hold the total per project."`,
          },
          hints: [
            'Loop with two names: for job, h in logs:',
            'Inside: hours[job] = hours.get(job, 0) + h',
            'for job, h in logs:\n    hours[job] = hours.get(job, 0) + h\nprint(hours)',
          ],
          explain: 'This "group and total" pattern is what a spreadsheet pivot table does. Now you can do it in 2 lines.',
        },
        {
          type: 'pet',
          q: 'The team voted for the pet\'s new colour. Count the votes in `counts`, then have your pet `pet.paint()` the winning colour using `max(counts, key=counts.get)`.',
          starter: c`
            votes = ["blue", "red", "blue", "green", "blue", "red"]
            counts = {}
          `,
          solution: c`
            votes = ["blue", "red", "blue", "green", "blue", "red"]
            counts = {}
            for v in votes:
                counts[v] = counts.get(v, 0) + 1
            pet.paint(max(counts, key=counts.get))
          `,
          check: {
            contains: ['for ', 'max('],
            py: c`
              assert ns.get('counts') == {'blue': 3, 'red': 2, 'green': 1}, "counts should hold how many votes each colour got."
              assert acts == ['paint'], "Paint once, with the winning colour."
              assert actions[0]['colour'] == 'blue', "Paint the colour with the most votes."
            `,
          },
          hints: [
            'Counting adds 1 each time: counts[v] = counts.get(v, 0) + 1',
            'The winner is max(counts, key=counts.get)',
            'for v in votes:\n    counts[v] = counts.get(v, 0) + 1\npet.paint(max(counts, key=counts.get))',
          ],
          explain: 'Count, then pick the winner. Your pet looks great in its new colour!',
        },
      ],
      cheat: {
        text: 'Group with a dictionary: add each amount to `totals.get(key, 0)`. `max(d, key=d.get)` gives the key with the biggest value.',
        code: c`
          spends = [["food", 20], ["toys", 15], ["food", 10]]
          totals = {}
          for cat, amount in spends:
              totals[cat] = totals.get(cat, 0) + amount
          print(max(totals, key=totals.get))  # food
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l6',
      title: 'Analysing a CSV',
      emoji: '📑',
      steps: [
        {
          type: 'learn',
          title: 'From file to numbers',
          text: 'Real data usually lives in a CSV file. `csv.DictReader` gives you each row as a dictionary.\n\nBut every value comes in as **text**! Turn it into a number with `float()` (for decimals) or `int()` (for whole numbers) before doing maths.',
          files: { 'sales.csv': SALES_CSV },
          code: c`
            import csv
            amounts = []
            with open("sales.csv") as f:
                for row in csv.DictReader(f):
                    amounts.append(float(row["amount"]))
            print(amounts)
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'sales.csv': SALES_CSV },
          code: c`
            import csv
            total = 0
            with open("sales.csv") as f:
                for row in csv.DictReader(f):
                    total = total + float(row["amount"])
            print(total)
          `,
          options: ['500.0', '500', '120.58020099.5', 'Error'],
          answer: 0,
          explain: '120.5 + 80 + 200 + 99.5 is 500. The numbers are floats, so the total is `500.0`.',
        },
        {
          type: 'fix',
          q: 'This should print the total of the `amount` column, but it crashes: `sum()` can\'t add up text. Fix it so the list holds numbers.',
          files: { 'sales.csv': SALES_CSV },
          starter: c`
            import csv
            amounts = []
            with open("sales.csv") as f:
                for row in csv.DictReader(f):
                    amounts.append(row["amount"])
            total = sum(amounts)
            print(total)
          `,
          solution: c`
            import csv
            amounts = []
            with open("sales.csv") as f:
                for row in csv.DictReader(f):
                    amounts.append(float(row["amount"]))
            total = sum(amounts)
            print(total)
          `,
          check: {
            output: '500.0',
            contains: ['float('],
            py: c`assert ns.get('amounts') == [120.5, 80.0, 200.0, 99.5], "amounts should hold numbers. Wrap the value in float()."`,
          },
          hints: [
            'Values from a CSV are always text, like "120.5".',
            'float("120.5") turns text into a number.',
            'amounts.append(float(row["amount"]))',
          ],
          explain: 'Forgetting `float()` is the number one CSV bug. Text in, numbers out!',
        },
        {
          type: 'learn',
          title: 'Then use your stats tools',
          text: 'Once the numbers are in a list, everything from this world works on them: `max()`, `sorted()`, `statistics.median()`, filters...',
          files: { 'sales.csv': SALES_CSV },
          code: c`
            import csv
            import statistics
            amounts = []
            with open("sales.csv") as f:
                for row in csv.DictReader(f):
                    amounts.append(float(row["amount"]))
            print("Best day:", max(amounts))
            print("Median:", statistics.median(amounts))
            print("Over 100:", len([a for a in amounts if a > 100]))
          `,
          run: true,
        },
        {
          type: 'code',
          q: 'The file `steps.csv` has a `steps` column. Fill the `steps` list with whole numbers using `int()`. Then make `average` with `statistics.mean` and print it.',
          files: { 'steps.csv': STEPS_CSV },
          starter: c`
            import csv
            import statistics
            steps = []
            with open("steps.csv") as f:
                for row in csv.DictReader(f):
                    print(row)
          `,
          solution: c`
            import csv
            import statistics
            steps = []
            with open("steps.csv") as f:
                for row in csv.DictReader(f):
                    steps.append(int(row["steps"]))
            average = statistics.mean(steps)
            print(average)
          `,
          check: {
            contains: ['int(', 'statistics.mean('],
            py: c`
              assert ns.get('steps') == [4000, 6500, 5200, 8100, 3700], "steps should hold the numbers from the steps column, made with int()."
              assert ns.get('average') == 5500, "average should be statistics.mean(steps)."
              assert lines and lines[-1] == '5500', "Print the average."
            `,
          },
          hints: [
            'Replace print(row) with an append: steps.append(...)',
            'The value is row["steps"], wrapped in int()',
            'steps.append(int(row["steps"]))\n(then, not indented:)\naverage = statistics.mean(steps)\nprint(average)',
          ],
          explain: 'File in, average out. Point this at a year of data and it works just the same.',
        },
      ],
      cheat: {
        text: 'CSV values are text, so convert with `float()` or `int()`. Collect them in a list, then use your stats tools.',
        code: c`
          import csv
          amounts = []
          with open("sales.csv") as f:
              for row in csv.DictReader(f):
                  amounts.append(float(row["amount"]))
          print(sum(amounts), max(amounts))
        `,
        files: { 'sales.csv': SALES_CSV },
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l7',
      title: 'Text charts',
      emoji: '📶',
      steps: [
        {
          type: 'learn',
          title: 'Bars made of #',
          text: 'Multiply a string by a number and it repeats: `"#" * 5` is `#####`.\n\nLoop over your data and print one bar per item. Instant bar chart!',
          code: c`
            sales = [3, 7, 5]
            for s in sales:
                print("#" * s)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for n in [2, 4]:
                print("#" * n)
          `,
          options: ['##\n####', '#2\n#4', '2\n4', '######'],
          answer: 0,
          explain: 'One line per number: 2 hashes, then 4 hashes.',
        },
        {
          type: 'learn',
          title: 'Scaling big numbers',
          text: 'A bar of 450 hashes won\'t fit on a phone! **Scale** the numbers down first.\n\n`//` divides and drops anything after the decimal point, giving a whole number: `45 // 10` is 4. That\'s handy, because you can only repeat a string a **whole** number of times.',
          code: c`
            sales = [120, 450, 300]
            for s in sales:
                print("#" * (s // 50))
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'Lining up labels',
          text: 'Labels of different lengths make wonky bars. In an f-string, `{name:<6}` **pads** the text with spaces to 6 characters wide (the `<` means "stick to the left").\n\nNow every bar starts in the same column.',
          code: c`
            sales = {"Mon": 4, "Tues": 7, "Wed": 2}
            for day, n in sales.items():
                print(f"{day:<6}" + "#" * n)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(f"{'ab':<4}|")`,
          options: ['ab  |', 'ab|', 'ab    |', '  ab|'],
          answer: 0,
          explain: '`ab` is 2 characters, so 2 spaces are added to make it 4 wide. Then comes the `|`.',
        },
        {
          type: 'code',
          q: 'Print a bar chart of `sales`: each day padded to 4 wide with `:<4`, then one `#` for every 10 sales (use `// 10`).',
          starter: c`
            sales = {"Mon": 30, "Tue": 50, "Wed": 20}
          `,
          solution: c`
            sales = {"Mon": 30, "Tue": 50, "Wed": 20}
            for day, n in sales.items():
                print(f"{day:<4}" + "#" * (n // 10))
          `,
          check: {
            output: 'Mon ###\nTue #####\nWed ##',
            contains: ['for ', '// 10', ':<4'],
          },
          hints: [
            'Loop with for day, n in sales.items():',
            'The bar is "#" * (n // 10). The label is f"{day:<4}"',
            'for day, n in sales.items():\n    print(f"{day:<4}" + "#" * (n // 10))',
          ],
          explain: 'A real chart in two lines, and it grows if you add more days.',
        },
        {
          type: 'pet',
          q: 'Who scored best this week? Find the winner with `max(scores, key=scores.get)`, have your pet `pet.say()` their name, then celebrate with `pet.fly()`.',
          starter: c`
            scores = {"Ana": 7, "Ben": 9, "Cy": 5}
          `,
          solution: c`
            scores = {"Ana": 7, "Ben": 9, "Cy": 5}
            best = max(scores, key=scores.get)
            pet.say(best)
            pet.fly()
          `,
          check: {
            contains: ['max('],
            py: c`
              assert acts == ['say', 'fly'], "Say the winner, then fly."
              assert actions[0]['text'] == 'Ben', "Say the name of the person with the top score."
            `,
          },
          petStats: { energy: 8 },
          hints: [
            'best = max(scores, key=scores.get)',
            'Then pet.say(best)',
            'best = max(scores, key=scores.get)\npet.say(best)\npet.fly()',
          ],
          explain: 'Ben wins! Your pet does a lap of honour through the sky.',
        },
      ],
      cheat: {
        text: '`"#" * n` makes a bar. Scale big numbers with `//`. `f"{name:<6}"` pads a label to 6 wide so the bars line up.',
        code: c`
          sales = {"Mon": 30, "Tues": 50}
          for day, n in sales.items():
              print(f"{day:<6}" + "#" * (n // 10))
        `,
      },
    },
    // ---------------------------------------------------------------
    {
      id: 'w9l8',
      title: 'Dunes challenge',
      emoji: '🏆',
      steps: [
        {
          type: 'learn',
          title: 'A full analysis',
          text: 'Time to put it all together on a month of expenses!\n\nThe recipe: **load** the numbers, work out the **total** and **average**, **group** by category, find the **biggest**, then draw a **chart**.',
          files: { 'expenses.csv': EXPENSES_CSV },
          code: c`
            with open("expenses.csv") as f:
                print(f.read())
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            bills = [10, 30, 20]
            print(max(bills), sum(bills) / len(bills))
          `,
          options: ['30 20.0', '30 20', '10 20.0', '30 60'],
          answer: 0,
          explain: 'The biggest is 30. The average is 60 / 3, and `/` makes a float: `20.0`.',
        },
        {
          type: 'order',
          q: 'Put these in order to print how many bills are over 100, and the median bill.',
          lines: [
            'import statistics',
            'bills = [120, 45, 300, 80]',
            'big = [b for b in bills if b > 100]',
            'print(len(big), statistics.median(bills))',
          ],
          explain: 'Import first, then the data, then the filter, then print the results.',
        },
        {
          type: 'fix',
          q: 'This should total each category, giving food 200. But it only shows the **last** food amount. Fix the grouping line.',
          files: { 'expenses.csv': EXPENSES_CSV },
          starter: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    totals[row["category"]] = float(row["amount"])
            print(totals)
          `,
          solution: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    cat = row["category"]
                    totals[cat] = totals.get(cat, 0) + float(row["amount"])
            print(totals)
          `,
          check: {
            contains: ['.get('],
            py: c`assert ns.get('totals') == {'food': 200, 'rent': 450, 'fun': 110, 'transport': 60}, "Each category should be the total of all its rows."`,
          },
          hints: [
            'Right now each row replaces the old value instead of adding to it.',
            'Add to the total so far: totals.get(cat, 0) + ...',
            'cat = row["category"]\ntotals[cat] = totals.get(cat, 0) + float(row["amount"])',
          ],
          explain: 'Plain `=` overwrites. Adding to `.get(cat, 0)` keeps a running total.',
        },
        {
          type: 'code',
          q: 'The starter loads the `totals` per category. Add `total` (sum of all the values), `average` (total divided by the number of categories) and `biggest` (the category with the most spending). Print all three.',
          files: { 'expenses.csv': EXPENSES_CSV },
          starter: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    cat = row["category"]
                    totals[cat] = totals.get(cat, 0) + float(row["amount"])
          `,
          solution: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    cat = row["category"]
                    totals[cat] = totals.get(cat, 0) + float(row["amount"])
            total = sum(totals.values())
            average = total / len(totals)
            biggest = max(totals, key=totals.get)
            print(total, average, biggest)
          `,
          check: {
            contains: ['max(', 'len('],
            py: c`
              assert ns.get('total') == 820, "total should add up all the values: sum(totals.values())"
              assert ns.get('average') == 205, "average is total divided by len(totals)."
              assert ns.get('biggest') == 'rent', "biggest should be the category name with the largest total."
              assert 'rent' in output, "Print your three answers."
            `,
          },
          hints: [
            'total = sum(totals.values())',
            'average = total / len(totals) and biggest uses max(totals, key=totals.get)',
            'total = sum(totals.values())\naverage = total / len(totals)\nbiggest = max(totals, key=totals.get)\nprint(total, average, biggest)',
          ],
          explain: 'Total, average and the biggest category: the three numbers any budget review starts with.',
        },
        {
          type: 'code',
          q: 'Now the chart! Loop over `totals.items()` and print each category padded to 10 wide, then one `#` for every $50 (use `int(amount // 50)`, because the amounts are floats).',
          files: { 'expenses.csv': EXPENSES_CSV },
          starter: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    cat = row["category"]
                    totals[cat] = totals.get(cat, 0) + float(row["amount"])
          `,
          solution: c`
            import csv
            totals = {}
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    cat = row["category"]
                    totals[cat] = totals.get(cat, 0) + float(row["amount"])
            for cat, amount in totals.items():
                print(f"{cat:<10}" + "#" * int(amount // 50))
          `,
          check: {
            output: 'food      ####\nrent      #########\nfun       ##\ntransport #',
            contains: ['for ', ':<10', 'int('],
          },
          hints: [
            'for cat, amount in totals.items():',
            'A float can\'t repeat a string, so wrap it: int(amount // 50)',
            'for cat, amount in totals.items():\n    print(f"{cat:<10}" + "#" * int(amount // 50))',
          ],
          explain: 'Rent towers over everything else. A chart shows that in a single glance.',
        },
        {
          type: 'pet',
          q: 'Budget check! The starter works out `total`. If it is over `budget`, have your pet `pet.say("Time to save!")`. Otherwise, `pet.backflip()`.',
          files: { 'expenses.csv': EXPENSES_CSV },
          starter: c`
            import csv
            budget = 1000
            total = 0
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    total = total + float(row["amount"])
          `,
          solution: c`
            import csv
            budget = 1000
            total = 0
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    total = total + float(row["amount"])
            if total > budget:
                pet.say("Time to save!")
            else:
                pet.backflip()
          `,
          check: {
            contains: ['if ', 'else', 'budget'],
            py: c`
              assert ns.get('total') == 820, "Keep the code that works out total."
              assert acts == ['backflip'], "$820 is under the $1000 budget, so your pet should backflip."
            `,
          },
          hints: [
            'Start with if total > budget:',
            'Under the if: pet.say("Time to save!"). Under else: pet.backflip()',
            'if total > budget:\n    pet.say("Time to save!")\nelse:\n    pet.backflip()',
          ],
          explain: 'Under budget! You just ran a full analysis on real-looking data. Data Dunes conquered!',
        },
      ],
      cheat: {
        text: 'A mini analysis: load and group, then total, average, biggest and a chart.',
        code: c`
          totals = {"food": 200, "rent": 450, "fun": 110}
          total = sum(totals.values())
          print(total, total / len(totals))
          print(max(totals, key=totals.get))
          for cat, amount in totals.items():
              print(f"{cat:<6}" + "#" * (amount // 50))
        `,
      },
    },
  ],
};
