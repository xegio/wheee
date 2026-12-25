#!/usr/bin/env python3
"""Progress tracker for the live page. Standard library only.

    python3 tools/progress.py setup LIVE_URL LIVE_KEY
    python3 tools/progress.py check
    python3 tools/progress.py stage 2 "What I am doing now" --candidate 1
    python3 tools/progress.py now "What I am doing now"
    python3 tools/progress.py read "Title of the page or paper" "https://address"
    python3 tools/progress.py decide "What I picked, dropped or changed, and why"
    python3 tools/progress.py done "One line on the result"

Each command only writes a small file under .git and returns. A background
watcher, started by the same commands, counts lines of code every 3 seconds and
publishes status.json to the "status" branch, which holds that one file in one
commit. If "setup" was given a live service, it also sends the same status there
every 3 seconds. The address and key stay under .git, which can't be committed,
and are never printed. It never touches the working tree or the index, except that "decide"
adds a line to DECISIONS.md. Every failure is quiet and the exit code is always 0.
"""
import difflib, json, os, random, re, ssl, subprocess, sys, threading, time, urllib.error, urllib.request, uuid
from datetime import datetime, timedelta, timezone

try:
    import fcntl
except ImportError:
    fcntl = None

TICK = 3            # seconds between samples
PACE = 60           # seconds between pushes to the status branch
MAIN_PACE = 900     # seconds between pushes when only main accepts them
WINDOW = 360        # seconds of samples kept for the page
ACTIVE = 900        # a count from another copy stays valid this long
GIVE_UP = 12 * 3600 # the watcher stops after this long with no activity
BRANCH = "status"

CODE = set("""py js jsx ts tsx mjs cjs html htm css scss sass less vue svelte astro java kt kts swift m mm h hpp
hh c cc cpp cxx cs go rs rb php dart scala clj ex exs erl hs ml fs lua pl r jl sh bash zsh ps1 bat sql graphql
gql proto gradle groovy cmake tf wgsl glsl metal nim zig v elm""".split())
SKIP = set("""node_modules vendor dist build out target .git .next .nuxt .svelte-kit .venv venv env __pycache__
Pods DerivedData .gradle .dart_tool .expo coverage site-packages third_party bower_components .cache""".split())
SECRET = re.compile(r"(api|secret|access|private|auth|signing)[_-]?key|secret|token|passw|pwd|credential|bearer|"
                    r"authorization|-----BEGIN|[A-Za-z0-9+/_=-]{32,}|[\w.+-]+@[\w-]+\.\w+|://[^/\s]+:[^/\s]+@", re.I)
ENV = dict(os.environ, GIT_TERMINAL_PROMPT="0", GIT_OPTIONAL_LOCKS="0", GIT_ASKPASS="true", LC_ALL="C",
           GIT_AUTHOR_NAME="Claude", GIT_AUTHOR_EMAIL="noreply@anthropic.com",
           GIT_COMMITTER_NAME="Claude", GIT_COMMITTER_EMAIL="noreply@anthropic.com")
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(*args, data=None, cwd=None, timeout=25):
    """Return (ok, stdout, stderr). Never raises."""
    try:
        p = subprocess.run(["git", "-c", "gc.auto=0", "-c", "maintenance.auto=false", *args], input=data,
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


# ---------- Merging and publishing ----------

def newest(a, b):
    a, b = a or {"v": None, "at": 0}, b or {"v": None, "at": 0}
    return b if b["at"] >= a["at"] else a


def merge(remote, c, live):
    """Combine what is published with what this copy knows. Safe to repeat."""
    r, now, me = remote or {}, int(time.time()), c.get("writer", "unknown")
    out = {"v": 1, "updated_at": now}
    for k in ("stage", "now", "candidate", "finished"):
        out[k] = newest(r.get(k), c.get(k))
    starts = [x for x in (r.get("started_at"), c.get("started_at")) if x]
    out["started_at"] = min(starts) if starts else None
    by = dict(r.get("docs_by") or {})
    by[me] = max(by.get(me, 0), c.get("docs", 0))
    out["docs_by"], out["docs"] = by, sum(by.values())
    seen, reads = set(), []
    for x in sorted((r.get("reads") or []) + c.get("reads", []), key=lambda x: -x["at"]):
        key = x.get("url") or x["title"]
        if key not in seen:
            seen.add(key)
            reads.append(x)
    out["reads"] = reads[:10]
    loc = dict(r.get("loc_by") or {})
    if live.get("loc") is not None:
        loc[me] = [live["loc"], now]
    top = max([x[1] for x in loc.values()] or [0])
    loc = {k: x for k, x in loc.items() if x[1] >= top - ACTIVE}
    out["loc_by"], out["loc"] = loc, max([x[0] for x in loc.values()] or [0])
    # Samples from this copy count its own files. Lift them to the totals across copies.
    others_loc = max([x[0] for k, x in loc.items() if k != me] or [0])
    others_docs = out["docs"] - by[me]
    s = {x[0]: x for x in r.get("samples") or []}
    s.update({t: [t, max(l, others_loc), n + others_docs] for t, l, n in live.get("samples", [])})
    s = [s[t] for t in sorted(s)]
    cut = now - WINDOW
    s = [x for i, x in enumerate(s) if x[0] >= cut or i + 1 == len(s) or s[i + 1][0] >= cut]
    out["samples"] = [x for i, x in enumerate(s) if i == 0 or x[1:] != s[i - 1][1:]]
    out["change"] = max([x for x in (r.get("change"), live.get("change")) if x], key=lambda x: x["at"], default=None)
    n, rows = live.get("decisions") or (0, [])
    if n >= r.get("decisions_total", 0):
        out["decisions_total"], out["decisions"] = n, rows
    else:
        out["decisions_total"], out["decisions"] = r["decisions_total"], r.get("decisions", [])
    out["activity_at"] = max(r.get("activity_at") or 0, c.get("call_at") or 0, live.get("touched") or 0) or None
    return out


RACE = re.compile(r"stale info|fetch first|non-fast-forward|cannot lock ref|already exists|failed to update ref", re.I)
REFUSED = re.compile(r"\b40[13]\b|denied|declined|protected|not permitted|not allowed|forbidden|rejected", re.I)


class Publisher:
    def __init__(self, d):
        ok, out, _ = git("remote")
        names = out.split() if ok else []
        self.remote = "origin" if "origin" in names or not names else names[0]
        self.d, self.known, self.route, self.refusals, self.error = d, None, BRANCH, 0, ""

    def look(self, branch):
        """Read the published file. Returns (sha or '', state), or None if the remote can't be reached."""
        ok, out, err = git("ls-remote", self.remote, "refs/heads/" + branch)
        if not ok:
            self.error = err
            return None
        if not out:
            return "", {}
        sha = out.split()[0]
        ok, _, err = git("fetch", "-q", "--no-tags", "--no-write-fetch-head", self.remote,
                         "+refs/heads/%s:refs/progress/%s" % (branch, branch))
        if not ok:
            self.error = err
            return None
        ok, sha, _ = git("rev-parse", "refs/progress/" + branch)
        ok, text, _ = git("show", sha + ":status.json")
        try:
            state = json.loads(text) if ok else {}
        except ValueError:
            state = {}
        return sha, state if isinstance(state, dict) else {}

    def commit(self, state, parent=None):
        ok, blob, _ = git("hash-object", "-w", "--stdin", data=json.dumps(state, ensure_ascii=False, indent=1) + "\n")
        tree = "100644 blob %s\tstatus.json\n" % blob
        if parent and self.route == "main":
            _, listing, _ = git("ls-tree", parent)
            tree = "".join(l + "\n" for l in listing.splitlines() if not l.endswith("\tstatus.json")) + tree
        ok, tree, _ = git("mktree", data=tree)
        args = ["commit-tree", tree, "-m", "Progress update [skip ci]"] + (["-p", parent] if parent else [])
        ok, sha, err = git(*args)
        return sha if ok else ""

    def push(self, sha, old, force):
        args = ["push", "-q", "--no-verify"]
        if force:
            args.append("--force-with-lease=refs/heads/%s:%s" % (self.route, old))
        ok, _, err = git(*args, self.remote, "%s:refs/heads/%s" % (sha, self.route))
        self.error = "" if ok else err
        return ok

    def publish(self, build, fresh=False):
        """build(remote_state) gives the new state. True if it was published."""
        for attempt in range(5):
            if self.known is None or self.route == "main":
                self.known = self.look(self.route)
                if self.known is None:
                    return False
            old, remote = self.known
            state = build({} if fresh else remote)
            if self.route == "main":
                if not old:
                    return False
                sha = self.commit(state, old)
                ok = bool(sha) and self.push(sha, old, False)
            else:
                sha = self.commit(state)
                ok = bool(sha) and self.push(sha, old, True)
                if not ok and old and REFUSED.search(self.error) and not RACE.search(self.error):
                    sha = self.commit(state, old)          # rewriting refused: add a commit instead
                    ok = bool(sha) and self.push(sha, old, True)
            if ok:
                self.known, self.refusals = (sha, state), 0
                return True
            self.known = None
            if RACE.search(self.error):
                time.sleep(random.uniform(0.2, 1.5) * (attempt + 1))
                continue
            if self.route == BRANCH and REFUSED.search(self.error):
                self.refusals += 1
                if self.refusals >= 2:
                    self.route = "main"
                continue
            return False
        return False

    def pace(self):
        return MAIN_PACE if self.route == "main" else PACE


# ---------- The live service ----------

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


def send_live(conf, state, me, timeout=4, op=None):
    """Return '' if the service took it, else a reason that never holds the address or the key."""
    try:
        state = dict(state)
        body = lambda: json.dumps({"source": "wheee-" + me, "state": state}).encode()
        while len(body()) > 64000 and state.get("samples"):
            state["samples"] = state["samples"][len(state["samples"]) // 2 + 1:]
        req = urllib.request.Request(conf[0] + "/update", data=body(), method="POST", headers={
            "Content-Type": "application/json", "X-Key": conf[1], "User-Agent": "progress-tracker"})
        with (op or opener()).open(req, timeout=timeout) as f:
            f.read(1000)
        return ""
    except urllib.error.HTTPError as e:
        return "it answered with error %d" % e.code
    except Exception as e:
        return "no answer (%s)" % type(getattr(e, "reason", e)).__name__


def live_loop(d, box):
    """Runs beside the watcher so a slow service never delays the GitHub copy, or the other way round."""
    op, fails = None, 0
    while not box.get("stop"):
        try:
            conf = live_config(d)
            if conf and box.get("state"):
                op = op or opener()
                state = box["state"]()
                fails = fails + 1 if send_live(conf, state, box["me"], op=op) else 0
        except Exception:
            fails += 1
        time.sleep(min(60, TICK * 2 ** min(fails, 5)))


def snapshot(counter):
    loc, d = counter.scan(), state_dir()
    docs = (load(os.path.join(d, "calls.json"), {}) or {}).get("docs", 0)
    return {"loc": loc, "change": counter.change, "touched": counter.touched, "decisions": decisions(HERE),
            "samples": [[int(time.time()), loc, docs]] if loc is not None else []}


def publish_once(d, fresh=False):
    pub, live = Publisher(d), snapshot(Counter())
    ok = pub.publish(lambda r: merge(r, load(os.path.join(d, "calls.json"), {}), live), fresh)
    if ok:
        save(os.path.join(d, "beat.json"), {"at": int(time.time()), "route": pub.route})
    return ok, pub


# ---------- The watcher ----------

def watch(d):
    with Lock(os.path.join(d, "watch.lock"), 0) as lk:
        if not lk.ok:
            return
        calls, counter, pub = os.path.join(d, "calls.json"), Counter(), Publisher(d)
        samples, loc, last_push, fails, wait_until = [], None, 0, 0, 0
        box = {}
        threading.Thread(target=live_loop, args=(d, box), daemon=True).start()
        while os.path.isdir(d):
            begin = time.time()
            try:
                n = counter.scan()
                loc = loc if n is None else n
                c = load(calls, {}) or {}
                t = int(time.time())
                if loc is not None and (not samples or samples[-1][1:] != [loc, c.get("docs", 0)]):
                    samples.append([t, loc, c.get("docs", 0)])
                while len(samples) > 1 and samples[1][0] < t - WINDOW:
                    samples.pop(0)
                finished = (c.get("finished") or {}).get("v")
                live = {"loc": loc, "samples": samples, "change": counter.change, "touched": counter.touched,
                        "decisions": decisions(HERE)}
                box["me"] = c.get("writer", "unknown")
                box["state"] = lambda c=c, live=live: merge((pub.known or ("", {}))[1], c, live)
                if t >= wait_until and t - last_push >= (0 if finished else pub.pace()):
                    if pub.publish(lambda r: merge(r, c, live)):
                        last_push, fails = t, 0
                        save(os.path.join(d, "beat.json"), {"at": t, "route": pub.route})
                        if finished:
                            time.sleep(TICK * 3)    # let the live service hear it too
                            return
                    else:
                        fails += 1
                        wait_until = time.time() + min(300, 15 * 2 ** min(fails, 5))
                if t - max(c.get("call_at") or 0, counter.touched) > GIVE_UP:
                    return
            except Exception as e:
                try:
                    with open(os.path.join(d, "error.txt"), "w") as f:
                        f.write(repr(e))
                except Exception:
                    pass
            spent = time.time() - begin
            time.sleep(max(TICK - spent, min(spent * 5, 60) if spent > 1 else 0.5))


def ensure_watch(d):
    """Start the watcher if it is not running. If it can't live here, publish now and then instead."""
    with Lock(os.path.join(d, "watch.lock"), 0) as lk:
        running = not lk.ok
    if not running:
        subprocess.Popen([sys.executable, os.path.abspath(__file__), "watch"], cwd=HERE, stdin=subprocess.DEVNULL,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
        p = os.path.join(d, "spawn.json")
        s = load(p, {"n": 0})
        beat = load(os.path.join(d, "beat.json"), {"at": 0})["at"]
        save(p, {"n": s["n"] + 1, "at": int(time.time())})
        if s["n"] >= 2 and time.time() - max(beat, s.get("inline", 0)) > 180:
            save(p, {"n": s["n"] + 1, "at": int(time.time()), "inline": int(time.time())})
            publish_once(d)


def page_url():
    _, url, _ = git("remote", "get-url", Publisher("").remote)
    m = re.search(r"([\w.-]+)/([\w.-]+?)(?:\.git)?/?$", url)
    return "https://%s.github.io/%s/" % (m.group(1).lower(), m.group(2)) if m else ""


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
        conf = live_config(d)
        if conf:
            c = load(os.path.join(d, "calls.json"), {})
            why = send_live(conf, merge({}, c, snapshot(Counter())), c.get("writer", "unknown"), 10)
            print("Live service: " + (why + ". It will keep trying, and GitHub carries on." if why else "answered."))
        else:
            print("Live service: not set up. Using GitHub only.")
        ok, pub = publish_once(d)
        if ok:
            print("Tracker OK. Published status.json to the %s branch." % pub.route)
            if pub.route == "main":
                print("Only main accepts pushes here, so it updates every 15 minutes. Pull before you push.")
        else:
            print("Tracker could not publish: %s\nCarry on without it." % clean(re.sub(r"://[^/\s]*@", "://", pub.error), 300))
        print("Live page: " + page_url())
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
        for f in ("calls.json", "beat.json", "spawn.json"):
            if os.path.exists(os.path.join(d, f)):
                os.remove(os.path.join(d, f))
        record(d, lambda c, t: None)
        print("Reset." if publish_once(d, True)[0] else "Reset here, but not published.")
        return
    else:
        print(__doc__)
        return
    ensure_watch(d)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except BaseException as e:
        if len(sys.argv) > 1 and sys.argv[1] == "check":
            print("Tracker could not run: %r. Carry on without it." % e)
    sys.exit(0)
