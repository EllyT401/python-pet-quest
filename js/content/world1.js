import { c } from './util.js';

export default {
  id: 'w1',
  title: 'Hello Island',
  emoji: '🏝️',
  color: '#f97316',
  blurb: 'Say your first words in Python and meet your pet.',
  lessons: [
    {
      id: 'w1l1',
      title: 'Your first line of code',
      emoji: '👋',
      cheat: {
        text: '`print()` shows a message on the screen. Put text inside the brackets, wrapped in quotes.',
        code: c`
          print("Hello, world!")
          print("I am learning Python")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Code is instructions',
          text: 'A computer program is a list of instructions. Python reads them **from top to bottom**, one line at a time.\n\nYour very first instruction: `print()`. It shows a message on the screen.',
          code: c`print("Hello!")`,
          run: true,
        },
        {
          type: 'learn',
          title: 'How print works',
          text: 'Three parts:\n\n**print** is the instruction.\n\n**( )** brackets hold what you want to show.\n\n**" "** quotes wrap around text, so Python knows it is a message and not more code.',
          code: c`print("I am learning Python")`,
          run: true,
        },
        {
          type: 'mcq',
          q: 'What does `print()` do?',
          options: ['Shows a message on the screen', 'Sends a document to the printer', 'Saves a file'],
          answer: 0,
          explain: 'Despite the name, `print()` just shows text on the screen. No paper needed!',
        },
        {
          type: 'predict',
          code: c`print("Good morning")`,
          options: ['Good morning', '"Good morning"', 'print Good morning'],
          answer: 0,
          explain: 'The quotes tell Python where the text starts and ends, but they are not shown.',
        },
        {
          type: 'code',
          q: 'Your turn! Write a line that prints `Hello, world!`',
          starter: 'print("")',
          solution: c`print("Hello, world!")`,
          check: { output: 'Hello, world!' },
          hints: ['Type your message between the two quotes.', 'It should look like: print("Hello, world!")'],
          explain: 'You just wrote your first Python program. Programmers have started with "Hello, world!" for 50 years!',
        },
      ],
    },
    {
      id: 'w1l2',
      title: 'Text is a string',
      emoji: '🧵',
      cheat: {
        text: 'Text in quotes is a string. Use double or single quotes; wrap text that has an apostrophe in double quotes.',
        code: c`
          print("double quotes")
          print('single quotes')
          print("It's my pet's birthday!")  # apostrophe inside double quotes
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Strings',
          text: 'In Python, text in quotes is called a **string** (think of letters strung together like beads).\n\nYou can use double quotes `" "` or single quotes `\' \'`. Both work, as long as they match.',
          code: c`
            print("double quotes work")
            print('single quotes work too')
          `,
          run: true,
        },
        {
          type: 'mcq',
          q: 'Which of these is a valid string?',
          options: ['"pizza"', '"pizza\'', 'pizza'],
          answer: 0,
          explain: 'The quotes must match at both ends. Without quotes, Python thinks `pizza` is a name it should already know.',
        },
        {
          type: 'learn',
          title: 'Quotes inside text',
          text: 'Need an apostrophe in your message? Wrap the string in double quotes, and the single quote inside is just a normal character.',
          code: c`print("It's my pet's birthday!")`,
          run: true,
        },
        {
          type: 'fix',
          q: 'This should print `I love Python` but there\'s a bug. Can you fix it?',
          starter: 'print("I love Python)',
          solution: c`print("I love Python")`,
          check: { output: 'I love Python' },
          hints: ['Count the quotes. Is there one at the start AND the end of the text?', 'Add a " just before the closing bracket.'],
          explain: 'A missing closing quote is one of the most common bugs. Python keeps reading, looking for the end of the string.',
        },
        {
          type: 'code',
          q: 'Print the message `Let\'s go!` (it has an apostrophe).',
          solution: c`print("Let's go!")`,
          check: { output: "Let's go!" },
          hints: ['Use double quotes around the message so the apostrophe can sit inside.', 'print("Let\'s go!")'],
          explain: 'Double quotes on the outside let you use an apostrophe on the inside.',
        },
      ],
    },
    {
      id: 'w1l3',
      title: 'Many lines',
      emoji: '📜',
      cheat: {
        text: 'Each `print()` starts a new line, running top to bottom. Commas inside one `print()` join items with a space.',
        code: c`
          print("Buy milk")
          print("Call Sam")
          print("Lunch", "at", "12:30")  # one line: Lunch at 12:30
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Top to bottom',
          text: 'Each `print()` shows its message on a **new line**. Python runs them in order, from the top.',
          code: c`
            print("Step 1: Open laptop")
            print("Step 2: Write code")
            print("Step 3: Celebrate")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            print("A")
            print("B")
            print("C")
          `,
          options: ['A\nB\nC', 'ABC', 'C\nB\nA'],
          answer: 0,
          explain: 'Three prints, three lines, in the order they were written.',
        },
        {
          type: 'order',
          q: 'Put these in order to print a morning routine: wake up, coffee, then emails.',
          lines: ['print("Wake up")', 'print("Coffee")', 'print("Check emails")'],
          explain: 'Order matters! Python always runs from the top line down.',
        },
        {
          type: 'learn',
          title: 'Printing several things at once',
          text: 'Put commas between items inside one `print()` and Python shows them on one line, with a space between each.',
          code: c`print("Lunch", "at", "12:30")`,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("Total:", "5 tasks")`,
          options: ['Total: 5 tasks', 'Total:5 tasks', '"Total:", "5 tasks"'],
          answer: 0,
          explain: 'Commas separate items, and print adds one space between them.',
        },
        {
          type: 'code',
          q: 'Print a 2-line to-do list. Line 1: `Buy milk` and line 2: `Call Sam`',
          solution: c`
            print("Buy milk")
            print("Call Sam")
          `,
          check: { output: 'Buy milk\nCall Sam' },
          hints: ['You need two print() lines.', 'print("Buy milk") then on the next line print("Call Sam")'],
          explain: 'Two instructions, two lines of output.',
        },
      ],
    },
    {
      id: 'w1l4',
      title: 'Numbers and maths',
      emoji: '🔢',
      cheat: {
        text: 'Numbers need no quotes. Use `+` `-` `*` `/` for maths; in quotes, `"2 + 3"` is just text.',
        code: c`
          print(2 + 3)    # 5
          print(8 * 5)    # 40
          print(9 / 3)    # 3.0
          print("2 + 3")  # text, printed as is
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Python is a calculator',
          text: 'Numbers don\'t need quotes. Python can do maths with them:\n\n`+` add, `-` subtract, `*` multiply, `/` divide.',
          code: c`
            print(2 + 3)
            print(10 * 4)
            print(9 / 3)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(7 - 2)`,
          options: ['5', '7 - 2', '9'],
          answer: 0,
          explain: 'Without quotes, Python works out the sum and prints the answer.',
        },
        {
          type: 'learn',
          title: 'Quotes change everything',
          text: 'In quotes, `"2 + 3"` is just text, so Python prints it exactly as written. Without quotes, `2 + 3` is maths.',
          code: c`
            print("2 + 3")
            print(2 + 3)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("4 * 5")`,
          options: ['4 * 5', '20', 'Error'],
          answer: 0,
          explain: 'It\'s in quotes, so it\'s a string. Python shows the text and doesn\'t do any maths.',
        },
        {
          type: 'mcq',
          q: 'Which symbol means multiply in Python?',
          options: ['*', 'x', '×'],
          answer: 0,
          explain: 'Python uses the star `*` for multiply (it\'s on the key bar above your keyboard).',
        },
        {
          type: 'code',
          q: 'You work 8 hours a day for 5 days. Use Python to print the total hours (let Python do the maths!).',
          solution: c`print(8 * 5)`,
          check: { output: '40', contains: ['*'] },
          hints: ['Multiply 8 by 5 inside print().', 'print(8 * 5)'],
          explain: 'Python did the maths for you. Automating sums like this is the start of automating work.',
        },
      ],
    },
    {
      id: 'w1l5',
      title: 'Notes for humans',
      emoji: '📝',
      cheat: {
        text: 'Anything after `#` is a comment: a note for people that Python skips.',
        code: c`
          # This whole line is a note
          print("Report done")  # notes can go at the end too
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Comments',
          text: 'Anything after a `#` is a **comment**. Python ignores it completely. Comments are notes for people reading your code (including future you!).',
          code: c`
            # This line is a note. Python skips it.
            print("This line runs")  # notes can go at the end too
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            # print("Hidden")
            print("Shown")
          `,
          options: ['Shown', 'Hidden\nShown', 'Hidden'],
          answer: 0,
          explain: 'The first line starts with #, so the whole line is a comment and never runs.',
        },
        {
          type: 'mcq',
          q: 'Why write comments?',
          options: ['To explain the code to people', 'To make the code run faster', 'To print extra messages'],
          answer: 0,
          explain: 'Comments are for humans. Python ignores them.',
        },
        {
          type: 'fix',
          q: 'This should only print `Ready`. Turn the first line into a comment so it doesn\'t run.',
          starter: c`
            print("Not yet")
            print("Ready")
          `,
          solution: c`
            # print("Not yet")
            print("Ready")
          `,
          check: { output: 'Ready', contains: ['#'] },
          hints: ['Put a # at the very start of the first line.'],
          explain: 'Programmers often "comment out" lines to switch them off without deleting them.',
        },
        {
          type: 'code',
          q: 'Write a comment saying what your code does, then print `Report done`.',
          solution: c`
            # Tell everyone the report is finished
            print("Report done")
          `,
          check: { output: 'Report done', contains: ['#'] },
          hints: ['Line 1 starts with # followed by any note.', 'Line 2: print("Report done")'],
          explain: 'Good habit! Short comments make code easy to understand later.',
        },
      ],
    },
    {
      id: 'w1l6',
      title: 'Friendly errors',
      emoji: '🐞',
      cheat: {
        text: 'Errors are normal. `NameError` usually means missing quotes; `SyntaxError` means a missing bracket or quote.',
        code: c`
          print("hello")  # not print(hello): that's a NameError
          print("Hi")     # not print("Hi": that's a SyntaxError
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Errors are normal',
          text: 'Every programmer sees errors all day long. An error is just Python saying "I didn\'t understand that line".\n\nThe error message tells you **which line** and **what kind** of problem. Read it like a clue.',
        },
        {
          type: 'learn',
          title: 'NameError',
          text: 'Forget the quotes and Python thinks your words are the **name** of something. It doesn\'t know that name, so you get a `NameError`. Tap Run to see one.',
          code: c`print(hello)`,
          run: true,
          expectError: true,
        },
        {
          type: 'learn',
          title: 'SyntaxError',
          text: '**Syntax** means grammar. A missing bracket or quote is a `SyntaxError`, like a sentence missing its full stop.',
          code: c`print("Hi"`,
          run: true,
          expectError: true,
        },
        {
          type: 'mcq',
          q: '`print(Goodbye)` gives a NameError. Why?',
          options: ['Goodbye needs quotes around it', 'print is spelt wrong', 'There are too many brackets'],
          answer: 0,
          explain: 'Without quotes, Python looks for something named Goodbye. Add quotes to make it a string.',
        },
        {
          type: 'fix',
          q: 'Fix the bug so this prints `Welcome`.',
          starter: c`print(Welcome)`,
          solution: c`print("Welcome")`,
          check: { output: 'Welcome' },
          hints: ['Text needs quotes.', 'print("Welcome")'],
          explain: 'NameError fixed! Missing quotes is the number one beginner bug.',
        },
        {
          type: 'fix',
          q: 'This should print two lines: `Start` and `Finish`. Find both bugs.',
          starter: c`
            print("Start"
            Print("Finish")
          `,
          solution: c`
            print("Start")
            print("Finish")
          `,
          check: { output: 'Start\nFinish' },
          hints: ['Line 1 is missing something at the end.', 'Python cares about capital letters. Is it Print or print?'],
          explain: 'Python is case-sensitive: `print` works but `Print` doesn\'t. And every ( needs a ).',
        },
      ],
    },
    {
      id: 'w1l7',
      title: 'Meet your pet',
      emoji: '🐾',
      cheat: {
        text: 'Give your pet commands with a dot and brackets. Some commands take extra info, like a message or a food.',
        code: c`
          pet.jump()
          pet.spin()
          pet.say("Hello!")
          pet.eat("carrot")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Your pet understands Python!',
          text: 'Your pet is ready to learn tricks. Tell it what to do with a **dot** and a **command**, followed by brackets:\n\n`pet.jump()`\n\nRead it as "pet, jump!"',
          code: c`pet.jump()`,
          run: true,
          pet: true,
        },
        {
          type: 'learn',
          title: 'Commands with a message',
          text: 'Some commands need extra info inside the brackets. `pet.say()` takes a string to say. `pet.eat()` takes a food.',
          code: c`
            pet.say("Hello!")
            pet.eat("apple")
          `,
          run: true,
          pet: true,
        },
        {
          type: 'mcq',
          q: 'Which line makes your pet spin?',
          options: ['pet.spin()', 'pet spin', 'spin.pet()'],
          answer: 0,
          explain: 'Who does it, then a dot, then the command, then brackets: `pet.spin()`.',
        },
        {
          type: 'pet',
          q: 'Make your pet jump, then spin.',
          starter: 'pet.jump()\n',
          solution: c`
            pet.jump()
            pet.spin()
          `,
          check: { py: c`assert acts == ['jump', 'spin'], "Make it jump first, then spin. One command per line."` },
          hints: ['Add a second line underneath.', 'pet.spin()'],
          explain: 'Your pet did the tricks in order, just like print() runs from top to bottom.',
        },
        {
          type: 'pet',
          q: 'Your pet is hungry! Make it eat a `"carrot"`, then say `"Yum!"`',
          solution: c`
            pet.eat("carrot")
            pet.say("Yum!")
          `,
          check: { py: c`
            assert acts == ['eat', 'say'], "First eat, then say."
            assert actions[0]['food'] == 'carrot', 'The food should be "carrot".'
            assert actions[1]['text'] == 'Yum!', 'Make it say exactly "Yum!"'
          ` },
          petStats: { hunger: 9 },
          hints: ['pet.eat("carrot")', 'Next line: pet.say("Yum!")'],
          explain: 'Commands can carry information in the brackets, just like print().',
        },
      ],
    },
    {
      id: 'w1l8',
      title: 'Island challenge',
      emoji: '🏆',
      cheat: {
        text: 'Recap: `print()` text and maths, commas to mix them, `#` comments and pet commands.',
        code: c`
          # Hello Island recap
          print("Tasks done:", 7 + 5)
          pet.dance()
          pet.say("I did it!")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to show off everything from Hello Island: **print**, **strings**, **maths**, **comments**, **fixing errors** and **pet commands**. You\'ve got this.',
        },
        {
          type: 'predict',
          code: c`
            # Weekly shop
            print("Apples:", 3 * 2)
          `,
          options: ['Apples: 6', 'Apples: 3 * 2', '# Weekly shop\nApples: 6'],
          answer: 0,
          explain: 'The comment is skipped, the maths is worked out, and the comma adds a space.',
        },
        {
          type: 'fix',
          q: 'This should print `Meeting at 3pm` and then `25` (the minutes, 20 + 5). Fix it!',
          starter: c`
            print("Meeting at 3pm)
            print("20 + 5")
          `,
          solution: c`
            print("Meeting at 3pm")
            print(20 + 5)
          `,
          check: { output: 'Meeting at 3pm\n25' },
          hints: ['Line 1 is missing a closing quote.', 'On line 2, maths should not be in quotes.'],
          explain: 'Two classic bugs squashed: a missing quote and maths hidden inside a string.',
        },
        {
          type: 'order',
          q: 'Arrange this little program: a comment first, then a greeting, then the sum.',
          lines: ['# My first program', 'print("Hi there")', 'print(6 + 4)'],
          explain: 'Comments usually go at the top to say what a program does.',
        },
        {
          type: 'code',
          q: 'Print `Tasks done: 12` where 12 is worked out by Python as `7 + 5`.',
          solution: c`print("Tasks done:", 7 + 5)`,
          check: { output: 'Tasks done: 12', contains: ['+'] },
          hints: ['Use a comma to put a string and a sum in one print.', 'print("Tasks done:", 7 + 5)'],
          explain: 'Text and maths together in one line. That\'s how reports are made!',
        },
        {
          type: 'pet',
          q: 'Victory dance! Make your pet `dance()`, then `say("I did it!")`, then `jump()`.',
          solution: c`
            pet.dance()
            pet.say("I did it!")
            pet.jump()
          `,
          check: { py: c`
            assert acts == ['dance', 'say', 'jump'], "Dance, then say, then jump."
            assert actions[1]['text'] == 'I did it!', 'Say exactly "I did it!"'
          ` },
          hints: ['Three lines, one command each.', 'pet.dance()\npet.say("I did it!")\npet.jump()'],
          explain: 'Hello Island complete! You can now write instructions that Python follows in order.',
        },
      ],
    },
  ],
};
