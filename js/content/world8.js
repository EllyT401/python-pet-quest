import { c } from './util.js';

export default {
  id: 'w8',
  title: 'File Factory',
  emoji: '🏭',
  color: '#e11d48',
  blurb: 'Read and write files, crunch CSVs and print out neat reports.',
  lessons: [
    // ───────────────────────────── Lesson 1 ─────────────────────────────
    {
      id: 'w8l1',
      title: 'Opening a file',
      emoji: '📂',
      steps: [
        {
          type: 'learn',
          title: 'Files are saved text',
          text: 'So far, everything your code made vanished when it finished. **Files** remember things.\n\n`open("notes.txt")` opens a file that sits next to your code. It gives you back a **file object**. Then `.read()` grabs all the text inside as one big string.',
          files: { 'notes.txt': 'Buy pet food\nCall the vet\n' },
          code: c`
            f = open("notes.txt")
            text = f.read()
            f.close()
            print(text)
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'with: the tidy way',
          text: 'An open file is like an open fridge door: you should close it when you\'re done. Until it\'s closed, your changes may not be saved and other programs may not be able to use it.\n\nForgetting `.close()` is easy, so Python has a helper: `with open(...) as f:`. Everything **indented** under it can use `f`. When the indented block ends, Python closes the file for you.',
          files: { 'notes.txt': 'Buy pet food\nCall the vet\n' },
          code: c`
            with open("notes.txt") as f:
                text = f.read()
            print(text)
          `,
          run: true,
        },
        {
          type: 'mcq',
          q: 'Why do we use `with open(...) as f:`?',
          options: ['It closes the file for us when the block ends', 'It makes the file load faster', 'It deletes the file afterwards'],
          answer: 0,
          explain: 'The `with` block closes the file automatically, even if something goes wrong inside it.',
        },
        {
          type: 'predict',
          files: { 'pet.txt': 'Noodle loves naps' },
          code: c`
            with open("pet.txt") as f:
                text = f.read()
            print(text.upper())
          `,
          options: ['NOODLE LOVES NAPS', 'Noodle loves naps', 'PET.TXT'],
          answer: 0,
          explain: '`.read()` gives back an ordinary string, so string methods like `.upper()` work on it.',
        },
        {
          type: 'fix',
          q: 'The folder has a file called `notes.txt`, but this code crashes with a **FileNotFoundError**. Fix it so it prints the notes.',
          files: { 'notes.txt': 'Water the plants\n' },
          starter: c`
            with open("note.txt") as f:
                print(f.read())
          `,
          solution: c`
            with open("notes.txt") as f:
                print(f.read())
          `,
          check: { output: 'Water the plants', contains: ['open('] },
          hints: [
            'FileNotFoundError means Python looked for a file with that exact name and couldn\'t find it.',
            'Compare the name in open() with the real file name, letter by letter.',
            'It should be open("notes.txt")',
          ],
          explain: 'File names must match exactly, including the `s` and the `.txt`. This is the most common file error of all.',
        },
        {
          type: 'code',
          q: 'The file `todo.txt` holds your to-do list. Open it with `with`, read it, and print everything in it.',
          files: { 'todo.txt': 'Email Sam\nBook meeting room\nSend invoice\n' },
          solution: c`
            with open("todo.txt") as f:
                print(f.read())
          `,
          check: {
            output: 'Email Sam\nBook meeting room\nSend invoice',
            contains: ['open(', '.read()'],
          },
          hints: [
            'Start with: with open("todo.txt") as f:',
            'On the next line, indent 4 spaces and use f.read()',
            'with open("todo.txt") as f:\n    print(f.read())',
          ],
          explain: 'Open, read, print. Your code just read a real file!',
        },
      ],
      cheat: {
        text: '`open(name)` opens a file. `.read()` gets all its text as one string. `with` closes the file for you.',
        files: { 'notes.txt': 'Buy pet food\nCall the vet\n' },
        code: c`
          with open("notes.txt") as f:
              text = f.read()
          print(text)
        `,
      },
    },

    // ───────────────────────────── Lesson 2 ─────────────────────────────
    {
      id: 'w8l2',
      title: 'Line by line',
      emoji: '📃',
      steps: [
        {
          type: 'learn',
          title: 'Looping over a file',
          text: 'A file works a lot like a list of lines. `for line in f:` gives you one line at a time.\n\nRun this and look closely: there\'s a blank line after each item. Why? Find out next!',
          files: { 'shopping.txt': 'bread\neggs\nmilk\n' },
          code: c`
            with open("shopping.txt") as f:
                for line in f:
                    print(line)
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'The hidden \\n',
          text: 'Every line in a file ends with an invisible **newline** character, written `\\n`. That\'s how the file knows where one line stops.\n\n`print()` adds its own newline too, so you get two: hence the blank lines.\n\nThe fix is an old friend: `.strip()` removes spaces and newlines from both ends of a string.',
          files: { 'shopping.txt': 'bread\neggs\nmilk\n' },
          code: c`
            with open("shopping.txt") as f:
                for line in f:
                    print(line.strip())
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'pets.txt': 'cat\ndog\n' },
          code: c`
            with open("pets.txt") as f:
                for line in f:
                    print(line)
          `,
          options: ['cat\n\ndog', 'cat\ndog', 'catdog'],
          answer: 0,
          explain: 'No `.strip()`, so each line keeps its `\\n`, and `print()` adds another. That makes a blank line between them.',
        },
        {
          type: 'fix',
          q: 'This should print `Hi Sam!` and `Hi Ali!` on two lines, but the `!` ends up on its own line. Fix it.',
          files: { 'names.txt': 'Sam\nAli\n' },
          starter: c`
            with open("names.txt") as f:
                for line in f:
                    print("Hi " + line + "!")
          `,
          solution: c`
            with open("names.txt") as f:
                for line in f:
                    print("Hi " + line.strip() + "!")
          `,
          check: { output: 'Hi Sam!\nHi Ali!', contains: ['strip()'] },
          hints: [
            'Each line is really "Sam\\n", with a hidden newline on the end.',
            'Strip it off before you join the strings.',
            'Use line.strip() instead of line',
          ],
          explain: 'Forgetting `.strip()` is a classic file bug. Strip each line before you use it.',
        },
        {
          type: 'order',
          q: 'Put these in order to count the lines in `tasks.txt`.',
          files: { 'tasks.txt': 'email\nlunch\nreport\n' },
          lines: ['count = 0', 'with open("tasks.txt") as f:', '    for line in f:', '        count += 1', 'print(count)'],
          explain: 'Start the counter at 0, add 1 for every line, then print once the loop has finished.',
        },
        {
          type: 'code',
          q: 'Count the lines in `emails.txt`. Store the number in a variable called `count`, then print it.',
          files: { 'emails.txt': 'sam@work.com\nali@work.com\njo@work.com\nkim@work.com\n' },
          solution: c`
            count = 0
            with open("emails.txt") as f:
                for line in f:
                    count += 1
            print(count)
          `,
          check: {
            output: '4',
            contains: ['open(', 'for '],
            py: c`assert ns.get('count') == 4, "Store the number of lines in a variable called count."`,
          },
          hints: [
            'Start with count = 0',
            'Loop with for line in f: and add 1 each time.',
            'count = 0\nwith open("emails.txt") as f:\n    for line in f:\n        count += 1\nprint(count)',
          ],
          explain: 'Counting rows in a file is a real work task: how many emails, orders or sign-ups came in today.',
        },
        {
          type: 'pet',
          q: 'The file `snacks.txt` lists your pet\'s snacks, one per line. Feed your pet each snack with `pet.eat(...)`.',
          files: { 'snacks.txt': 'apple\ncarrot\nberry\n' },
          petStats: { hunger: 10 },
          starter: c`
            with open("snacks.txt") as f:
          `,
          solution: c`
            with open("snacks.txt") as f:
                for line in f:
                    pet.eat(line.strip())
          `,
          check: {
            contains: ['open('],
            py: c`assert [a.get('food') for a in actions if a['a'] == 'eat'] == ['apple', 'carrot', 'berry'], "Eat each snack from the file, in order. Did you .strip() each line?"`,
          },
          hints: [
            'Loop with for line in f:',
            'Each line has a hidden newline, so strip it first.',
            'Inside the loop: pet.eat(line.strip())',
          ],
          explain: 'Your pet\'s menu now lives in a file. Change the file, and the code feeds different snacks!',
        },
      ],
      cheat: {
        text: '`for line in f:` reads one line at a time. Each line ends in a hidden `\\n`, so use `.strip()`.',
        files: { 'tasks.txt': 'email\nlunch\nreport\n' },
        code: c`
          count = 0
          with open("tasks.txt") as f:
              for line in f:
                  print(line.strip())
                  count += 1
          print(count, "lines")
        `,
      },
    },

    // ───────────────────────────── Lesson 3 ─────────────────────────────
    {
      id: 'w8l3',
      title: 'Writing files',
      emoji: '✍️',
      steps: [
        {
          type: 'learn',
          title: 'Write mode: "w"',
          text: 'To write, give `open()` a second piece of information: the **mode**. `"w"` means **write**. If the file doesn\'t exist yet, Python makes it.\n\n`f.write(text)` puts text into the file. It doesn\'t show anything on screen, so we open the file again to read it back.',
          code: c`
            with open("hello.txt", "w") as f:
                f.write("Hello, file!\n")

            with open("hello.txt") as f:
                print(f.read())
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'Add your own \\n',
          text: '`print()` adds a newline for you. `.write()` does **not**. If you want separate lines, put `\\n` at the end of each one yourself.',
          code: c`
            with open("list.txt", "w") as f:
                f.write("tea\n")
                f.write("cake\n")

            with open("list.txt") as f:
                print(f.read())
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            with open("out.txt", "w") as f:
                f.write("Mon")
                f.write("Tue")

            with open("out.txt") as f:
                print(f.read())
          `,
          options: ['MonTue', 'Mon\nTue', 'Mon Tue'],
          answer: 0,
          explain: 'No `\\n`, so the two bits of text are glued together on one line.',
        },
        {
          type: 'learn',
          title: 'Careful: "w" wipes',
          text: 'Opening a file in `"w"` mode **empties it first**, then writes. Whatever was there before is gone.\n\nThat\'s great for a fresh report each day, but not for something you want to keep adding to. (Next lesson has the answer for that.)',
          files: { 'log.txt': 'old line 1\nold line 2\n' },
          code: c`
            with open("log.txt", "w") as f:
                f.write("brand new\n")

            with open("log.txt") as f:
                print(f.read())
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'score.txt': '10\n' },
          code: c`
            with open("score.txt", "w") as f:
                f.write("25\n")

            with open("score.txt") as f:
                print(f.read())
          `,
          options: ['25', '10\n25', '10'],
          answer: 0,
          explain: '`"w"` wiped the old `10` before writing `25`.',
        },
        {
          type: 'fix',
          q: 'This should write `Buy milk` into `todo.txt`, but it crashes. Python opened the file for **reading**. Fix it.',
          starter: c`
            with open("todo.txt") as f:
                f.write("Buy milk\n")
          `,
          solution: c`
            with open("todo.txt", "w") as f:
                f.write("Buy milk\n")
          `,
          check: {
            py: c`assert read_file('todo.txt') == 'Buy milk\n', 'todo.txt should hold "Buy milk" and a newline.'`,
          },
          hints: [
            'Without a mode, open() only reads.',
            'Add the write mode as a second argument.',
            'with open("todo.txt", "w") as f:',
          ],
          explain: 'No mode means read mode. To write, you have to ask for `"w"`.',
        },
        {
          type: 'code',
          q: 'Write each task in the `tasks` list into `done.txt`, one per line.',
          starter: c`
            tasks = ["email", "lunch", "report"]
          `,
          solution: c`
            tasks = ["email", "lunch", "report"]
            with open("done.txt", "w") as f:
                for task in tasks:
                    f.write(task + "\n")
          `,
          check: {
            contains: ['open(', 'for '],
            py: c`
              text = read_file('done.txt')
              assert text is not None, "Make a file called done.txt with open(..., \"w\")."
              assert text == 'email\nlunch\nreport\n', "done.txt should have email, lunch and report, each on its own line. Did you add \\n?"
            `,
          },
          hints: [
            'Open done.txt in "w" mode with with.',
            'Inside, loop over tasks and write each one.',
            'with open("done.txt", "w") as f:\n    for task in tasks:\n        f.write(task + "\\n")',
          ],
          explain: 'A list in your program became a real file. That\'s how scripts save their work.',
        },
      ],
      cheat: {
        text: '`"w"` mode writes a file (and wipes what was there). `.write()` adds no newline, so add `\\n` yourself.',
        code: c`
          with open("list.txt", "w") as f:
              f.write("tea\n")
              f.write("cake\n")
        `,
      },
    },

    // ───────────────────────────── Lesson 4 ─────────────────────────────
    {
      id: 'w8l4',
      title: 'Adding to a file',
      emoji: '📝',
      steps: [
        {
          type: 'learn',
          title: 'Append mode: "a"',
          text: '`"a"` means **append**: add to the end. The old lines stay, and new ones go underneath.\n\nThis is perfect for a **log**: a file that keeps a running record, like a diary for your program.',
          files: { 'log.txt': 'Mon: walked Noodle\n' },
          code: c`
            with open("log.txt", "a") as f:
                f.write("Tue: walked Noodle\n")

            with open("log.txt") as f:
                print(f.read())
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'log.txt': 'Mon: fed\n' },
          code: c`
            with open("log.txt", "a") as f:
                f.write("Tue: fed\n")

            with open("log.txt") as f:
                print(f.read())
          `,
          options: ['Mon: fed\nTue: fed', 'Tue: fed', 'Tue: fed\nMon: fed'],
          answer: 0,
          explain: '`"a"` keeps what was there and adds the new line at the end.',
        },
        {
          type: 'mcq',
          q: 'You want a file that collects one line every day, without losing earlier days. Which mode?',
          options: ['"a"', '"w"', 'No mode at all'],
          answer: 0,
          explain: '`"a"` appends. `"w"` would wipe yesterday\'s lines, and no mode means read only.',
        },
        {
          type: 'fix',
          q: 'Add `Wed: walk` to the end of `log.txt` **without** losing the Monday and Tuesday lines.',
          files: { 'log.txt': 'Mon: walk\nTue: walk\n' },
          starter: c`
            with open("log.txt", "w") as f:
                f.write("Wed: walk\n")
          `,
          solution: c`
            with open("log.txt", "a") as f:
                f.write("Wed: walk\n")
          `,
          check: {
            py: c`assert read_file('log.txt') == 'Mon: walk\nTue: walk\nWed: walk\n', "log.txt should still have Mon and Tue, with Wed added at the end."`,
          },
          hints: [
            '"w" wipes the file first. Which mode adds to the end?',
            'Swap the mode letter.',
            'with open("log.txt", "a") as f:',
          ],
          explain: 'One letter, big difference. Use `"a"` whenever you want to keep the history.',
        },
        {
          type: 'fix',
          q: 'This `log()` function should put each message on its own line, but the log comes out as `StartedFinished`. Fix it.',
          starter: c`
            def log(message):
                with open("log.txt", "a") as f:
                    f.write(message)

            log("Started")
            log("Finished")
          `,
          solution: c`
            def log(message):
                with open("log.txt", "a") as f:
                    f.write(message + "\n")

            log("Started")
            log("Finished")
          `,
          check: {
            py: c`assert read_file('log.txt') == 'Started\nFinished\n', "Each message should be on its own line in log.txt."`,
          },
          hints: [
            '.write() never adds a newline for you.',
            'Join a "\\n" onto the end of the message.',
            'f.write(message + "\\n")',
          ],
          explain: 'Now `log()` is a handy tool you can call from anywhere in a bigger program.',
        },
        {
          type: 'pet',
          q: 'Play with each toy in `toys`, and after each one, append a line like `Played with ball` to `log.txt`.',
          starter: c`
            toys = ["ball", "rope"]
          `,
          solution: c`
            toys = ["ball", "rope"]
            for toy in toys:
                pet.play(toy)
                with open("log.txt", "a") as f:
                    f.write(f"Played with {toy}\n")
          `,
          check: {
            contains: ['"a"'],
            py: c`
              assert [a.get('toy') for a in actions if a['a'] == 'play'] == ['ball', 'rope'], "Play with ball, then rope."
              assert read_file('log.txt') == 'Played with ball\nPlayed with rope\n', "log.txt should have one 'Played with ...' line per toy."
            `,
          },
          hints: [
            'Loop: for toy in toys:',
            'Inside the loop, pet.play(toy), then open log.txt in "a" mode.',
            'f.write(f"Played with {toy}\\n")',
          ],
          explain: 'Your pet now keeps a play diary. Logs like this help you see what a program did after it ran.',
        },
      ],
      cheat: {
        text: '`"a"` mode adds to the end of a file and keeps what was there. Great for logs.',
        code: c`
          def log(message):
              with open("log.txt", "a") as f:
                  f.write(message + "\n")

          log("Started")
          log("Finished")
        `,
      },
    },

    // ───────────────────────────── Lesson 5 ─────────────────────────────
    {
      id: 'w8l5',
      title: 'CSV by hand',
      emoji: '🧾',
      steps: [
        {
          type: 'learn',
          title: 'Splitting text',
          text: 'A new string method: `.split(",")` cuts a string wherever there\'s a comma and gives you a **list** of the pieces.\n\nThe commas themselves are thrown away.',
          code: c`
            row = "Sam,8,Sydney"
            parts = row.split(",")
            print(parts)
            print(parts[0])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("cat,dog,fish".split(","))`,
          options: ["['cat', 'dog', 'fish']", 'cat dog fish', "['cat,dog,fish']"],
          answer: 0,
          explain: 'Each comma is a cutting point, so you get a list of three strings.',
        },
        {
          type: 'learn',
          title: 'CSV files',
          text: '**CSV** means **comma-separated values**. It\'s how spreadsheets save data as plain text: one row per line, commas between columns.\n\nThe first line is usually a **header row** with column names. `f.readline()` reads just one line, so call it once to skip the header. The loop then carries on from line 2.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          code: c`
            with open("hours.csv") as f:
                header = f.readline()
                for line in f:
                    parts = line.strip().split(",")
                    print(parts[0], "worked", parts[1])
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            parts = "Noodle,3".split(",")
            print(parts[1] + parts[1])
          `,
          options: ['33', '6', 'Error'],
          answer: 0,
          explain: 'Everything read from a file is **text**. `"3" + "3"` joins strings to make `"33"`. To do maths, convert with `int()` or `float()`.',
        },
        {
          type: 'fix',
          q: 'This should add up the hours and print `Total: 14`, but it crashes. Fix it.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          starter: c`
            total = 0
            with open("hours.csv") as f:
                f.readline()
                for line in f:
                    parts = line.strip().split(",")
                    total += parts[1]
            print("Total:", total)
          `,
          solution: c`
            total = 0
            with open("hours.csv") as f:
                f.readline()
                for line in f:
                    parts = line.strip().split(",")
                    total += int(parts[1])
            print("Total:", total)
          `,
          check: {
            output: 'Total: 14',
            py: c`assert ns.get('total') == 14, "total should be the number 14."`,
          },
          hints: [
            'parts[1] is the text "8", not the number 8.',
            'You can\'t add text to a number. Convert it first.',
            'total += int(parts[1])',
          ],
          explain: 'Text in, numbers out: always convert with `int()` or `float()` before doing maths on file data.',
        },
        {
          type: 'order',
          q: 'Put these in order to print just the names from `staff.csv`, skipping the header.',
          files: { 'staff.csv': 'name,role\nSam,chef\nAli,waiter\n' },
          lines: ['with open("staff.csv") as f:', '    f.readline()', '    for line in f:', '        parts = line.strip().split(",")', '        print(parts[0])'],
          explain: 'Skip the header once, then split every remaining line and print the first column.',
        },
        {
          type: 'code',
          q: '`prices.csv` has a header row, then an item and a price on each line. Add up the prices into a variable called `total`, then print it.',
          files: { 'prices.csv': 'item,price\ntea,4.5\ncake,6.0\npie,5.5\n' },
          solution: c`
            total = 0
            with open("prices.csv") as f:
                f.readline()
                for line in f:
                    parts = line.strip().split(",")
                    total += float(parts[1])
            print(total)
          `,
          check: {
            output: '16.0',
            contains: ['split(', 'float('],
            py: c`assert ns.get('total') == 16.0, "total should be 16.0."`,
          },
          hints: [
            'Skip the header with f.readline(), then loop over the other lines.',
            'Prices have decimals, so convert with float().',
            'parts = line.strip().split(",")\ntotal += float(parts[1])',
          ],
          explain: 'Skip the header, split, convert, add. That pattern handles most spreadsheet exports you\'ll ever see.',
        },
      ],
      cheat: {
        text: '`.split(",")` cuts a line into a list. Skip the header with `f.readline()`. File data is text: use `int()` or `float()` for maths.',
        files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
        code: c`
          total = 0
          with open("hours.csv") as f:
              f.readline()  # skip the header
              for line in f:
                  parts = line.strip().split(",")
                  total += int(parts[1])
          print(total)
        `,
      },
    },

    // ───────────────────────────── Lesson 6 ─────────────────────────────
    {
      id: 'w8l6',
      title: 'The csv module',
      emoji: '🧰',
      steps: [
        {
          type: 'learn',
          title: 'import csv',
          text: 'Python comes with ready-made toolkits called **modules**. `import csv` loads the CSV toolkit.\n\n`csv.reader(f)` does the splitting for you: each row comes out as a list, with no `\\n` to strip. It even copes with commas inside quotes, like `"Smith, Jo"`.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          code: c`
            import csv

            with open("hours.csv") as f:
                for row in csv.reader(f):
                    print(row)
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'pets.csv': 'Noodle,cat\nRex,dog\n' },
          code: c`
            import csv

            with open("pets.csv") as f:
                for row in csv.reader(f):
                    print(row[1])
          `,
          options: ['cat\ndog', 'Noodle\nRex', "['Noodle', 'cat']\n['Rex', 'dog']"],
          answer: 0,
          explain: 'Each row is a list, so `row[1]` is the second column.',
        },
        {
          type: 'learn',
          title: 'Rows as dictionaries',
          text: '`csv.DictReader(f)` is even friendlier. It reads the header row for you and turns every other row into a **dictionary**, using the column names as keys.\n\nNo more remembering that hours is `row[1]`: just write `row["hours"]`.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          code: c`
            import csv

            with open("hours.csv") as f:
                for row in csv.DictReader(f):
                    print(row["name"], "worked", row["hours"])
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'staff.csv': 'name,hours\nSam,8\n' },
          code: c`
            import csv

            with open("staff.csv") as f:
                for row in csv.DictReader(f):
                    print(row)
          `,
          options: ["{'name': 'Sam', 'hours': '8'}", "{'name': 'Sam', 'hours': 8}", "['Sam', '8']"],
          answer: 0,
          explain: 'Each row is a dictionary keyed by the header. The values are still **text**, so `\'8\'` has quotes.',
        },
        {
          type: 'fix',
          q: 'This should print each name in `team.csv`, but Python says it doesn\'t know what `csv` is. Fix it.',
          files: { 'team.csv': 'name,role\nSam,chef\nAli,waiter\n' },
          starter: c`
            with open("team.csv") as f:
                for row in csv.DictReader(f):
                    print(row["name"])
          `,
          solution: c`
            import csv

            with open("team.csv") as f:
                for row in csv.DictReader(f):
                    print(row["name"])
          `,
          check: { output: 'Sam\nAli', contains: ['import csv'] },
          hints: [
            'A module has to be loaded before you can use it.',
            'Add one line at the very top.',
            'import csv',
          ],
          explain: 'Modules are loaded with `import`, usually right at the top of your code.',
        },
        {
          type: 'order',
          q: 'Put these in order to add up the `hours` column with `DictReader`.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          lines: ['import csv', 'total = 0', 'with open("hours.csv") as f:', '    for row in csv.DictReader(f):', '        total += int(row["hours"])', 'print(total)'],
          explain: 'Import first, start the total at 0, add each row (converted to a number), then print after the loop.',
        },
        {
          type: 'pet',
          q: '`paints.csv` lists rooms and colours. Use `csv.DictReader` to have your pet paint each `colour`, in order.',
          files: { 'paints.csv': 'room,colour\nkitchen,yellow\nbedroom,blue\nhall,green\n' },
          starter: c`
            import csv

          `,
          solution: c`
            import csv

            with open("paints.csv") as f:
                for row in csv.DictReader(f):
                    pet.paint(row["colour"])
          `,
          check: {
            contains: ['DictReader'],
            py: c`assert [a.get('colour') for a in actions if a['a'] == 'paint'] == ['yellow', 'blue', 'green'], "Paint yellow, blue, then green: one per row."`,
          },
          hints: [
            'Open paints.csv with with, then loop: for row in csv.DictReader(f):',
            'Each row is a dictionary. The colour is row["colour"].',
            'Inside the loop: pet.paint(row["colour"])',
          ],
          explain: 'Spreadsheet in, painting out! DictReader keeps your code easy to read.',
        },
      ],
      cheat: {
        text: '`import csv` loads the CSV toolkit. `csv.DictReader(f)` gives each row as a dictionary keyed by the header. Values are text.',
        files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
        code: c`
          import csv

          with open("hours.csv") as f:
              for row in csv.DictReader(f):
                  print(row["name"], int(row["hours"]))
        `,
      },
    },

    // ───────────────────────────── Lesson 7 ─────────────────────────────
    {
      id: 'w8l7',
      title: 'Writing a report',
      emoji: '📊',
      steps: [
        {
          type: 'learn',
          title: 'Read, work out, write',
          text: 'Most office scripts follow three steps:\n\n**1. Read** data from a file.\n\n**2. Work out** totals or counts.\n\n**3. Write** the answer to a new file, so someone else can open it.\n\nf-strings make the report lines neat.',
          files: { 'hours.csv': 'name,hours\nSam,8\nAli,6\n' },
          code: c`
            import csv

            total = 0
            with open("hours.csv") as f:
                for row in csv.DictReader(f):
                    total += int(row["hours"])

            with open("report.txt", "w") as f:
                f.write(f"Total hours: {total}\n")
            print("Report saved!")
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'sales.txt': '5\n7\n3\n' },
          code: c`
            total = 0
            with open("sales.txt") as f:
                for line in f:
                    total += int(line)
            with open("report.txt", "w") as f:
                f.write(f"Sold: {total}\n")
            with open("report.txt") as f:
                print(f.read())
          `,
          options: ['Sold: 15', 'Sold: 573', 'Sold: {total}'],
          answer: 0,
          explain: '`int()` turns each line into a number (it ignores the newline), so the total is 5 + 7 + 3 = 15.',
        },
        {
          type: 'pet',
          q: 'Your pet is the factory announcer! Have it `say` each name in `guests.txt`, then `fly()` once at the end.',
          files: { 'guests.txt': 'Sam\nAli\nJo\n' },
          starter: c`
            with open("guests.txt") as f:
                for line in f:
          `,
          solution: c`
            with open("guests.txt") as f:
                for line in f:
                    pet.say(line.strip())
            pet.fly()
          `,
          check: {
            contains: ['open('],
            py: c`
              assert acts == ['say', 'say', 'say', 'fly'], "Say each of the 3 names, then fly once (outside the loop)."
              assert [a['text'] for a in actions[:3]] == ['Sam', 'Ali', 'Jo'], "Say each name exactly. Did you .strip() the line?"
            `,
          },
          hints: [
            'Inside the loop, pet.say(...) with the stripped line.',
            'pet.fly() goes after the loop, not indented, so it only happens once.',
            '        pet.say(line.strip())\npet.fly()',
          ],
          explain: 'Indentation decides what repeats. The names repeat; the fly happens once.',
        },
        {
          type: 'order',
          q: 'Put these in order to write a two-line report to `report.txt`.',
          lines: ['total = 42', 'count = 6', 'with open("report.txt", "w") as f:', '    f.write(f"Total: {total}\\n")', '    f.write(f"Orders: {count}\\n")'],
          explain: 'Work out the numbers first, then write both lines inside the `with` block.',
        },
        {
          type: 'code',
          q: '`expenses.csv` lists what you spent. Add up the `cost` column, then write `Total spent: 30` (with the real total) to `report.txt`.',
          files: { 'expenses.csv': 'item,cost\nlunch,12\ntaxi,15\ncoffee,3\n' },
          starter: c`
            import csv

            total = 0
          `,
          solution: c`
            import csv

            total = 0
            with open("expenses.csv") as f:
                for row in csv.DictReader(f):
                    total += int(row["cost"])
            with open("report.txt", "w") as f:
                f.write(f"Total spent: {total}\n")
          `,
          check: {
            contains: ['open('],
            py: c`
              assert ns.get('total') == 30, "total should be 30. Did you convert each cost with int()?"
              text = read_file('report.txt')
              assert text is not None, "Write your answer to a file called report.txt."
              assert text.strip() == 'Total spent: 30', "report.txt should say: Total spent: 30"
            `,
          },
          hints: [
            'Loop over csv.DictReader(f) and add int(row["cost"]) to total.',
            'Then open report.txt in "w" mode.',
            'with open("report.txt", "w") as f:\n    f.write(f"Total spent: {total}\\n")',
          ],
          explain: 'Data in, report out. You just automated a tiny bit of bookkeeping!',
        },
        {
          type: 'pet',
          q: 'Your pet packs orders. The starter reads `orders.txt` into a list called `items` (`.split()` with empty brackets splits on newlines and spaces). For each item, use `pet.fetch()` (it **returns** the item) and write what it returns into `packed.txt`, one per line.',
          files: { 'orders.txt': 'ball\nbone\nhat\n' },
          starter: c`
            with open("orders.txt") as f:
                items = f.read().split()
          `,
          solution: c`
            with open("orders.txt") as f:
                items = f.read().split()
            with open("packed.txt", "w") as f:
                for item in items:
                    f.write(pet.fetch(item) + "\n")
          `,
          check: {
            contains: ['fetch('],
            py: c`
              assert [a.get('item') for a in actions if a['a'] == 'fetch'] == ['ball', 'bone', 'hat'], "Fetch ball, bone and hat, in order."
              assert read_file('packed.txt') == 'ball\nbone\nhat\n', "packed.txt should list ball, bone and hat, one per line."
            `,
          },
          hints: [
            'items is already a clean list: no stripping needed.',
            'Open packed.txt in "w" mode, then loop over items.',
            'for item in items:\n    f.write(pet.fetch(item) + "\\n")',
          ],
          explain: 'Read a list, act on each item, record what happened. That\'s a real packing workflow!',
        },
      ],
      cheat: {
        text: 'Read the data, work out the answer, then write it to a new file with an f-string.',
        files: { 'expenses.csv': 'item,cost\nlunch,12\ntaxi,15\n' },
        code: c`
          import csv

          total = 0
          with open("expenses.csv") as f:
              for row in csv.DictReader(f):
                  total += int(row["cost"])
          with open("report.txt", "w") as f:
              f.write(f"Total spent: {total}\n")
        `,
      },
    },

    // ───────────────────────────── Lesson 8 ─────────────────────────────
    {
      id: 'w8l8',
      title: 'Factory challenge',
      emoji: '🏆',
      steps: [
        {
          type: 'learn',
          title: 'The whole toolkit',
          text: 'Time to run the factory! Quick recap:\n\n`open(name)` reads, `"w"` writes (and wipes), `"a"` appends.\n\n`with` closes the file for you.\n\n`.strip()` removes the hidden `\\n`. `.split(",")` cuts a line up.\n\n`csv.DictReader` turns rows into dictionaries. Convert text with `int()` or `float()`.',
          files: { 'timesheet.csv': 'name,hours\nSam,4\nAli,6\nSam,5\n' },
          code: c`
            import csv

            with open("timesheet.csv") as f:
                for row in csv.DictReader(f):
                    print(row["name"], row["hours"])
          `,
          run: true,
        },
        {
          type: 'predict',
          files: { 'log.txt': 'start\n' },
          code: c`
            with open("log.txt", "a") as f:
                f.write("middle\n")
            with open("log.txt", "w") as f:
                f.write("end\n")
            with open("log.txt") as f:
                print(f.read())
          `,
          options: ['end', 'start\nmiddle\nend', 'start\nend'],
          answer: 0,
          explain: 'The append added `middle`, but then `"w"` wiped everything and wrote `end`.',
        },
        {
          type: 'fix',
          q: 'This should count how many orders are `paid` (it should print `2`), but it prints `0`. Fix it.',
          files: { 'orders.txt': 'paid\nunpaid\npaid\n' },
          starter: c`
            paid = 0
            with open("orders.txt") as f:
                for line in f:
                    if line == "paid":
                        paid += 1
            print(paid)
          `,
          solution: c`
            paid = 0
            with open("orders.txt") as f:
                for line in f:
                    if line.strip() == "paid":
                        paid += 1
            print(paid)
          `,
          check: {
            output: '2',
            py: c`assert ns.get('paid') == 2, "paid should end up as 2."`,
          },
          hints: [
            'Each line is really "paid\\n", which is not the same as "paid".',
            'Remove the hidden newline before comparing.',
            'if line.strip() == "paid":',
          ],
          explain: 'A sneaky one! The hidden `\\n` stops the comparison from ever being true.',
        },
        {
          type: 'order',
          q: 'Put these in order to total each person\'s hours in a dictionary.',
          files: { 'timesheet.csv': 'name,hours\nSam,4\nAli,6\nSam,5\n' },
          lines: ['import csv', 'totals = {}', 'with open("timesheet.csv") as f:', '    for row in csv.DictReader(f):', '        name = row["name"]', '        totals[name] = totals.get(name, 0) + int(row["hours"])'],
          explain: '`.get(name, 0)` starts each person at 0 the first time you see them, just like counting in Dictionary Docks.',
        },
        {
          type: 'code',
          q: '**Boss task!** Read `timesheet.csv`, total each person\'s hours in a dictionary called `totals`, then write `summary.txt` with one line per person, like `Sam: 9`.',
          files: { 'timesheet.csv': 'name,hours\nSam,4\nAli,6\nSam,5\nJo,3\n' },
          starter: c`
            import csv

            totals = {}
          `,
          solution: c`
            import csv

            totals = {}
            with open("timesheet.csv") as f:
                for row in csv.DictReader(f):
                    name = row["name"]
                    totals[name] = totals.get(name, 0) + int(row["hours"])
            with open("summary.txt", "w") as f:
                for name, hours in totals.items():
                    f.write(f"{name}: {hours}\n")
          `,
          check: {
            contains: ['open('],
            py: c`
              assert ns.get('totals') == {'Sam': 9, 'Ali': 6, 'Jo': 3}, "totals should be {'Sam': 9, 'Ali': 6, 'Jo': 3}. Did you use int()?"
              text = read_file('summary.txt')
              assert text is not None, "Write the results to a file called summary.txt."
              assert sorted(text.strip().split('\n')) == ['Ali: 6', 'Jo: 3', 'Sam: 9'], "summary.txt needs one line per person, like Sam: 9"
            `,
          },
          hints: [
            'Fill totals with totals[name] = totals.get(name, 0) + int(row["hours"])',
            'Then open summary.txt in "w" mode and loop over totals.items().',
            'for name, hours in totals.items():\n    f.write(f"{name}: {hours}\\n")',
          ],
          explain: 'You turned a messy timesheet into a tidy summary file. That\'s a real payroll job, done in 10 lines!',
        },
        {
          type: 'pet',
          q: 'Celebration time! For each line in `winners.txt`, have your pet `sing` the name. Then append `Party done` to `log.txt`.',
          files: { 'winners.txt': 'Sam\nAli\n', 'log.txt': 'Factory opened\n' },
          starter: c`
            with open("winners.txt") as f:
                for line in f:
                    pet.sing(line)
          `,
          solution: c`
            with open("winners.txt") as f:
                for line in f:
                    pet.sing(line.strip())
            with open("log.txt", "a") as f:
                f.write("Party done\n")
          `,
          check: {
            py: c`
              assert [a.get('text') for a in actions if a['a'] == 'sing'] == ['Sam', 'Ali'], "Sing each name exactly. Strip the newline!"
              assert read_file('log.txt') == 'Factory opened\nParty done\n', "log.txt should keep 'Factory opened' and add 'Party done' underneath."
            `,
          },
          hints: [
            'The names have a hidden newline: strip it before singing.',
            'Then open log.txt in "a" mode so the first line stays.',
            'with open("log.txt", "a") as f:\n    f.write("Party done\\n")',
          ],
          explain: 'Read, strip, act, log. The File Factory is officially yours!',
        },
      ],
      cheat: {
        text: 'Read a CSV into a dictionary of totals, then write one line per key to a new file.',
        files: { 'timesheet.csv': 'name,hours\nSam,4\nAli,6\nSam,5\n' },
        code: c`
          import csv

          totals = {}
          with open("timesheet.csv") as f:
              for row in csv.DictReader(f):
                  name = row["name"]
                  totals[name] = totals.get(name, 0) + int(row["hours"])
          with open("summary.txt", "w") as f:
              for name, hours in totals.items():
                  f.write(f"{name}: {hours}\n")
        `,
      },
    },
  ],
};
