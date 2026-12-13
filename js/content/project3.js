import { c } from './util.js';

// Helper for checks: runs the learner's code again with different inputs,
// so a hard-coded answer can't pass. again('a', 'b') -> (lines, acts)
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
      return [l.rstrip() for l in out.split('\n')], [a['a'] for a in acts2]
`;

const INPUTS = ['  sam lee ', 'office MANAGER'];

// The program after each step. Each step's starter is the one before.
const S0 = '# Email signature generator\n';
const S1 = c`
  # Email signature generator
  name = input("Your name? ")
  job = input("Job title? ")
`;
const S2 = c`
  # Email signature generator
  name = input("Your name? ")
  job = input("Job title? ")
  name = name.strip().title()
  job = job.strip().title()
  print(name)
  print(f"{job}, PyPet Co")
`;
const S3 = c`
  # Email signature generator
  name = input("Your name? ")
  job = input("Job title? ")
  name = name.strip().title()
  job = job.strip().title()
  user = name.lower().replace(" ", ".")
  email = user + "@pypet.com"
  print(name)
  print(f"{job}, PyPet Co")
  print(email)
`;
const S4 = c`
  # Email signature generator
  name = input("Your name? ")
  job = input("Job title? ")
  name = name.strip().title()
  job = job.strip().title()
  user = name.lower().replace(" ", ".")
  email = user + "@pypet.com"
  line = "-" * len(email)
  print(line)
  print(name)
  print(f"{job}, PyPet Co")
  print(email)
  print(line)
`;
const S5 = c`
  # Email signature generator
  name = input("Your name? ")
  job = input("Job title? ")
  name = name.strip().title()
  job = job.strip().title()
  user = name.lower().replace(" ", ".")
  email = user + "@pypet.com"
  line = "-" * len(email)
  print(line)
  print(name)
  print(f"{job}, PyPet Co")
  print(email)
  print(line)
  pet.say(f"Looking sharp, {name}!")
  pet.wiggle()
`;

const NO_HARDCODE = c`
  assert 'Sam' not in code and 'sam' not in code, "Don't type the name yourself. Use the name variable."
`;
const C1 = AGAIN + '\n' + c`
  assert code.count('input(') >= 2, "Use input() twice: once for the name, once for the job."
  assert ns.get('name') is not None, "Store the first answer in a variable called name."
  assert ns.get('job') is not None, "Store the second answer in a variable called job."
  assert lines[0].startswith('Your name?'), 'Ask "Your name? " first.'
  assert len(lines) >= 2 and lines[1].startswith('Job title?'), 'Then ask "Job title? "'
`;
const C2 = C1 + '\n' + NO_HARDCODE + '\n' + c`
  assert ns.get('name') == 'Sam Lee', "Clean name with name = name.strip().title()"
  assert ns.get('job') == 'Office Manager', "Clean job with job = job.strip().title()"
  assert 'f"' in code or "f'" in code, "Use an f-string for the job line."
  assert lines[2:4] == ['Sam Lee', 'Office Manager, PyPet Co'], 'Print the clean name, then "Office Manager, PyPet Co".'
  l2, _ = again(' jo BLOGGS', 'chef ')
  assert l2[2:4] == ['Jo Bloggs', 'Chef, PyPet Co'], "Make it work for any name and job typed in."
`;
const C3 = C2 + '\n' + c`
  assert ns.get('user') == 'sam.lee', 'user should be the name in lower case with "." instead of spaces: sam.lee'
  assert ns.get('email') == 'sam.lee@pypet.com', 'email should be user + "@pypet.com"'
  assert lines[-1] == 'sam.lee@pypet.com', "Print the email at the end."
  assert again('jo bloggs', 'chef')[0][-1] == 'jo.bloggs@pypet.com', "Build the email from the name variable so it works for anyone."
`;
const C4 = C1 + '\n' + NO_HARDCODE + '\n' + c`
  assert ns.get('line') == '-' * 17, 'line should be "-" * len(email)'
  assert 'len(email)' in code, "Use len(email) so the divider always fits."
  want = ['-' * 17, 'Sam Lee', 'Office Manager, PyPet Co', 'sam.lee@pypet.com', '-' * 17]
  assert lines[2:] == want, "Print: divider, name, job line, email, divider."
  l2, _ = again('jo bloggs', 'chef')
  assert l2[2:] == ['-' * 19, 'Jo Bloggs', 'Chef, PyPet Co', 'jo.bloggs@pypet.com', '-' * 19], "The divider should match the email's length for any name."
`;
const C5 = C4 + '\n' + c`
  assert acts == ['say', 'wiggle'], "Make your pet say something, then wiggle."
  assert actions[0]['text'] == 'Looking sharp, Sam Lee!', 'Say "Looking sharp, ...!" with the clean name in the gap.'
`;

export default {
  id: 'p3',
  world: 'w3',
  title: 'Email Signature Generator',
  emoji: '✉️',
  blurb: 'Turn a messy name and job title into a neat email signature.',
  steps: [
    {
      type: 'learn',
      title: 'Sign here, please',
      text: 'Every work email ends with a **signature**: your name, your job and your email address. People often type their details messily, with extra spaces or odd capitals.\n\nLet\'s build a generator that asks for the details, **cleans them up**, makes an email address and prints a neat signature box. In these steps the app types `  sam lee ` and `office MANAGER` for you, messy on purpose!',
      code: c`
        name = input("Your name? ")
        print(name.strip().title())
      `,
      inputs: ['  sam lee '],
      run: true,
    },
    {
      type: 'code',
      q: 'Ask `Your name? ` and store the answer in `name`. Then ask `Job title? ` and store it in `job`.',
      inputs: INPUTS,
      starter: S0,
      solution: S1,
      check: { py: C1 },
      hints: [
        'name = input("Your name? ")',
        'job = input("Job title? ")',
      ],
      explain: 'Two questions, two variables. Nothing prints yet except the questions, and that\'s fine.',
    },
    {
      type: 'code',
      q: 'Clean both answers: `name = name.strip().title()` and the same for `job`. Then print `name`, and print the job with an f-string: `f"{job}, PyPet Co"`.',
      inputs: INPUTS,
      starter: S1,
      solution: S2,
      check: { py: C2 },
      hints: [
        'name = name.strip().title()\njob = job.strip().title()',
        'print(name)',
        'print(f"{job}, PyPet Co")',
      ],
      explain: '`.strip()` cut the spaces, `.title()` fixed the capitals. Storing it back with `=` keeps the clean version.',
    },
    {
      type: 'code',
      q: 'Make the email. Under the cleaning lines, set `user` to the name in lower case with a `.` instead of the space, then `email = user + "@pypet.com"`. Print `email` at the very end.',
      inputs: INPUTS,
      starter: S2,
      solution: S3,
      check: { py: C3 },
      hints: [
        'Chain two methods: name.lower().replace(" ", ".")',
        'user = name.lower().replace(" ", ".")\nemail = user + "@pypet.com"',
        'print(email)',
      ],
      explain: 'Sam Lee became sam.lee@pypet.com. Lots of companies make addresses exactly like this.',
    },
    {
      type: 'predict',
      q: 'How long is the email? (Every letter, dot and @ counts.)',
      code: c`
        email = "sam.lee@pypet.com"
        print(len(email))
      `,
      options: ['17', '16', '7'],
      answer: 0,
      explain: '"sam.lee" is 7, "@" is 1 and "pypet.com" is 9. That\'s 17.',
    },
    {
      type: 'code',
      q: 'Now the box. Just under the `email` line, add `line = "-" * len(email)`. Then print `line` above the name, and again at the very end.',
      inputs: INPUTS,
      starter: S3,
      solution: S4,
      check: { py: C4 },
      hints: [
        'line = "-" * len(email) goes right after the email line.',
        'Then put print(line) just above print(name).',
        'Finish with one more print(line) at the bottom.',
      ],
      explain: '`len(email)` means the divider always fits the email exactly, whatever name is typed.',
    },
    {
      type: 'pet',
      q: 'Your pet wants to see! At the end, make it say `Looking sharp, ___!` with the clean `name` in the gap (use an f-string), then `wiggle()`.',
      inputs: INPUTS,
      starter: S4,
      solution: S5,
      check: { py: C5 },
      hints: [
        'pet.say() can take an f-string.',
        'pet.say(f"Looking sharp, {name}!")',
        'Then: pet.wiggle()',
      ],
      explain: 'Your pet used the same clean name as the signature. One variable, used everywhere.',
    },
    {
      type: 'learn',
      title: 'Signed, sealed, delivered',
      text: 'Here\'s the finished generator. Tap **Run it** and the app will type the messy details for you.',
      code: S5,
      inputs: INPUTS,
      run: true,
      pet: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'From messy typing to a neat signature, all by itself. That\'s real data cleaning.\n\n**Try this yourself:** ask for a phone number too, with `phone = input("Phone? ")`, and print it inside the box. Or change `"-"` to `"="` for a bolder divider.',
    },
  ],
};
