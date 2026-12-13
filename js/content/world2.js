import { c } from './util.js';

export default {
  id: 'w2',
  title: 'Variable Valley',
  emoji: '🏞️',
  color: '#22c55e',
  blurb: 'Store things in labelled boxes called variables, then use them again and again.',
  lessons: [
    {
      id: 'w2l1',
      title: 'Boxes with names',
      emoji: '📦',
      cheat: {
        text: 'A variable is a named box: `=` puts a value in it. Use the name without quotes to get the value back.',
        code: c`
          task = "Send report"
          print(task)    # Send report
          print("task")  # just the word task
          pet.eat("banana")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'What is a variable?',
          text: 'A **variable** is a box with a name label on it. You put something in the box, and later you use the name to get it back.\n\nThe `=` sign means "put this in the box". The **name** goes on the left, the **value** goes on the right.',
          code: c`
            name = "Noodle"
            print(name)
          `,
          run: true,
        },
        {
          type: 'mcq',
          q: 'Which line stores 5 in a variable called `score`?',
          options: ['score = 5', '5 = score', 'print(score 5)'],
          answer: 0,
          explain: 'Name on the left, value on the right: `score = 5`. Read it as "score gets 5".',
        },
        {
          type: 'learn',
          title: 'Name or text?',
          text: 'Quotes make all the difference.\n\n`print(food)` with **no quotes** opens the box called `food` and shows what\'s inside.\n\n`print("food")` with **quotes** is just the word food, as a string.',
          code: c`
            food = "pizza"
            print(food)
            print("food")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            city = "Perth"
            print(city)
          `,
          options: ['Perth', 'city', '"Perth"'],
          answer: 0,
          explain: 'No quotes around `city`, so Python opens the box and prints what\'s inside: Perth.',
        },
        {
          type: 'code',
          q: 'Make a variable called `task` that holds the text `"Send report"`, then print the variable (not the text in quotes).',
          solution: c`
            task = "Send report"
            print(task)
          `,
          check: {
            output: 'Send report',
            contains: ['print(task)'],
            py: c`assert ns.get('task') == 'Send report', 'Make a variable called task that holds "Send report".'`,
          },
          hints: ['Line 1 starts with task = ...', 'Text needs quotes: task = "Send report"', 'Line 2: print(task) with no quotes around task.'],
          explain: 'You stored text in a box called `task`, then opened the box to print it.',
        },
        {
          type: 'pet',
          q: 'Variables work inside pet commands too! Make a variable called `snack` holding `"banana"`, then feed it to your pet with `pet.eat(snack)`.',
          solution: c`
            snack = "banana"
            pet.eat(snack)
          `,
          check: {
            contains: ['pet.eat(snack)'],
            py: c`
              assert ns.get('snack') == 'banana', 'Make a variable called snack that holds "banana".'
              assert acts == ['eat'], 'Use pet.eat(snack) once.'
              assert actions[0]['food'] == 'banana', 'Your pet should eat the banana.'
            `,
          },
          petStats: { hunger: 8 },
          hints: ['Line 1: snack = "banana"', 'Line 2: pet.eat(snack), with no quotes around snack.'],
          explain: 'Python opened the `snack` box and handed what was inside to your pet. Yum!',
        },
      ],
    },
    {
      id: 'w2l2',
      title: 'Changing values',
      emoji: '🔄',
      cheat: {
        text: 'Using `=` again replaces the old value. Python works out the right side first, so `done = done + 1` adds 1.',
        code: c`
          mood = "sleepy"
          mood = "happy"   # old value replaced
          done = 3
          done = done + 1  # now 4
          print(mood, done)
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Swap what\'s in the box',
          text: 'A box holds **one thing at a time**. Use `=` again and the old value is thrown out and replaced with the new one.\n\nPython still runs from top to bottom, so each `print()` shows whatever is in the box **at that moment**.',
          code: c`
            mood = "sleepy"
            print(mood)
            mood = "happy"
            print(mood)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            x = 5
            x = 9
            print(x)
          `,
          options: ['9', '5', '5\n9'],
          answer: 0,
          explain: '9 replaced 5 before the print, and there is only one `print()`, so you see 9.',
        },
        {
          type: 'learn',
          title: 'Adding to what\'s there',
          text: '`done = done + 1` looks odd, but read it in two halves.\n\nPython works out the **right side first**: what\'s in `done`, plus 1. Then it puts that answer back into `done`.\n\nIt\'s like counting tasks off your list.',
          code: c`
            done = 3
            done = done + 1
            print(done)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            coins = 10
            coins = coins + 5
            coins = coins - 3
            print(coins)
          `,
          options: ['12', '15', '10'],
          answer: 0,
          explain: '10, then 10 + 5 = 15, then 15 - 3 = 12.',
        },
        {
          type: 'learn',
          title: 'Box first, then use it',
          text: 'You can\'t open a box that hasn\'t been made yet. Use a variable before its `=` line and Python gives a `NameError`: it doesn\'t know that name **yet**.',
          code: c`
            print(total)
            total = 5
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'fix',
          q: 'This should print `12` (the number of emails), but it crashes with a NameError. Fix it.',
          starter: c`
            print(emails)
            emails = 12
          `,
          solution: c`
            emails = 12
            print(emails)
          `,
          check: {
            output: '12',
            py: c`assert ns.get('emails') == 12, 'Keep the variable emails holding 12.'`,
          },
          hints: ['Python reads from the top. Is emails made before it is printed?', 'Swap the two lines: emails = 12 first, then print(emails).'],
          explain: 'Make the box first, then use it. Order matters!',
        },
        {
          type: 'order',
          q: 'Put these lines in order so it prints `3`.',
          lines: ['steps = 0', 'steps = steps + 3', 'print(steps)'],
          explain: 'Create `steps`, add 3 to it, then print it.',
        },
      ],
    },
    {
      id: 'w2l3',
      title: 'Good names',
      emoji: '🏷️',
      cheat: {
        text: 'Names use letters, numbers and `_`, with no spaces and no number first. Capitals count, so stick to lowercase snake_case.',
        code: c`
          first_name = "Sam"
          unread_emails = 14
          print(first_name, unread_emails)
          # score and Score are different boxes
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Naming rules',
          text: 'Variable names can use letters, numbers and the underscore `_`. But:\n\n**No spaces.** Join words with `_` instead, like `first_name`. This style is called **snake_case**.\n\n**Can\'t start with a number.** `day2` is fine, `2day` is not.\n\nPick names that say what\'s inside. `unread_emails` beats `x` every time.',
          code: c`
            first_name = "Sam"
            unread_emails = 14
            print(first_name, unread_emails)
          `,
          run: true,
        },
        {
          type: 'mcq',
          q: 'Which is a valid variable name?',
          options: ['emails_sent', 'emails sent', '2nd_email', 'emails-sent'],
          answer: 0,
          explain: 'Spaces aren\'t allowed, names can\'t start with a number, and `-` means minus. Underscores to the rescue!',
        },
        {
          type: 'learn',
          title: 'Capitals count',
          text: 'Python is **case-sensitive**. `score` and `Score` are two completely different boxes.\n\nStick to lowercase names and you\'ll avoid lots of bugs.',
          code: c`
            score = 10
            Score = 99
            print(score)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            Name = "Ava"
            print(name)
          `,
          options: ['Error', 'Ava', 'name'],
          answer: 0,
          explain: 'The box is called `Name` with a capital N. Python has never heard of `name`, so you get a NameError.',
        },
        {
          type: 'fix',
          q: 'This should print `Biscuit`. Names can\'t have spaces, so rename the variable to `my_pet`.',
          starter: c`
            my pet = "Biscuit"
            print(my pet)
          `,
          solution: c`
            my_pet = "Biscuit"
            print(my_pet)
          `,
          check: {
            output: 'Biscuit',
            py: c`assert ns.get('my_pet') == 'Biscuit', 'Use the name my_pet for the variable.'`,
          },
          hints: ['Spaces aren\'t allowed in names. What joins words in snake_case?', 'Change my pet to my_pet on BOTH lines.'],
          explain: 'snake_case keeps your names readable and legal.',
        },
        {
          type: 'fix',
          q: 'Names can\'t start with a number. Rename `1st_place` to `first_place` so this prints `Ava`.',
          starter: c`
            1st_place = "Ava"
            print(1st_place)
          `,
          solution: c`
            first_place = "Ava"
            print(first_place)
          `,
          check: {
            output: 'Ava',
            py: c`assert ns.get('first_place') == 'Ava', 'Use the name first_place.'`,
          },
          hints: ['Swap 1st for the word first.', 'first_place = "Ava" and then print(first_place)'],
          explain: 'Numbers are fine in a name, just not at the very start.',
        },
      ],
    },
    {
      id: 'w2l4',
      title: 'Maths with variables',
      emoji: '🧮',
      cheat: {
        text: 'Variables can hold numbers and be used in maths. Store answers in new, clearly named variables.',
        code: c`
          budget = 1000
          rent = 450
          food = 200
          remaining = budget - rent - food
          print(remaining)  # 350
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Numbers in boxes',
          text: 'Variables can hold numbers (no quotes!), and you can do maths with them just like with plain numbers.\n\nStore the answer in a new variable with a clear name.',
          code: c`
            price = 4
            quantity = 3
            total = price * quantity
            print(total)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            hours = 8
            rate = 30
            pay = hours * rate
            print(pay)
          `,
          options: ['240', 'hours * rate', '38'],
          answer: 0,
          explain: '8 times 30 is 240. Python opens each box and does the maths.',
        },
        {
          type: 'learn',
          title: 'Why bother with variables?',
          text: 'Change one number at the top and every answer below updates when you run it again. That\'s the secret to automating reports and budgets.',
          code: c`
            budget = 500
            spent = 120 + 85
            remaining = budget - spent
            print(remaining)
          `,
          run: true,
        },
        {
          type: 'order',
          q: 'Put these lines in order so it prints `Left: 125`.',
          lines: ['budget = 200', 'left = budget - 75', 'print("Left:", left)'],
          explain: 'Each line needs the box from the line above it, so the order is fixed.',
        },
        {
          type: 'code',
          q: 'Make a variable called `total` that multiplies `price` by `quantity`, then print it. Let Python do the maths!',
          starter: c`
            price = 12
            quantity = 5
          `,
          solution: c`
            price = 12
            quantity = 5
            total = price * quantity
            print(total)
          `,
          check: {
            output: '60',
            contains: ['*'],
            notContains: ['60'],
            py: c`assert ns.get('total') == 60, 'Make a variable called total that holds price * quantity.'`,
          },
          hints: ['Add a line that starts with total = ...', 'total = price * quantity', 'Then print(total) on the last line.'],
          explain: 'If the price changes next week, you only change one number.',
        },
        {
          type: 'code',
          q: 'Your monthly `budget` is 1000. Take away `rent` and `food`, store the answer in `remaining`, and print it.',
          starter: c`
            budget = 1000
            rent = 450
            food = 200
          `,
          solution: c`
            budget = 1000
            rent = 450
            food = 200
            remaining = budget - rent - food
            print(remaining)
          `,
          check: {
            output: '350',
            contains: ['-'],
            notContains: ['350'],
            py: c`assert ns.get('remaining') == 350, 'Make a variable called remaining that holds budget - rent - food.'`,
          },
          hints: ['You can take away two things in one line.', 'remaining = budget - rent - food', 'Then print(remaining)'],
          explain: 'A tiny budget calculator! Change any number and run it again.',
        },
      ],
    },
    {
      id: 'w2l5',
      title: 'More operators',
      emoji: '➗',
      cheat: {
        text: '`//` keeps the whole number, `%` gives the remainder and `**` is a power. Use brackets to do something first.',
        code: c`
          print(135 // 60)     # 2 (whole hours)
          print(135 % 60)      # 15 (minutes left over)
          print(2 ** 3)        # 8
          print((2 + 3) * 4)   # 20, brackets first
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Whole division and remainders',
          text: 'Two new symbols:\n\n`//` divides and keeps only the **whole number** part.\n\n`%` gives the **remainder**, what\'s left over.\n\n17 cupcakes in boxes of 5: 3 full boxes, 2 left over.',
          code: c`
            print(17 // 5)
            print(17 % 5)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            cupcakes = 23
            print(cupcakes // 5)
            print(cupcakes % 5)
          `,
          options: ['4\n3', '4.6\n3', '3\n4'],
          answer: 0,
          explain: '5 goes into 23 four whole times (20), with 3 left over.',
        },
        {
          type: 'learn',
          title: 'Powers and the order of maths',
          text: '`**` means "to the power of": `2 ** 3` is 2 × 2 × 2 = 8.\n\nPython follows the same order as maths class: `**` first, then `*` `/` `//` `%`, then `+` `-`.\n\nWant something done first? Put it in **brackets**.',
          code: c`
            print(2 ** 3)
            print(2 + 3 * 4)
            print((2 + 3) * 4)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(10 - 2 * 3)`,
          options: ['4', '24', 'Error'],
          answer: 0,
          explain: 'Multiply comes first: 2 * 3 is 6, then 10 - 6 is 4.',
        },
        {
          type: 'fix',
          q: 'This should print the average of three scores, which is `8.0`. The maths is happening in the wrong order. Fix it with brackets.',
          starter: c`
            average = 8 + 6 + 10 / 3
            print(average)
          `,
          solution: c`
            average = (8 + 6 + 10) / 3
            print(average)
          `,
          check: {
            output: '8.0',
            contains: ['('],
            py: c`assert ns.get('average') == 8, 'Keep the answer in a variable called average.'`,
          },
          hints: ['Right now only the 10 is divided by 3.', 'Wrap the three scores in brackets so they add up first.', 'average = (8 + 6 + 10) / 3'],
          explain: 'Add them all up first, then divide. Brackets make it happen.',
        },
        {
          type: 'code',
          q: 'A meeting lasts `minutes = 135`. Make `hours` using `//` and `mins` using `%` (there are 60 minutes in an hour), then `print(hours, mins)`.',
          starter: c`minutes = 135`,
          solution: c`
            minutes = 135
            hours = minutes // 60
            mins = minutes % 60
            print(hours, mins)
          `,
          check: {
            output: '2 15',
            contains: ['//', '%'],
            py: c`
              assert ns.get('hours') == 2, 'hours should be minutes // 60'
              assert ns.get('mins') == 15, 'mins should be minutes % 60'
            `,
          },
          hints: ['How many whole hours fit in 135 minutes? That\'s minutes // 60.', 'What\'s left over? That\'s minutes % 60.', 'hours = minutes // 60\nmins = minutes % 60\nprint(hours, mins)'],
          explain: '2 hours and 15 minutes. `//` and `%` are a perfect pair for times and money.',
        },
      ],
    },
    {
      id: 'w2l6',
      title: 'Whole numbers and decimals',
      emoji: '🔬',
      cheat: {
        text: 'An `int` is a whole number and a `float` has a decimal point. `/` always gives a float; `round(x, 2)` rounds to 2 places.',
        code: c`
          print(type(5), type(2.5))  # int and float
          print(6 / 2)               # 3.0
          sales = 1234.567
          print("Sales:", round(sales, 2))  # Sales: 1234.57
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'int and float',
          text: 'Python has two kinds of number:\n\n**int** (integer): whole numbers like `5` or `120`.\n\n**float**: numbers with a decimal point, like `2.5`.\n\n`type()` tells you what kind something is.',
          code: c`
            print(type(5))
            print(type(2.5))
          `,
          run: true,
        },
        {
          type: 'learn',
          title: '/ always gives a float',
          text: 'Normal division `/` **always** gives a float, even when it divides evenly. So `6 / 2` is `3.0`, not `3`.\n\nIf you want a whole number, `//` from the last lesson does that.',
          code: c`
            print(6 / 2)
            print(7 / 2)
            print(6 // 2)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(8 / 4)`,
          options: ['2.0', '2', '2.00'],
          answer: 0,
          explain: '`/` always gives a float, so you see `2.0`.',
        },
        {
          type: 'predict',
          code: c`
            tasks = 7
            print(type(tasks))
          `,
          options: ["<class 'int'>", "<class 'float'>", '7'],
          answer: 0,
          explain: '7 has no decimal point, so it\'s an int.',
        },
        {
          type: 'learn',
          title: 'Rounding and mixing text',
          text: '`round(number, places)` rounds to that many decimal places. Leave out the places to round to a whole number.\n\nRemember commas in `print()`? They work with variables too: text in quotes, variable names without.',
          code: c`
            average = 10 / 3
            print(average)
            print("Rounded:", round(average, 2))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            total = 45.678
            print("Total:", round(total, 1))
          `,
          options: ['Total: 45.7', 'Total: 45.678', 'Total: 46'],
          answer: 0,
          explain: 'Rounded to 1 decimal place, 45.678 becomes 45.7.',
        },
        {
          type: 'code',
          q: 'Print `Sales: 1234.57` by rounding the `sales` variable to 2 decimal places. Use a comma to join the text and the number.',
          starter: c`sales = 1234.567`,
          solution: c`
            sales = 1234.567
            print("Sales:", round(sales, 2))
          `,
          check: {
            output: 'Sales: 1234.57',
            contains: ['round(', 'sales'],
            notContains: ['1234.57'],
          },
          hints: ['round(sales, 2) gives you the rounded number.', 'Put "Sales:" and the rounded number in one print, with a comma between.', 'print("Sales:", round(sales, 2))'],
          explain: 'Tidy numbers make tidy reports. You\'ll use `round()` a lot with money.',
        },
      ],
    },
    {
      id: 'w2l7',
      title: 'Shortcuts and pet stats',
      emoji: '📊',
      cheat: {
        text: '`+=`, `-=` and `*=` change a variable by a bit. Your pet has number stats you can read: `pet.hunger`, `pet.energy`, `pet.happiness`.',
        code: c`
          inbox = 20
          inbox -= 8   # same as inbox = inbox - 8
          inbox += 5
          print(inbox)  # 17
          print("Hunger:", pet.hunger)
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Shortcut operators',
          text: 'Changing a box by a bit is so common that Python has shortcuts:\n\n`score += 5` means `score = score + 5`\n\n`score -= 3` means `score = score - 3`\n\n`score *= 2` means `score = score * 2`',
          code: c`
            score = 10
            score += 5
            score -= 3
            score *= 2
            print(score)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            coins = 4
            coins += 6
            coins -= 1
            print(coins)
          `,
          options: ['9', '10', '11'],
          answer: 0,
          explain: '4 + 6 = 10, then 10 - 1 = 9.',
        },
        {
          type: 'code',
          q: 'Your `inbox` has 20 emails. You answer 8 (use `-=`), then 5 new ones arrive (use `+=`). Print `inbox`.',
          starter: c`inbox = 20`,
          solution: c`
            inbox = 20
            inbox -= 8
            inbox += 5
            print(inbox)
          `,
          check: {
            output: '17',
            contains: ['-=', '+='],
            py: c`assert ns.get('inbox') == 17, 'inbox should end up as 17.'`,
          },
          hints: ['inbox -= 8 takes 8 away.', 'inbox += 5 adds 5.', 'inbox -= 8\ninbox += 5\nprint(inbox)'],
          explain: '20 - 8 + 5 = 17. Shortcuts save typing, which is gold on a phone.',
        },
        {
          type: 'learn',
          title: 'Your pet\'s stats',
          text: 'Your pet carries its own variables: `pet.hunger`, `pet.energy` and `pet.happiness`. Each is a number from 0 to 10.\n\nCommands change them: `pet.eat()` lowers hunger by 2 and adds 1 happiness. `pet.jump()` and `pet.spin()` use 1 energy. `pet.play()` adds 2 happiness. `pet.sleep()` puts energy back to 10.',
          code: c`
            print("Hunger:", pet.hunger)
            pet.eat("apple")
            print("Hunger:", pet.hunger)
          `,
          run: true,
          pet: true,
        },
        {
          type: 'predict',
          code: c`
            print(pet.energy)
            pet.jump()
            pet.jump()
            print(pet.energy)
          `,
          options: ['7\n5', '7\n7', '5\n7'],
          answer: 0,
          explain: 'Energy starts at 7 and each jump uses 1, so it ends at 5.',
        },
        {
          type: 'pet',
          q: 'Your pet is starving! Print `pet.hunger`, feed it `"fish"` twice, then print `pet.hunger` again.',
          starter: c`print(pet.hunger)`,
          solution: c`
            print(pet.hunger)
            pet.eat("fish")
            pet.eat("fish")
            print(pet.hunger)
          `,
          check: {
            output: '9\n5',
            contains: ['pet.hunger'],
            py: c`
              assert acts == ['eat', 'eat'], 'Feed your pet twice, between the two prints.'
              assert all(a['food'] == 'fish' for a in actions), 'The food should be "fish".'
            `,
          },
          petStats: { hunger: 9 },
          hints: ['Add two pet.eat("fish") lines under the first print.', 'Finish with print(pet.hunger) again.', 'print(pet.hunger)\npet.eat("fish")\npet.eat("fish")\nprint(pet.hunger)'],
          explain: 'Each meal took 2 off hunger: 9, 7, 5. Printing before and after is how programmers check that something worked.',
        },
        {
          type: 'pet',
          q: 'The starter saves happiness `before` and `after`. In the gap, make your pet `dance()` and then `play("ball")`, so it prints how much happier it got.',
          starter: c`
            before = pet.happiness

            after = pet.happiness
            print("Happier by", after - before)
          `,
          solution: c`
            before = pet.happiness
            pet.dance()
            pet.play("ball")
            after = pet.happiness
            print("Happier by", after - before)
          `,
          check: {
            output: 'Happier by 3',
            py: c`
              assert acts == ['dance', 'play'], 'Dance first, then play, in the gap.'
              assert ns.get('before') == 5 and ns.get('after') == 8, 'Keep the before and after lines where they are.'
            `,
          },
          hints: ['Type your two commands on the empty line.', 'pet.dance() then pet.play("ball")'],
          explain: 'Dance gave +1 and play gave +2. Saving a "before" value in a variable lets you measure change.',
        },
      ],
    },
    {
      id: 'w2l8',
      title: 'Valley challenge',
      emoji: '🏆',
      cheat: {
        text: 'Recap: store values in well-named variables, do maths with them, update with `+=` and read pet stats.',
        code: c`
          hours = 37.5
          rate = 40
          pay = hours * rate
          print("Pay:", pay)
          start = pet.energy
          pet.sleep()
          print("Energy gained:", pet.energy - start)
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to use everything from Hello Island and Variable Valley: **variables**, **changing values**, **good names**, **maths operators**, **ints and floats**, **shortcuts** and **pet stats**. Take your time.',
        },
        {
          type: 'predict',
          code: c`
            x = 10
            x = x // 3
            x += 1
            print(x)
          `,
          options: ['4', '3', '10'],
          answer: 0,
          explain: '10 // 3 is 3 (whole number part), then 3 + 1 is 4.',
        },
        {
          type: 'predict',
          code: c`
            name = "Biscuit"
            print("name", name)
          `,
          options: ['name Biscuit', 'Biscuit Biscuit', 'name name'],
          answer: 0,
          explain: '`"name"` in quotes is just text. `name` without quotes opens the box.',
        },
        {
          type: 'fix',
          q: 'This should print `Total: 24`. There are two bugs. Hunt them down!',
          starter: c`
            Price = 8
            items = 3
            total = price * items
            print("Total:" total)
          `,
          solution: c`
            price = 8
            items = 3
            total = price * items
            print("Total:", total)
          `,
          check: {
            output: 'Total: 24',
            py: c`assert ns.get('total') == 24, 'Keep total = price * items.'`,
          },
          hints: ['Capitals count. Is it Price or price?', 'Items in print() need a comma between them.', 'Line 1: price = 8. Last line: print("Total:", total)'],
          explain: 'A capital letter and a missing comma: two of the most common bugs, squashed.',
        },
        {
          type: 'order',
          q: 'Put these lines in order so it prints `120`.',
          lines: ['savings = 50', 'savings += 10', 'savings *= 2', 'print(savings)'],
          explain: '50 + 10 = 60, then 60 × 2 = 120. Doubling first would give 110, so order matters.',
        },
        {
          type: 'code',
          q: 'Make `hours` holding `37.5` and `rate` holding `40`. Make `pay` from them, then print `Pay: 1500.0`.',
          solution: c`
            hours = 37.5
            rate = 40
            pay = hours * rate
            print("Pay:", pay)
          `,
          check: {
            output: 'Pay: 1500.0',
            notContains: ['1500'],
            py: c`
              assert ns.get('hours') == 37.5, 'hours should hold 37.5'
              assert ns.get('rate') == 40, 'rate should hold 40'
              assert ns.get('pay') == 1500, 'pay should be hours * rate'
            `,
          },
          hints: ['Three variables: hours, rate, then pay = hours * rate.', 'A float times an int gives a float, so you\'ll see 1500.0.', 'hours = 37.5\nrate = 40\npay = hours * rate\nprint("Pay:", pay)'],
          explain: 'A real pay calculator in four lines!',
        },
        {
          type: 'pet',
          q: 'Your pet is tired. Save `pet.energy` in a variable called `start`, make it `sleep()`, then print `Energy gained:` and `pet.energy - start`. Finish with `pet.say("Valley done!")`.',
          solution: c`
            start = pet.energy
            pet.sleep()
            print("Energy gained:", pet.energy - start)
            pet.say("Valley done!")
          `,
          check: {
            output: 'Energy gained: 7',
            notContains: ['7'],
            py: c`
              assert ns.get('start') == 3, 'Save pet.energy in start BEFORE your pet sleeps.'
              assert acts == ['sleep', 'say'], 'Sleep first, then say.'
              assert actions[1]['text'] == 'Valley done!', 'Say exactly "Valley done!"'
            `,
          },
          petStats: { energy: 3 },
          hints: ['Line 1: start = pet.energy', 'Then pet.sleep(), and print the difference with a comma after the text.', 'print("Energy gained:", pet.energy - start)\npet.say("Valley done!")'],
          explain: 'Variable Valley complete! You can now store, change and calculate with values. That\'s the heart of every program.',
        },
      ],
    },
  ],
};
