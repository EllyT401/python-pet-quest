import { c } from './util.js';

export default {
  id: 'w3',
  title: 'String Springs',
  emoji: '⛲',
  color: '#06b6d4',
  blurb: 'Join, clean and shape text: names, emails and reports.',
  lessons: [
    {
      id: 'w3l1',
      title: 'Joining strings',
      emoji: '🔗',
      cheat: {
        text: 'With strings, `+` joins them (add your own spaces) and `*` repeats them.',
        code: c`
          name = "Noodle"
          print("Hi " + name)  # Hi Noodle
          print("-" * 10)      # ----------
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Glue text together with +',
          text: "With numbers, `+` adds. With strings, `+` **joins** them end to end. Programmers call this **concatenation**, but \"joining\" is fine.\n\nPython adds nothing in between, so if you want a space, put it inside the quotes yourself.",
          code: c`
            pet_name = "Noodle"
            print("Hi " + pet_name)
            print("Hi" + pet_name)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("pet" + "food")`,
          options: ['petfood', 'pet food', 'pet + food'],
          answer: 0,
          explain: '`+` glues the two strings together exactly as they are. No space was in either string, so there is none in the result.',
        },
        {
          type: 'learn',
          title: 'Repeat text with *',
          text: 'A string times a whole number repeats the string that many times.\n\nThis is handy for drawing **dividers** in reports, like a line of 10 dashes.',
          code: c`
            print("-" * 10)
            print("ha" * 3)
          `,
          run: true,
        },
        {
          type: 'fix',
          q: 'This should print `Good morning` but the words are squashed together. Fix the `greeting` variable.',
          starter: c`
            greeting = "Good" + "morning"
            print(greeting)
          `,
          solution: c`
            greeting = "Good " + "morning"
            print(greeting)
          `,
          check: {
            output: 'Good morning',
            py: c`
              assert ns.get('greeting') == 'Good morning', "The greeting variable should hold 'Good morning'."
              assert '+' in code, "Keep joining the two words with +"
            `,
          },
          hints: ['Python never adds spaces when joining with +.', 'Put a space inside the quotes: "Good " + "morning"'],
          explain: 'Spaces are characters too. When joining, you add them yourself.',
        },
        {
          type: 'order',
          q: 'Put these lines in order to build the heading `Weekly report`, print it, then print a divider of dashes underneath.',
          lines: ['word = "Weekly"', 'title = word + " report"', 'print(title)', 'print("-" * 13)'],
          explain: 'A variable must exist before you join it, and the heading prints before the divider below it.',
        },
        {
          type: 'code',
          q: 'Make a variable `divider` that holds 20 stars (use `*`, don\'t type them all!). Then print the divider, then `Sales`, then the divider again.',
          solution: c`
            divider = "*" * 20
            print(divider)
            print("Sales")
            print(divider)
          `,
          check: {
            output: '********************\nSales\n********************',
            py: c`
              assert ns.get('divider') == '*' * 20, 'divider should be "*" * 20'
              assert '20' in code, "Use * 20 instead of typing all the stars."
            `,
          },
          hints: ['Repeat a string with *: "*" * 20', 'divider = "*" * 20', 'Then print(divider), print("Sales"), print(divider)'],
          explain: 'One variable, used twice. Change 20 to 30 and both dividers grow.',
        },
      ],
    },
    {
      id: 'w3l2',
      title: 'Numbers vs text',
      emoji: '🔀',
      cheat: {
        text: '`"5"` is text and `5` is a number, and you cannot `+` them together. Convert with `str()`, `int()` or `float()`.',
        code: c`
          age = 30
          print("Age: " + str(age))  # number to text
          price = "12"
          print(int(price) + 8)      # text to number: 20
        `,
      },
      steps: [
        {
          type: 'learn',
          title: '"5" is not 5',
          text: 'In quotes, `"5"` is a **string**: just the character 5. Without quotes, `5` is a **number**.\n\nSo `+` joins the strings but adds the numbers.',
          code: c`
            print("5" + "5")
            print(5 + 5)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("3" + "4")`,
          options: ['34', '7', 'Error'],
          answer: 0,
          explain: 'Both are strings (they have quotes), so `+` joins them into `34`.',
        },
        {
          type: 'learn',
          title: "Strings and numbers don't mix",
          text: 'Try to `+` a string and a number and Python stops with a `TypeError`. It doesn\'t know if you mean "join" or "add".\n\nYou choose by converting:\n\n`str(30)` turns a number into the string `"30"`.\n\n`int("30")` turns a string into the whole number `30`.',
          code: c`
            age = 30
            print("Age: " + age)
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'predict',
          code: c`print(int("4") + 6)`,
          options: ['10', '46', 'Error'],
          answer: 0,
          explain: '`int("4")` turns the string into the number 4, and 4 + 6 is 10.',
        },
        {
          type: 'fix',
          q: 'This should print `Emails sent: 3` but it crashes with a TypeError. Fix the print line (keep `count` as a number).',
          starter: c`
            count = 3
            print("Emails sent: " + count)
          `,
          solution: c`
            count = 3
            print("Emails sent: " + str(count))
          `,
          check: {
            output: 'Emails sent: 3',
            py: c`assert ns.get('count') == 3, "Keep count = 3 as a number. Convert it inside the print instead."`,
          },
          hints: ['You can\'t + a string and a number.', 'Turn the number into a string with str()', 'print("Emails sent: " + str(count))'],
          explain: '`str()` is the bridge from numbers to text.',
        },
        {
          type: 'code',
          q: 'A spreadsheet gave you the price as text: `price = "12"`. Make a variable `total` that is the price as a number plus 8, then print `total`.',
          starter: 'price = "12"\n',
          solution: c`
            price = "12"
            total = int(price) + 8
            print(total)
          `,
          check: {
            output: '20',
            py: c`
              assert ns.get('price') == '12', 'Leave price = "12" as it is.'
              assert ns.get('total') == 20, "total should be the number 20."
            `,
          },
          hints: ['"12" + 8 would be a TypeError. Convert first.', 'int(price) gives the number 12.', 'total = int(price) + 8\nprint(total)'],
          explain: 'Data from files and spreadsheets often arrives as text. `int()` turns it back into a number you can do maths with.',
        },
      ],
    },
    {
      id: 'w3l3',
      title: 'f-strings',
      emoji: '✨',
      cheat: {
        text: 'Put `f` before the quotes and drop variables or maths inside `{ }`.',
        code: c`
          name = "Jo"
          hours = 8
          rate = 30
          print(f"Hi {name}, you earned {hours * rate} today.")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Fill in the blanks',
          text: 'Joining with `+` gets messy fast. An **f-string** is easier: put the letter `f` just before the opening quote, then put variables inside **curly braces** `{ }`.\n\nPython swaps each `{name}` for its value. Numbers work too, no `str()` needed!',
          code: c`
            name = "Sam"
            tasks = 4
            print(f"Hi {name}, you have {tasks} tasks.")
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'Maths inside the braces',
          text: 'You can put a whole calculation inside `{ }`. Python works it out, then drops the answer into the text. Perfect for report lines.',
          code: c`
            hours = 8
            rate = 30
            print(f"Pay today: {hours * rate}")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            a = 3
            b = 4
            print(f"{a} + {b} = {a + b}")
          `,
          options: ['3 + 4 = 7', '{a} + {b} = {a + b}', '7 = 7'],
          answer: 0,
          explain: 'Outside the braces is plain text. Inside, `a`, `b` and `a + b` are worked out.',
        },
        {
          type: 'fix',
          q: 'This should print `Dear Priya,` but it prints the braces instead. Fix it.',
          starter: c`
            name = "Priya"
            print("Dear {name},")
          `,
          solution: c`
            name = "Priya"
            print(f"Dear {name},")
          `,
          check: { output: 'Dear Priya,' },
          hints: ['Without the f, braces are just normal characters.', 'Put f right before the opening quote: f"Dear {name},"'],
          explain: 'Forgetting the `f` is the most common f-string bug. No f, no filling in.',
        },
        {
          type: 'pet',
          q: 'Your pet has eaten `snacks` snacks. Use an f-string to make it say `I ate 3 snacks!` (use the variable, not the number 3).',
          starter: 'snacks = 3\n',
          solution: c`
            snacks = 3
            pet.say(f"I ate {snacks} snacks!")
          `,
          check: { py: c`
            assert acts == ['say'], "Use pet.say(...) once."
            assert actions[0]['text'] == 'I ate 3 snacks!', 'Make it say exactly "I ate 3 snacks!"'
            assert 'f"' in code or "f'" in code, "Use an f-string."
            assert '{snacks}' in code, "Put {snacks} inside the f-string."
          ` },
          hints: ['pet.say() can take an f-string.', 'Start with pet.say(f"I ate ', 'pet.say(f"I ate {snacks} snacks!")'],
          explain: 'Change snacks to 5 and the message updates by itself.',
        },
        {
          type: 'code',
          q: 'Write an email line with an f-string. Using the variables given, print `Hi Jo, you have 5 meetings and 2 calls today.`',
          starter: c`
            name = "Jo"
            meetings = 5
            calls = 2
          `,
          solution: c`
            name = "Jo"
            meetings = 5
            calls = 2
            print(f"Hi {name}, you have {meetings} meetings and {calls} calls today.")
          `,
          check: {
            output: 'Hi Jo, you have 5 meetings and 2 calls today.',
            py: c`
              assert 'f"' in code or "f'" in code, "Use an f-string."
              assert '{name}' in code and '{meetings}' in code and '{calls}' in code, "Put each variable in braces: {name}, {meetings}, {calls}."
            `,
          },
          hints: ['print(f"...") with three sets of braces.', 'Copy the sentence, then swap Jo, 5 and 2 for {name}, {meetings} and {calls}.', 'print(f"Hi {name}, you have {meetings} meetings and {calls} calls today.")'],
          explain: 'This is how automated emails are written: one template, different names and numbers.',
        },
      ],
    },
    {
      id: 'w3l4',
      title: 'Length and positions',
      emoji: '📏',
      cheat: {
        text: '`len()` counts characters. Square brackets grab one character: `[0]` is the first and `[-1]` is the last.',
        code: c`
          word = "Python"
          print(len(word))  # 6
          print(word[0])    # P
          print(word[-1])   # n
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'How long is it?',
          text: '`len()` tells you how many characters are in a string. Spaces and symbols count too.\n\nHandy for checking a password is long enough, or a tweet is short enough.',
          code: c`
            print(len("Noodle"))
            print(len("hi there!"))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(len("to do"))`,
          options: ['5', '4', '2'],
          answer: 0,
          explain: 't, o, space, d, o. The space counts, so that\'s 5.',
        },
        {
          type: 'learn',
          title: 'Counting starts at 0',
          text: 'Each character has a position number called an **index**. Grab one with square brackets: `word[0]`.\n\nPython counts from **0**, so `[0]` is the first character and `[1]` is the second.\n\nNegative numbers count from the end: `[-1]` is the last character.',
          code: c`
            word = "Python"
            print(word[0])
            print(word[1])
            print(word[-1])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            word = "Python"
            print(word[2])
          `,
          options: ['t', 'y', 'P'],
          answer: 0,
          explain: 'P is 0, y is 1, t is 2. Counting from 0 takes practice!',
        },
        {
          type: 'order',
          q: 'Put these in order so it prints `Ava has 3 letters`.',
          lines: ['name = "Ava"', 'size = len(name)', 'print(f"{name} has {size} letters")'],
          explain: 'Create the name, measure it, then report it.',
        },
        {
          type: 'pet',
          q: 'Make your pet say how long its name is, like `My name has 6 letters`. Use `len(pet.name)` inside an f-string so it works for any name.',
          solution: c`pet.say(f"My name has {len(pet.name)} letters")`,
          check: { py: c`
            assert acts == ['say'], "Use pet.say(...) once."
            assert 'len(pet.name)' in code, "Use len(pet.name)"
            assert actions[0]['text'] == f"My name has {len(pet.name)} letters", 'Say "My name has ... letters" with the number filled in.'
          ` },
          hints: ['Functions can go inside f-string braces too.', 'pet.say(f"My name has {...} letters")', 'pet.say(f"My name has {len(pet.name)} letters")'],
          explain: 'Your pet counted its own name. Braces can hold any expression, even `len()`.',
        },
        {
          type: 'code',
          q: 'Print the **first** letter of `username`, then its **last** letter, then its length. Use `[0]`, `[-1]` and `len()`.',
          starter: 'username = "noodle99"\n',
          solution: c`
            username = "noodle99"
            print(username[0])
            print(username[-1])
            print(len(username))
          `,
          check: {
            output: 'n\n9\n8',
            py: c`
              assert '[0]' in code, "Use username[0] for the first letter."
              assert '[-1]' in code, "Use username[-1] for the last letter."
              assert 'len(' in code, "Use len(username) for the length."
            `,
          },
          hints: ['Three print lines.', 'print(username[0]) gives the first letter.', 'Then print(username[-1]) and print(len(username))'],
          explain: 'First, last and length: the three things you check most about any piece of text.',
        },
      ],
    },
    {
      id: 'w3l5',
      title: 'String methods',
      emoji: '🧽',
      cheat: {
        text: 'String methods tidy text: `.upper()`, `.lower()`, `.title()`, `.strip()`, `.replace()`. They give back a new string, so save it.',
        code: c`
          name = "  aLEX smith "
          clean = name.strip().title()  # chain methods
          print(clean)                  # Alex Smith
          print("01-02-2025".replace("-", "/"))
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Commands for strings',
          text: 'Remember `pet.jump()`? Strings have their own dot commands, called **methods**:\n\n`.upper()` ALL CAPS\n\n`.lower()` all small\n\n`.title()` Capital At The Start Of Each Word',
          code: c`
            name = "sam lee"
            print(name.upper())
            print(name.lower())
            print(name.title())
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("hello world".title())`,
          options: ['Hello World', 'Hello world', 'HELLO WORLD'],
          answer: 0,
          explain: '`.title()` capitalises the first letter of **every** word.',
        },
        {
          type: 'learn',
          title: 'Cleaning messy data',
          text: '`.strip()` removes spaces from the start and end.\n\n`.replace(old, new)` swaps every `old` for `new`.\n\nYou can chain methods, one after another. **Important:** methods give you a **new** string. The original variable doesn\'t change unless you store the result back with `=`.',
          code: c`
            email = "  SAM@Example.com "
            email = email.strip().lower()
            print(email)
            print("01-02-2025".replace("-", "/"))
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("cat nap".replace("a", "o"))`,
          options: ['cot nop', 'cot nap', 'cat nap'],
          answer: 0,
          explain: '`.replace()` swaps **every** "a", not just the first one.',
        },
        {
          type: 'fix',
          q: 'This should print a clean email: `jo@work.com`. The methods run, but the result is thrown away. Fix it.',
          starter: c`
            email = " Jo@Work.COM "
            email.strip().lower()
            print(email)
          `,
          solution: c`
            email = " Jo@Work.COM "
            email = email.strip().lower()
            print(email)
          `,
          check: {
            output: 'jo@work.com',
            py: c`assert ns.get('email') == 'jo@work.com', "Store the cleaned result back in email."`,
            notContains: ['"jo@work.com"', "'jo@work.com'"],
          },
          hints: ['Methods make a new string. You have to keep it.', 'Put email = at the start of line 2.', 'email = email.strip().lower()'],
          explain: 'Storing the result back with `=` is how you actually change the variable.',
        },
        {
          type: 'code',
          q: 'A form gave you a messy name. Make a variable `clean` holding it with the spaces removed and in title case (`Alex Smith`), then print `clean`.',
          starter: 'name = "  aLEX smith "\n',
          solution: c`
            name = "  aLEX smith "
            clean = name.strip().title()
            print(clean)
          `,
          check: {
            output: 'Alex Smith',
            py: c`assert ns.get('clean') == 'Alex Smith', 'clean should hold "Alex Smith".'`,
            notContains: ['"Alex Smith"', "'Alex Smith'"],
          },
          hints: ['You need two methods: one for spaces, one for capitals.', 'Chain them: name.strip().title()', 'clean = name.strip().title()\nprint(clean)'],
          explain: 'Cleaning names and emails is one of the most common work automations. You just did one!',
        },
      ],
    },
    {
      id: 'w3l6',
      title: 'Asking questions',
      emoji: '💬',
      cheat: {
        text: '`input()` asks a question, waits for an answer and gives it back as a string.',
        code: c`
          food = input("Favourite food? ")
          print(f"I love {food} too!")
        `,
        inputs: ['pizza'],
      },
      steps: [
        {
          type: 'learn',
          title: 'input() asks the user',
          text: '`input("question")` shows a question, **waits** for someone to type an answer, then gives that answer back as a string. Store it in a variable to use it.\n\nIn this app, challenges type the answers in **for you**, so you can see how it works. The question and the typed answer both appear in the output.',
          code: c`
            name = input("What's your name? ")
            print("Hi " + name)
          `,
          inputs: ['Sam'],
          run: true,
        },
        {
          type: 'predict',
          q: 'The user types `Sam`. What appears?',
          code: c`
            name = input("Name? ")
            print(f"Hello {name}")
          `,
          inputs: ['Sam'],
          options: ['Name? Sam\nHello Sam', 'Hello Sam', 'Name? Sam\nHello {name}'],
          answer: 0,
          explain: 'The question and the typed answer show on the first line, then the f-string greets Sam.',
        },
        {
          type: 'code',
          q: 'Ask `Favourite food? ` with `input()` and store the answer in `food`. Then print `I love ___ too!` with their food in the gap. (The app will type `pizza`.)',
          inputs: ['pizza'],
          solution: c`
            food = input("Favourite food? ")
            print(f"I love {food} too!")
          `,
          check: { py: c`
            assert 'input(' in code, "Use input() to ask the question."
            assert ns.get('food') == 'pizza', "Store the answer in a variable called food."
            assert lines and lines[-1] == 'I love pizza too!', 'The last line should be "I love pizza too!"'
            assert 'pizza' not in code, "Don't type pizza yourself. Use the food variable."
          ` },
          hints: ['food = input("Favourite food? ")', 'Then print with an f-string using {food}.', 'print(f"I love {food} too!")'],
          explain: 'Your program now reacts to whatever the user types.',
        },
        {
          type: 'fix',
          q: 'This should ask for a city and print `You live in Perth`. It crashes with a NameError. Find the bug.',
          inputs: ['Perth'],
          starter: c`
            city = input("City? ")
            print("You live in " + City)
          `,
          solution: c`
            city = input("City? ")
            print("You live in " + city)
          `,
          check: { py: c`
            assert lines and lines[-1] == 'You live in Perth', 'The last line should be "You live in Perth"'
            assert 'Perth' not in code, "Use the city variable, don't type Perth."
          ` },
          hints: ['Python cares about capital letters in names.', 'The variable is city, with a small c.'],
          explain: '`city` and `City` are two different names to Python.',
        },
        {
          type: 'pet',
          q: 'Let the user choose what your pet says! Ask `What should I say? `, store the answer in `msg`, then make your pet say it. (The app will type `G\'day!`)',
          inputs: ["G'day!"],
          solution: c`
            msg = input("What should I say? ")
            pet.say(msg)
          `,
          check: { py: c`
            assert 'input(' in code, "Use input() to ask."
            assert ns.get('msg') == "G'day!", "Store the answer in msg."
            assert acts == ['say'], "Make the pet say it with pet.say(msg)."
            assert actions[0]['text'] == "G'day!", "The pet should say whatever was typed."
          ` },
          hints: ['msg = input("What should I say? ")', 'Then pass the variable to pet.say()', 'pet.say(msg)'],
          explain: 'Now anyone can make your pet talk. That\'s an interactive program!',
        },
      ],
    },
    {
      id: 'w3l7',
      title: 'Numbers from input',
      emoji: '🔢',
      cheat: {
        text: '`input()` always gives text. Wrap it in `int()` or `float()` to get a number you can do maths with.',
        code: c`
          age = int(input("Age? "))
          price = float(input("Price? "))
          print(f"Next year you will be {age + 1}")
          print(price * 2)
        `,
        inputs: ['30', '2.5'],
      },
      steps: [
        {
          type: 'learn',
          title: 'input() always gives text',
          text: 'Even if someone types `5`, `input()` gives you the **string** `"5"`. Python can\'t know you meant a number.\n\nSo `"5" + 1` would be a TypeError, and `"5" * 2` would repeat the text. Watch:',
          code: c`
            n = input("Pick a number: ")
            print(n * 2)
          `,
          inputs: ['5'],
          run: true,
        },
        {
          type: 'learn',
          title: 'Convert straight away',
          text: 'Wrap `input()` in `int()` for whole numbers, or `float()` for decimals. Python runs the inside first (asks the question), then converts the answer.',
          code: c`
            qty = int(input("How many? "))
            price = float(input("Price each? "))
            print(qty * price)
          `,
          inputs: ['3', '2.5'],
          run: true,
        },
        {
          type: 'predict',
          q: 'The user types `4`. What appears?',
          code: c`
            cups = int(input("Cups? "))
            print(cups * 3)
          `,
          inputs: ['4'],
          options: ['Cups? 4\n12', 'Cups? 4\n444', 'Error'],
          answer: 0,
          explain: '`int()` turned "4" into the number 4, so `* 3` does real maths.',
        },
        {
          type: 'predict',
          q: 'The user types `4` again, but this time there\'s no `int()`.',
          code: c`
            cups = input("Cups? ")
            print(cups * 3)
          `,
          inputs: ['4'],
          options: ['Cups? 4\n444', 'Cups? 4\n12', 'Error'],
          answer: 0,
          explain: 'Without `int()`, cups is the string "4", and a string times 3 repeats it.',
        },
        {
          type: 'fix',
          q: 'This should work out pay at 25 dollars an hour. With `8` typed in, the last line should be `200`, but it prints a long row of 8s. Fix it.',
          inputs: ['8'],
          starter: c`
            hours = input("Hours worked? ")
            print(hours * 25)
          `,
          solution: c`
            hours = int(input("Hours worked? "))
            print(hours * 25)
          `,
          check: { py: c`
            assert lines and lines[-1] == '200', "The last line should be 200."
            assert ns.get('hours') == 8, "hours should hold the number 8, not the string '8'."
          ` },
          hints: ['hours is a string right now.', 'Wrap the input() in int( ).', 'hours = int(input("Hours worked? "))'],
          explain: 'A row of repeated digits is a classic clue that a number is secretly a string.',
        },
        {
          type: 'order',
          q: 'Put these in order to build a mini receipt calculator.',
          inputs: ['2.5', '4'],
          lines: ['price = float(input("Price? "))', 'qty = int(input("How many? "))', 'total = price * qty', 'print(f"Total: {total}")'],
          explain: 'Ask for both numbers, work out the total, then print it.',
        },
        {
          type: 'code',
          q: 'Ask `Age? ` and turn the answer into a whole number called `age`. Then print `Next year you will be ___` with age + 1 in the gap. (The app types `30`.)',
          inputs: ['30'],
          solution: c`
            age = int(input("Age? "))
            print(f"Next year you will be {age + 1}")
          `,
          check: { py: c`
            assert 'input(' in code, "Use input() to ask."
            assert ns.get('age') == 30, "age should be the number 30. Did you use int()?"
            assert lines and lines[-1] == 'Next year you will be 31', 'The last line should be "Next year you will be 31"'
            assert '31' not in code, "Let Python work out age + 1."
          ` },
          hints: ['age = int(input("Age? "))', 'You can do maths inside f-string braces: {age + 1}', 'print(f"Next year you will be {age + 1}")'],
          explain: 'Ask, convert, calculate, report. That pattern powers loads of handy scripts.',
        },
      ],
    },
    {
      id: 'w3l8',
      title: 'Springs challenge',
      emoji: '🏆',
      cheat: {
        text: 'Recap: f-strings, string methods, `len()`, `*` to repeat and `input()` for answers.',
        code: c`
          first = input("First name? ")
          email = f"{first.lower()}@pypet.com"
          line = "=" * len(email)
          print(line)
          print(email)
        `,
        inputs: ['Sam'],
      },
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to use everything from String Springs: **joining**, **repeating**, **str() and int()**, **f-strings**, **len() and indexes**, **string methods** and **input()**. Let\'s build some real work tools.',
        },
        {
          type: 'predict',
          code: c`
            first = "Ada"
            last = "Lovelace"
            email = (first + "." + last).lower() + "@work.com"
            print(email)
          `,
          options: ['ada.lovelace@work.com', 'Ada.Lovelace@work.com', 'ada lovelace@work.com'],
          answer: 0,
          explain: 'The brackets are joined first, then `.lower()` makes them small, then the domain is added.',
        },
        {
          type: 'fix',
          q: 'This receipt line should print `Coffee x2 = 9.0` but it crashes. Fix it (an f-string is the easiest way).',
          starter: c`
            item = "Coffee"
            qty = 2
            price = 4.5
            print(item + " x" + qty + " = " + qty * price)
          `,
          solution: c`
            item = "Coffee"
            qty = 2
            price = 4.5
            print(f"{item} x{qty} = {qty * price}")
          `,
          check: {
            output: 'Coffee x2 = 9.0',
            py: c`
              assert ns.get('qty') == 2 and ns.get('price') == 4.5, "Keep qty = 2 and price = 4.5."
              assert '9.0' not in code, "Let Python work out qty * price."
            `,
          },
          hints: ['You can\'t + strings and numbers.', 'Swap the whole print for an f-string with three braces.', 'print(f"{item} x{qty} = {qty * price}")'],
          explain: 'f-strings handle numbers for you, so no `str()` juggling.',
        },
        {
          type: 'order',
          q: 'Put these in order to make a username: the cleaned name plus its length. (The app types `  Mia `.)',
          inputs: ['  Mia '],
          lines: ['name = input("Name? ")', 'clean = name.strip().lower()', 'username = clean + str(len(clean))', 'print(username)'],
          explain: 'Ask, clean, build, print. With "  Mia " typed in, you get mia3.',
        },
        {
          type: 'code',
          q: 'Email generator! Ask `First name? ` with `input()`, then print their work email: the name in lower case followed by `@pypet.com`. (The app types `Sam`, so the last line should be `sam@pypet.com`.)',
          inputs: ['Sam'],
          solution: c`
            first = input("First name? ")
            print(f"{first.lower()}@pypet.com")
          `,
          check: { py: c`
            assert 'input(' in code, "Use input() to ask for the name."
            assert lines and lines[-1] == 'sam@pypet.com', 'The last line should be "sam@pypet.com"'
            assert 'sam' not in code.lower().replace('first name', ''), "Don't type the name yourself. Use the variable."
          ` },
          hints: ['first = input("First name? ")', 'Use .lower() on the variable, then add "@pypet.com".', 'print(f"{first.lower()}@pypet.com")'],
          explain: 'A real email generator in two lines. Add more names and it works for all of them.',
        },
        {
          type: 'pet',
          q: 'Pet greeting! Use an f-string with `pet.name` and `pet.energy` to make your pet say `Hi, I\'m ___ and my energy is ___`, then `dance()`.',
          petStats: { energy: 9 },
          solution: c`
            pet.say(f"Hi, I'm {pet.name} and my energy is {pet.energy}")
            pet.dance()
          `,
          check: { py: c`
            assert acts == ['say', 'dance'], "Say first, then dance."
            assert 'pet.name' in code and 'pet.energy' in code, "Use pet.name and pet.energy inside the braces."
            assert actions[0]['text'] == f"Hi, I'm {pet.name} and my energy is 9", "Say: Hi, I'm (name) and my energy is (energy)"
          ` },
          hints: ['The text has an apostrophe, so wrap it in double quotes.', 'pet.say(f"Hi, I\'m {pet.name} and my energy is {pet.energy}")', 'Then pet.dance() on the next line.'],
          explain: 'Your pet just introduced itself using live data. String Springs complete!',
        },
        {
          type: 'code',
          q: 'Final report heading: print `title`, with a line of `=` above and below that is **exactly as long as the title**. Use `len()` so it fits any title.',
          starter: 'title = "MONTHLY SALES"\n',
          solution: c`
            title = "MONTHLY SALES"
            line = "=" * len(title)
            print(line)
            print(title)
            print(line)
          `,
          check: {
            output: '=============\nMONTHLY SALES\n=============',
            py: c`assert 'len(' in code and '*' in code, 'Make the line with "=" * len(title)'`,
          },
          hints: ['"=" * 5 makes five = signs. What number do you need?', 'len(title) is the number you need.', 'line = "=" * len(title)\nthen print line, title, line'],
          explain: 'Change the title and the lines resize themselves. That\'s the power of mixing what you\'ve learned!',
        },
      ],
    },
  ],
};
