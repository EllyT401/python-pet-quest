"""PyPet Quest harness.

Runs a learner's code, captures what it prints, records what the pet did,
explains errors in beginner-friendly words and runs the challenge's checks.

The same file runs inside the app (Pyodide) and in tools/validate.mjs
(regular CPython), so every lesson can be tested before it ships.
"""

import builtins
import io
import json
import sys
import traceback

MAX_ACTIONS = 80
MAX_OUTPUT = 20000


class PetTired(Exception):
    pass


class Pet:
    """The learner's pet. Every method records an action the app animates."""

    def __init__(self, name, actions, hunger=6, happiness=5, energy=7):
        self.name = name
        self.hunger = hunger
        self.happiness = happiness
        self.energy = energy
        self._actions = actions

    def _do(self, action, **extra):
        if len(self._actions) >= MAX_ACTIONS:
            raise PetTired(
                f"{self.name} is worn out after {MAX_ACTIONS} actions! "
                "Is a loop running forever?"
            )
        entry = {"a": action}
        entry.update(extra)
        self._actions.append(entry)

    @staticmethod
    def _clamp(n):
        return max(0, min(10, n))

    def say(self, text="Hi!"):
        self._do("say", text=str(text))

    def jump(self):
        self.energy = self._clamp(self.energy - 1)
        self._do("jump")

    def spin(self):
        self.energy = self._clamp(self.energy - 1)
        self._do("spin")

    def dance(self):
        self.energy = self._clamp(self.energy - 1)
        self.happiness = self._clamp(self.happiness + 1)
        self._do("dance")

    def wave(self):
        self._do("wave")

    def eat(self, food="apple"):
        self.hunger = self._clamp(self.hunger - 2)
        self.happiness = self._clamp(self.happiness + 1)
        self._do("eat", food=str(food))

    def play(self, toy="ball"):
        self.happiness = self._clamp(self.happiness + 2)
        self.energy = self._clamp(self.energy - 1)
        self._do("play", toy=str(toy))

    def sleep(self):
        self.energy = 10
        self._do("sleep")

    def is_hungry(self):
        return self.hunger > 5

    def is_tired(self):
        return self.energy < 4

    def __repr__(self):
        return (
            f"<Pet {self.name}: hunger={self.hunger}, "
            f"happiness={self.happiness}, energy={self.energy}>"
        )


class _Output(io.StringIO):
    def write(self, s):
        if self.tell() > MAX_OUTPUT:
            raise PetTired("Whoa, that's a LOT of printing! Is a loop running forever?")
        return super().write(s)


FRIENDLY = {
    "NameError": "Python doesn't know that name. Check the spelling, and remember text needs \"quotes\" around it.",
    "SyntaxError": "Python couldn't understand the grammar of this line. Look for missing quotes, brackets ( ) or colons :",
    "IndentationError": "The spacing at the start of a line is off. Lines inside an if or loop need 4 spaces in front.",
    "TabError": "Mixing tabs and spaces confuses Python. Use the ⇥ key, which adds 4 spaces.",
    "TypeError": "Two things that don't mix were combined, like adding text to a number. Try str() or int() to convert.",
    "ValueError": "The value was the right type but didn't make sense, like int(\"hello\").",
    "ZeroDivisionError": "You can't divide by zero, even in Python!",
    "IndexError": "That position doesn't exist in the list. Remember counting starts at 0.",
    "KeyError": "That key isn't in the dictionary.",
    "AttributeError": "That thing doesn't have the method or property you asked for. Check the spelling after the dot.",
    "PetTired": "",
    "EOFError": "The code asked for more input() than this challenge provides.",
    "RecursionError": "A function kept calling itself forever.",
}


def _friendly_error(exc):
    name = type(exc).__name__
    line = None
    if isinstance(exc, SyntaxError):
        line = exc.lineno
        msg = exc.msg
    else:
        msg = str(exc)
        for frame in traceback.extract_tb(exc.__traceback__):
            if frame.filename == "<your code>":
                line = frame.lineno
    return {
        "type": name,
        "message": msg,
        "line": line,
        "hint": FRIENDLY.get(name, ""),
    }


def _norm(text):
    lines = [ln.rstrip() for ln in str(text).replace("\r\n", "\n").split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def run(code, options=None):
    """Run learner code. options: inputs, check, pet_name, pet_stats."""
    options = options or {}
    inputs = list(options.get("inputs") or [])
    check = options.get("check") or {}
    stats = options.get("pet_stats") or {}

    actions = []
    pet = Pet(options.get("pet_name") or "Pet", actions, **stats)
    out = _Output()

    def fake_input(prompt=""):
        out.write(str(prompt))
        if not inputs:
            raise EOFError("No more input available")
        value = str(inputs.pop(0))
        out.write(value + "\n")
        return value

    ns = {"__name__": "__main__", "pet": pet, "input": fake_input}
    result = {"ok": True, "output": "", "error": None, "actions": actions, "passed": None, "feedback": ""}

    real_stdout = sys.stdout
    sys.stdout = out
    try:
        exec(compile(code, "<your code>", "exec"), ns)
    except KeyboardInterrupt:
        raise
    except BaseException as exc:  # noqa: BLE001 - we report every error to the learner
        result["ok"] = False
        result["error"] = _friendly_error(exc)
    finally:
        sys.stdout = real_stdout

    result["output"] = out.getvalue()

    if not check:
        return result

    if not result["ok"]:
        result["passed"] = False
        result["feedback"] = "Your code hit an error, so it couldn't be checked yet. Fix the error first."
        return result

    result["passed"], result["feedback"] = _check(code, result["output"], actions, ns, pet, check)
    return result


def _check(code, output, actions, ns, pet, check):
    for token in check.get("contains") or []:
        if token not in code:
            return False, f"Try using `{token.strip()}` in your code."
    for token in check.get("notContains") or []:
        if token in code:
            return False, f"Try solving it without `{token.strip()}`."
    if "output" in check:
        expected = _norm(check["output"])
        got = _norm(output)
        if got != expected:
            if got.lower() == expected.lower():
                return False, "So close! Check your capital letters."
            if got.replace(" ", "") == expected.replace(" ", ""):
                return False, "So close! Check the spaces."
            return False, "The output isn't quite what was expected. Compare your output with the goal."
    if check.get("py"):
        env = {
            "output": output,
            "lines": _norm(output).split("\n") if _norm(output) else [],
            "code": code,
            "actions": actions,
            "acts": [a["a"] for a in actions],
            "ns": ns,
            "pet": pet,
        }
        try:
            exec(check["py"], env)
        except AssertionError as exc:
            return False, str(exc) or "Not quite. Check the goal again."
        except Exception as exc:  # noqa: BLE001
            return False, f"Not quite ({type(exc).__name__}). Check the goal again."
    return True, ""


def run_json(code, options_json):
    return json.dumps(run(code, json.loads(options_json)))
