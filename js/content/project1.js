import { c } from './util.js';

// Whole-program checks shared by several steps.
const POSTER = c`
  assert len(lines) >= 3, "Print three lines: a border, PET SHOW, then the same border."
  assert lines[0].strip() != '', "The first line should be a border, like ****************"
  assert lines[0] == lines[2], "The border above and below the title should match exactly."
  assert 'PET SHOW' in lines[1].upper(), "The middle line should say PET SHOW."
`;
const TIME = c`
  assert len(lines) >= 4 and '3pm' in lines[3], 'Line 4 should give the day and time, like "Saturday at 3pm".'
`;
const TICKETS = c`
  assert len(lines) >= 5 and lines[4] == 'Family of 4: 48 dollars', 'Line 5 should be "Family of 4: 48 dollars".'
  assert '48' not in code, "Let Python work out 4 * 12 for you."
`;
const SEATS = c`
  assert len(lines) >= 6 and lines[5] == 'Seats left: 35', 'Line 6 should be "Seats left: 35".'
  assert '35' not in code, "Let Python work out 60 - 25 for you."
`;

export default {
  id: 'p1',
  world: 'w1',
  title: 'Pet Show Poster',
  emoji: '🎪',
  blurb: 'Print a poster for your pet\'s big show, then let it perform.',
  steps: [
    {
      type: 'learn',
      title: 'Your pet is putting on a show!',
      text: 'Your pet wants to put on a show, and every show needs a **poster**.\n\nYou\'ll build one program, a few lines at a time: a fancy title, the show time, ticket prices worked out by Python, and then the big performance.\n\nThe same skills make notices for work, like a meeting agenda or a price list. Only `print()`, maths, comments and pet commands needed!',
      code: c`
        print("****************")
        print("PET SHOW")
        print("****************")
      `,
      run: true,
    },
    {
      type: 'code',
      q: 'Start the poster. Under the comment, print a border of stars, then `PET SHOW`, then the **same** border again.',
      starter: '# Poster for the pet show\n',
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
      `,
      check: { py: POSTER },
      hints: [
        'Three print() lines, one under the other.',
        'Line 1: print("****************")',
        'Then print("PET SHOW"), then copy the border line again.',
      ],
      explain: 'A border above and below makes the title pop. Posters, receipts and reports all use this trick.',
    },
    {
      type: 'code',
      q: 'People need to know when to come! Add a line at the end that prints `Saturday at 3pm`.',
      starter: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
      `,
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
      `,
      check: { py: POSTER + '\n' + TIME },
      hints: ['Add one more print() at the bottom.', 'print("Saturday at 3pm")'],
      explain: 'Python runs from the top, so the newest line shows up at the bottom of the poster.',
    },
    {
      type: 'code',
      q: 'Tickets are 12 dollars each. Add a line that prints `Family of 4: 48 dollars`, but let Python work out `4 * 12`.',
      starter: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
      `,
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
      `,
      check: { py: POSTER + '\n' + TIME + '\n' + TICKETS },
      hints: [
        'Commas let you mix text and maths in one print().',
        'Text in quotes, maths without: "Family of 4:", 4 * 12, "dollars"',
        'print("Family of 4:", 4 * 12, "dollars")',
      ],
      explain: 'Text, then maths, then text, all in one line. Change the price later and Python redoes the sum for you.',
    },
    {
      type: 'code',
      q: 'The hall has 60 seats and 25 are already sold. Add a line that prints `Seats left: 35` using `60 - 25`.',
      starter: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
      `,
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
      `,
      check: { py: POSTER + '\n' + TIME + '\n' + TICKETS + '\n' + SEATS },
      hints: ['Text in quotes, then a comma, then the maths.', 'print("Seats left:", 60 - 25)'],
      explain: 'Your poster is finished, and every number on it was worked out by Python.',
    },
    {
      type: 'pet',
      q: 'Curtain up! Add a comment `# The show`, then make your pet `wave()` and `say("Welcome to my show!")`.',
      starter: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
      `,
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
        # The show
        pet.wave()
        pet.say("Welcome to my show!")
      `,
      check: { py: POSTER + '\n' + TIME + '\n' + TICKETS + '\n' + SEATS + '\n' + c`
        assert code.count('#') >= 2, "Add a second comment, like # The show"
        assert acts == ['wave', 'say'], "Make your pet wave first, then say."
        assert actions[1]['text'] == 'Welcome to my show!', 'Say exactly "Welcome to my show!"'
      ` },
      hints: [
        'Three new lines at the bottom.',
        'A comment starts with #: # The show',
        'pet.wave()\npet.say("Welcome to my show!")',
      ],
      explain: 'The comment splits your program into two parts, the poster and the show, so it\'s easy to read later.',
    },
    {
      type: 'pet',
      q: 'The grand finale! Add three tricks at the end: `spin()`, then `dance()`, then `jump()`.',
      starter: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
        # The show
        pet.wave()
        pet.say("Welcome to my show!")
      `,
      solution: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
        # The show
        pet.wave()
        pet.say("Welcome to my show!")
        pet.spin()
        pet.dance()
        pet.jump()
      `,
      check: { py: POSTER + '\n' + TIME + '\n' + TICKETS + '\n' + SEATS + '\n' + c`
        assert acts == ['wave', 'say', 'spin', 'dance', 'jump'], "After the welcome: spin, then dance, then jump."
        assert actions[1]['text'] == 'Welcome to my show!', 'Keep the welcome line: "Welcome to my show!"'
      ` },
      hints: ['One trick per line, at the very bottom.', 'pet.spin()\npet.dance()\npet.jump()'],
      explain: 'Tricks run in order, top to bottom, just like the poster lines.',
    },
    {
      type: 'learn',
      title: 'Showtime!',
      text: 'Here\'s your whole program. Tap **Run it** to print the poster and watch the show.',
      code: c`
        # Poster for the pet show
        print("****************")
        print("PET SHOW")
        print("****************")
        print("Saturday at 3pm")
        print("Family of 4:", 4 * 12, "dollars")
        print("Seats left:", 60 - 25)
        # The show
        pet.wave()
        pet.say("Welcome to my show!")
        pet.spin()
        pet.dance()
        pet.jump()
      `,
      run: true,
      pet: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'You built a real program: a poster with live maths, then a performance. Take a bow (well, your pet can).\n\n**Try this yourself:** add a line for a couple\'s ticket, like `print("Pair:", 2 * 12, "dollars")`, or give your pet a snack after the show with `pet.eat("cake")`.',
    },
  ],
};
