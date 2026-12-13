import { c } from './util.js';

// Helper for checks: runs the learner's code again with different inputs or
// pet stats, so a hard-coded answer can't pass.
// again('15') -> (lines, acts); again(energy=9) -> fresh pet with those stats.
const AGAIN = c`
  import io, contextlib
  def again(*vals, **stats):
      feed = [str(v) for v in vals]
      buf = io.StringIO()
      acts2 = []
      def fake(prompt=''):
          buf.write(str(prompt))
          v = feed.pop(0)
          buf.write(v + '\n')
          return v
      p2 = type(pet)('Pet', acts2, **stats)
      with contextlib.redirect_stdout(buf):
          exec(code, {'input': fake, 'pet': p2})
      out = buf.getvalue().strip()
      return out.split('\n'), [a['a'] for a in acts2]
`;
const chk = body => AGAIN + '\n' + body;

export default {
  id: 'w4',
  title: 'Decision Desert',
  emoji: '🌵',
  color: '#eab308',
  blurb: 'Teach your code to make choices and do different things.',
  lessons: [
    {
      id: 'w4l1',
      title: 'True or False',
      emoji: '⚖️',
      cheat: {
        text: 'Comparisons answer `True` or `False`. Use `==` to compare (one `=` stores a value).',
        code: c`
          hours = 42
          print(hours > 38)   # True
          print(hours == 40)  # False
          print(hours != 40)  # True (not equal)
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Yes or no answers',
          text: 'Python has two special values: `True` and `False` (capital letters, no quotes). They are called **booleans**.\n\nAsk Python a question with a **comparison**, like "is 5 bigger than 3?", and it answers with a boolean.',
          code: c`
            print(5 > 3)
            print(2 > 10)
          `,
          run: true,
        },
        {
          type: 'learn',
          title: 'The comparison symbols',
          text: '`==` equal to\n\n`!=` not equal to\n\n`<` less than, `>` greater than\n\n`<=` less than or equal, `>=` greater than or equal\n\n**Careful:** one `=` *stores* a value in a variable. Two `==` *asks* "are these equal?"',
          code: c`
            tasks = 10
            print(tasks == 10)
            print(tasks != 10)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            age = 17
            print(age >= 18)
          `,
          options: ['False', 'True', '17'],
          answer: 0,
          explain: '17 is not 18 or more, so the answer is False.',
        },
        {
          type: 'mcq',
          q: 'Which line **asks** whether `score` is 100?',
          options: ['score == 100', 'score = 100', 'score =! 100'],
          answer: 0,
          explain: '`==` asks a question. A single `=` would put 100 into score instead.',
        },
        {
          type: 'code',
          q: 'A full-time week is 38 hours. `hours` is already set. Print whether `hours` is **greater than** 38 (let Python work it out).',
          starter: 'hours = 42\n',
          solution: c`
            hours = 42
            print(hours > 38)
          `,
          check: { output: 'True', contains: ['hours', '>'], notContains: ['True'] },
          hints: ['Put a comparison inside print().', 'Greater than is the > symbol.', 'print(hours > 38)'],
          explain: 'Python compared the numbers and answered True. Your code can now ask questions!',
        },
        {
          type: 'fix',
          q: 'This should print `True` because the name is Sam. Fix the comparison.',
          starter: c`
            name = "Sam"
            print(name = "Sam")
          `,
          solution: c`
            name = "Sam"
            print(name == "Sam")
          `,
          check: { output: 'True', contains: ['=='] },
          hints: ['One = stores a value. What do you use to compare?', 'Change the = inside print() to ==.', 'print(name == "Sam")'],
          explain: 'Mixing up `=` and `==` is one of the most common bugs, even for pros. Store with `=`, compare with `==`.',
        },
      ],
    },
    {
      id: 'w4l2',
      title: 'if',
      emoji: '🚦',
      cheat: {
        text: '`if` runs the indented lines only when its condition is True. End the line with `:` and indent 4 spaces.',
        code: c`
          temp = 30
          if temp > 25:
              print("Hot day! Drink water.")
          print("Weather check done")  # always runs
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Only if it\'s true',
          text: 'An `if` runs some code **only when** a condition is True.\n\nThree parts: the word `if`, a condition, then a **colon** `:`.\n\nThe lines underneath that belong to the if are pushed in by **4 spaces**. The last line here is not pushed in, so it always runs.',
          code: c`
            temp = 30
            if temp > 25:
                print("Hot day! Drink water.")
            print("Weather check done")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            temp = 18
            if temp > 25:
                print("Hot day!")
            print("Done")
          `,
          options: ['Done', 'Hot day!\nDone', 'Hot day!'],
          answer: 0,
          explain: '18 is not more than 25, so the indented line is skipped. "Done" is not indented, so it always runs.',
        },
        {
          type: 'learn',
          title: 'Spaces matter',
          text: 'Python uses the spaces at the start of a line to see what is **inside** the if. Forget them and you get an `IndentationError`.\n\nTip: the ⇥ key adds 4 spaces for you.',
          code: c`
            if 5 > 3:
            print("Yes!")
          `,
          run: true,
          expectError: true,
        },
        {
          type: 'mcq',
          q: 'Which first line of an if is written correctly?',
          options: ['if tasks > 5:', 'if tasks > 5', 'if: tasks > 5'],
          answer: 0,
          explain: 'The condition comes after `if`, and the line ends with a colon.',
        },
        {
          type: 'fix',
          q: 'This should print `Busy day` because there are more than 10 tasks. Fix the bug.',
          starter: c`
            tasks = 12
            if tasks > 10
                print("Busy day")
          `,
          solution: c`
            tasks = 12
            if tasks > 10:
                print("Busy day")
          `,
          check: { output: 'Busy day', contains: ['if ', ':'] },
          hints: ['Look at the end of the if line.', 'Every if line ends with a colon.', 'if tasks > 10:'],
          explain: 'A missing colon is a SyntaxError. The colon says "the code for this if starts now".',
        },
        {
          type: 'fix',
          q: 'This should print `Inbox full!` when there are 50 or more emails. Fix the spacing.',
          starter: c`
            emails = 64
            if emails >= 50:
            print("Inbox full!")
          `,
          solution: c`
            emails = 64
            if emails >= 50:
                print("Inbox full!")
          `,
          check: { output: 'Inbox full!', contains: ['if ', '\n    print'] },
          hints: ['The print belongs inside the if.', 'Put 4 spaces at the start of the print line.'],
          explain: 'Indented lines belong to the if. That\'s how Python knows what to skip.',
        },
        {
          type: 'code',
          q: 'The first line asks for an age. Add an if so it prints `Adult` only when the age is 18 or more.',
          starter: 'age = int(input("Age? "))\n',
          inputs: ['20'],
          solution: c`
            age = int(input("Age? "))
            if age >= 18:
                print("Adult")
          `,
          check: { contains: ['if '], py: chk(c`
            assert lines[-1] == 'Adult', 'With age 20 it should print Adult.'
            assert again('15')[0][-1] != 'Adult', 'With age 15 it should NOT print Adult. Did you use an if?'
            assert again('18')[0][-1] == 'Adult', 'Exactly 18 counts as an adult too. Try >=.'
          `) },
          hints: ['Start a new line with: if age >= 18:', 'On the next line, 4 spaces then print("Adult")', 'if age >= 18:\n    print("Adult")'],
          explain: 'Your code now decides for itself. We tested it with ages 20, 15 and 18!',
        },
      ],
    },
    {
      id: 'w4l3',
      title: 'else',
      emoji: '🔀',
      cheat: {
        text: '`else:` runs when the `if` condition is False, so exactly one of the two paths runs.',
        code: c`
          number = 7
          if number % 2 == 0:
              print("Even")
          else:
              print("Odd")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Two paths',
          text: '`else:` means "otherwise". If the condition is True, the if part runs. If it\'s False, the else part runs. **Exactly one** of them always runs.\n\n`else` has no condition of its own, just a colon, and it lines up with its `if`.',
          code: c`
            balance = 20
            if balance >= 50:
                print("Buy the shoes")
            else:
                print("Save a bit more")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            items = 3
            if items > 5:
                print("Big order")
            else:
                print("Small order")
          `,
          options: ['Small order', 'Big order', 'Big order\nSmall order'],
          answer: 0,
          explain: '3 is not more than 5, so Python skips the if part and runs the else part.',
        },
        {
          type: 'mcq',
          q: 'Which else line is correct?',
          options: ['else:', 'else score < 50:', 'else'],
          answer: 0,
          explain: '`else` catches everything the if didn\'t, so it never needs a condition. Just `else:`.',
        },
        {
          type: 'order',
          q: 'Put these in order so a score of 72 prints `Pass`.',
          lines: ['score = 72', 'if score >= 50:', '    print("Pass")', 'else:', '    print("Try again")'],
          explain: 'Set the variable first, then the if with its indented line, then else with its own indented line.',
        },
        {
          type: 'fix',
          q: 'This should print `Normal week` for 30 hours, and `Overtime` above 38. Fix the bug.',
          starter: c`
            hours = int(input("Hours? "))
            if hours > 38:
                print("Overtime")
            else
                print("Normal week")
          `,
          inputs: ['30'],
          solution: c`
            hours = int(input("Hours? "))
            if hours > 38:
                print("Overtime")
            else:
                print("Normal week")
          `,
          check: { contains: ['else:'], py: chk(c`
            assert lines[-1] == 'Normal week', 'With 30 hours it should print Normal week.'
            assert again('45')[0][-1] == 'Overtime', 'With 45 hours it should print Overtime.'
          `) },
          hints: ['else needs something at the end, just like if.', 'else:'],
          explain: 'if, elif and else lines all end with a colon.',
        },
        {
          type: 'code',
          q: 'Print `Even` if the number is even, otherwise `Odd`. Hint: `number % 2` is the remainder after dividing by 2.',
          starter: 'number = int(input("Number? "))\n',
          inputs: ['7'],
          solution: c`
            number = int(input("Number? "))
            if number % 2 == 0:
                print("Even")
            else:
                print("Odd")
          `,
          check: { contains: ['if ', 'else'], py: chk(c`
            assert lines[-1] == 'Odd', '7 should print Odd.'
            assert again('4')[0][-1] == 'Even', '4 should print Even.'
          `) },
          hints: ['An even number has a remainder of 0 when divided by 2.', 'if number % 2 == 0:', 'if number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")'],
          explain: 'We tried 7 and 4, and your code got both right. That `% 2 == 0` trick is used everywhere.',
        },
        {
          type: 'pet',
          q: 'If your pet\'s energy is more than 5, make it `jump()`. Otherwise make it say `"Too sleepy"`.',
          petStats: { energy: 3 },
          solution: c`
            if pet.energy > 5:
                pet.jump()
            else:
                pet.say("Too sleepy")
          `,
          check: { contains: ['if ', 'else'], py: chk(c`
            assert acts == ['say'], 'Your pet has 3 energy, so it should only say something.'
            assert actions[0]['text'] == 'Too sleepy', 'Say exactly "Too sleepy"'
            assert again(energy=9)[1] == ['jump'], 'With 9 energy your pet should jump.'
          `) },
          hints: ['Start with: if pet.energy > 5:', 'Indented under it: pet.jump(). Then else: on its own line.', 'if pet.energy > 5:\n    pet.jump()\nelse:\n    pet.say("Too sleepy")'],
          explain: 'Your pet was low on energy, so it took the else path. With more energy it would jump.',
        },
      ],
    },
    {
      id: 'w4l4',
      title: 'elif',
      emoji: '🪜',
      cheat: {
        text: '`elif` adds more conditions. Python runs the first True one and skips the rest.',
        code: c`
          temp = 22
          if temp > 30:
              print("Hot")
          elif temp > 15:
              print("Warm")
          else:
              print("Cold")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'More than two paths',
          text: '`elif` is short for "else if". It adds another condition to check.\n\nPython checks from the top and runs the **first** one that is True, then skips the rest. `else` at the end catches anything left over.',
          code: c`
            mark = 74
            if mark >= 85:
                print("Distinction")
            elif mark >= 65:
                print("Credit")
            elif mark >= 50:
                print("Pass")
            else:
                print("Not yet")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            temp = 22
            if temp > 30:
                print("Hot")
            elif temp > 15:
                print("Warm")
            else:
                print("Cold")
          `,
          options: ['Warm', 'Hot', 'Cold', 'Warm\nCold'],
          answer: 0,
          explain: '22 is not over 30, but it is over 15, so "Warm" prints and the rest is skipped.',
        },
        {
          type: 'predict',
          code: c`
            score = 90
            if score >= 50:
                print("Pass")
            elif score >= 85:
                print("Distinction")
          `,
          options: ['Pass', 'Distinction', 'Pass\nDistinction'],
          answer: 0,
          explain: 'Order matters! 90 >= 50 is True, so "Pass" runs first and the elif is never checked. Put the hardest condition first.',
        },
        {
          type: 'order',
          q: 'Sales bonus tiers: put the biggest tier first so sales of 12000 print `Gold bonus`.',
          lines: ['sales = 12000', 'if sales >= 10000:', '    print("Gold bonus")', 'elif sales >= 5000:', '    print("Silver bonus")'],
          explain: 'Biggest tier first: 12000 matches the first condition and gets Gold. If the 5000 check came first, everyone would get Silver.',
        },
        {
          type: 'fix',
          q: 'This should print `Medium` for 3 kg parcels. Python doesn\'t understand `else if`. Fix it.',
          starter: c`
            weight = 3
            if weight > 5:
                print("Large")
            else if weight > 1:
                print("Medium")
            else:
                print("Small")
          `,
          solution: c`
            weight = 3
            if weight > 5:
                print("Large")
            elif weight > 1:
                print("Medium")
            else:
                print("Small")
          `,
          check: { output: 'Medium', contains: ['elif '] },
          hints: ['Python squashes "else if" into one short word.', 'Change else if to elif.'],
          explain: 'Other languages use `else if`, but Python uses `elif`.',
        },
        {
          type: 'code',
          q: 'Print `Hot` if the temperature is over 30, `Warm` if it\'s over 15, otherwise `Cold`.',
          starter: 'temp = int(input("Temp? "))\n',
          inputs: ['20'],
          solution: c`
            temp = int(input("Temp? "))
            if temp > 30:
                print("Hot")
            elif temp > 15:
                print("Warm")
            else:
                print("Cold")
          `,
          check: { contains: ['if ', 'elif '], py: chk(c`
            assert lines[-1] == 'Warm', '20 should print Warm.'
            assert again('35')[0][-1] == 'Hot', '35 should print Hot. Is the hottest check first?'
            assert again('5')[0][-1] == 'Cold', '5 should print Cold.'
          `) },
          hints: ['Three paths: if, elif, else.', 'Check the hottest first: if temp > 30:', 'if temp > 30:\n    print("Hot")\nelif temp > 15:\n    print("Warm")\nelse:\n    print("Cold")'],
          explain: 'We tested 20, 35 and 5. All three paths work!',
        },
      ],
    },
    {
      id: 'w4l5',
      title: 'and, or, not',
      emoji: '🧩',
      cheat: {
        text: '`and` needs both sides True, `or` needs at least one, and `not` flips True and False.',
        code: c`
          weekday = True
          hour = 8
          if weekday and hour < 9:
              print("Alarm!")
          print(not weekday)  # False
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Combining conditions',
          text: '`and`: True only if **both** sides are True.\n\n`or`: True if **at least one** side is True.\n\n`not`: flips True to False and False to True.',
          code: c`
            hour = 8
            weekday = True
            if weekday and hour < 9:
                print("Set the alarm")
            print(not weekday)
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print(5 > 3 and 2 > 4)`,
          options: ['False', 'True', 'Error'],
          answer: 0,
          explain: '5 > 3 is True but 2 > 4 is False. `and` needs both, so the answer is False.',
        },
        {
          type: 'predict',
          code: c`
            day = "Sat"
            if day == "Sat" or day == "Sun":
                print("Weekend")
            else:
                print("Workday")
          `,
          options: ['Weekend', 'Workday', 'Weekend\nWorkday'],
          answer: 0,
          explain: 'The first side is True, and `or` only needs one, so "Weekend" prints.',
        },
        {
          type: 'predict',
          code: c`
            done = False
            if not done:
                print("Keep going")
          `,
          options: ['Keep going', 'Nothing prints', 'False'],
          answer: 0,
          explain: '`not False` is True, so the indented line runs.',
        },
        {
          type: 'fix',
          q: 'This should print `Working age` for ages 18 to 65. Python needs the full comparison on **both** sides of `and`.',
          starter: c`
            age = 30
            if age >= 18 and <= 65:
                print("Working age")
          `,
          solution: c`
            age = 30
            if age >= 18 and age <= 65:
                print("Working age")
          `,
          check: { output: 'Working age', contains: [' and '] },
          hints: ['After `and`, Python doesn\'t remember you were talking about age.', 'Write age again: age <= 65'],
          explain: 'Each side of `and` must be a full comparison on its own.',
        },
        {
          type: 'code',
          q: 'Print `Alarm!` if it\'s a weekday **and** the hour is before 9. Otherwise print `Sleep in`.',
          starter: 'weekday = True\nhour = int(input("Hour? "))\n',
          inputs: ['7'],
          solution: c`
            weekday = True
            hour = int(input("Hour? "))
            if weekday and hour < 9:
                print("Alarm!")
            else:
                print("Sleep in")
          `,
          check: { contains: ['if ', ' and '], py: chk(c`
            assert lines[-1] == 'Alarm!', 'At 7 on a weekday it should print Alarm!'
            assert again('10')[0][-1] == 'Sleep in', 'At 10 it should print Sleep in.'
          `) },
          hints: ['Join the two conditions with and.', 'if weekday and hour < 9:', 'if weekday and hour < 9:\n    print("Alarm!")\nelse:\n    print("Sleep in")'],
          explain: 'Both things had to be True for the alarm. That\'s exactly what `and` is for.',
        },
      ],
    },
    {
      id: 'w4l6',
      title: 'Comparing text',
      emoji: '🔤',
      cheat: {
        text: 'Text must match exactly, capitals included, so use `.lower()` first. `in` checks if text appears inside other text.',
        code: c`
          reply = "Yes"
          print(reply.lower() == "yes")  # True
          subject = "URGENT: Server down"
          print("urgent" in subject.lower())  # True
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Text must match exactly',
          text: '`==` works on strings too, but every letter must match, **including capitals**. So "yes" and "Yes" are different.\n\nPeople type in all sorts of ways, so change their answer with `.lower()` first, then compare to lowercase text.',
          code: c`
            answer = "Yes"
            print(answer == "yes")
            print(answer.lower() == "yes")
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`
            reply = "YES"
            print(reply.lower() == "yes")
          `,
          options: ['True', 'False', 'yes'],
          answer: 0,
          explain: '"YES".lower() is "yes", which matches exactly.',
        },
        {
          type: 'learn',
          title: 'Does it contain...?',
          text: 'The `in` operator asks "is this text found inside that text?" Perfect for sorting emails.\n\nIt\'s case-sensitive too, so use `.lower()` first.',
          code: c`
            subject = "URGENT: Server down"
            print("urgent" in subject)
            print("urgent" in subject.lower())
          `,
          run: true,
        },
        {
          type: 'predict',
          code: c`print("cat" in "Category")`,
          options: ['False', 'True', 'Error'],
          answer: 0,
          explain: '"Category" starts with a capital C, so lowercase "cat" isn\'t inside it.',
        },
        {
          type: 'code',
          q: 'Print `OK, continuing` if the reply is yes (in **any** capitals), otherwise `Stopping`.',
          starter: 'reply = input("Continue? ")\n',
          inputs: ['Yes'],
          solution: c`
            reply = input("Continue? ")
            if reply.lower() == "yes":
                print("OK, continuing")
            else:
                print("Stopping")
          `,
          check: { contains: ['if ', '.lower()'], py: chk(c`
            assert lines[-1] == 'OK, continuing', '"Yes" should print OK, continuing.'
            assert again('YES')[0][-1] == 'OK, continuing', '"YES" should work too. Did you use .lower()?'
            assert again('no')[0][-1] == 'Stopping', '"no" should print Stopping.'
          `) },
          hints: ['Lowercase the reply before comparing.', 'if reply.lower() == "yes":', 'if reply.lower() == "yes":\n    print("OK, continuing")\nelse:\n    print("Stopping")'],
          explain: 'Yes, YES and yes all work now. Your code is friendly to sloppy typists!',
        },
        {
          type: 'code',
          q: 'Email sorter: print `Flag it!` if the subject contains "urgent" (any capitals), otherwise `Later`.',
          starter: 'subject = input("Subject? ")\n',
          inputs: ['URGENT: invoice due'],
          solution: c`
            subject = input("Subject? ")
            if "urgent" in subject.lower():
                print("Flag it!")
            else:
                print("Later")
          `,
          check: { contains: ['if ', ' in '], py: chk(c`
            assert lines[-1] == 'Flag it!', 'This subject contains URGENT, so flag it.'
            assert again('Lunch plans')[0][-1] == 'Later', '"Lunch plans" should print Later.'
            assert again('Very urgent please')[0][-1] == 'Flag it!', '"Very urgent please" should be flagged too.'
          `) },
          hints: ['Use "urgent" in ... to search the subject.', 'Lowercase the subject first: subject.lower()', 'if "urgent" in subject.lower():\n    print("Flag it!")\nelse:\n    print("Later")'],
          explain: 'This is real email automation! Rules like this power the filters in your inbox.',
        },
      ],
    },
    {
      id: 'w4l7',
      title: 'Pet decisions',
      emoji: '🐶',
      cheat: {
        text: '`pet.is_hungry()` and `pet.is_tired()` give True or False, so they fit straight into an `if`.',
        code: c`
          if pet.is_hungry():
              pet.eat("carrot")
          if pet.energy < 4:
              pet.sleep()
          pet.say("Love you!")  # not indented: always runs
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Your pet can answer questions',
          text: '`pet.is_hungry()` answers True or False (True when hunger is over 5). `pet.is_tired()` is True when energy is under 4.\n\nBecause they give True or False, they fit straight after `if`. You can also compare the stats yourself, like `pet.happiness < 5`.',
          code: c`
            if pet.is_hungry():
                pet.eat("apple")
            print(pet.hunger)
          `,
          run: true,
          pet: true,
        },
        {
          type: 'predict',
          code: c`
            pet.hunger = 3
            print(pet.is_hungry())
          `,
          options: ['False', 'True', '3'],
          answer: 0,
          explain: 'Hunger 3 is not over 5, so your pet isn\'t hungry: False.',
        },
        {
          type: 'pet',
          q: 'Only feed your pet a `"carrot"` **if** it is hungry. Use `pet.is_hungry()`.',
          petStats: { hunger: 8 },
          solution: c`
            if pet.is_hungry():
                pet.eat("carrot")
          `,
          check: { contains: ['if ', 'is_hungry()'], py: chk(c`
            assert acts == ['eat'], 'Your pet is hungry, so it should eat once.'
            assert actions[0]['food'] == 'carrot', 'The food should be "carrot".'
            assert again(hunger=2)[1] == [], 'A full pet (hunger 2) should not eat.'
          `) },
          hints: ['if pet.is_hungry():', 'Next line: 4 spaces, then pet.eat("carrot")'],
          explain: 'No more overfeeding! Your pet only eats when it really needs to.',
        },
        {
          type: 'pet',
          q: 'If `pet.energy` is less than 4, make it `sleep()`. Otherwise make it `play("ball")`.',
          petStats: { energy: 2 },
          solution: c`
            if pet.energy < 4:
                pet.sleep()
            else:
                pet.play("ball")
          `,
          check: { contains: ['if ', 'pet.energy', 'else'], py: chk(c`
            assert acts == ['sleep'], 'Your pet has 2 energy, so it should sleep.'
            assert again(energy=9)[1] == ['play'], 'With 9 energy your pet should play.'
          `) },
          hints: ['if pet.energy < 4:', 'Then an else: for the play.', 'if pet.energy < 4:\n    pet.sleep()\nelse:\n    pet.play("ball")'],
          explain: 'Different stats, different choices. Your code reads the pet and responds.',
        },
        {
          type: 'pet',
          q: 'If `pet.happiness` is under 5, `play("ball")`. Then, **always** (not indented), say `"Love you!"`.',
          petStats: { happiness: 2 },
          solution: c`
            if pet.happiness < 5:
                pet.play("ball")
            pet.say("Love you!")
          `,
          check: { contains: ['if ', 'pet.happiness'], py: chk(c`
            assert acts == ['play', 'say'], 'Your sad pet should play, then you say "Love you!"'
            assert actions[1]['text'] == 'Love you!', 'Say exactly "Love you!"'
            assert again(happiness=9)[1] == ['say'], 'A happy pet should not play, but should still hear "Love you!". Is the say line indented by mistake?'
          `) },
          hints: ['if pet.happiness < 5: then the indented play line.', 'The say line goes at the left edge, so it always runs.', 'if pet.happiness < 5:\n    pet.play("ball")\npet.say("Love you!")'],
          explain: 'The indented line depends on the if. The line at the left edge always runs.',
        },
        {
          type: 'order',
          q: 'A tired pet should sleep, otherwise it dances. Put the lines in order.',
          lines: ['if pet.is_tired():', '    pet.sleep()', 'else:', '    pet.dance()'],
          explain: 'if with its indented line, then else with its indented line.',
        },
      ],
    },
    {
      id: 'w4l8',
      title: 'Desert challenge',
      emoji: '🏆',
      cheat: {
        text: 'Recap: compare with `>` `==` and friends, then choose a path with `if`, `elif` and `else`.',
        code: c`
          hours = 40
          if hours > 38:
              print("Overtime:", (hours - 38) * 45)
          else:
              print("No overtime")
        `,
      },
      steps: [
        {
          type: 'learn',
          title: 'Boss level!',
          text: 'Time to cross the desert! Mix everything: **comparisons**, **if**, **else**, **elif**, **and / or / not**, **comparing text** and **pet decisions**.\n\nRemember: colons at the end, 4 spaces inside, `==` to compare.',
        },
        {
          type: 'predict',
          code: c`
            total = 45
            if total >= 50:
                print("Free shipping")
            else:
                print("Shipping: $9")
            print("Thanks!")
          `,
          options: ['Shipping: $9\nThanks!', 'Free shipping\nThanks!', 'Shipping: $9'],
          answer: 0,
          explain: '45 is under 50, so the else runs. "Thanks!" is not indented, so it always prints.',
        },
        {
          type: 'fix',
          q: 'Password check: it should print `Welcome` for the password `fish123` and `Wrong password` otherwise. Fix the bug.',
          starter: c`
            password = input("Password? ")
            if password = "fish123":
                print("Welcome")
            else:
                print("Wrong password")
          `,
          inputs: ['fish123'],
          solution: c`
            password = input("Password? ")
            if password == "fish123":
                print("Welcome")
            else:
                print("Wrong password")
          `,
          check: { contains: ['=='], py: chk(c`
            assert lines[-1] == 'Welcome', 'fish123 should print Welcome.'
            assert again('cat')[0][-1] == 'Wrong password', 'A wrong password should print Wrong password.'
          `) },
          hints: ['Are we storing or comparing on the if line?', 'Comparing needs two equals signs: =='],
          explain: '`if` needs a question, and `==` asks it. A single `=` there is a SyntaxError.',
        },
        {
          type: 'order',
          q: 'Parcel cost: a 3 kg parcel should print `Cost: 8`. The print must run whichever path is taken.',
          lines: ['weight = 3', 'if weight > 5:', '    cost = 15', 'else:', '    cost = 8', 'print("Cost:", cost)'],
          explain: 'The if/else picks a cost, then the print sits at the left edge so it runs either way.',
        },
        {
          type: 'predict',
          code: c`
            subject = "Invoice REMINDER"
            if "invoice" in subject.lower() and not "paid" in subject.lower():
                print("Pay today")
            else:
                print("Read later")
          `,
          options: ['Pay today', 'Read later', 'Error'],
          answer: 0,
          explain: '"invoice" is in the lowercased subject, and "paid" is not, so both sides are True.',
        },
        {
          type: 'code',
          q: 'Overtime: over 38 hours, print `Overtime:` and the extra hours times 45 (e.g. 40 hours gives `Overtime: 90`). Otherwise print `No overtime`.',
          starter: 'hours = int(input("Hours? "))\n',
          inputs: ['40'],
          solution: c`
            hours = int(input("Hours? "))
            if hours > 38:
                print("Overtime:", (hours - 38) * 45)
            else:
                print("No overtime")
          `,
          check: { contains: ['if ', 'else'], py: chk(c`
            assert lines[-1] == 'Overtime: 90', '40 hours should print Overtime: 90'
            assert again('42')[0][-1] == 'Overtime: 180', '42 hours should print Overtime: 180. Let Python do the maths.'
            assert again('35')[0][-1] == 'No overtime', '35 hours should print No overtime.'
          `) },
          hints: ['Extra hours are hours - 38.', 'print("Overtime:", (hours - 38) * 45)', 'if hours > 38:\n    print("Overtime:", (hours - 38) * 45)\nelse:\n    print("No overtime")'],
          explain: 'A real pay calculator in four lines. We tested it with 40, 42 and 35 hours.',
        },
        {
          type: 'pet',
          q: 'Pet care routine: if hungry, `eat("fish")`. Then, separately, if tired, `sleep()`. Finally always say `"All good!"`.',
          petStats: { hunger: 8, energy: 2 },
          solution: c`
            if pet.is_hungry():
                pet.eat("fish")
            if pet.is_tired():
                pet.sleep()
            pet.say("All good!")
          `,
          check: { contains: ['if '], py: chk(c`
            assert acts == ['eat', 'sleep', 'say'], 'Your pet is hungry AND tired: eat, sleep, then say.'
            assert actions[0]['food'] == 'fish', 'The food should be "fish".'
            assert actions[2]['text'] == 'All good!', 'Say exactly "All good!"'
            assert again(hunger=8, energy=9)[1] == ['eat', 'say'], 'A hungry pet with lots of energy should eat, then say (no sleep).'
            assert again(hunger=2, energy=2)[1] == ['sleep', 'say'], 'A full but tired pet should sleep, then say (no eating).'
          `) },
          hints: ['Use two separate ifs (not elif), so both can happen.', 'if pet.is_hungry():\n    pet.eat("fish")', 'Then: if pet.is_tired():\n    pet.sleep()\nand finally pet.say("All good!") at the left edge.'],
          explain: 'Decision Desert conquered! Your code can now look at a situation and choose what to do.',
        },
      ],
    },
  ],
};
