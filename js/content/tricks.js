import { c } from './util.js';

// Pet commands available from the start.
export const BASIC_TRICKS = [
  { name: 'say', call: 'pet.say("Hi!")', emoji: '💬', text: 'Says something in a speech bubble.' },
  { name: 'jump', call: 'pet.jump()', emoji: '⬆️', text: 'A happy hop.' },
  { name: 'spin', call: 'pet.spin()', emoji: '🌀', text: 'Spins all the way around.' },
  { name: 'dance', call: 'pet.dance()', emoji: '💃', text: 'Busts a move. Happiness +1.' },
  { name: 'wave', call: 'pet.wave()', emoji: '👋', text: 'Waves hello.' },
  { name: 'eat', call: 'pet.eat("apple")', emoji: '🍎', text: 'Eats a food. Hunger −2.' },
  { name: 'play', call: 'pet.play("ball")', emoji: '⚽', text: 'Plays with a toy. Happiness +2.' },
  { name: 'sleep', call: 'pet.sleep()', emoji: '💤', text: 'Naps. Energy back to 10.' },
];

// Tricks unlocked by finishing each world. The bonus step is added to the end
// of the world's last lesson, so it is part of finishing that world.
export const TRICKS = [
  {
    name: 'wiggle', world: 'w1', call: 'pet.wiggle()', emoji: '〰️', text: 'A silly full-body wiggle.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.wiggle()`!** Finishing Hello Island taught your pet to wiggle. Make it wiggle, then say `"Wiggle wiggle!"`',
      solution: c`
        pet.wiggle()
        pet.say("Wiggle wiggle!")
      `,
      check: { py: c`
        assert acts == ['wiggle', 'say'], "Wiggle first, then say."
        assert actions[1]['text'] == 'Wiggle wiggle!', 'Say exactly "Wiggle wiggle!"'
      ` },
      hints: ['pet.wiggle()', 'Then on the next line: pet.say("Wiggle wiggle!")'],
      explain: 'Wiggle is yours to keep. Try it in the Playground any time!',
    },
  },
  {
    name: 'roll', world: 'w2', call: 'pet.roll()', emoji: '🔄', text: 'Rolls over. Energy −1.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.roll()`!** Make your pet roll twice, then print its energy like this: `Energy: 5`',
      solution: c`
        pet.roll()
        pet.roll()
        print("Energy:", pet.energy)
      `,
      check: { output: 'Energy: 5', py: c`assert acts == ['roll', 'roll'], "Roll exactly twice."`, notContains: ['"Energy: 5"', "'Energy: 5'"] },
      hints: ['Two lines of pet.roll()', 'Each roll uses 1 energy. Print it with print("Energy:", pet.energy)'],
      explain: 'Rolling costs energy: 7 − 2 = 5. Your pet\'s stats are just variables!',
    },
  },
  {
    name: 'sing', world: 'w3', call: 'pet.sing("La la la")', emoji: '🎵', text: 'Sings any string you give it.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.sing()`!** It sings any string. Use an f-string to make it sing `<its name> is a star!`',
      starter: 'pet.sing()',
      solution: c`pet.sing(f"{pet.name} is a star!")`,
      check: { py: c`
        assert acts == ['sing'], "Make your pet sing once."
        assert actions[0]['text'] == pet.name + ' is a star!', "Sing your pet's name, then ' is a star!'"
        assert 'f"' in code or "f'" in code, "Use an f-string with {pet.name} inside."
      ` },
      hints: ['f-strings start with f before the quote.', 'pet.sing(f"{pet.name} is a star!")'],
      explain: 'Your pet sings its own name. Strings and pets: a perfect duet.',
    },
  },
  {
    name: 'backflip', world: 'w4', call: 'pet.backflip()', emoji: '🤸', text: 'A big backflip. Energy −2, happiness +1.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.backflip()`!** Backflips are tiring. If your pet\'s energy is more than 3, backflip. Otherwise, sleep.',
      starter: 'if pet.energy > 3:\n    ',
      solution: c`
        if pet.energy > 3:
            pet.backflip()
        else:
            pet.sleep()
      `,
      petStats: { energy: 8 },
      check: { py: c`
        assert 'if ' in code and 'else' in code, "Use if and else."
        assert acts == ['backflip'], "With 8 energy, your pet should backflip."
        import io, contextlib
        a2 = []
        p2 = type(pet)('Pet', a2, energy=2)
        with contextlib.redirect_stdout(io.StringIO()):
            exec(code, {'pet': p2})
        assert [x['a'] for x in a2] == ['sleep'], "With low energy your pet should sleep instead."
      ` },
      hints: ['Under the if, indent pet.backflip()', 'Add else: on its own line, then an indented pet.sleep()'],
      explain: 'Your pet now decides for itself. Safety first, backflips second!',
    },
  },
  {
    name: 'fetch', world: 'w5', call: 'pet.fetch("stick")', emoji: '🦴', text: 'Fetches an item and gives it back.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.fetch()`!** Use a `for` loop so your pet fetches every toy in the list.',
      starter: 'toys = ["ball", "stick", "frisbee"]\n',
      solution: c`
        toys = ["ball", "stick", "frisbee"]
        for toy in toys:
            pet.fetch(toy)
      `,
      check: { contains: ['for '], py: c`assert [a.get('item') for a in actions] == ['ball', 'stick', 'frisbee'], "Fetch each toy, in order."` },
      hints: ['for toy in toys:', 'Indented underneath: pet.fetch(toy)'],
      explain: 'Three fetches, one loop. Good dog. Er, good pet!',
    },
  },
  {
    name: 'fly', world: 'w6', call: 'pet.fly()', emoji: '🪽', text: 'Takes off for a quick flight. Energy −2.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.fly()`!** Write a function called `air_show` that makes your pet fly and then say `"Wheee!"`. Call it twice.',
      starter: 'def air_show():\n    ',
      solution: c`
        def air_show():
            pet.fly()
            pet.say("Wheee!")

        air_show()
        air_show()
      `,
      check: { contains: ['def air_show'], py: c`
        assert acts == ['fly', 'say', 'fly', 'say'], "Fly then say, and call the function twice."
        assert all(a['text'] == 'Wheee!' for a in actions if a['a'] == 'say'), 'Say exactly "Wheee!"'
      ` },
      hints: ['Inside the function (indented): pet.fly() then pet.say("Wheee!")', 'Then, not indented, call air_show() twice.'],
      explain: 'Write it once, use it as often as you like. That\'s the power of functions.',
    },
  },
  {
    name: 'paint', world: 'w7', call: 'pet.paint("blue")', emoji: '🎨', text: 'Paints a splash of any colour.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.paint()`!** Loop through the dictionary and make your pet paint each colour (the values).',
      starter: 'scene = {"sky": "blue", "grass": "green", "sun": "yellow"}\n',
      solution: c`
        scene = {"sky": "blue", "grass": "green", "sun": "yellow"}
        for part in scene:
            pet.paint(scene[part])
      `,
      check: { contains: ['for '], py: c`assert [a.get('colour') for a in actions] == ['blue', 'green', 'yellow'], "Paint blue, green, then yellow by looping over the dictionary."` },
      hints: ['for part in scene: gives you each key.', 'scene[part] gives you the colour. Paint it: pet.paint(scene[part])'],
      explain: 'Keys in, values out. Your pet is now a dictionary-driven artist.',
    },
  },
  {
    name: 'build', world: 'w8', call: 'pet.build("tower")', emoji: '🧱', text: 'Builds whatever you name.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.build()`!** The file `plans.txt` lists things to build, one per line. Read it and have your pet build each one.',
      files: { 'plans.txt': 'tower\nbridge\ncastle\n' },
      starter: 'with open("plans.txt") as f:\n    ',
      solution: c`
        with open("plans.txt") as f:
            for line in f:
                pet.build(line.strip())
      `,
      check: { contains: ['open('], py: c`assert [a.get('thing') for a in actions] == ['tower', 'bridge', 'castle'], "Build each line of the file. Did you .strip() off the newline?"` },
      hints: ['for line in f: goes through the file one line at a time.', 'Each line ends with a newline, so use pet.build(line.strip())'],
      explain: 'Reading plans from a file. That\'s how real automation works!',
    },
  },
  {
    name: 'magic', world: 'w9', call: 'pet.magic()', emoji: '✨', text: 'Pure sparkle. Happiness to 10.',
    step: {
      type: 'pet',
      q: '🎁 **New trick unlocked: `pet.magic()`!** Work out the average of `scores`. If it is 8 or more, do magic. Otherwise say `"Keep going!"`',
      starter: 'scores = [9, 7, 10, 8]\n',
      solution: c`
        scores = [9, 7, 10, 8]
        average = sum(scores) / len(scores)
        if average >= 8:
            pet.magic()
        else:
            pet.say("Keep going!")
      `,
      check: { contains: ['sum(', 'len('], py: c`assert acts == ['magic'], "The average is 8.5, so your pet should do magic."` },
      hints: ['average = sum(scores) / len(scores)', 'if average >= 8: then indented pet.magic(), else: pet.say("Keep going!")'],
      explain: 'Data in, decision out, sparkles everywhere. You\'re a Python magician!',
    },
  },
];

export const trickForWorld = id => TRICKS.find(t => t.world === id);
