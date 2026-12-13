import { c } from './util.js';

const S1 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}
  print(stock)
`;

const S2 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}

  def sell(item, qty):
      stock[item] = stock[item] - qty

  sell("pens", 3)
  print(stock)
`;

const S3 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}

  def sell(item, qty):
      if stock.get(item, 0) >= qty:
          stock[item] = stock[item] - qty
      else:
          print("Not enough", item)

  sell("pens", 3)
  sell("glue", 1)
  print(stock)
`;

const S4 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}

  def sell(item, qty):
      if stock.get(item, 0) >= qty:
          stock[item] = stock[item] - qty
      else:
          print("Not enough", item)

  def restock(item, qty):
      stock[item] = stock.get(item, 0) + qty

  sell("pens", 3)
  sell("glue", 1)
  restock("pads", 5)
  restock("glue", 2)
  print(stock)
`;

const S5 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}

  def sell(item, qty):
      if stock.get(item, 0) >= qty:
          stock[item] = stock[item] - qty
      else:
          print("Not enough", item)

  def restock(item, qty):
      stock[item] = stock.get(item, 0) + qty

  sell("pens", 3)
  sell("glue", 1)
  restock("pads", 5)
  restock("glue", 2)
  for item, qty in stock.items():
      if qty < 5:
          print(item, qty, "LOW")
      else:
          print(item, qty)
`;

const S6 = c`
  stock = {"pens": 10, "pads": 4, "tape": 6}

  def sell(item, qty):
      if stock.get(item, 0) >= qty:
          stock[item] = stock[item] - qty
      else:
          print("Not enough", item)

  def restock(item, qty):
      stock[item] = stock.get(item, 0) + qty

  sell("pens", 3)
  sell("glue", 1)
  restock("pads", 5)
  restock("glue", 2)
  sell("tape", 4)
  for item, qty in stock.items():
      if qty < 5:
          print(item, qty, "LOW")
      else:
          print(item, qty)
  print("Total:", sum(stock.values()))
`;

export default {
  id: 'p7',
  world: 'w7',
  title: 'Stock Tracker',
  emoji: '📦',
  blurb: 'Track a little shop\'s stock: sell, restock and flag what\'s running low.',
  steps: [
    {
      type: 'learn',
      title: 'Running the shop',
      text: 'Every shop, office supply cupboard and warehouse needs to know **what\'s in stock**.\n\nYou\'ll build a stock tracker for a little stationery shop:\n\nA **dictionary** of items and how many are left.\n\nA `sell()` function that takes stock away (safely!).\n\nA `restock()` function that adds stock, even for new items.\n\nA **report** that flags anything running low.\n\nOne small step at a time. Let\'s open the shop!',
    },
    {
      type: 'code',
      q: 'Make a dictionary called `stock` with `"pens"` → `10`, `"pads"` → `4` and `"tape"` → `6`. Then print it.',
      solution: S1,
      check: {
        output: "{'pens': 10, 'pads': 4, 'tape': 6}",
        py: c`assert ns.get('stock') == {'pens': 10, 'pads': 4, 'tape': 6}, 'stock should have pens 10, pads 4 and tape 6.'`,
      },
      hints: [
        'Curly brackets with key: value pairs, commas between.',
        'stock = {"pens": 10, "pads": 4, "tape": 6}',
        'stock = {"pens": 10, "pads": 4, "tape": 6}\nprint(stock)',
      ],
      explain: 'The shop\'s shelves, in one dictionary. Everything else will read and change this.',
    },
    {
      type: 'code',
      q: 'Above the print, write a function `sell(item, qty)` that takes `qty` away from that item\'s stock. Then call `sell("pens", 3)`.',
      starter: S1,
      solution: S2,
      check: {
        output: "{'pens': 7, 'pads': 4, 'tape': 6}",
        contains: ['def sell'],
        py: c`assert ns.get('stock') == {'pens': 7, 'pads': 4, 'tape': 6}, 'After selling 3 pens, there should be 7 left.'`,
      },
      hints: [
        'def sell(item, qty):',
        'Inside (indented): stock[item] = stock[item] - qty',
        'def sell(item, qty):\n    stock[item] = stock[item] - qty\n\nsell("pens", 3)',
      ],
      explain: 'Your function changes the shared dictionary, so print(stock) shows the sale.',
    },
    {
      type: 'code',
      q: 'Add `sell("glue", 1)` under the pens sale. Glue isn\'t stocked, so it crashes! Change `sell()` so it only sells if `stock.get(item, 0) >= qty`, otherwise prints `Not enough` and the item.',
      starter: S2,
      solution: S3,
      check: {
        output: "Not enough glue\n{'pens': 7, 'pads': 4, 'tape': 6}",
        contains: ['if ', '.get(', 'else'],
        py: c`
          assert 'sell("glue", 1)' in code or "sell('glue', 1)" in code, 'Add sell("glue", 1) under the pens sale.'
          ns['sell']('pads', 1)
          assert ns['stock']['pads'] == 3, 'sell() should still take stock away when there is enough.'
        `,
      },
      hints: [
        'Inside sell, wrap the subtraction in: if stock.get(item, 0) >= qty:',
        'Then else: print("Not enough", item)',
        'def sell(item, qty):\n    if stock.get(item, 0) >= qty:\n        stock[item] = stock[item] - qty\n    else:\n        print("Not enough", item)',
      ],
      explain: '.get() treats missing items as 0, so you can\'t sell what you haven\'t got, and nothing crashes.',
    },
    {
      type: 'code',
      q: 'Deliveries! Under `sell()`, write `restock(item, qty)` that **adds** `qty` (use `.get(item, 0)` so new items work). Then call `restock("pads", 5)` and `restock("glue", 2)` above the print.',
      starter: S3,
      solution: S4,
      check: {
        output: "Not enough glue\n{'pens': 7, 'pads': 9, 'tape': 6, 'glue': 2}",
        contains: ['def restock'],
        py: c`
          assert ns.get('stock') == {'pens': 7, 'pads': 9, 'tape': 6, 'glue': 2}, 'stock should end with pads 9 and glue 2 added.'
          ns['restock']('clips', 4)
          assert ns['stock'].get('clips') == 4, 'restock() should add brand new items too.'
        `,
      },
      hints: [
        'def restock(item, qty):',
        'Inside: stock[item] = stock.get(item, 0) + qty',
        'def restock(item, qty):\n    stock[item] = stock.get(item, 0) + qty\n\nrestock("pads", 5)\nrestock("glue", 2)',
      ],
      explain: 'It\'s the counting pattern again! Glue is new, so it starts at 0 and goes up to 2.',
    },
    {
      type: 'code',
      q: 'Time for a report. Replace the last `print(stock)` with a loop over `stock.items()` that prints each item and qty, adding `"LOW"` when qty is less than 5 (like `glue 2 LOW`).',
      starter: S4,
      solution: S5,
      check: {
        output: 'Not enough glue\npens 7\npads 9\ntape 6\nglue 2 LOW',
        contains: ['.items()', 'if ', 'def sell', 'def restock'],
        notContains: ['print(stock)'],
      },
      hints: [
        'for item, qty in stock.items():',
        'Inside: if qty < 5: print(item, qty, "LOW"), else: print(item, qty)',
        'for item, qty in stock.items():\n    if qty < 5:\n        print(item, qty, "LOW")\n    else:\n        print(item, qty)',
      ],
      explain: 'Now the shop owner can see at a glance what to reorder.',
    },
    {
      type: 'code',
      q: 'A big tape sale! Add `sell("tape", 4)` just before the report loop. Then, at the very end, print `Total:` and the total of all stock using `sum()` and `.values()`.',
      starter: S5,
      solution: S6,
      check: {
        output: 'Not enough glue\npens 7\npads 9\ntape 2 LOW\nglue 2 LOW\nTotal: 20',
        contains: ['.values()', 'sum('],
        notContains: ['20'],
        py: c`assert 'sell("tape", 4)' in code or "sell('tape', 4)" in code, 'Add sell("tape", 4) before the report.'`,
      },
      hints: [
        'sell("tape", 4) goes on its own line, above for item, qty in ...',
        'The total line is not indented, so it runs once after the loop.',
        'print("Total:", sum(stock.values()))',
      ],
      explain: 'Tape dropped to 2, so the report flags it. And you\'ve got a running total of everything on the shelves.',
    },
    {
      type: 'learn',
      title: 'Your finished Stock Tracker',
      text: 'Here\'s the whole program you built. Run it and watch the shop update!',
      code: S6,
      run: true,
    },
    {
      type: 'learn',
      title: 'Shop open for business! 🎉',
      text: 'You built a real stock tracker: a dictionary of stock, two functions that change it safely, and a report that flags low stock.\n\nThis is exactly how inventory tools work, just with more items.\n\n**Try it yourself:** change the low-stock limit from 5 to 8, or add a new item with `restock()` and see it appear in the report.',
    },
  ],
};
