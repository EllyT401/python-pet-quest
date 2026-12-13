import { c } from './util.js';

export default {
  id: 'w5',
  title: 'Loop Lagoon',
  emoji: '🌊',
  color: '#8b5cf6',
  blurb: 'Keep many things in one list, and make your code repeat itself.',
  lessons: [
    {
      id: 'w5l1',
      title: 'Lists',
      emoji: '📋',
      cheat: {
        text: 'A list holds many items in order, inside `[ ]`. `list[0]` is the first item and `len()` counts them.',
        code: c`
          days = ["Mon", "Tue", "Wed"]
          print(days[0])    # Mon
          print(days[-1])   # Wed
          print(len(days))  # 3
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Many things in one box',
          text: 'A variable usually holds one thing. A **list** holds many things, in order.\n\nWrap the items in square brackets `[ ]` and put a comma between each one. Lists can hold strings, numbers, or both.',
          code: c`
            tasks = ["email Sam", "book room", "send report"]
            hours = [8, 7, 9]
            print(tasks)
            print(hours)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            pets = ["cat", "dog"]
            print(pets)
          `,
          options: ["['cat', 'dog']", '["cat", "dog"]', 'cat dog'],
          answer: 0,
          explain: 'Printing a list shows the brackets and commas too. Python always shows the strings inside with single quotes, even if you typed double quotes.',
        },
        {
          type: 'learn',
          title: 'Counting starts at 0',
          text: 'Just like letters in a string, each item in a list has a position called an **index**. The first item is at index **0**.\n\nGrab one item with `list[index]`.\n\n`len(list)` tells you how many items there are.',
          code: c`
            foods = ["apple", "carrot", "cake"]
            print(foods[0])
            print(foods[2])
            print(len(foods))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            foods = ["apple", "carrot", "cake"]
            print(foods[1])
          `,
          options: ['carrot', 'apple', 'cake'],
          answer: 0,
          explain: 'Index 0 is "apple", so index 1 is the second item: "carrot".',
        },
        {
          type: 'mcq',
          q: 'What does `len(scores)` give you here?',
          code: c`scores = [3, 5, 8, 2]`,
          options: ['4', '3', '18'],
          answer: 0,
          explain: '`len()` counts the items: there are 4 of them. (It doesn\'t add them up.)',
        },
        {
          type: 'code',
          q: 'Make a list called `days` holding `"Mon"`, `"Tue"` and `"Wed"`. Then print the first item, and then print how many items it has.',
          solution: c`
            days = ["Mon", "Tue", "Wed"]
            print(days[0])
            print(len(days))
          `,
          check: {
            output: 'Mon\n3',
            contains: ['days[0]', 'len('],
            py: c`assert ns.get('days') == ['Mon', 'Tue', 'Wed'], 'Make a list called days with "Mon", "Tue" and "Wed".'`,
          },
          hints: [
            'Start with days = ["Mon", "Tue", "Wed"]',
            'The first item is days[0]. The count is len(days).',
            'days = ["Mon", "Tue", "Wed"]\nprint(days[0])\nprint(len(days))',
          ],
          explain: 'You made a list, picked out an item by its index, and counted it. Lists are everywhere in work data: rows, names, emails.',
        },
      ],
    },
    {
      id: 'w5l2',
      title: 'Changing lists',
      emoji: '✏️',
      cheat: {
        text: '`.append()` adds an item to the end; `list[i] = new` replaces one. The last index is one less than the length.',
        code: c`
          shopping = ["bread", "eggs"]
          shopping.append("tea")  # add to the end
          shopping[0] = "rice"    # replace the first
          print(shopping)         # ['rice', 'eggs', 'tea']
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Adding to the end',
          text: 'Lists can grow! `.append(item)` adds one item to the **end** of a list.\n\nIt\'s a method, like `.upper()` for strings: list name, dot, then the command.',
          code: c`
            shopping = ["bread", "eggs"]
            shopping.append("milk")
            print(shopping)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            nums = [1, 2]
            nums.append(5)
            print(nums)
          `,
          options: ['[1, 2, 5]', '[5, 1, 2]', '[1, 2]'],
          answer: 0,
          explain: '`.append()` always adds to the end, so 5 goes after 2.',
        },
        {
          type: 'learn',
          title: 'Swapping an item',
          text: 'You can replace an item by putting its index on the left of `=`, just like setting a variable.',
          code: c`
            tasks = ["email", "lunch", "report"]
            tasks[1] = "meeting"
            print(tasks)
          `,
          run: true,
        },
        {
          type: 'code',
          q: 'Add `"tea"` to the end of the `shopping` list, then change the first item to `"rice"`. Print the list at the end.',
          starter: c`
            shopping = ["bread", "eggs"]
            print(shopping)
          `,
          solution: c`
            shopping = ["bread", "eggs"]
            shopping.append("tea")
            shopping[0] = "rice"
            print(shopping)
          `,
          check: {
            output: "['rice', 'eggs', 'tea']",
            contains: ['.append(', 'shopping[0]'],
          },
          hints: [
            'Use shopping.append("tea") to add to the end.',
            'The first item is index 0: shopping[0] = "rice"',
            'Put both new lines above print(shopping).',
          ],
          explain: 'You grew the list and changed an item. Your code edited the data instead of you retyping it.',
        },
        {
          type: 'learn',
          title: 'IndexError',
          text: 'Ask for a position that doesn\'t exist and Python stops with an **IndexError**.\n\nA list with 3 items has indexes 0, 1 and 2. So the **last** index is always one less than `len()`.',
          code: c`
            colours = ["red", "green", "blue"]
            print(colours[3])
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'fix',
          q: 'This should print the **last** score, `91`. Fix the IndexError.',
          starter: c`
            scores = [72, 85, 91]
            print(scores[3])
          `,
          solution: c`
            scores = [72, 85, 91]
            print(scores[2])
          `,
          check: { output: '91', contains: ['scores['] },
          hints: [
            'Count from 0: 72 is at 0, 85 is at 1...',
            'The last of 3 items is at index 2: print(scores[2])',
          ],
          explain: 'Counting from 0 trips up everyone at first. Last index = length minus 1.',
        },
      ],
    },
    {
      id: 'w5l3',
      title: 'for loops',
      emoji: '🔁',
      cheat: {
        text: 'A `for` loop runs its indented lines once for each item, with the loop variable holding the current item.',
        code: c`
          tasks = ["email Sam", "book room"]
          for task in tasks:
              print("To do:", task)
          print("All listed")  # after the loop
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Do it for every item',
          text: 'A **for loop** runs some code once for **each item** in a list.\n\nRead `for task in tasks:` as "for each task in my tasks list, do this".\n\nIt ends with a colon `:` and the lines to repeat are indented by **4 spaces**, just like an `if`.',
          code: c`
            tasks = ["email Sam", "book room", "send report"]
            for task in tasks:
                print("To do:", task)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for letter in ["a", "b", "c"]:
                print(letter)
          `,
          options: ['a\nb\nc', "['a', 'b', 'c']", 'a'],
          answer: 0,
          explain: 'The loop runs 3 times, once per item, so print runs 3 times.',
        },
        {
          type: 'learn',
          title: 'The loop variable',
          text: 'In `for task in tasks:` the name `task` is the **loop variable**. Each time around, it holds the next item. You pick the name, so choose one that makes sense.\n\nOnly the **indented** lines repeat. The first line that isn\'t indented runs once, after the loop finishes.',
          code: c`
            for name in ["Ana", "Ben"]:
                print("Hi", name)
            print("Everyone greeted")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for food in ["pie", "tea"]:
                print(food)
            print("Done")
          `,
          options: ['pie\ntea\nDone', 'pie\nDone\ntea\nDone', 'Done'],
          answer: 0,
          explain: '`print("Done")` isn\'t indented, so it is outside the loop and runs once at the end.',
        },
        {
          type: 'fix',
          q: 'This should print each file name. Python says the grammar is wrong. Fix it!',
          starter: c`
            files = ["report.pdf", "notes.txt"]
            for f in files
                print(f)
          `,
          solution: c`
            files = ["report.pdf", "notes.txt"]
            for f in files:
                print(f)
          `,
          check: { output: 'report.pdf\nnotes.txt', contains: ['for '] },
          hints: [
            'Look at the end of the for line.',
            'A for line must end with a colon: for f in files:',
          ],
          explain: 'Every `for` line (like every `if` line) ends with a colon. Forgetting it is the number one loop bug.',
        },
        {
          type: 'order',
          q: 'Put these in order: make the list, print each task, then print `All listed` once at the end.',
          lines: [
            'tasks = ["email", "call"]',
            'for t in tasks:',
            '    print("To do:", t)',
            'print("All listed")',
          ],
          explain: 'The list comes first, the loop line ends with a colon, the indented line repeats, and the unindented line runs once afterwards.',
        },
        {
          type: 'pet',
          q: 'Feed your pet everything in the `snacks` list using a for loop: `pet.eat()` each snack.',
          starter: c`
            snacks = ["apple", "carrot", "fish"]
          `,
          solution: c`
            snacks = ["apple", "carrot", "fish"]
            for snack in snacks:
                pet.eat(snack)
          `,
          check: {
            contains: ['for '],
            py: c`
              assert acts == ['eat', 'eat', 'eat'], "Your pet should eat 3 times, once per snack."
              assert [a['food'] for a in actions] == ['apple', 'carrot', 'fish'], "Feed it each snack from the list, in order."
            `,
          },
          petStats: { hunger: 10 },
          hints: [
            'Start a loop: for snack in snacks:',
            'On the next line, indent 4 spaces and eat the loop variable.',
            'for snack in snacks:\n    pet.eat(snack)',
          ],
          explain: 'One loop, three meals! If the list had 100 snacks, your code would still be just 2 lines.',
        },
      ],
    },
    {
      id: 'w5l4',
      title: 'Repeat with range()',
      emoji: '🎯',
      cheat: {
        text: '`range(5)` gives 0 to 4, so `for i in range(5):` repeats 5 times. `range(1, 6)` gives 1 to 5.',
        code: c`
          for i in range(3):
              pet.jump()        # 3 times
          for day in range(1, 6):
              print("Day", day)  # Day 1 to Day 5
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Counting with range()',
          text: '`range(5)` makes the numbers 0, 1, 2, 3, 4. That\'s 5 numbers, starting at 0 (just like indexes).\n\nPut it in a for loop to count.',
          code: c`
            for i in range(5):
                print(i)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for i in range(3):
                print(i)
          `,
          options: ['0\n1\n2', '1\n2\n3', '0\n1\n2\n3'],
          answer: 0,
          explain: '`range(3)` starts at 0 and stops **before** 3: 0, 1, 2.',
        },
        {
          type: 'learn',
          title: 'Repeat something N times',
          text: 'The real superpower: `for i in range(3):` means "do this 3 times". You don\'t even have to use `i` inside the loop.',
          code: c`
            for i in range(3):
                pet.jump()
            pet.say("Phew!")
          `,
          run: true,
          pet: true,
        },
        {
          type: 'pet',
          q: 'Make your pet spin **5 times** using a loop (no copy-pasting 5 lines!).',
          starter: 'pet.spin()\n',
          solution: c`
            for i in range(5):
                pet.spin()
          `,
          check: {
            contains: ['for ', 'range('],
            py: c`assert acts == ['spin'] * 5, "Your pet should spin exactly 5 times, and nothing else."`,
          },
          petStats: { energy: 10 },
          hints: [
            'Start with for i in range(5):',
            'Indent pet.spin() by 4 spaces under it.',
            'for i in range(5):\n    pet.spin()',
          ],
          explain: 'Want 50 spins? Change one number. That\'s why loops beat copy-paste.',
        },
        {
          type: 'learn',
          title: 'Choosing where to start',
          text: 'Give `range()` two numbers to pick the start: `range(1, 6)` makes 1, 2, 3, 4, 5.\n\nIt starts **at** the first number and stops **before** the second. Handy for counting like a human, from 1.',
          code: c`
            for day in range(1, 6):
                print("Day", day)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for n in range(1, 4):
                print(n)
          `,
          options: ['1\n2\n3', '1\n2\n3\n4', '0\n1\n2\n3'],
          answer: 0,
          explain: 'Start at 1, stop before 4: so 1, 2, 3.',
        },
        {
          type: 'fix',
          q: 'This should print the week numbers 1 to 5, but it stops at 4. Fix the range.',
          starter: c`
            for week in range(1, 5):
                print(week)
          `,
          solution: c`
            for week in range(1, 6):
                print(week)
          `,
          check: { output: '1\n2\n3\n4\n5', contains: ['for ', 'range('] },
          hints: [
            'range stops just before its second number.',
            'To include 5, the stop number must be 6: range(1, 6)',
          ],
          explain: 'This is called an **off-by-one** bug. Remember: the stop number is never included.',
        },
      ],
    },
    {
      id: 'w5l5',
      title: 'Adding things up',
      emoji: '➕',
      cheat: {
        text: 'Start a total at 0 before the loop and `+=` each item. `sum()` is the shortcut; average is total divided by `len()`.',
        code: c`
          sales = [120, 80, 150]
          total = 0
          for sale in sales:
              total += sale
          print(total, sum(sales))      # 350 350
          print(total / len(sales))     # average
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'A running total',
          text: 'To add up a list, start a variable at 0, then add each item to it inside a loop with `+=`.\n\n`total = 0` must come **before** the loop, so it starts fresh just once.',
          code: c`
            sales = [120, 80, 150]
            total = 0
            for sale in sales:
                total += sale
            print("Total:", total)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            hours = [8, 7, 9]
            total = 0
            for h in hours:
                total += h
            print(total)
          `,
          options: ['24', '9', '0'],
          answer: 0,
          explain: 'total goes 0, then 8, then 15, then 24.',
        },
        {
          type: 'order',
          q: 'Arrange this program so it prints the total hours worked.',
          lines: [
            'hours = [6, 8, 7]',
            'total = 0',
            'for h in hours:',
            '    total += h',
            'print("Total hours:", total)',
          ],
          explain: 'List first, then total = 0, then the loop adds each number, then print once at the end (not indented).',
        },
        {
          type: 'fix',
          q: 'This should add up the sales into `total` and print `350`, but it crashes. Fix it!',
          starter: c`
            sales = [100, 200, 50]
            for s in sales:
                total += s
            print(total)
          `,
          solution: c`
            sales = [100, 200, 50]
            total = 0
            for s in sales:
                total += s
            print(total)
          `,
          check: {
            output: '350',
            contains: ['for '],
            py: c`assert ns.get('total') == 350, "total should end up as 350."`,
          },
          hints: [
            'total += s means "add s to total". But what is total at the very start?',
            'Create total before the loop: total = 0',
          ],
          explain: 'You can\'t add to a box that doesn\'t exist yet. Always start a running total with `total = 0` before the loop.',
        },
        {
          type: 'learn',
          title: 'Averages, and a shortcut',
          text: 'The **average** is the total divided by how many items there are: `total / len(list)`.\n\nPython also has a built-in shortcut: `sum(list)` adds up a list of numbers for you. The loop is still worth knowing, because you can do more than add inside it.',
          code: c`
            hours = [8, 7, 9]
            total = sum(hours)
            print(total)
            print(total / len(hours))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(sum([10, 20, 30]) / 3)`,
          options: ['20.0', '60', '20'],
          answer: 0,
          explain: 'sum gives 60, and 60 / 3 is 20.0. Dividing with `/` always gives a float.',
        },
        {
          type: 'code',
          q: 'Use a **for loop** to add up the weekly `sales` into `total`. Then print the average sale (total divided by the number of sales).',
          starter: c`
            sales = [120, 80, 150, 90, 110]
            total = 0
          `,
          solution: c`
            sales = [120, 80, 150, 90, 110]
            total = 0
            for s in sales:
                total += s
            print(total / len(sales))
          `,
          check: {
            output: '110.0',
            contains: ['for '],
            py: c`assert ns.get('total') == 550, "Use the loop to add every sale into total (it should reach 550)."`,
          },
          hints: [
            'Loop through the list: for s in sales:',
            'Inside the loop (indented): total += s',
            'After the loop (not indented): print(total / len(sales))',
          ],
          explain: 'Total and average of a week of sales, in 5 lines. Swap in a year of numbers and it still works.',
        },
      ],
    },
    {
      id: 'w5l6',
      title: 'Loops with if',
      emoji: '🔍',
      cheat: {
        text: 'Put an `if` inside a loop to act on only some items, or to count the matches.',
        code: c`
          sales = [150, 90, 200]
          count = 0
          for s in sales:
              if s > 100:
                  count += 1
          print("Big sales:", count)  # 2
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Picking out some items',
          text: 'Put an `if` inside a loop to act only on certain items. This is called **filtering**.\n\nThe `if` is indented 4 spaces (it\'s in the loop) and its body is indented **8 spaces** (it\'s in the if).',
          code: c`
            sales = [90, 140, 60, 210]
            for s in sales:
                if s > 100:
                    print("Big sale:", s)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            for n in [5, 12, 8, 20]:
                if n > 10:
                    print(n)
          `,
          options: ['12\n20', '5\n8', '5\n12\n8\n20'],
          answer: 0,
          explain: 'Every number is checked, but only those over 10 get printed.',
        },
        {
          type: 'learn',
          title: 'Counting matches',
          text: 'To **count** items that match, start a counter at 0 and add 1 each time the `if` is true.\n\nHere `in` checks whether "urgent" appears inside each email subject.',
          code: c`
            emails = ["urgent: invoice", "lunch?", "urgent: server down"]
            count = 0
            for e in emails:
                if "urgent" in e:
                    count += 1
            print("Urgent emails:", count)
          `,
          run: true,
        },
        {
          type: 'fix',
          q: 'This should print only the passing scores (50 or more). The spacing is off. Fix it!',
          starter: c`
            scores = [45, 80, 62, 30]
            for s in scores:
                if s >= 50:
                print(s)
          `,
          solution: c`
            scores = [45, 80, 62, 30]
            for s in scores:
                if s >= 50:
                    print(s)
          `,
          check: { output: '80\n62', contains: ['for ', 'if '] },
          hints: [
            'The line inside the if needs to be indented further than the if.',
            'Give print(s) 8 spaces in front: 4 for the loop plus 4 for the if.',
          ],
          explain: 'Each level of "inside" adds 4 more spaces. Python uses spacing to see what belongs to what.',
        },
        {
          type: 'code',
          q: 'Count how many sales are **over 100**. Store the answer in `count`, then print it.',
          starter: c`
            sales = [150, 90, 200, 100, 130]
            count = 0
          `,
          solution: c`
            sales = [150, 90, 200, 100, 130]
            count = 0
            for s in sales:
                if s > 100:
                    count += 1
            print(count)
          `,
          check: {
            output: '3',
            contains: ['for ', 'if '],
            py: c`assert ns.get('count') == 3, "count should end at 3 (150, 200 and 130 are over 100)."`,
          },
          hints: [
            'Loop through sales, and inside it check if s > 100:',
            'When it\'s true, add 1: count += 1 (indented 8 spaces).',
            'for s in sales:\n    if s > 100:\n        count += 1\nprint(count)',
          ],
          explain: 'Loop + if + counter: the recipe for "how many of these match?". Note 100 isn\'t over 100, so it wasn\'t counted.',
        },
        {
          type: 'pet',
          q: 'Your pet reads a list of moves. For each move, if it is `"jump"` make the pet jump, otherwise make it spin.',
          starter: c`
            moves = ["jump", "spin", "spin", "jump"]
            for m in moves:
                pet.say(m)
          `,
          solution: c`
            moves = ["jump", "spin", "spin", "jump"]
            for m in moves:
                if m == "jump":
                    pet.jump()
                else:
                    pet.spin()
          `,
          check: {
            contains: ['for ', 'if '],
            py: c`assert acts == ['jump', 'spin', 'spin', 'jump'], "Your pet should do: jump, spin, spin, jump."`,
          },
          petStats: { energy: 10 },
          hints: [
            'Replace pet.say(m) with an if: if m == "jump":',
            'Under the if (8 spaces) put pet.jump(). Then else: (4 spaces) and pet.spin() (8 spaces).',
            'for m in moves:\n    if m == "jump":\n        pet.jump()\n    else:\n        pet.spin()',
          ],
          explain: 'Your pet is following a script! Change the list and the whole routine changes.',
        },
      ],
    },
    {
      id: 'w5l7',
      title: 'while loops',
      emoji: '⏳',
      cheat: {
        text: 'A `while` loop repeats as long as its condition is True. Change something inside it, or it loops forever.',
        code: c`
          n = 3
          while n > 0:
              print(n)
              n -= 1  # without this it never stops
          print("Lift off!")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Repeat while something is true',
          text: 'A **while loop** keeps repeating as long as its condition is `True`. It checks the condition before each round.\n\nUse it when you don\'t know how many times to repeat, only when to stop.',
          code: c`
            n = 3
            while n > 0:
                print(n)
                n -= 1
            print("Lift off!")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            n = 1
            while n <= 3:
                print(n)
                n += 1
          `,
          options: ['1\n2\n3', '1\n2', '1\n2\n3\n4'],
          answer: 0,
          explain: 'n goes 1, 2, 3. When n becomes 4, `4 <= 3` is False, so the loop stops.',
        },
        {
          type: 'learn',
          title: 'Infinite loops',
          text: 'If the condition **never** becomes False, the loop runs forever. That\'s an **infinite loop**.\n\nIn this code, nothing changes `n`, so `n > 0` stays True forever. (Don\'t worry: PyPet Quest stops runaway loops for you.)\n\nThe fix: make sure something inside the loop moves you towards the stop, like `n -= 1`.',
          code: c`
            n = 3
            while n > 0:
                print(n)
                # oops: n never changes!
          `,
        },
        {
          type: 'fix',
          q: 'This countdown should print 5, 4, 3, 2, 1 and then `Go!`, but it never stops. Fix the infinite loop.',
          starter: c`
            n = 5
            while n > 0:
                print(n)
            print("Go!")
          `,
          solution: c`
            n = 5
            while n > 0:
                print(n)
                n -= 1
            print("Go!")
          `,
          check: { output: '5\n4\n3\n2\n1\nGo!', contains: ['while '] },
          hints: [
            'n is always 5, so n > 0 is always True. Something has to change n.',
            'Inside the loop (4 spaces), take 1 off n each time: n -= 1',
          ],
          explain: 'Every while loop needs a way out. Changing the variable in the condition is the usual one.',
        },
        {
          type: 'order',
          q: 'Arrange this countdown so it prints 3, 2, 1 and then `Lift off!`.',
          lines: [
            'n = 3',
            'while n > 0:',
            '    print(n)',
            '    n -= 1',
            'print("Lift off!")',
          ],
          explain: 'Set n first, print it, then make it smaller. The final print is outside the loop so it runs once.',
        },
        {
          type: 'learn',
          title: 'Loop until your pet is tired',
          text: 'While loops work brilliantly with pet stats. Every jump uses 1 energy, so this keeps going until energy drops to 3.\n\nYour pet starts with 7 energy, so how many jumps will it do?',
          code: c`
            while pet.energy > 3:
                pet.jump()
            pet.say("I need a nap")
          `,
          run: true,
          pet: true,
        },
        {
          type: 'pet',
          q: 'Use a **while** loop: keep your pet dancing while its energy is more than 2. After the loop, put it to `sleep()`.',
          solution: c`
            while pet.energy > 2:
                pet.dance()
            pet.sleep()
          `,
          check: {
            contains: ['while '],
            py: c`
              assert acts.count('dance') == 6, "Your pet starts with 8 energy, so it should dance until energy is 2 (6 dances)."
              assert acts[-1] == 'sleep', "Finish with pet.sleep() after the loop (not indented)."
            `,
          },
          petStats: { energy: 8 },
          hints: [
            'Start with: while pet.energy > 2:',
            'Indent pet.dance() under it. Each dance uses 1 energy, so the loop will end.',
            'while pet.energy > 2:\n    pet.dance()\npet.sleep()',
          ],
          explain: 'The loop stopped by itself because dancing used up energy. No counting needed!',
        },
      ],
    },
    {
      id: 'w5l8',
      title: 'Lagoon challenge',
      emoji: '🏆',
      cheat: {
        text: 'Recap: lists, `for` loops, `range()`, running totals with `sum()` and loops with `if`.',
        code: c`
          todo = ["Email Sam", "Book room"]
          for task in todo:
              print("- " + task)
          sales = [120, 200, 130]
          print(f"Total: {sum(sales)}")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to show off everything from Loop Lagoon: **lists**, **indexes**, **append**, **for loops**, **range()**, **totals**, **loops with if** and **while loops**. Dive in!',
        },
        {
          type: 'predict',
          code: c`
            todo = ["email", "report"]
            todo.append("call")
            print(todo[2], len(todo))
          `,
          options: ['call 3', 'report 3', 'call 2'],
          answer: 0,
          explain: 'After append there are 3 items, and "call" sits at index 2.',
        },
        {
          type: 'code',
          q: 'To-do list printer! Use a for loop to print each task with `- ` in front, like `- Email Sam`.',
          starter: c`
            todo = ["Email Sam", "Book room", "Send report"]
          `,
          solution: c`
            todo = ["Email Sam", "Book room", "Send report"]
            for task in todo:
                print("- " + task)
          `,
          check: { output: '- Email Sam\n- Book room\n- Send report', contains: ['for '] },
          hints: [
            'Loop through the list: for task in todo:',
            'Join the dash and the task: "- " + task',
            'for task in todo:\n    print("- " + task)',
          ],
          explain: 'A neat list from raw data. Programs that tidy up text like this save heaps of time at work.',
        },
        {
          type: 'predict',
          code: c`
            for i in range(2):
                print("Hip hip")
            print("Hooray!")
          `,
          options: ['Hip hip\nHip hip\nHooray!', 'Hip hip\nHooray!\nHip hip\nHooray!', 'Hip hip\nHip hip'],
          answer: 0,
          explain: 'range(2) repeats the indented line twice. "Hooray!" is outside the loop, so it prints once.',
        },
        {
          type: 'order',
          q: 'Mini sales report: arrange the lines so it counts the days with sales over 100.',
          lines: [
            'sales = [90, 140, 120]',
            'big = 0',
            'for s in sales:',
            '    if s > 100:',
            '        big += 1',
            'print("Big days:", big)',
          ],
          explain: 'Data, then the counter at 0, then loop and check each item, then report once at the end.',
        },
        {
          type: 'code',
          q: 'Sales report: store the total of `sales` in a variable called `total` (use `sum()` or a loop). Then print it with an f-string as `Total: 450`.',
          starter: c`
            sales = [120, 200, 130]
          `,
          solution: c`
            sales = [120, 200, 130]
            total = sum(sales)
            print(f"Total: {total}")
          `,
          check: {
            output: 'Total: 450',
            notContains: ['450'],
            py: c`assert ns.get('total') == 450, "Store the sum of sales in a variable called total."`,
          },
          hints: [
            'total = sum(sales) adds them all up.',
            'Then print with an f-string: f"Total: {total}"',
            'total = sum(sales)\nprint(f"Total: {total}")',
          ],
          explain: 'A real report line, worked out by Python. Change the numbers and the report updates itself.',
        },
        {
          type: 'pet',
          q: 'Trick show! Use a loop to make your pet jump then spin, **3 times** over. After the loop, make it say `"Thank you!"`',
          solution: c`
            for i in range(3):
                pet.jump()
                pet.spin()
            pet.say("Thank you!")
          `,
          check: {
            contains: ['for '],
            py: c`
              assert acts[:6] == ['jump', 'spin'] * 3, "Inside the loop: jump, then spin. Repeat 3 times."
              assert acts[6:] == ['say'], "After the loop, say once (not indented)."
              assert actions[6]['text'] == 'Thank you!', 'Say exactly "Thank you!"'
            `,
          },
          petStats: { energy: 10 },
          hints: [
            'Start with for i in range(3):',
            'Put BOTH pet.jump() and pet.spin() inside the loop, indented 4 spaces.',
            'for i in range(3):\n    pet.jump()\n    pet.spin()\npet.say("Thank you!")',
          ],
          explain: 'Loop Lagoon complete! Your code can now repeat work for you, which is the heart of automation.',
        },
      ],
    },
  ],
};
