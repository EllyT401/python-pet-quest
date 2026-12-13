import { c } from './util.js';

// A dollar sign for f-strings inside c`...` blocks (a plain "${" would be read by JavaScript).
const D = '$';

// The program after each step. Each step's starter is the one before.
const S0 = '# Invoice Helper\n';
const S1 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price
`;
const S2 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price

  def add_gst(amount):
      return amount + amount / 10
`;
const S3 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price

  def add_gst(amount):
      return amount + amount / 10

  def discount(amount, percent=0):
      return amount - amount * percent / 100
`;
const S4 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price

  def add_gst(amount):
      return amount + amount / 10

  def discount(amount, percent=0):
      return amount - amount * percent / 100

  def invoice_line(item, qty, price):
      return f"{item} x{qty}: ${D}{line_total(qty, price)}"
`;
const S5 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price

  def add_gst(amount):
      return amount + amount / 10

  def discount(amount, percent=0):
      return amount - amount * percent / 100

  def invoice_line(item, qty, price):
      return f"{item} x{qty}: ${D}{line_total(qty, price)}"

  print(invoice_line("Mug", 2, 15))
  print(invoice_line("Pen", 5, 4))
  subtotal = line_total(2, 15) + line_total(5, 4)
  print(f"Subtotal: ${D}{subtotal}")
`;
const S6 = c`
  # Invoice Helper
  def line_total(qty, price):
      return qty * price

  def add_gst(amount):
      return amount + amount / 10

  def discount(amount, percent=0):
      return amount - amount * percent / 100

  def invoice_line(item, qty, price):
      return f"{item} x{qty}: ${D}{line_total(qty, price)}"

  print(invoice_line("Mug", 2, 15))
  print(invoice_line("Pen", 5, 4))
  subtotal = line_total(2, 15) + line_total(5, 4)
  print(f"Subtotal: ${D}{subtotal}")
  total = add_gst(discount(subtotal, 10))
  print(f"Total inc GST: ${D}{total}")
`;

// Whole-program checks, built up step by step.
const C1 = c`
  f = ns.get('line_total')
  assert callable(f), "Make a function called line_total."
  assert f(3, 20) is not None, "line_total gave back None. Use return, not print."
  assert f(3, 20) == 60 and f(2, 5) == 10, "line_total should return qty * price."
`;
const C2 = C1 + '\n' + c`
  g = ns.get('add_gst')
  assert callable(g), "Make a function called add_gst."
  assert g(100) is not None, "add_gst gave back None. Use return."
  assert round(g(100), 2) == 110 and round(g(60), 2) == 66, "add_gst should return the amount plus 10%."
`;
const C3 = C2 + '\n' + c`
  d = ns.get('discount')
  assert callable(d), "Make a function called discount."
  assert d(200, 10) is not None, "discount gave back None. Use return."
  assert round(d(200, 10), 2) == 180 and round(d(50, 20), 2) == 40, "discount(200, 10) should take 10% off, giving 180."
  assert round(d(200), 2) == 200, "With no percent given, discount should take nothing off (percent=0)."
`;
const C4 = C3 + '\n' + c`
  il = ns.get('invoice_line')
  assert callable(il), "Make a function called invoice_line."
  assert il("Cup", 3, 5) is not None, "invoice_line gave back None. Return the string, don't print it."
  assert il("Cup", 3, 5) == "Cup x3: $15", "invoice_line('Cup', 3, 5) should return 'Cup x3: $15'."
  assert 'line_total(' in code.split('def invoice_line')[-1], "Use line_total(qty, price) inside invoice_line."
`;
const C5 = C4 + '\n' + c`
  assert ns.get('subtotal') == 50, "subtotal should be line_total(2, 15) + line_total(5, 4)."
  assert lines[:3] == ['Mug x2: $30', 'Pen x5: $20', 'Subtotal: $50'], "Print the Mug line, the Pen line, then Subtotal: $50."
  assert '$30' not in code and '$20' not in code and '50' not in code, "Let your functions work out the numbers."
  assert code.count('invoice_line(') >= 3, "Use invoice_line() to print each item."
`;
const C6 = C5 + '\n' + c`
  assert round(ns.get('total', 0), 2) == 49.5, "total should be add_gst(discount(subtotal, 10))."
  assert 'add_gst(discount(' in code.replace(' ', ''), "Put the discount call inside the add_gst call."
  assert len(lines) == 4 and lines[3] == 'Total inc GST: $49.5', "The last line should be Total inc GST: $49.5"
  assert '49.5' not in code, "Let your functions work out the total."
`;

export default {
  id: 'p6',
  world: 'w6',
  title: 'Invoice Helper',
  emoji: '🧾',
  blurb: 'Build a set of functions that work out and print a small invoice.',
  steps: [
    {
      type: 'learn',
      title: 'Invoices, sorted',
      text: 'Invoices are the same maths every time: quantity times price, maybe a discount, then 10% GST on top.\n\nLet\'s build an **Invoice Helper** out of small functions. Each one does one job, and at the end they team up to print a whole invoice.\n\nFor the first few steps nothing prints: you\'re building tools, and the checker tests them with its own numbers.',
    },
    {
      type: 'code',
      q: 'Make a function called `line_total` that takes `qty` and `price` and **returns** qty times price.',
      starter: S0,
      solution: S1,
      check: { py: C1 },
      hints: [
        'def line_total(qty, price):',
        'Indent the next line: return qty * price',
      ],
      explain: 'Your first tool. `line_total(3, 20)` gives back 60, ready to use anywhere.',
    },
    {
      type: 'code',
      q: 'Underneath, add a function called `add_gst` that takes an `amount` and **returns** the amount plus 10% GST.',
      starter: S1,
      solution: S2,
      check: { py: C2 },
      hints: [
        '10% of an amount is amount / 10.',
        'def add_gst(amount):\n    return amount + amount / 10',
      ],
      explain: 'Every Australian invoice needs this one.',
    },
    {
      type: 'code',
      q: 'Now add `discount(amount, percent=0)`. It **returns** the amount with that percent taken off. (10% off 200 is `200 - 200 * 10 / 100`.)',
      starter: S2,
      solution: S3,
      check: { py: C3 },
      hints: [
        'The default goes in the def line: def discount(amount, percent=0):',
        'Take the percent off: return amount - amount * percent / 100',
      ],
      explain: 'With `percent=0` as the default, `discount(200)` leaves the price alone. Regular customers get a number, everyone else pays full price.',
    },
    {
      type: 'code',
      q: 'Add `invoice_line(item, qty, price)`. It **returns** a string like `Mug x2: $30`, using `line_total(qty, price)` for the money.',
      starter: S3,
      solution: S4,
      check: { py: C4 },
      hints: [
        'Return an f-string: f"{item} x{qty}: $..."',
        'Put the call inside curly brackets: ${line_total(qty, price)}',
        'def invoice_line(item, qty, price):\n    return f"{item} x{qty}: ${line_total(qty, price)}"',
      ],
      explain: 'A function calling another function. Each tool stays small and easy to check.',
    },
    {
      type: 'code',
      q: 'Time to use your tools! Under the functions (not indented), print `invoice_line` for 2 Mugs at 15 and 5 Pens at 4. Then store the two line totals added together in `subtotal` and print `Subtotal: $50` with an f-string.',
      starter: S4,
      solution: S5,
      check: { py: C5 },
      hints: [
        'print(invoice_line("Mug", 2, 15)) and the same for "Pen", 5, 4.',
        'subtotal = line_total(2, 15) + line_total(5, 4)',
        'print(f"Subtotal: ${subtotal}")',
      ],
      explain: 'Your functions are doing the work now. Change a price and every line updates.',
    },
    {
      type: 'code',
      q: 'Last line! Take 10% off the subtotal **and then** add GST, in one go: `total = add_gst(discount(subtotal, 10))`. Print it as `Total inc GST: $49.5`.',
      starter: S5,
      solution: S6,
      check: { py: C6 },
      hints: [
        'Inside out: discount runs first, then add_gst gets its answer.',
        'total = add_gst(discount(subtotal, 10))\nprint(f"Total inc GST: ${total}")',
      ],
      explain: '50 minus 10% is 45.0, and 45.0 plus GST is 49.5. Two functions, one line.',
    },
    {
      type: 'learn',
      title: 'Your invoice',
      text: 'Here\'s your finished Invoice Helper. Tap **Run it** to print the invoice.',
      code: S6,
      run: true,
    },
    {
      type: 'learn',
      title: 'Project complete! 🎉',
      text: 'You built a real invoice tool from four small functions. Each one does one job, and they work together to make the whole invoice.\n\n**Try this yourself:** add a third item, like `invoice_line("Notebook", 3, 6)`, and add its `line_total` to the subtotal. Or change the discount to `20` and watch the total update.',
    },
  ],
};
