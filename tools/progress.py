#!/usr/bin/env python3
"""Progress tracker for the private dashboard. Standard library only.

    python3 tools/progress.py setup LIVE_URL LIVE_KEY
    python3 tools/progress.py check
    python3 tools/progress.py stage 2 "What I am doing now" --candidate 1
    python3 tools/progress.py now "What I am doing now"
    python3 tools/progress.py read "Title of the page or paper" "https://address"
    python3 tools/progress.py decide "What I picked, dropped or changed, and why"
    python3 tools/progress.py done "One line on the result"

Each command only writes a small file under .git and returns. A background
watcher, started by the same commands, counts lines of code and sends the status
to the dashboard every 3 seconds. The address and key stay under .git, which
can't be committed, and are never printed. Nothing is committed or pushed, and
nothing in the working tree changes, except that "decide" adds a line to
DECISIONS.md. Every failure is quiet and the exit code is always 0.
"""
import difflib, json, os, re, ssl, subprocess, sys, threading, time, urllib.error, urllib.request, uuid
from datetime import datetime, timedelta, timezone

try:
    import fcntl
except ImportError:
    fcntl = None

TICK = 3            # seconds between updates
ACTIVE = 900        # a count from another copy stays valid this long
GIVE_UP = 12 * 3600 # the watcher stops after this long with no activity

CODE = set("""py js jsx ts tsx mjs cjs html htm css scss sass less vue svelte astro java kt kts swift m mm h hpp
hh c cc cpp cxx cs go rs rb php dart scala clj ex exs erl hs ml fs lua pl r jl sh bash zsh ps1 bat sql graphql
gql proto gradle groovy cmake tf wgsl glsl metal nim zig v elm""".split())
SKIP = set("""node_modules vendor dist build out target .git .next .nuxt .svelte-kit .venv venv env __pycache__
Pods DerivedData .gradle .dart_tool .expo coverage site-packages third_party bower_components .cache""".split())
SECRET = re.compile(r"(api|secret|access|private|auth|signing)[_-]?key|secret|token|passw|pwd|credential|bearer|"
                    r"authorization|-----BEGIN|[A-Za-z0-9+/_=-]{32,}|[\w.+-]+@[\w-]+\.\w+|://[^/\s]+:[^/\s]+@", re.I)
ENV = dict(os.environ, GIT_TERMINAL_PROMPT="0", GIT_OPTIONAL_LOCKS="0", LC_ALL="C")
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(*args, cwd=None, timeout=25):
    """Return (ok, stdout, stderr). Never raises."""
    try:
        p = subprocess.run(["git", *args], stdin=subprocess.DEVNULL,
                           capture_output=True, text=True, encoding="utf-8", errors="replace",
                           env=ENV, cwd=cwd or HERE, timeout=timeout)
        return p.returncode == 0, p.stdout.strip(), p.stderr.strip()
    except Exception as e:
        return False, "", str(e)


def state_dir():
    ok, out, _ = git("rev-parse", "--git-common-dir")
    d = os.path.join(HERE, out if ok and out else ".git")
    d = os.path.join(os.path.abspath(d), "progress")
    os.makedirs(d, exist_ok=True)
    return d


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save(path, obj):
    tmp = "%s.%s" % (path, uuid.uuid4().hex[:8])
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f)
    os.replace(tmp, path)


class Lock:
    """A file lock. ok is False if it could not be had in time."""
    def __init__(self, path, wait=5.0):
        self.path, self.wait, self.ok, self.f = path, wait, False, None

    def __enter__(self):
        try:
            self.f = open(self.path, "a")
            end = time.time() + self.wait
            while True:
                try:
                    if fcntl:
                        fcntl.flock(self.f, fcntl.LOCK_EX | fcntl.LOCK_NB)
                    self.ok = True
                    break
                except OSError:
                    if time.time() >= end:
                        break
                    time.sleep(0.05)
        except Exception:
            pass
        return self

    def __exit__(self, *a):
        if self.f:
            self.f.close()


def clean(s, n):
    s = " ".join("".join(c if c.isprintable() else " " for c in str(s or "")).split())
    return s if len(s) <= n else s[:n - 1].rstrip() + "…"


# ---------- What the commands record (calls.json, shared by every agent in this copy) ----------

def record(d, change):
    with Lock(os.path.join(d, "calls.lock")) as lk:
        if not lk.ok:
            return
        p = os.path.join(d, "calls.json")
        c = load(p, None) or {"writer": uuid.uuid4().hex[:8], "docs": 0, "reads": [], "seen": []}
        change(c, int(time.time()))
        save(p, c)


def set_stage(c, t, stage=None, now=None, candidate=None):
    if stage is not None:
        c["stage"] = {"v": stage, "at": t}
        c.setdefault("started_at", t)
        c["finished"] = {"v": None, "at": t}
    if now:
        c["now"] = {"v": clean(now, 220), "at": t}
    if candidate is not None:
        c["candidate"] = {"v": candidate, "at": t}
    c["call_at"] = t


def add_read(c, t, title, url):
    url = clean(url, 500)
    m = re.match(r"https?://(?:[^/@\s]*@)?([^/:?#\s]+)", url)
    key = (url or clean(title, 200)).split("#")[0].rstrip("/").lower()
    c["call_at"] = t
    if key in c["seen"]:
        return
    c["seen"] = (c["seen"] + [key])[-5000:]
    c["docs"] += 1
    site = re.sub(r"^www\.", "", m.group(1)) if m else ""
    c["reads"] = ([{"title": clean(title, 140) or site or "Untitled", "site": clean(site, 80), "at": t,
                    "url": url if url.startswith("https://") and "@" not in url.split("/")[2] else ""}]
                  + c["reads"])[:10]


def decide(text):
    """One line in DECISIONS.md, oldest first, Arizona time."""
    root = HERE
    p = os.path.join(root, "DECISIONS.md")
    stage = ((load(os.path.join(state_dir(), "calls.json"), {}) or {}).get("stage") or {}).get("v")
    when = datetime.now(timezone(timedelta(hours=-7))).strftime("%Y-%m-%d %H:%M MST")
    line = "- **%s%s:** %s\n" % (when, ", Stage %s" % stage if stage else "", clean(text, 300))
    new = not os.path.exists(p)
    with open(p, "a", encoding="utf-8") as f:
        f.write(("# Decisions\n\nPrepared by [Beast], 2026\n\nOne line each time something is picked, dropped or "
                 "changed, and why. Oldest first.\n\n" if new else "") + line)


def decisions(root):
    try:
        with open(os.path.join(root, "DECISIONS.md"), encoding="utf-8", errors="replace") as f:
            rows = [l[2:] for l in f if l.startswith("- ")]
        return len(rows), [clean(r.replace("**", ""), 360) for r in rows[-8:]][::-1]
    except Exception:
        return 0, []


# ---------- Counting code ----------

class Counter:
    def __init__(self):
        self.files, self.trees, self.change, self.touched = {}, set(), None, 0

    def scan(self):
        ok, out, _ = git("worktree", "list", "--porcelain")
        roots = [l[9:] for l in out.splitlines() if l.startswith("worktree ")] if ok else [HERE]
        best, changed = 0, []
        for root in roots:
            if not os.path.isdir(root):
                continue
            ok, out, _ = git("ls-files", "-z", "-co", "--exclude-standard", cwd=root)
            if not ok:
                return None
            total, first = 0, root not in self.trees
            for rel in set(out.split("\0")):
                if not rel or SKIP & set(rel.split("/")[:-1]):
                    continue
                full = os.path.join(root, rel)
                try:
                    st = os.lstat(full)
                except OSError:
                    continue
                if rel != "DECISIONS.md":
                    self.touched = max(self.touched, int(st.st_mtime))
                name = rel.rsplit("/", 1)[-1].lower()
                if rel == "tools/progress.py" or "." not in name or name.rsplit(".", 1)[1] not in CODE \
                        or ".min." in name or st.st_size > 1000000 or os.path.islink(full):
                    continue
                sig, old = (st.st_mtime_ns, st.st_size), self.files.get(full)
                if not old or old[0] != sig:
                    try:
                        with open(full, encoding="utf-8", errors="replace") as f:
                            lines = f.read().splitlines()
                    except OSError:
                        continue
                    if not first and (not old or old[2] != lines):
                        changed.append((sig[0], rel, old[2] if old else [], lines))
                    old = self.files[full] = (sig, sum(1 for l in lines if l.strip()), lines)
                total += old[1]
            self.trees.add(root)
            best = max(best, total)
        if changed:
            self.describe(*max(changed, key=lambda c: c[0]))
        self.touched = min(self.touched, int(time.time()))
        return best

    def describe(self, ns, rel, old, new):
        if len(old) + len(new) > 6000:
            added, removed, body = max(0, len(new) - len(old)), max(0, len(old) - len(new)), []
        else:
            body = [l for l in difflib.unified_diff(old, new, n=0, lineterm="")][2:]
            body = [l for l in body if not l.startswith("@@")]
            added = sum(l[0] == "+" for l in body)
            removed = len(body) - added
        body = [l for l in body if l[1:].strip()]
        show = [l[0] + l[1:].replace("\t", "  ")[:140].rstrip() for l in body[:10]]
        if any(SECRET.search(l) for l in body[:10]):
            show = []
        self.change = {"file": clean(rel, 160), "at": int(ns / 1e9), "added": added, "removed": removed,
                       "snippet": show, "more": max(0, len(body) - len(show)) if show else 0}


# ---------- Building and sending the status ----------

def build(d, counter, loc):
    """The whole status of this copy. The dashboard combines copies by itself."""
    c, now = load(os.path.join(d, "calls.json"), {}), int(time.time())
    kept = load(os.path.join(d, "last.json"), {})       # survives a restart of the watcher
    if loc is None:
        loc = kept.get("loc", 0)
    change = counter.change or kept.get("change")
    if [loc, change] != [kept.get("loc"), kept.get("change")]:
        save(os.path.join(d, "last.json"), {"loc": loc, "change": change})
    me = c.get("writer", "unknown")
    total, rows = decisions(HERE)
    return me, {"v": 2, "updated_at": now, "started_at": c.get("started_at"),
                "stage": c.get("stage"), "now": c.get("now"), "candidate": c.get("candidate"),
                "finished": c.get("finished"), "docs": c.get("docs", 0), "docs_by": {me: c.get("docs", 0)},
                "reads": c.get("reads", []), "loc": loc, "loc_by": {me: [loc, now]}, "change": change,
                "decisions_total": total, "decisions": rows,
                "activity_at": max(c.get("call_at") or 0, counter.touched) or None}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a):
        return None


def live_config(d):
    c = load(os.path.join(d, "live.json"), {})
    url, key = c.get("url") or os.environ.get("LIVE_URL", ""), c.get("key") or os.environ.get("LIVE_KEY", "")
    url = url.strip().rstrip("/")
    ok = re.match(r"https://[^/@\s]+", url) or re.match(r"http://(127\.0\.0\.1|localhost):\d+$", url)
    return (url, key.strip()) if ok and key.strip() else None


def opener():
    ctx = ssl.create_default_context()
    for name in ("SSL_CERT_FILE", "REQUESTS_CA_BUNDLE", "NODE_EXTRA_CA_CERTS"):
        try:
            if os.environ.get(name):
                ctx.load_verify_locations(os.environ[name])
        except Exception:
            pass
    return urllib.request.build_opener(NoRedirect, urllib.request.HTTPSHandler(context=ctx))


def send(conf, me, state, timeout=4):
    """Return '' if the dashboard took it, else a reason that never holds the address or the key."""
    try:
        body = json.dumps({"source": "wheee-" + me, "state": state}).encode()
        if len(body) > 64000:
            body = json.dumps({"source": "wheee-" + me, "state": dict(state, change=None, decisions=[])}).encode()
        req = urllib.request.Request(conf[0] + "/update", data=body, method="POST", headers={
            "Content-Type": "application/json", "X-Key": conf[1], "User-Agent": "progress-tracker"})
        with opener().open(req, timeout=timeout) as f:
            f.read(1000)
        return ""
    except urllib.error.HTTPError as e:
        return "it answered with error %d" % e.code
    except Exception as e:
        if "unnel connection failed" in str(e):
            return "this environment's network settings block it"
        return "no answer (%s)" % type(getattr(e, "reason", e)).__name__


def send_once(d, timeout=4):
    conf = live_config(d)
    if not conf:
        return "not set up"
    counter = Counter()
    why = send(conf, *build(d, counter, counter.scan()), timeout=timeout)
    if not why:
        save(os.path.join(d, "beat.json"), {"at": int(time.time())})
    return why


# ---------- The watcher ----------

def watch(d):
    with Lock(os.path.join(d, "watch.lock"), 0) as lk:
        if not lk.ok:
            return
        counter, fails, wait_until, code = Counter(), 0, 0, os.path.getmtime(__file__)
        while os.path.isdir(d):
            begin = time.time()
            try:
                me, state = build(d, counter, counter.scan())
                conf = live_config(d)
                if conf and time.time() >= wait_until:
                    if send(conf, me, state):
                        fails += 1
                        wait_until = time.time() + min(15, TICK * fails)
                    else:
                        fails = 0
                        save(os.path.join(d, "beat.json"), {"at": int(time.time())})
                        if (state["finished"] or {}).get("v"):
                            return
                if time.time() - (state["activity_at"] or 0) > GIVE_UP or os.path.getmtime(__file__) != code:
                    return
            except Exception as e:
                try:
                    with open(os.path.join(d, "error.txt"), "w") as f:
                        f.write(type(e).__name__)
                except Exception:
                    pass
            spent = time.time() - begin
            time.sleep(max(TICK - spent, min(spent * 5, 60) if spent > 1 else 0.5))


def ensure_watch(d):
    """Start the watcher if it is not running. If it can't live here, send now and then instead."""
    with Lock(os.path.join(d, "watch.lock"), 0) as lk:
        running = not lk.ok
    if not running:
        subprocess.Popen([sys.executable, os.path.abspath(__file__), "watch"], cwd=HERE, stdin=subprocess.DEVNULL,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        p = os.path.join(d, "spawn.json")
        s = load(p, {"n": 0})
        beat = load(os.path.join(d, "beat.json"), {"at": 0})["at"]
        save(p, {"n": s["n"] + 1, "at": int(time.time())})
        if s["n"] >= 2 and time.time() - max(beat, s.get("inline", 0)) > 60:
            save(p, {"n": s["n"] + 1, "at": int(time.time()), "inline": int(time.time())})
            send_once(d)


def main(argv):
    cmd, args = (argv[0] if argv else "help"), argv[1:]
    opts, words = {}, []
    it = iter(args)
    for a in it:
        if a.startswith("--") and a[2:].split("=")[0] in ("candidate", "title", "url", "now"):
            k, _, v = a[2:].partition("=")
            opts[k] = v or next(it, "")
        else:
            words.append(a)
    num = lambda s: int(re.sub(r"\D", "", str(s)) or 0) or None
    d = state_dir()
    if cmd == "watch":
        return watch(d)
    if cmd == "setup":
        p = os.path.join(d, "live.json")
        save(p, {"url": words[0] if words else "", "key": words[1] if len(words) > 1 else ""})
        os.chmod(p, 0o600)
        cmd = "check"
    if cmd == "check":
        record(d, lambda c, t: c.update(call_at=t))
        why = send_once(d, 10)
        if not why:
            print("The dashboard answered. The tracker is working.")
        elif why == "not set up":
            print("The tracker has no https address and key for the dashboard. Carry on without it.")
        else:
            print("The dashboard did not take the update: %s. The tracker will keep trying quietly. Carry on." % why)
        if why != "not set up":
            ensure_watch(d)
        return
    if cmd == "stage" and words and num(words[0]) and 1 <= num(words[0]) <= 8:
        text = opts.get("now") or " ".join(words[1:])
        record(d, lambda c, t: set_stage(c, t, num(words[0]), text, num(opts.get("candidate"))))
    elif cmd == "now":
        record(d, lambda c, t: set_stage(c, t, None, " ".join(words), num(opts.get("candidate"))))
    elif cmd == "read" and (words or opts):
        url = opts.get("url") or next((w for w in words if re.match(r"https?://", w)), "")
        title = opts.get("title") or " ".join(w for w in words if w != url)
        record(d, lambda c, t: add_read(c, t, title, url))
    elif cmd == "decide" and words:
        decide(" ".join(words))
        record(d, lambda c, t: c.update(call_at=t))
    elif cmd == "done":
        def fin(c, t):
            set_stage(c, t, None, " ".join(words))
            c["finished"] = {"v": t, "at": t}
        record(d, fin)
    elif cmd == "reset":
        for f in ("calls.json", "last.json", "beat.json", "spawn.json"):
            if os.path.exists(os.path.join(d, f)):
                os.remove(os.path.join(d, f))
        return
    else:
        print(__doc__)
        return
    ensure_watch(d)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except BaseException as e:
        if len(sys.argv) > 1 and sys.argv[1] in ("check", "setup"):
            print("Tracker could not run: %s. Carry on without it." % type(e).__name__)
    sys.exit(0)
