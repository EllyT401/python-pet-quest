"""Reads a JSON list of jobs on stdin, runs each through py/harness.py, prints results as JSON."""
import json
import os
import signal
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "py"))
import harness  # noqa: E402


class Timeout(Exception):
    pass


def _alarm(signum, frame):
    raise Timeout()


signal.signal(signal.SIGALRM, _alarm)

jobs = json.load(sys.stdin)
results = []
for job in jobs:
    signal.alarm(3)
    try:
        res = harness.run(job["code"], job.get("options") or {})
    except Timeout:
        res = {"ok": False, "error": {"type": "Timeout", "message": "took over 3s"}, "passed": False, "output": ""}
    finally:
        signal.alarm(0)
    res.pop("actions", None)
    results.append(res)
json.dump(results, sys.stdout)
