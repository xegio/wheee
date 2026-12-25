#!/usr/bin/env python3
"""Log one source that was read: add it to reading-log.md and tell the dashboard.

    python3 tools/readlog.py "Title of the page or paper" "https://address"

It adds one line to reading-log.md in the root of the repository, under a heading
for the current stage, unless the address is already in the file. Then it passes
the same title and address to tools/progress.py, which counts it for the
dashboard. It never fails loudly and the exit code is always 0. Standard library only.
"""
import json, os, re, subprocess, sys

try:
    import fcntl
except ImportError:
    fcntl = None

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(HERE, "reading-log.md")
HEAD = ("# Reading log\n\nEvery source read during the run, in the order it was first read, "
        "with its title and its link. Sources are grouped by the stage in which they were read.\n")
STAGES = {1: "Plan", 2: "Understand people", 3: "Filter and check the gap", 4: "Choose, and develop the concept",
          5: "Design the product", 6: "Prepare for peer review", 7: "Peer review", 8: "Build"}


def key(url):
    """The same idea of "the same address" that the tracker uses."""
    for a, b in (("%20", " "), ("%28", "("), ("%29", ")")):
        url = url.replace(a, b)
    return url.split("#")[0].rstrip("/").lower()


def clean(s):
    return " ".join("".join(c if c.isprintable() else " " for c in str(s or "")).split())


def stage():
    """The stage the tracker was last told about, or None."""
    try:
        d = subprocess.run(["git", "rev-parse", "--git-common-dir"], cwd=HERE, capture_output=True, text=True,
                           stdin=subprocess.DEVNULL, timeout=10).stdout.strip() or ".git"
        with open(os.path.join(HERE, d, "progress", "calls.json"), encoding="utf-8") as f:
            return int(json.load(f)["stage"]["v"])
    except Exception:
        return None


def line_for(title, url):
    title = clean(title).replace("\\", "").replace("[", "(").replace("]", ")") or url
    link = url.replace(" ", "%20").replace("(", "%28").replace(")", "%29").replace("<", "%3C").replace(">", "%3E")
    return "- [%s](%s)\n" % (title, link)


def add(title, url, stage_no=None):
    """Append the source unless its address is already logged. Return True if a line was added."""
    url = clean(url)
    if not re.match(r"https?://", url):
        return False
    n = stage_no if stage_no is not None else stage()
    heading = "## Stage %d: %s\n" % (n, STAGES.get(n, "")) if n else "## Before Stage 1\n"
    with open(LOG, "a+", encoding="utf-8") as f:
        if fcntl:
            fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        text = f.read()
        logged = {key(u) for u in re.findall(r"\]\((https?://[^)\s]+)\)", text)}
        if key(url) in logged:
            return False
        out = "" if text else HEAD
        last = [l for l in text.splitlines() if l.startswith("## ")]
        if not last or last[-1].strip() != heading.strip():
            out += "\n" + heading + "\n"
        f.seek(0, os.SEEK_END)
        f.write(out + line_for(title, url))
    return True


def main(argv):
    words = [a for a in argv if a != "add"]
    url = next((w for w in words if re.match(r"https?://", w)), "")
    title = " ".join(w for w in words if w != url)
    if not url:
        print(__doc__)
        return
    try:
        add(title, url)
    finally:
        subprocess.run([sys.executable, os.path.join(HERE, "tools", "progress.py"), "read", title, url],
                       stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except BaseException:
        pass
    sys.exit(0)
