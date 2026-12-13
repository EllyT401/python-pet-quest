import { c } from './util.js';

export default {
  id: 'w7',
  title: 'Dictionary Docks',
  emoji: '⚓',
  color: '#0284c7',
  blurb: 'Look things up by name, like a contacts list or a price board.',
  lessons: [
    {
      id: 'w7l1',
      title: 'What is a dictionary?',
      emoji: '📖',
      steps: [
        {
          type: 'learn',
          title: 'Look it up by name',
          text: 'A list finds things by **position** (0, 1, 2...). A **dictionary** finds things by **name**, like a contacts list or a price board.\n\nIt holds pairs. Each pair is a **key** (the name), a colon `:`, then a **value**. Curly brackets `{ }` wrap the lot, with commas between pairs.\n\nTo look up a value, put its key in square brackets: `prices["bread"]`.',
          code: c`
            prices = {"apple": 2, "bread": 4}
            print(prices["bread"])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            ages = {"Ana": 31, "Ben": 27}
            print(ages["Ben"])
          `,
          options: ['27', 'Ben', '31'],
          answer: 0,
          explain: 'The key "Ben" is paired with the value 27, so that\'s what you get back.',
        },
        {
          type: 'learn',
          title: 'Printing a whole dictionary',
          text: 'Print the whole dictionary and Python shows every pair, in the order you added them.\n\nLike lists, strings inside are shown with **single quotes**, even if you typed double quotes.',
          code: c`
            card = {"name": "Noodle", "age": 3}
            print(card)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            stock = {"pens": 10, "pads": 4}
            print(stock)
          `,
          options: ["{'pens': 10, 'pads': 4}", '{"pens": 10, "pads": 4}', "['pens', 'pads']"],
          answer: 0,
          explain: 'You see the curly brackets, colons and commas. Strings come out with single quotes.',
        },
        {
          type: 'code',
          q: 'Make a dictionary called `rooms` where `"Ana"` is in room `4` and `"Ben"` is in room `7`. Then look up and print Ben\'s room.',
          solution: c`
            rooms = {"Ana": 4, "Ben": 7}
            print(rooms["Ben"])
          `,
          check: {
            output: '7',
            contains: ['rooms['],
            py: c`assert ns.get('rooms') == {'Ana': 4, 'Ben': 7}, 'Make rooms with "Ana": 4 and "Ben": 7.'`,
          },
          hints: [
            'Curly brackets, then key: value pairs with commas between.',
            'rooms = {"Ana": 4, "Ben": 7}',
            'rooms = {"Ana": 4, "Ben": 7}\nprint(rooms["Ben"])',
          ],
          explain: 'You built your first dictionary and looked something up by name. No counting positions needed!',
        },
        {
          type: 'fix',
          q: 'This should print the price of cake, `5`. Fix the bug.',
          starter: c`
            prices = {"tea": 3, "cake": 5}
            print(prices[cake])
          `,
          solution: c`
            prices = {"tea": 3, "cake": 5}
            print(prices["cake"])
          `,
          check: { output: '5', contains: ['prices['] },
          hints: [
            'The key "cake" is a string. How do strings look?',
            'Put quotes around it: prices["cake"]',
          ],
          explain: 'The key is the string "cake", so it needs quotes. Without them, Python looks for a variable called cake.',
        },
      ],
      cheat: {
        text: 'A dictionary holds key: value pairs in `{ }`. Look up a value with its key in `[ ]`.',
        code: c`
          prices = {"apple": 2, "bread": 4}
          print(prices["bread"])  # 4
          print(prices)  # {'apple': 2, 'bread': 4}
        `,
      },
    },
    {
      id: 'w7l2',
      title: 'Adding and changing',
      emoji: '✏️',
      steps: [
        {
          type: 'learn',
          title: 'One line does both',
          text: '`d[key] = value` does two jobs:\n\nIf the key is **new**, it adds a new pair to the end.\n\nIf the key is **already there**, it changes that value. A key can only appear once.',
          code: c`
            stock = {"pens": 10}
            stock["pads"] = 4
            stock["pens"] = 8
            print(stock)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            scores = {"Ana": 5}
            scores["Ben"] = 3
            scores["Ana"] = 9
            print(scores)
          `,
          options: ["{'Ana': 9, 'Ben': 3}", "{'Ana': 5, 'Ben': 3, 'Ana': 9}", "{'Ben': 3, 'Ana': 9}"],
          answer: 0,
          explain: '"Ben" was new, so it was added. "Ana" was already there, so its value changed to 9, and it kept its place at the front.',
        },
        {
          type: 'learn',
          title: 'Counting pairs, and number keys',
          text: '`len()` works on dictionaries too: it counts the **pairs**.\n\nKeys don\'t have to be strings. Numbers work too, like room or order numbers. Number keys don\'t need quotes.',
          code: c`
            rooms = {101: "Ana", 102: "Ben"}
            print(rooms[102])
            print(len(rooms))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            desks = {1: "Ana", 2: "Ben"}
            desks[3] = "Cy"
            desks[1] = "Dee"
            print(len(desks))
          `,
          options: ['3', '4', '2'],
          answer: 0,
          explain: 'Key 3 was new (now 3 pairs). Key 1 already existed, so Dee replaced Ana instead of adding a pair.',
        },
        {
          type: 'code',
          q: 'Add `"Wed"` with `6` hours to the `hours` dictionary, and change `"Mon"` to `9`. Use `hours[...] = ...` lines, above the print.',
          starter: c`
            hours = {"Mon": 7, "Tue": 8}
            print(hours)
          `,
          solution: c`
            hours = {"Mon": 7, "Tue": 8}
            hours["Wed"] = 6
            hours["Mon"] = 9
            print(hours)
          `,
          check: {
            output: "{'Mon': 9, 'Tue': 8, 'Wed': 6}",
            py: c`
              assert ns.get('hours') == {'Mon': 9, 'Tue': 8, 'Wed': 6}, 'hours should end up with Mon 9, Tue 8 and Wed 6.'
              assert code.count('hours[') >= 2, 'Use two hours[...] = ... lines to make the changes.'
            `,
          },
          hints: [
            'Adding and changing look the same: hours["Wed"] = 6',
            'Then change Monday the same way: hours["Mon"] = 9',
            'hours["Wed"] = 6\nhours["Mon"] = 9\n(both above print)',
          ],
          explain: 'Same line shape, two jobs: a new key adds, an old key updates. Monday stayed first because it was already there.',
        },
        {
          type: 'order',
          q: 'Put these in order so it prints `2`: make the team, add Ben, then print how many people.',
          lines: [
            'team = {"Ana": "sales"}',
            'team["Ben"] = "IT"',
            'print(len(team))',
          ],
          explain: 'The dictionary has to exist before you add to it. After adding Ben there are 2 pairs.',
        },
      ],
      cheat: {
        text: '`d[key] = value` adds a new pair or changes an old one. `len(d)` counts the pairs. Keys can be strings or numbers.',
        code: c`
          stock = {"pens": 10}
          stock["pads"] = 4  # new key: added
          stock["pens"] = 8  # old key: changed
          print(stock, len(stock))
          rooms = {101: "Ana"}
          print(rooms[101])
        `,
      },
    },
    {
      id: 'w7l3',
      title: 'Missing keys',
      emoji: '🔍',
      steps: [
        {
          type: 'learn',
          title: 'KeyError',
          text: 'Ask for a key that isn\'t in the dictionary and Python stops with a **KeyError**. It\'s like looking up a contact who isn\'t in your phone.',
          code: c`
            stock = {"pens": 5}
            print(stock["pads"])
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'learn',
          title: 'Check first with in',
          text: 'You met `in` with strings and lists. With a dictionary, `"pads" in stock` is `True` if **pads is a key**.\n\nIt only checks the keys, not the values.',
          code: c`
            stock = {"pens": 5}
            if "pads" in stock:
                print(stock["pads"])
            else:
                print("No pads")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            phones = {"Sam": "0400 111 222"}
            print("Sam" in phones)
            print("0400 111 222" in phones)
          `,
          options: ['True\nFalse', 'True\nTrue', 'False\nTrue'],
          answer: 0,
          explain: '"Sam" is a key, so True. The phone number is a value, not a key, so `in` says False.',
        },
        {
          type: 'fix',
          q: 'Kim isn\'t in the contacts, so this crashes. Use `if`, `in` and `else` so it prints the number if the name is there, or `Not found` if not.',
          starter: c`
            phones = {"Sam": "0400 111 222", "Ana": "0400 333 444"}
            name = "Kim"
            print(phones[name])
          `,
          solution: c`
            phones = {"Sam": "0400 111 222", "Ana": "0400 333 444"}
            name = "Kim"
            if name in phones:
                print(phones[name])
            else:
                print("Not found")
          `,
          check: { output: 'Not found', contains: [' in phones', 'else'] },
          hints: [
            'Start with: if name in phones:',
            'Indent print(phones[name]) under it, then add else:',
            'if name in phones:\n    print(phones[name])\nelse:\n    print("Not found")',
          ],
          explain: 'Checking with `in` first means no crash. Change name to "Ana" and you\'d get her number.',
        },
        {
          type: 'learn',
          title: 'A safer lookup: .get()',
          text: '`d.get(key, default)` looks up the key, but if it\'s missing you get the **default** back instead of an error.\n\nLeave out the default and you get `None` (Python\'s word for "nothing").',
          code: c`
            stock = {"pens": 5}
            print(stock.get("pens", 0))
            print(stock.get("pads", 0))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            prices = {"tea": 3}
            print(prices.get("tea", 0))
            print(prices.get("cake", 0))
          `,
          options: ['3\n0', '3\nError', '0\n0'],
          answer: 0,
          explain: 'tea is there, so you get 3. cake is missing, so .get() hands back the default, 0, with no crash.',
        },
        {
          type: 'code',
          q: 'Using `.get()` with a default of `0` each time, print how many `"pads"` are in stock, then how many `"clips"`.',
          starter: c`
            stock = {"pens": 5, "pads": 2}
          `,
          solution: c`
            stock = {"pens": 5, "pads": 2}
            print(stock.get("pads", 0))
            print(stock.get("clips", 0))
          `,
          check: {
            output: '2\n0',
            py: c`assert code.count('.get(') >= 2, 'Use stock.get(...) for both lookups.'`,
          },
          hints: [
            'stock.get("pads", 0) gives the pads count.',
            'Do the same for "clips". It\'s missing, so you\'ll get 0.',
            'print(stock.get("pads", 0))\nprint(stock.get("clips", 0))',
          ],
          explain: 'Missing items count as 0 and nothing crashes. Very handy when data is patchy.',
        },
      ],
      cheat: {
        text: 'A missing key causes a KeyError. Check with `in` first, or use `.get(key, default)`.',
        code: c`
          stock = {"pens": 5}
          print("pens" in stock)  # True (checks keys)
          print(stock.get("pads", 0))  # 0, no crash
          if "pads" in stock:
              print(stock["pads"])
        `,
      },
    },
    {
      id: 'w7l4',
      title: 'Looping through',
      emoji: '🔁',
      steps: [
        {
          type: 'learn',
          title: 'for key in dictionary',
          text: 'Loop over a dictionary and the loop variable gets each **key**, in order.\n\nUse the key to look up its value: `stock[item]`.',
          code: c`
            stock = {"pens": 5, "pads": 2}
            for item in stock:
                print(item, stock[item])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            ages = {"Ana": 31, "Ben": 27}
            for name in ages:
                print(name)
          `,
          options: ['Ana\nBen', '31\n27', 'Ana 31\nBen 27'],
          answer: 0,
          explain: 'Looping over a dictionary gives you the keys. The values only appear if you look them up.',
        },
        {
          type: 'learn',
          title: 'Keys and values together: .items()',
          text: '`.items()` hands you each pair. Give the loop **two** variable names with a comma: the first gets the key, the second gets the value.',
          code: c`
            stock = {"pens": 5, "pads": 2}
            for item, qty in stock.items():
                print(item, "x", qty)
          `,
          run: true,
        },
        {
          type: 'pet',
          q: 'Right now your pet sings the keys ("morning", "night"). Use `.items()` so it sings each **song** (the values) instead.',
          starter: c`
            songs = {"morning": "Rise and shine!", "night": "Sweet dreams!"}
            for time in songs:
                pet.sing(time)
          `,
          solution: c`
            songs = {"morning": "Rise and shine!", "night": "Sweet dreams!"}
            for time, song in songs.items():
                pet.sing(song)
          `,
          check: {
            contains: ['.items()'],
            py: c`
              assert acts == ['sing', 'sing'], "Your pet should sing twice."
              assert [a['text'] for a in actions] == ['Rise and shine!', 'Sweet dreams!'], "Sing the songs (the values), in order."
            `,
          },
          hints: [
            'Change the loop line to: for time, song in songs.items():',
            'Then sing the second variable: pet.sing(song)',
            'for time, song in songs.items():\n    pet.sing(song)',
          ],
          explain: 'Two loop variables, one for the key and one for the value. Lovely singing!',
        },
        {
          type: 'learn',
          title: '.keys() and .values()',
          text: '`.keys()` gives just the keys and `.values()` gives just the values. You can loop over either.\n\n`sum(d.values())` adds up all the values in one go.',
          code: c`
            sales = {"Mon": 120, "Tue": 80}
            for amount in sales.values():
                print(amount)
            print("Total:", sum(sales.values()))
          `,
          run: true,
        },
        {
          type: 'code',
          q: 'Print each person and their hours (like `Ana 7`) using `.items()`. Then print `Total:` and the sum of all the hours using `.values()`.',
          starter: c`
            hours = {"Ana": 7, "Ben": 8, "Cy": 5}
          `,
          solution: c`
            hours = {"Ana": 7, "Ben": 8, "Cy": 5}
            for name, h in hours.items():
                print(name, h)
            print("Total:", sum(hours.values()))
          `,
          check: {
            output: 'Ana 7\nBen 8\nCy 5\nTotal: 20',
            contains: ['.items()', '.values()'],
            notContains: ['20'],
          },
          hints: [
            'Loop with for name, h in hours.items(): and print(name, h)',
            'After the loop (not indented): sum(hours.values())',
            'for name, h in hours.items():\n    print(name, h)\nprint("Total:", sum(hours.values()))',
          ],
          explain: 'A mini timesheet report in 3 lines. Add more staff and it still works.',
        },
        {
          type: 'order',
          q: 'Put these in order: list each day\'s sales, then print the total once at the end.',
          lines: [
            'sales = {"Mon": 120, "Tue": 80}',
            'for day, amount in sales.items():',
            '    print(day, amount)',
            'print("Total:", sum(sales.values()))',
          ],
          explain: 'The loop prints each day. The total line isn\'t indented, so it runs once after the loop.',
        },
      ],
      cheat: {
        text: 'Looping gives the keys. `.items()` gives key and value together. `.values()` gives just the values.',
        code: c`
          stock = {"pens": 5, "pads": 2}
          for item in stock:
              print(item)
          for item, qty in stock.items():
              print(item, qty)
          print(sum(stock.values()))  # 7
        `,
      },
    },
    {
      id: 'w7l5',
      title: 'Counting things',
      emoji: '🧮',
      steps: [
        {
          type: 'learn',
          title: 'The counting pattern',
          text: 'Dictionaries are brilliant for counting: survey answers, email senders, orders.\n\nStart with an empty dictionary `{}`. For each thing:\n\n`counts.get(answer, 0)` gets its count so far (0 if it\'s new), `+ 1` adds one, and `counts[answer] = ` stores it back.',
          code: c`
            answers = ["yes", "no", "yes"]
            counts = {}
            for answer in answers:
                counts[answer] = counts.get(answer, 0) + 1
            print(counts)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            counts = {}
            for w in ["tea", "coffee", "tea"]:
                counts[w] = counts.get(w, 0) + 1
            print(counts)
          `,
          options: ["{'tea': 2, 'coffee': 1}", "{'tea': 1, 'coffee': 1, 'tea': 1}", "{'coffee': 1, 'tea': 2}"],
          answer: 0,
          explain: 'tea is added first with 1, then coffee with 1, then tea goes up to 2. Each key appears once.',
        },
        {
          type: 'mcq',
          q: 'Why use `counts.get(w, 0)` instead of `counts[w]`?',
          options: [
            'The first time a word shows up it isn\'t a key yet, so counts[w] would crash',
            'It sorts the counts from biggest to smallest',
            'counts[w] only works with numbers',
          ],
          answer: 0,
          explain: 'A brand new word isn\'t in the dictionary yet. `.get(w, 0)` treats it as 0 so the count can start.',
        },
        {
          type: 'fix',
          q: 'This should count how many emails each person sent, but it crashes. Fix the counting line.',
          starter: c`
            senders = ["sam@work.com", "ana@work.com", "sam@work.com"]
            counts = {}
            for s in senders:
                counts[s] = counts[s] + 1
            print(counts)
          `,
          solution: c`
            senders = ["sam@work.com", "ana@work.com", "sam@work.com"]
            counts = {}
            for s in senders:
                counts[s] = counts.get(s, 0) + 1
            print(counts)
          `,
          check: {
            output: "{'sam@work.com': 2, 'ana@work.com': 1}",
            contains: ['.get('],
            py: c`assert ns.get('counts') == {'sam@work.com': 2, 'ana@work.com': 1}, 'counts should have sam 2 and ana 1.'`,
          },
          hints: [
            'counts[s] crashes the first time a sender appears.',
            'Swap counts[s] on the right side for counts.get(s, 0)',
            'counts[s] = counts.get(s, 0) + 1',
          ],
          explain: 'Now each new sender starts at 0. Imagine running this on a whole inbox!',
        },
        {
          type: 'code',
          q: 'Count the survey answers into the `votes` dictionary using a `for` loop and `.get()`.',
          starter: c`
            answers = ["yes", "no", "yes", "yes"]
            votes = {}
            print(votes)
          `,
          solution: c`
            answers = ["yes", "no", "yes", "yes"]
            votes = {}
            for a in answers:
                votes[a] = votes.get(a, 0) + 1
            print(votes)
          `,
          check: {
            output: "{'yes': 3, 'no': 1}",
            contains: ['for ', '.get('],
            py: c`assert ns.get('votes') == {'yes': 3, 'no': 1}, 'votes should end up as yes 3, no 1.'`,
          },
          hints: [
            'Loop over the answers: for a in answers:',
            'Inside the loop, use the counting line with votes instead of counts.',
            'for a in answers:\n    votes[a] = votes.get(a, 0) + 1\n(above print)',
          ],
          explain: 'You tallied a survey with code. The same 2 lines would count 10,000 answers.',
        },
        {
          type: 'predict',
          code: c`
            counts = {"tea": 3, "coffee": 1, "water": 2}
            for drink, n in counts.items():
                if n > 1:
                    print(drink)
          `,
          options: ['tea\nwater', 'tea', 'tea\ncoffee\nwater'],
          answer: 0,
          explain: 'Only drinks with a count over 1 are printed: tea (3) and water (2).',
        },
      ],
      cheat: {
        text: 'To count things, start with `{}` and add 1 for each item, using `.get(item, 0)` so new items start at 0.',
        code: c`
          answers = ["yes", "no", "yes"]
          counts = {}
          for a in answers:
              counts[a] = counts.get(a, 0) + 1
          print(counts)  # {'yes': 2, 'no': 1}
        `,
      },
    },
    {
      id: 'w7l6',
      title: 'Rows of records',
      emoji: '🗂️',
      steps: [
        {
          type: 'learn',
          title: 'A list of dictionaries',
          text: 'Think of a spreadsheet: each **row** is one record, and each column has a name.\n\nIn Python, each row can be a dictionary, and a **list** holds all the rows. `staff[0]` is the first row, so `staff[0]["name"]` is that row\'s name.\n\nA long list can be split over several lines, one row per line.',
          code: c`
            staff = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
            ]
            print(staff[0]["name"])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            staff = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
            ]
            print(staff[1]["hours"])
          `,
          options: ['9', '7', 'Ben'],
          answer: 0,
          explain: 'staff[1] is the second row (Ben\'s), and ["hours"] picks his hours: 9.',
        },
        {
          type: 'learn',
          title: 'Looping over rows',
          text: 'A `for` loop over the list gives you one row (a dictionary) at a time. Look up its columns by key.',
          code: c`
            staff = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
            ]
            for person in staff:
                print(person["name"], "worked", person["hours"])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            rows = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
                {"name": "Cy", "hours": 10},
            ]
            for row in rows:
                if row["hours"] > 8:
                    print(row["name"])
          `,
          options: ['Ben\nCy', 'Ana\nBen\nCy', 'Cy'],
          answer: 0,
          explain: 'Ben (9) and Cy (10) both have more than 8 hours. Ana (7) doesn\'t.',
        },
        {
          type: 'code',
          q: 'Use a `for` loop to add up everyone\'s hours into `total`.',
          starter: c`
            staff = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
                {"name": "Cy", "hours": 8},
            ]
            total = 0
            print(total)
          `,
          solution: c`
            staff = [
                {"name": "Ana", "hours": 7},
                {"name": "Ben", "hours": 9},
                {"name": "Cy", "hours": 8},
            ]
            total = 0
            for person in staff:
                total = total + person["hours"]
            print(total)
          `,
          check: {
            output: '24',
            contains: ['for '],
            notContains: ['24'],
            py: c`assert ns.get('total') == 24, 'total should add up all the hours.'`,
          },
          hints: [
            'Loop over the rows: for person in staff:',
            'Inside, add that row\'s hours: total = total + person["hours"]',
            'for person in staff:\n    total = total + person["hours"]\n(between total = 0 and print)',
          ],
          explain: 'You totalled a column, just like SUM in a spreadsheet. But this works on any number of rows.',
        },
        {
          type: 'order',
          q: 'Put these in order so it prints who did overtime (more than 8 hours).',
          lines: [
            'staff = [{"name": "Ana", "hours": 7}, {"name": "Ben", "hours": 9}]',
            'for person in staff:',
            '    if person["hours"] > 8:',
            '        print(person["name"], "did overtime")',
          ],
          explain: 'The list first, then the loop, then the `if` inside the loop, then the print inside the `if` (8 spaces in).',
        },
        {
          type: 'fix',
          q: 'This should print each name, `Ana` then `Ben`, but it crashes with a KeyError. Fix it.',
          starter: c`
            staff = [{"name": "Ana", "hours": 7}, {"name": "Ben", "hours": 9}]
            for person in staff:
                print(person["Name"])
          `,
          solution: c`
            staff = [{"name": "Ana", "hours": 7}, {"name": "Ben", "hours": 9}]
            for person in staff:
                print(person["name"])
          `,
          check: { output: 'Ana\nBen', contains: ['for '] },
          hints: [
            'Compare the key in the print with the keys in the rows. Look at the capital letters.',
            'The key is "name" with a small n: person["name"]',
          ],
          explain: 'Keys must match exactly, capitals and all. "Name" and "name" are different keys.',
        },
      ],
      cheat: {
        text: 'A list of dictionaries is like a spreadsheet: one dictionary per row. Loop over the rows and look up columns by key.',
        code: c`
          staff = [
              {"name": "Ana", "hours": 7},
              {"name": "Ben", "hours": 9},
          ]
          for person in staff:
              print(person["name"], person["hours"])
        `,
      },
    },
    {
      id: 'w7l7',
      title: 'Pet pantry',
      emoji: '🥫',
      steps: [
        {
          type: 'learn',
          title: 'A pantry dictionary',
          text: 'Your pet\'s pantry is a perfect dictionary: food names as keys, how many are left as values.\n\nWhen your pet eats something, take one away from that food\'s count.',
          code: c`
            pantry = {"apple": 2, "fish": 1}
            pet.eat("apple")
            pantry["apple"] = pantry["apple"] - 1
            print(pantry)
          `,
          run: true,
          pet: true,
        },
        {
          type: 'predict',
          code: c`
            pantry = {"apple": 2, "fish": 1}
            pantry["fish"] = pantry["fish"] - 1
            pantry["carrot"] = 3
            print(pantry)
          `,
          options: ["{'apple': 2, 'fish': 0, 'carrot': 3}", "{'apple': 2, 'carrot': 3}", "{'apple': 2, 'fish': 1, 'carrot': 3}"],
          answer: 0,
          explain: 'fish goes from 1 down to 0 (the key stays, with value 0), and carrot is a new key added at the end.',
        },
        {
          type: 'pet',
          q: 'Loop over the `pantry` and feed your pet one of each food.',
          starter: c`
            pantry = {"apple": 2, "fish": 1, "carrot": 3}
          `,
          solution: c`
            pantry = {"apple": 2, "fish": 1, "carrot": 3}
            for food in pantry:
                pet.eat(food)
          `,
          check: {
            contains: ['for '],
            py: c`
              assert acts == ['eat', 'eat', 'eat'], "Your pet should eat 3 times, once per food."
              assert [a['food'] for a in actions] == ['apple', 'fish', 'carrot'], "Feed it each key of the pantry, in order."
            `,
          },
          petStats: { hunger: 10 },
          hints: [
            'Looping over a dictionary gives the keys: for food in pantry:',
            'Indent pet.eat(food) under it.',
            'for food in pantry:\n    pet.eat(food)',
          ],
          explain: 'The keys are the food names, so the loop handed your pet each one. Yum!',
        },
        {
          type: 'fix',
          q: 'There\'s no fish left (`0`), but your pet still tries to eat it! Fix the loop so it only eats foods with **more than 0** left.',
          starter: c`
            pantry = {"apple": 2, "fish": 0}
            for food, qty in pantry.items():
                pet.eat(food)
          `,
          solution: c`
            pantry = {"apple": 2, "fish": 0}
            for food, qty in pantry.items():
                if qty > 0:
                    pet.eat(food)
          `,
          check: {
            contains: ['if '],
            py: c`
              assert acts == ['eat'], "Your pet should only eat once: the apple."
              assert actions[0]['food'] == 'apple', "Only the apple has any left."
            `,
          },
          petStats: { hunger: 10 },
          hints: [
            'qty holds how many of that food are left.',
            'Add an if inside the loop: if qty > 0:',
            'for food, qty in pantry.items():\n    if qty > 0:\n        pet.eat(food)',
          ],
          explain: 'Now the dictionary decides what\'s on the menu. No more pretend fish!',
        },
        {
          type: 'pet',
          q: 'Your pet fetches toys. Count what it brings back in the `found` dictionary (remember `pet.fetch()` **returns** the item).',
          starter: c`
            found = {}
            for toy in ["ball", "stick", "ball"]:
                pet.fetch(toy)
            print(found)
          `,
          solution: c`
            found = {}
            for toy in ["ball", "stick", "ball"]:
                item = pet.fetch(toy)
                found[item] = found.get(item, 0) + 1
            print(found)
          `,
          check: {
            contains: ['.get('],
            py: c`
              assert acts == ['fetch', 'fetch', 'fetch'], "Your pet should fetch 3 times."
              assert ns.get('found') == {'ball': 2, 'stick': 1}, "found should end up as ball 2, stick 1."
            `,
          },
          petStats: { energy: 10 },
          hints: [
            'Keep what fetch gives back: item = pet.fetch(toy)',
            'Then use the counting line on found with item.',
            'item = pet.fetch(toy)\nfound[item] = found.get(item, 0) + 1\n(both indented in the loop)',
          ],
          explain: 'A function\'s return value, a loop and the counting pattern, all working together. Good fetching!',
        },
        {
          type: 'pet',
          q: 'The `moves` dictionary says how many times to do each trick. Use `range(moves["fly"])` to fly that many times, then `range(moves["spin"])` to spin.',
          starter: c`
            moves = {"fly": 2, "spin": 1}
            pet.fly()
          `,
          solution: c`
            moves = {"fly": 2, "spin": 1}
            for i in range(moves["fly"]):
                pet.fly()
            for i in range(moves["spin"]):
                pet.spin()
          `,
          check: {
            contains: ['range(moves['],
            py: c`
              assert ns.get('moves') == {'fly': 2, 'spin': 1}, "Keep the moves dictionary as it is."
              assert acts == ['fly', 'fly', 'spin'], "Fly twice, then spin once."
            `,
          },
          petStats: { energy: 10 },
          hints: [
            'moves["fly"] is 2, so range(moves["fly"]) loops twice.',
            'for i in range(moves["fly"]):\n    pet.fly()',
            'for i in range(moves["fly"]):\n    pet.fly()\nfor i in range(moves["spin"]):\n    pet.spin()',
          ],
          explain: 'Change the numbers in the dictionary and the whole show changes, without touching the loops.',
        },
      ],
      cheat: {
        text: 'Keep counts in a dictionary and update them as things are used. Loop over it to act on each key.',
        code: c`
          pantry = {"apple": 2, "fish": 0}
          for food, qty in pantry.items():
              if qty > 0:
                  pet.eat(food)
                  pantry[food] = qty - 1
          print(pantry)
        `,
      },
    },
    {
      id: 'w7l8',
      title: 'Docks challenge',
      emoji: '🏆',
      steps: [
        {
          type: 'learn',
          title: 'Boss time!',
          text: 'Time to use everything from the docks:\n\n`{key: value}` to make a dictionary, `d[key]` to look up, `d[key] = value` to add or change, `in` and `.get()` for missing keys, `.items()` to loop, and the counting pattern.\n\nYou\'ve got this!',
        },
        {
          type: 'mcq',
          q: 'You want to look up any product\'s price by its name. Which is the best fit?',
          options: [
            'A dictionary like {"tea": 3, "cake": 5}',
            'A list like [3, 5]',
            'Two separate variables',
          ],
          answer: 0,
          explain: 'A dictionary lets you look up by name: prices["cake"]. With a list you\'d have to remember which position is cake.',
        },
        {
          type: 'predict',
          code: c`
            prices = {"tea": 3, "cake": 5}
            order = ["tea", "cake", "pie"]
            total = 0
            for item in order:
                total = total + prices.get(item, 0)
            print(total)
          `,
          options: ['8', 'Error', '11'],
          answer: 0,
          explain: 'tea is 3, cake is 5, and pie isn\'t in the dictionary, so .get() gives 0. 3 + 5 + 0 = 8.',
        },
        {
          type: 'code',
          q: 'Write a function `lookup(name)` that **returns** the person\'s number, or `"Unknown"` if they aren\'t in `contacts`. Use `.get()`.',
          starter: c`
            contacts = {"Sam": "0400 111 222", "Ana": "0400 333 444"}

            print(lookup("Ana"))
            print(lookup("Zed"))
          `,
          solution: c`
            contacts = {"Sam": "0400 111 222", "Ana": "0400 333 444"}
            def lookup(name):
                return contacts.get(name, "Unknown")
            print(lookup("Ana"))
            print(lookup("Zed"))
          `,
          check: {
            output: '0400 333 444\nUnknown',
            contains: ['def lookup', '.get(', 'return'],
            py: c`
              f = ns.get('lookup')
              assert callable(f), 'Make a function called lookup.'
              assert f('Sam') == '0400 111 222', 'lookup("Sam") should return his number.'
              assert f('Bob') == 'Unknown', 'lookup should return "Unknown" for a missing name.'
            `,
          },
          hints: [
            'Start the function above the prints: def lookup(name):',
            'Inside, return contacts.get(name, "Unknown")',
            'def lookup(name):\n    return contacts.get(name, "Unknown")',
          ],
          explain: 'A contacts lookup that never crashes. Functions and dictionaries make a great team.',
        },
        {
          type: 'fix',
          q: 'This should print each item and its stock (`pens 12` then `pads 3`) but it crashes. Fix the loop line.',
          starter: c`
            stock = {"pens": 12, "pads": 3}
            for item, qty in stock:
                print(item, qty)
          `,
          solution: c`
            stock = {"pens": 12, "pads": 3}
            for item, qty in stock.items():
                print(item, qty)
          `,
          check: { output: 'pens 12\npads 3', contains: ['.items()'] },
          hints: [
            'Looping over stock on its own gives just the keys, but there are two loop variables.',
            'Ask for the pairs: for item, qty in stock.items():',
          ],
          explain: 'Two loop variables need pairs, and `.items()` is what gives you pairs.',
        },
        {
          type: 'order',
          q: 'Put these in order to count the orders and print the counts.',
          lines: [
            'counts = {}',
            'for food in ["pie", "tea", "pie"]:',
            '    counts[food] = counts.get(food, 0) + 1',
            'print(counts)',
          ],
          explain: 'Empty dictionary first, then the loop with the counting line inside, then print once at the end.',
        },
        {
          type: 'code',
          q: 'Stock check! Loop through `stock` and print `ITEM is low` for every item with **less than 5** left.',
          starter: c`
            stock = {"pens": 12, "pads": 3, "clips": 0, "tape": 7}
          `,
          solution: c`
            stock = {"pens": 12, "pads": 3, "clips": 0, "tape": 7}
            for item, qty in stock.items():
                if qty < 5:
                    print(item, "is low")
          `,
          check: {
            output: 'pads is low\nclips is low',
            contains: ['for ', 'if '],
            notContains: ['print("pads', "print('pads"],
          },
          hints: [
            'Loop over the pairs: for item, qty in stock.items():',
            'Inside, check: if qty < 5:',
            'for item, qty in stock.items():\n    if qty < 5:\n        print(item, "is low")',
          ],
          explain: 'A real stock alert! Hook this up to a shop\'s data and it would flag reorders for you. Docks conquered!',
        },
      ],
      cheat: {
        text: 'Dictionaries are for looking things up by name. Use `.get()` for safe lookups and `.items()` to loop over pairs.',
        code: c`
          stock = {"pens": 12, "pads": 3}
          for item, qty in stock.items():
              if qty < 5:
                  print(item, "is low")
          print(stock.get("glue", 0))
        `,
      },
    },
  ],
};
