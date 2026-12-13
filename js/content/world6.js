import { c } from './util.js';

// A dollar sign for f-strings inside c`...` blocks (a plain "${" would be read by JavaScript).
const D = '$';

export default {
  id: 'w6',
  title: 'Function Forest',
  emoji: '🌳',
  color: '#15803d',
  blurb: 'Make your own commands with def, and reuse them as often as you like.',
  lessons: [
    {
      id: 'w6l1',
      title: 'Your own commands',
      emoji: '🌱',
      steps: [
        {
          type: 'learn',
          title: 'What is a function?',
          text: 'You have used lots of commands already: `print()`, `len()`, `round()`. A **function** is a command you make yourself.\n\nWrite `def` (short for define), a name, empty brackets `()` and a colon `:`. The lines inside are indented by **4 spaces**, just like an `if` or a loop.\n\nDefining a function only **saves** the steps. To run them, **call** the function: its name plus brackets. Call it as often as you like, and the steps run each time. Write once, reuse forever!',
          code: c`
            def morning():
                print("Make coffee")
                print("Check emails")

            morning()
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def cheer():
                print("Hooray!")

            print("Start")
            cheer()
            cheer()
          `,
          options: ['Start\nHooray!\nHooray!', 'Hooray!\nStart\nHooray!\nHooray!', 'Start\nHooray!'],
          answer: 0,
          explain: 'The `def` part just saves the steps, so nothing prints yet. Then "Start" prints, and each `cheer()` call prints "Hooray!" once.',
        },
        {
          type: 'learn',
          title: 'Define first, then call',
          text: 'Python reads from top to bottom. If you call a function **before** its `def` line, Python hasn\'t met it yet and stops with a **NameError**.\n\nSo: `def` at the top, calls underneath.',
          code: c`
            hello()

            def hello():
                print("Hi!")
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'code',
          q: 'Make a function called `sign_off` that prints `Thanks,` and then `Sam`. Then call it **twice**.',
          solution: c`
            def sign_off():
                print("Thanks,")
                print("Sam")

            sign_off()
            sign_off()
          `,
          check: {
            output: 'Thanks,\nSam\nThanks,\nSam',
            py: c`
              assert callable(ns.get('sign_off')), "Make a function with def sign_off():"
              assert code.count('print(') == 2, "Put the two prints inside the function, then call it twice (no extra prints)."
            `,
          },
          hints: [
            'Start with def sign_off(): and indent the two prints under it.',
            'Calls go underneath, not indented: sign_off()',
            'def sign_off():\n    print("Thanks,")\n    print("Sam")\n\nsign_off()\nsign_off()',
          ],
          explain: 'Two lines of code made four lines of output. Imagine that sign-off on 50 emails!',
        },
        {
          type: 'fix',
          q: 'This should print `Go team!` but Python can\'t read it. Fix the bug.',
          starter: c`
            def cheer()
                print("Go team!")

            cheer()
          `,
          solution: c`
            def cheer():
                print("Go team!")

            cheer()
          `,
          check: { output: 'Go team!', contains: ['def cheer'] },
          hints: [
            'Look at the end of the def line. What does every def, if and for line end with?',
            'Add a colon: def cheer():',
          ],
          explain: 'The colon tells Python "the steps of this function come next".',
        },
        {
          type: 'order',
          q: 'Put the lines in order: define `remind`, which prints two reminders, and then call it.',
          lines: [
            'def remind():',
            '    print("Stand up")',
            '    print("Drink water")',
            'remind()',
          ],
          explain: 'The def line comes first, the indented steps sit inside it, and the call goes last (not indented).',
        },
      ],
      cheat: {
        text: '`def` makes your own command. Indent its steps by 4 spaces. Define it first, then call it with its name and `()`.',
        code: c`
          def morning():
              print("Make coffee")
              print("Check emails")

          morning()  # call it to run the steps
        `,
      },
    },
    {
      id: 'w6l2',
      title: 'Giving it an input',
      emoji: '📥',
      steps: [
        {
          type: 'learn',
          title: 'Parameters',
          text: 'Functions get much more useful when you can hand them something to work with.\n\nPut a name inside the brackets of the `def` line. That name is a **parameter**: a variable that only exists inside the function.\n\nWhen you call it, the value you put in the brackets fills that parameter.',
          code: c`
            def greet(name):
                print("Hi " + name + "!")

            greet("Sam")
            greet("Priya")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def double(n):
                print(n * 2)

            double(4)
            double(10)
          `,
          options: ['8\n20', 'n * 2\nn * 2', '4\n10'],
          answer: 0,
          explain: 'The first call fills `n` with 4, so it prints 8. The second fills `n` with 10, so it prints 20.',
        },
        {
          type: 'predict',
          code: c`
            def shout(word):
                print(word.upper() + "!")

            shout("lunch")
          `,
          options: ['LUNCH!', 'word!', 'lunch!'],
          answer: 0,
          explain: '`word` holds "lunch", and `.upper()` makes it LUNCH. Everything you know works inside a function.',
        },
        {
          type: 'code',
          q: 'Make a function called `remind` that takes a `task` and prints `Reminder: ` then the task, like `Reminder: pay bills`. Call it with `"pay bills"`.',
          starter: c`
            def remind(task):

          `,
          solution: c`
            def remind(task):
                print("Reminder: " + task)

            remind("pay bills")
          `,
          check: {
            output: 'Reminder: pay bills',
            py: c`
              import io, contextlib
              f = ns.get('remind')
              assert callable(f), "Make a function called remind."
              buf = io.StringIO()
              with contextlib.redirect_stdout(buf):
                  f("book room")
              assert buf.getvalue().strip() == "Reminder: book room", "remind should print Reminder: and then whatever task it's given."
            `,
          },
          hints: [
            'Inside the function, join "Reminder: " and task with +.',
            'Then call it underneath, not indented: remind("pay bills")',
            'def remind(task):\n    print("Reminder: " + task)\n\nremind("pay bills")',
          ],
          explain: 'One function, any task. Your function now works for whatever you hand it.',
        },
        {
          type: 'fix',
          q: 'This should print `Welcome, Sam!` but it crashes. Fix it.',
          starter: c`
            def welcome(person):
                print(f"Welcome, {name}!")

            welcome("Sam")
          `,
          solution: c`
            def welcome(person):
                print(f"Welcome, {person}!")

            welcome("Sam")
          `,
          check: { output: 'Welcome, Sam!', contains: ['def welcome'] },
          hints: [
            'What is the parameter called on the def line? What name is used inside the f-string?',
            'Use the same name in both places: {person}',
          ],
          explain: 'Inside a function, use the parameter\'s exact name. Python had never heard of `name`, so it gave a NameError.',
        },
        {
          type: 'pet',
          q: 'Make a function called `treat` that takes a `food`. It makes your pet eat that food, then say `"Yum!"`. Call it with `"apple"`, then with `"carrot"`.',
          solution: c`
            def treat(food):
                pet.eat(food)
                pet.say("Yum!")

            treat("apple")
            treat("carrot")
          `,
          check: {
            contains: ['def treat'],
            py: c`
              assert acts == ['eat', 'say', 'eat', 'say'], "Each call should eat, then say. Call treat twice."
              assert actions[0]['food'] == 'apple' and actions[2]['food'] == 'carrot', 'Call treat("apple") first, then treat("carrot").'
              assert actions[1]['text'] == 'Yum!', 'Say exactly "Yum!"'
              assert code.count('pet.eat') == 1, "Use pet.eat(food) once, inside the function."
            `,
          },
          petStats: { hunger: 9 },
          hints: [
            'def treat(food): then indent pet.eat(food) and pet.say("Yum!")',
            'Call it twice underneath with different foods.',
            'def treat(food):\n    pet.eat(food)\n    pet.say("Yum!")\n\ntreat("apple")\ntreat("carrot")',
          ],
          explain: 'Same routine, different snack each time. That\'s the power of a parameter.',
        },
      ],
      cheat: {
        text: 'A **parameter** is a name in the `def` brackets. The value you pass when calling fills it.',
        code: c`
          def greet(name):
              print("Hi " + name + "!")

          greet("Sam")    # Hi Sam!
          greet("Priya")  # Hi Priya!
        `,
      },
    },
    {
      id: 'w6l3',
      title: 'Several inputs',
      emoji: '🧺',
      steps: [
        {
          type: 'learn',
          title: 'More than one parameter',
          text: 'Separate parameters with commas. When you call the function, the values fill the parameters **in order**: first value into the first parameter, second into the second.',
          code: c`
            def pay(hours, rate):
                print(hours * rate)

            pay(38, 30)
            pay(10, 25)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def intro(name, job):
                print(name + " is a " + job)

            intro("baker", "Sam")
          `,
          options: ['baker is a Sam', 'Sam is a baker', 'Error'],
          answer: 0,
          explain: 'Order matters! "baker" went into `name` and "Sam" went into `job`. Python doesn\'t guess what you meant.',
        },
        {
          type: 'learn',
          title: 'The wrong number of values',
          text: 'If a function needs 2 values and you give it 1 (or 3), Python stops with a **TypeError** that says how many it wanted.',
          code: c`
            def pay(hours, rate):
                print(hours * rate)

            pay(38)
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'code',
          q: 'Make a function called `area` that takes a `width` and a `length` and prints width times length. Call it with `3` and `4`.',
          solution: c`
            def area(width, length):
                print(width * length)

            area(3, 4)
          `,
          check: {
            output: '12',
            py: c`
              import io, contextlib
              f = ns.get('area')
              assert callable(f), "Make a function called area."
              buf = io.StringIO()
              with contextlib.redirect_stdout(buf):
                  f(5, 2)
              assert buf.getvalue().strip() == "10", "area should print width * length for any numbers."
            `,
          },
          hints: [
            'Two parameters, separated by a comma: def area(width, length):',
            'Inside, print(width * length). Then call area(3, 4)',
            'def area(width, length):\n    print(width * length)\n\narea(3, 4)',
          ],
          explain: 'Handy for working out room sizes, desk space or garden beds.',
        },
        {
          type: 'fix',
          q: 'This should print `Coffee: $4.5` but the output is jumbled. Fix the call.',
          starter: c`
            def label(item, price):
                print(f"{item}: ${D}{price}")

            label(4.5, "Coffee")
          `,
          solution: c`
            def label(item, price):
                print(f"{item}: ${D}{price}")

            label("Coffee", 4.5)
          `,
          check: { output: 'Coffee: $4.5', contains: ['def label(item, price)'] },
          hints: [
            'The first value goes into item, the second into price.',
            'Swap them: label("Coffee", 4.5)',
          ],
          explain: 'The values were in the wrong order, so the price went into `item`. Always match the order of the def line.',
        },
        {
          type: 'order',
          q: 'Put the lines in order so it prints `Ada Lovelace`.',
          lines: [
            'def full_name(first, last):',
            '    print(first + " " + last)',
            'full_name("Ada", "Lovelace")',
          ],
          explain: 'Define the function first, then call it with the values in the same order as the parameters.',
        },
      ],
      cheat: {
        text: 'Separate parameters with commas. Values fill them **in order**. The wrong number of values gives a TypeError.',
        code: c`
          def pay(hours, rate):
              print(hours * rate)

          pay(38, 30)  # hours=38, rate=30
        `,
      },
    },
    {
      id: 'w6l4',
      title: 'Giving back with return',
      emoji: '↩️',
      steps: [
        {
          type: 'learn',
          title: 'return hands a value back',
          text: 'So far our functions **print** their answers. But often you want the answer back so you can keep using it.\n\n`return` sends a value back to the line that called the function. You can catch it in a variable, just like `total = sum(sales)`.',
          code: c`
            def double(n):
                return n * 2

            result = double(5)
            print(result)
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'print vs return',
          text: 'This is the big one!\n\n**print** shows a value on the screen. The function gives nothing back.\n\n**return** gives the value back to your code. Nothing shows on the screen unless you print it.\n\nA function with no `return` gives back a special value called **None**, which means "nothing".',
          code: c`
            def add_print(a, b):
                print(a + b)

            def add_return(a, b):
                return a + b

            x = add_print(2, 3)
            y = add_return(2, 3)
            print(x, y)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def hello():
                print("Hi")

            x = hello()
            print(x)
          `,
          options: ['Hi\nNone', 'Hi\nHi', 'Hi'],
          answer: 0,
          explain: 'Calling `hello()` prints "Hi". But it has no `return`, so `x` holds None, and printing `x` shows None.',
        },
        {
          type: 'predict',
          code: c`
            def triple(n):
                return n * 3

            triple(4)
            print("Done")
          `,
          options: ['Done', '12\nDone', '12'],
          answer: 0,
          explain: '`triple(4)` gives back 12, but nobody catches it or prints it, so it just disappears. Only "Done" shows.',
        },
        {
          type: 'code',
          q: 'Make a function called `square` that **returns** a number times itself. Then print `square(6)`.',
          starter: c`
            def square(n):

          `,
          solution: c`
            def square(n):
                return n * n

            print(square(6))
          `,
          check: {
            output: '36',
            py: c`
              f = ns.get('square')
              assert callable(f), "Make a function called square."
              assert f(3) is not None, "square gave back None. Use return, not print, inside the function."
              assert f(3) == 9 and f(5) == 25, "square should return n * n for any number."
            `,
          },
          hints: [
            'Inside the function, use return instead of print.',
            'return n * n, then outside the function: print(square(6))',
            'def square(n):\n    return n * n\n\nprint(square(6))',
          ],
          explain: 'Your function gives back an answer, and the print outside decides to show it.',
        },
        {
          type: 'fix',
          q: 'This should print `Total: 15`, but it prints `15` and then `Total: None`. Fix the function.',
          starter: c`
            def total(a, b):
                print(a + b)

            t = total(10, 5)
            print("Total:", t)
          `,
          solution: c`
            def total(a, b):
                return a + b

            t = total(10, 5)
            print("Total:", t)
          `,
          check: {
            output: 'Total: 15',
            py: c`
              f = ns.get('total')
              assert callable(f) and f(1, 2) == 3, "total should return a + b."
            `,
          },
          hints: [
            'The function prints the answer but doesn\'t give it back, so t is None.',
            'Change print(a + b) to return a + b',
          ],
          explain: 'The classic mix-up! Now `total` hands its answer back, so `t` holds 15.',
        },
      ],
      cheat: {
        text: '`return` gives a value back to your code. `print` only shows it. No `return` means the function gives back `None`.',
        code: c`
          def double(n):
              return n * 2

          result = double(5)
          print(result)  # 10
        `,
      },
    },
    {
      id: 'w6l5',
      title: 'Using what comes back',
      emoji: '🎁',
      steps: [
        {
          type: 'learn',
          title: 'Returned values are just values',
          text: 'Once a function returns a value, you can use it anywhere you would use a number or a string: store it, do maths with it, test it with `if`, or put it in an f-string.',
          code: c`
            def pay(hours, rate):
                return hours * rate

            week = pay(38, 30)
            print(week + 100)
            if week > 1000:
                print("Big week!")
            print(f"Pay: ${D}{week}")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def half(n):
                return n / 2

            print(half(10) + 1)
          `,
          options: ['6.0', '6', '5.0'],
          answer: 0,
          explain: '`half(10)` gives back 5.0 (the `/` divide always makes a float), and 5.0 + 1 is 6.0.',
        },
        {
          type: 'learn',
          title: 'Calls inside calls',
          text: 'You can put a function call inside another call. Python works from the **inside out**: it runs the inner call first, then hands the answer to the outer one.\n\nYou\'ve done this before with `print(len(tasks))`!',
          code: c`
            def double(n):
                return n * 2

            print(double(double(3)))
            print(round(double(2.345), 1))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def add_one(n):
                return n + 1

            print(add_one(add_one(5)))
          `,
          options: ['7', '6', '5'],
          answer: 0,
          explain: 'Inside first: `add_one(5)` is 6. Then `add_one(6)` is 7.',
        },
        {
          type: 'code',
          q: 'Store `minutes(2)` in a variable called `m`. Then use an f-string to print `Meeting: 120 minutes`.',
          starter: c`
            def minutes(hours):
                return hours * 60

          `,
          solution: c`
            def minutes(hours):
                return hours * 60

            m = minutes(2)
            print(f"Meeting: {m} minutes")
          `,
          check: {
            output: 'Meeting: 120 minutes',
            notContains: ['120'],
            py: c`assert ns.get('m') == 120, "Store minutes(2) in a variable called m."`,
          },
          hints: [
            'm = minutes(2) catches the returned value.',
            'Then put m in curly brackets inside an f-string.',
            'm = minutes(2)\nprint(f"Meeting: {m} minutes")',
          ],
          explain: 'Let the function do the maths, then use the answer in your message.',
        },
        {
          type: 'code',
          q: 'Make a function called `average` that takes `a` and `b` and **returns** their average (add them, then divide by 2). Print `average(4, 6)`.',
          solution: c`
            def average(a, b):
                return (a + b) / 2

            print(average(4, 6))
          `,
          check: {
            output: '5.0',
            py: c`
              f = ns.get('average')
              assert callable(f), "Make a function called average."
              assert f(1, 2) is not None, "average gave back None. Use return."
              assert f(1, 2) == 1.5 and f(10, 20) == 15, "Add a and b first (in brackets), then divide by 2."
            `,
          },
          hints: [
            'Brackets make the adding happen before the dividing: (a + b) / 2',
            'def average(a, b): then indent return (a + b) / 2',
            'def average(a, b):\n    return (a + b) / 2\n\nprint(average(4, 6))',
          ],
          explain: 'An averaging tool you can reuse on any two numbers.',
        },
      ],
      cheat: {
        text: 'Use a returned value like any other value: store it, do maths, test it with `if`, or put it in an f-string. Inner calls run first.',
        code: c`
          def pay(hours, rate):
              return hours * rate

          week = pay(38, 30)
          print(f"Pay: ${D}{week}")
          print(round(pay(7.5, 30.25), 2))  # call inside a call
        `,
      },
    },
    {
      id: 'w6l6',
      title: 'Defaults and names',
      emoji: '🏷️',
      steps: [
        {
          type: 'learn',
          title: 'Default values',
          text: 'Give a parameter a **default value** with `=` in the def line. If you leave that value out when calling, Python uses the default.\n\nParameters with defaults go **after** the ones without.',
          code: c`
            def greet(name, greeting="Hi"):
                print(f"{greeting}, {name}!")

            greet("Sam")
            greet("Sam", "G'day")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def coffee(size="small"):
                print("One " + size + " coffee")

            coffee()
            coffee("large")
          `,
          options: ['One small coffee\nOne large coffee', 'One  coffee\nOne large coffee', 'Error'],
          answer: 0,
          explain: 'The first call gives no size, so the default "small" is used. The second call gives "large", which replaces the default.',
        },
        {
          type: 'learn',
          title: 'Keyword arguments',
          text: 'You can also name the parameter when you call: `greet(name="Ana")`. This is a **keyword argument**.\n\nWith names, the order doesn\'t matter, and your code is easier to read. It\'s great for skipping straight to the value you want to change.',
          code: c`
            def greet(name, greeting="Hi"):
                print(f"{greeting}, {name}!")

            greet(greeting="Hello", name="Ana")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            def pay(hours, rate=25):
                return hours * rate

            print(pay(4))
            print(pay(4, rate=30))
          `,
          options: ['100\n120', '100\n100', '120\n120'],
          answer: 0,
          explain: '`pay(4)` uses the default rate of 25, so 100. `rate=30` replaces the default, so 4 × 30 = 120.',
        },
        {
          type: 'code',
          q: 'Make a function `greet(name, greeting="Hello")` that **returns** a string like `Hello, Sam!`. Print `greet("Sam")`.',
          solution: c`
            def greet(name, greeting="Hello"):
                return f"{greeting}, {name}!"

            print(greet("Sam"))
          `,
          check: {
            output: 'Hello, Sam!',
            py: c`
              f = ns.get('greet')
              assert callable(f), "Make a function called greet."
              assert f("Ana") == "Hello, Ana!", "greet('Ana') should return 'Hello, Ana!'. Return it, do not print it."
              assert f("Ana", "G'day") == "G'day, Ana!", "The greeting should change when a second value is given."
            `,
          },
          hints: [
            'Put the default in the def line: def greet(name, greeting="Hello"):',
            'Return an f-string: return f"{greeting}, {name}!"',
            'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Sam"))',
          ],
          explain: 'One function that is polite by default, and flexible when you need it.',
        },
        {
          type: 'fix',
          q: 'Shipping should cost `10` per kilo unless another cost is given. `shipping(3)` should print `30`, but it crashes. Fix the def line.',
          starter: c`
            def shipping(kilos, cost):
                return kilos * cost

            print(shipping(3))
          `,
          solution: c`
            def shipping(kilos, cost=10):
                return kilos * cost

            print(shipping(3))
          `,
          check: {
            output: '30',
            py: c`
              f = ns.get('shipping')
              assert callable(f) and f(2, 15) == 30, "A cost that is given should still replace the default."
              assert 'shipping(3)' in code, "Keep the call as shipping(3)."
            `,
          },
          hints: [
            'shipping(3) gives only one value, but the function needs two.',
            'Give cost a default in the def line: cost=10',
          ],
          explain: 'With a default, the second value is optional. No more TypeError.',
        },
        {
          type: 'pet',
          q: 'Make a function `treat(food="biscuit")` that makes your pet eat the food. Call it once with no value, then once with the keyword argument `food="apple"`.',
          solution: c`
            def treat(food="biscuit"):
                pet.eat(food)

            treat()
            treat(food="apple")
          `,
          check: {
            contains: ['def treat', 'food="apple"'],
            py: c`
              assert acts == ['eat', 'eat'], "Call treat twice, eating each time."
              assert actions[0]['food'] == 'biscuit', 'The first call should use the default, "biscuit".'
              assert actions[1]['food'] == 'apple', 'The second call should be treat(food="apple").'
            `,
          },
          petStats: { hunger: 9 },
          hints: [
            'def treat(food="biscuit"): then indent pet.eat(food)',
            'Call treat() and then treat(food="apple")',
            'def treat(food="biscuit"):\n    pet.eat(food)\n\ntreat()\ntreat(food="apple")',
          ],
          explain: 'A biscuit by default, an apple when you ask. Your pet approves.',
        },
      ],
      cheat: {
        text: 'A default value (`greeting="Hi"`) is used when you leave that value out. Keyword arguments name the parameter when calling.',
        code: c`
          def greet(name, greeting="Hi"):
              print(f"{greeting}, {name}!")

          greet("Sam")                    # Hi, Sam!
          greet("Sam", greeting="G'day")  # G'day, Sam!
        `,
      },
    },
    {
      id: 'w6l7',
      title: 'Functions and your pet',
      emoji: '🐾',
      steps: [
        {
          type: 'learn',
          title: 'Trick routines',
          text: 'Functions are perfect for routines: a set of tricks you can run with one line. Teach it once, then call it whenever you like.',
          code: c`
            def warm_up():
                pet.jump()
                pet.spin()
                pet.wiggle()

            warm_up()
          `,
          run: true,
          pet: true,
        },
        {
          type: 'pet',
          q: 'Make a function called `routine` that makes your pet wave, dance, then roll. Call it **twice**.',
          solution: c`
            def routine():
                pet.wave()
                pet.dance()
                pet.roll()

            routine()
            routine()
          `,
          check: {
            contains: ['def routine'],
            py: c`
              assert acts == ['wave', 'dance', 'roll'] * 2, "Inside routine: wave, dance, roll. Then call it twice."
              assert code.count('pet.') == 3, "Write each trick once, inside the function, and call routine() twice."
            `,
          },
          petStats: { energy: 10 },
          hints: [
            'def routine(): then three indented lines: pet.wave(), pet.dance(), pet.roll()',
            'Call it twice underneath, not indented.',
            'def routine():\n    pet.wave()\n    pet.dance()\n    pet.roll()\n\nroutine()\nroutine()',
          ],
          explain: 'Six tricks from two short calls. That\'s a routine!',
        },
        {
          type: 'predict',
          code: c`
            def tire(n):
                for i in range(n):
                    pet.jump()

            tire(2)
            print(pet.energy)
          `,
          options: ['5', '7', '2'],
          answer: 0,
          explain: 'Your pet starts with 7 energy. `tire(2)` loops twice, and each jump uses 1 energy, so 7 − 2 = 5.',
        },
        {
          type: 'pet',
          q: 'Make a function called `jumps` that takes a number `n`. It makes your pet jump `n` times (use a loop), then say `"Done!"`. Call `jumps(3)`.',
          starter: c`
            def jumps(n):

          `,
          solution: c`
            def jumps(n):
                for i in range(n):
                    pet.jump()
                pet.say("Done!")

            jumps(3)
          `,
          check: {
            py: c`
              assert acts == ['jump', 'jump', 'jump', 'say'], "jumps(3) should jump 3 times, then say once."
              assert actions[3]['text'] == 'Done!', 'Say exactly "Done!"'
              f = ns.get('jumps')
              assert callable(f), "Make a function called jumps."
              start = len(actions)
              f(2)
              assert [a['a'] for a in actions[start:]] == ['jump', 'jump', 'say'], "jumps should use n in range(n), so it works for any number."
            `,
          },
          petStats: { energy: 10 },
          hints: [
            'Inside the function: for i in range(n): with pet.jump() indented under it.',
            'pet.say("Done!") goes after the loop, but still inside the function (4 spaces).',
            'def jumps(n):\n    for i in range(n):\n        pet.jump()\n    pet.say("Done!")\n\njumps(3)',
          ],
          explain: 'A loop inside a function, driven by a parameter. jumps(1) or jumps(5) work too.',
        },
        {
          type: 'learn',
          title: 'Functions calling functions',
          text: 'A function can call another function. Build small routines, then combine them into a big show.\n\nAnd remember `pet.fetch(item)` **returns** the item, so a function can return it too.',
          code: c`
            def warm_up():
                pet.jump()
                pet.spin()

            def show():
                warm_up()
                pet.backflip()
                toy = pet.fetch("ball")
                pet.say("Got the " + toy + "!")

            show()
          `,
          run: true,
          pet: true,
        },
        {
          type: 'order',
          q: 'Put the lines in order: `bow` makes your pet wave, and `show` does a backflip and then calls `bow`. Then run the show.',
          lines: [
            'def bow():',
            '    pet.wave()',
            'def show():',
            '    pet.backflip()',
            '    bow()',
            'show()',
          ],
          explain: 'Both functions are defined first, and `show` calls `bow` from inside. The final call starts it all.',
        },
        {
          type: 'fix',
          q: 'This should make your pet backflip and say `"Bravo!"`, but nothing happens when it runs. Fix it.',
          starter: c`
            def finale():
                pet.backflip()
                pet.say("Bravo!")
          `,
          solution: c`
            def finale():
                pet.backflip()
                pet.say("Bravo!")

            finale()
          `,
          check: {
            py: c`
              assert acts == ['backflip', 'say'], "Your pet should backflip, then say Bravo!"
              assert code.count('pet.') == 2, "Keep the tricks inside finale and call it."
            `,
          },
          hints: [
            'The function is defined, but is it ever called?',
            'Add finale() on a new line at the end, not indented.',
          ],
          explain: 'A def on its own just saves the steps. Nothing happens until you call it.',
        },
      ],
      cheat: {
        text: 'Put trick routines in functions. A parameter can set how many times to loop, and functions can call each other.',
        code: c`
          def jumps(n):
              for i in range(n):
                  pet.jump()

          def show():
              jumps(2)
              pet.say("Ta-da!")

          show()
        `,
      },
    },
    {
      id: 'w6l8',
      title: 'Forest challenge',
      emoji: '🏆',
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to use everything from Function Forest: **def**, **parameters**, **return**, **using returned values** and **defaults**, all on real work tasks. Let\'s build some office tools!',
        },
        {
          type: 'predict',
          code: c`
            def check():
                print("A")
                return "B"

            x = check()
            print(x)
          `,
          options: ['A\nB', 'B', 'A\nNone'],
          answer: 0,
          explain: 'Calling `check()` prints "A" and gives back "B". Then `print(x)` shows the "B" it gave back.',
        },
        {
          type: 'code',
          q: 'GST in Australia is 10%. Make a function called `add_gst` that takes an `amount` and **returns** the amount plus 10%. Print `add_gst(100)`.',
          starter: c`
            def add_gst(amount):

          `,
          solution: c`
            def add_gst(amount):
                return amount + amount / 10

            print(add_gst(100))
          `,
          check: {
            output: '110.0',
            py: c`
              f = ns.get('add_gst')
              assert callable(f), "Make a function called add_gst."
              assert f(50) is not None, "add_gst gave back None. Use return."
              assert round(f(50), 2) == 55 and round(f(250), 2) == 275, "add_gst should return the amount plus 10% for any amount."
            `,
          },
          hints: [
            '10% of an amount is amount / 10.',
            'Return the amount plus that: return amount + amount / 10',
            'def add_gst(amount):\n    return amount + amount / 10\n\nprint(add_gst(100))',
          ],
          explain: 'A GST calculator in two lines. Accountants everywhere nod in approval.',
        },
        {
          type: 'code',
          q: 'Make a function `hours_to_pay(hours, rate=30)` that **returns** hours times rate. Print `hours_to_pay(8)`.',
          solution: c`
            def hours_to_pay(hours, rate=30):
                return hours * rate

            print(hours_to_pay(8))
          `,
          check: {
            output: '240',
            py: c`
              f = ns.get('hours_to_pay')
              assert callable(f), "Make a function called hours_to_pay."
              assert f(10) == 300, "With no rate given, it should use 30."
              assert f(10, 40) == 400 and f(10, rate=45) == 450, "A rate that is given should replace the default."
            `,
          },
          hints: [
            'The default goes in the def line: rate=30',
            'Inside: return hours * rate',
            'def hours_to_pay(hours, rate=30):\n    return hours * rate\n\nprint(hours_to_pay(8))',
          ],
          explain: 'Timesheets, sorted. Change the rate for overtime with `rate=45`.',
        },
        {
          type: 'fix',
          q: 'This should print `Total: $220.0` but it crashes. Fix it (don\'t change the function itself).',
          starter: c`
            total = add_gst(200)
            print(f"Total: ${D}{total}")

            def add_gst(amount):
                return amount + amount / 10
          `,
          solution: c`
            def add_gst(amount):
                return amount + amount / 10

            total = add_gst(200)
            print(f"Total: ${D}{total}")
          `,
          check: { output: 'Total: $220.0', contains: ['return amount + amount / 10'] },
          hints: [
            'Python reads top to bottom. Does it know about add_gst when it is first called?',
            'Move the def and its return line to the top, above total = add_gst(200).',
          ],
          explain: 'Define first, then call. The NameError is gone.',
        },
        {
          type: 'order',
          q: 'Put the lines in order to work out a week of pay with a function, then print a pay line.',
          lines: [
            'def pay(hours, rate):',
            '    return hours * rate',
            'week = pay(38, 30)',
            'print(f"Week pay: ${week}")',
          ],
          explain: 'Define the function, catch its returned value in `week`, then use it in the f-string.',
        },
        {
          type: 'code',
          q: 'Report time! Make a function `report_line(name, hours)` that **returns** a string like `Sam: 8 hours, $240`. Use `hours_to_pay(hours)` inside it for the money. Print `report_line("Sam", 8)`.',
          starter: c`
            def hours_to_pay(hours, rate=30):
                return hours * rate

          `,
          solution: c`
            def hours_to_pay(hours, rate=30):
                return hours * rate

            def report_line(name, hours):
                return f"{name}: {hours} hours, ${D}{hours_to_pay(hours)}"

            print(report_line("Sam", 8))
          `,
          check: {
            output: 'Sam: 8 hours, $240',
            notContains: ['240'],
            py: c`
              f = ns.get('report_line')
              assert callable(f), "Make a function called report_line."
              assert f("Ana", 10) == "Ana: 10 hours, $300", "report_line('Ana', 10) should return 'Ana: 10 hours, $300'. Return it, do not print it."
            `,
          },
          hints: [
            'def report_line(name, hours): then return an f-string.',
            'You can put a function call inside the curly brackets: {hours_to_pay(hours)}',
            'def report_line(name, hours):\n    return f"{name}: {hours} hours, ${hours_to_pay(hours)}"\n\nprint(report_line("Sam", 8))',
          ],
          explain: 'Function Forest complete! Your functions now work together like a little team, which is exactly how real work scripts are built.',
        },
      ],
      cheat: {
        text: 'Small functions that return values can be combined into bigger tools, like GST and pay reports.',
        code: c`
          def add_gst(amount):
              return amount + amount / 10

          def hours_to_pay(hours, rate=30):
              return hours * rate

          print(f"Pay: ${D}{hours_to_pay(8)}")
          print(f"Inc GST: ${D}{add_gst(200)}")
        `,
      },
    },
  ],
};
