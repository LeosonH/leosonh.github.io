// Python that runs inside Pyodide: loads the data, runs learner code, checks answers.
export const HARNESS = String.raw`
import ast, contextlib, datetime, io, json, math, traceback, warnings
import numpy as np
import pandas as pd

pd.set_option("display.max_rows", 40)
pd.set_option("display.min_rows", 20)
pd.set_option("display.width", 110)
pd.set_option("display.max_columns", 12)

DATES = {
    "customers": ["signup_date"],
    "orders": ["order_date"],
    "order_items": [],
    "products": [],
    "subscriptions": ["started_at", "cancelled_at"],
    "marketing_spend": ["month"],
    "checkout_sessions": ["session_date"],
    "banner_test": [],
}
DATA = {}

def load(folder):
    for name, cols in DATES.items():
        DATA[name] = pd.read_csv(folder + "/" + name + ".csv", parse_dates=cols)
    return json.dumps({k: len(v) for k, v in DATA.items()})

def proportions_ztest(count, nobs):
    """Two-sample z-test for proportions, like statsmodels' proportions_ztest. Returns (z, p_value)."""
    count = np.asarray(count, dtype=float)
    nobs = np.asarray(nobs, dtype=float)
    p1, p2 = count / nobs
    pooled = count.sum() / nobs.sum()
    se = math.sqrt(pooled * (1 - pooled) * (1 / nobs[0] + 1 / nobs[1]))
    z = (p1 - p2) / se
    return float(z), float(math.erfc(abs(z) / math.sqrt(2)))

def mpl_setup():
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    plt.rcParams.update({"figure.dpi": 100, "font.size": 10, "axes.spines.top": False, "axes.spines.right": False})
    return "ok"

def _plt():
    import sys
    if "matplotlib.pyplot" in sys.modules:
        return sys.modules["matplotlib.pyplot"]
    return None

def _close_figs():
    plt = _plt()
    if plt is not None:
        plt.close("all")

def _is_axes(v):
    plt = _plt()
    if plt is None:
        return False
    from matplotlib.axes import Axes
    return isinstance(v, Axes)

def _figures_png():
    import base64
    plt = _plt()
    if plt is None:
        return []
    out = []
    for num in plt.get_fignums()[:4]:
        buf = io.BytesIO()
        plt.figure(num).savefig(buf, format="png", bbox_inches="tight")
        out.append(base64.b64encode(buf.getvalue()).decode())
    return out

def fresh():
    _close_figs()
    ns = {"pd": pd, "np": np, "__name__": "__main__", "proportions_ztest": proportions_ztest}
    for k, v in DATA.items():
        ns[k] = v.copy()
    return ns

def _error_text(code):
    etype, evalue, tb = __import__("sys").exc_info()
    frames = [f for f in traceback.extract_tb(tb) if f.filename == "<your code>"]
    lines = code.splitlines()
    out = []
    if frames:
        f = frames[-1]
        src = lines[f.lineno - 1].strip() if 0 < f.lineno <= len(lines) else ""
        out.append("Line " + str(f.lineno) + ": " + src)
    if isinstance(evalue, SyntaxError) and evalue.lineno:
        out.append("Line " + str(evalue.lineno) + ": " + (evalue.text or "").strip())
    out.append(etype.__name__ + ": " + str(evalue))
    return "\n".join(out)

def execute(code):
    ns = fresh()
    out = io.StringIO()
    shown = None
    has_shown = False
    err = None
    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("always")
        try:
            tree = ast.parse(code, "<your code>", "exec")
            last = None
            if tree.body and isinstance(tree.body[-1], ast.Expr):
                last = ast.Expression(tree.body.pop().value)
            with contextlib.redirect_stdout(out):
                exec(compile(tree, "<your code>", "exec"), ns)
                if last is not None:
                    shown = eval(compile(last, "<your code>", "eval"), ns)
                    has_shown = True
        except Exception:
            err = _error_text(code)
    seen, warns = set(), []
    for w in caught:
        if issubclass(w.category, (DeprecationWarning, PendingDeprecationWarning)):
            continue
        line = str(w.message).strip().split("\n")[0]
        text = w.category.__name__ + ": " + line
        if text not in seen:
            seen.add(text)
            warns.append(text)
    return ns, out.getvalue(), (shown, has_shown), err, warns

def _describe_axes(ax):
    c = _chart(ax)
    title = ax.get_title() or "untitled"
    if c["bars"]:
        return "Bar chart: " + title + "\n" + "\n".join("  " + l + ": " + format(h, ",.1f") for l, h in c["bars"])
    if c["line"] is not None:
        ys = c["line"]
        return "Line chart: " + title + " (" + str(len(ys)) + " points)\n  values: " + ", ".join(format(y, ",.0f") for y in ys)
    return "Chart: " + title

def _show(v):
    if _is_axes(v):
        return _describe_axes(v)
    if isinstance(v, (pd.DataFrame, pd.Series)):
        return repr(v)
    if isinstance(v, (float, np.floating)):
        return repr(float(v))
    if isinstance(v, (np.integer,)):
        return repr(int(v))
    return repr(v)

def run(code):
    ns, out, (shown, has_shown), err, warns = execute(code)
    res = {"stdout": out[-20000:], "error": err, "warnings": warns[:5], "shown": None, "result": None, "images": []}
    try:
        res["images"] = _figures_png()
    except Exception as e:
        res["warnings"].append("Could not draw the chart: " + str(e))
    _close_figs()
    if has_shown and shown is not None:
        res["shown"] = _show(shown)[:20000]
    if "result" in ns and not (has_shown and shown is ns["result"]):
        res["result"] = _show(ns["result"])[:20000]
    return json.dumps(res)

# ---------- checking ----------
def _rows(x):
    if isinstance(x, pd.Series):
        df = x.reset_index()
    elif isinstance(x, pd.DataFrame):
        df = x if isinstance(x.index, pd.RangeIndex) else x.reset_index()
    else:
        return [[x]]
    return [list(r) for r in df.itertuples(index=False)]

def _norm(v):
    if v is None:
        return None
    if isinstance(v, pd.Period):
        return v.strftime("%Y-%m") if v.freqstr.startswith("M") else str(v)
    if isinstance(v, (pd.Timestamp, datetime.datetime, datetime.date, np.datetime64)):
        if pd.isna(v):
            return None
        ts = pd.Timestamp(v)
        if ts.day == 1 and ts.hour == 0 and ts.minute == 0:
            return ts.strftime("%Y-%m")
        return ts.strftime("%Y-%m-%d")
    if isinstance(v, (bool, np.bool_)):
        return bool(v)
    if isinstance(v, (int, float, np.integer, np.floating)):
        f = float(v)
        return None if math.isnan(f) else f
    try:
        if pd.isna(v):
            return None
    except (TypeError, ValueError):
        pass
    return str(v)

def _same(a, b, tol):
    if isinstance(a, float) and isinstance(b, float) and not isinstance(a, bool):
        return abs(a - b) <= tol
    return a == b

def _fmt(v):
    return "missing" if v is None else repr(v)

def compare(got, exp, tol=0.051):
    G = [[_norm(c) for c in r] for r in _rows(got)]
    E = [[_norm(c) for c in r] for r in _rows(exp)]
    if not isinstance(got, (pd.Series, pd.DataFrame)) and isinstance(exp, (pd.Series, pd.DataFrame)):
        return False, "Expected result to be a table (Series or DataFrame), but it's a single value."
    if isinstance(got, (pd.Series, pd.DataFrame)) and not isinstance(exp, (pd.Series, pd.DataFrame)):
        return False, "Expected result to be a single number, but it's a table."
    if E and G and len(E[0]) != len(G[0]):
        return False, "Expected " + str(len(E[0]) - 1) + " index column(s) and value(s) per row; got a different shape. Check what you're grouping by."
    if len(G) != len(E):
        return False, "Expected " + str(len(E)) + " row" + ("" if len(E) == 1 else "s") + ", got " + str(len(G)) + ". Check your filters and what you group by."
    def match(A, B):
        for i, (ra, rb) in enumerate(zip(A, B)):
            for j, (a, b) in enumerate(zip(ra, rb)):
                if not _same(a, b, tol):
                    return (i, j, a, b)
        return None
    bad = match(G, E)
    if bad is None:
        return True, "Correct."
    key = lambda r: [str(c) for c in r]
    if match(sorted(G, key=key), sorted(E, key=key)) is None:
        return True, "Correct. (Rows came out in a different order, which is fine here.)"
    i, j, a, b = bad
    if len(E) == 1 and len(E[0]) == 1:
        return False, "Expected " + _fmt(b) + ", got " + _fmt(a) + "."
    return False, "Row " + str(i + 1) + ": expected " + _fmt(b) + ", got " + _fmt(a) + "."

def _chart(ax):
    try:
        ax.figure.canvas.draw()
    except Exception:
        pass
    labels = [t.get_text() for t in ax.get_xticklabels()]
    from matplotlib.patches import Rectangle
    rects = [p for p in ax.patches if isinstance(p, Rectangle)]
    bars = []
    if rects:
        xs = [r.get_x() + r.get_width() / 2 for r in rects]
        ticks = list(ax.get_xticks())
        for r, x in zip(rects, xs):
            name = ""
            for t, l in zip(ticks, labels):
                if abs(t - x) < 0.5:
                    name = l
            bars.append((name, float(r.get_height())))
    line = None
    if ax.lines:
        line = [float(y) for y in np.asarray(ax.lines[0].get_ydata(), dtype=float)]
    return {"bars": bars, "line": line, "ylim": ax.get_ylim()}

def _check_chart(g, e, spec):
    if e["bars"]:
        if not g["bars"]:
            return False, "Expected a bar chart."
        if len(g["bars"]) != len(e["bars"]):
            return False, "Expected " + str(len(e["bars"])) + " bars, got " + str(len(g["bars"])) + "."
        for i, ((gl, gh), (el, eh)) in enumerate(zip(g["bars"], e["bars"])):
            if abs(gh - eh) > max(0.06, abs(eh) * 1e-4):
                same = sorted(round(h, 1) for _, h in g["bars"]) == sorted(round(h, 1) for _, h in e["bars"])
                if same:
                    return False, "Right bar heights, wrong order. Check how they're sorted."
                return False, "Bar " + str(i + 1) + (" (" + el + ")" if el else "") + ": expected a height of " + format(eh, ",.1f") + ", got " + format(gh, ",.1f") + "."
            if el and gl and gl != el:
                return False, "Bar " + str(i + 1) + ": expected the label " + repr(el) + ", got " + repr(gl) + "."
    if e["line"] is not None:
        if g["line"] is None:
            return False, "Expected a line chart."
        if len(g["line"]) != len(e["line"]):
            return False, "Expected " + str(len(e["line"])) + " points on the line, got " + str(len(g["line"])) + "."
        for i, (a, b) in enumerate(zip(g["line"], e["line"])):
            if abs(a - b) > max(0.06, abs(b) * 1e-4):
                return False, "Point " + str(i + 1) + ": expected " + format(b, ",.0f") + ", got " + format(a, ",.0f") + "."
    if spec.get("ylim0") and abs(g["ylim"][0]) > 1e-9:
        return False, "The y-axis still starts at " + format(g["ylim"][0], ",.0f") + ", not 0."
    return True, "Correct."

def check(code, solution, buggy, spec_json="{}"):
    spec = json.loads(spec_json or "{}")
    ns, out, _, err, warns = execute(code)
    if err:
        _close_figs()
        return json.dumps({"ok": False, "msg": "Your code raised an error. Fix it first:\n" + err})
    if "result" not in ns:
        _close_figs()
        return json.dumps({"ok": False, "msg": "Assign your answer to a variable named result."})
    got = ns["result"]
    kind = spec.get("kind")
    if kind == "range":
        try:
            v = float(got)
        except Exception:
            return json.dumps({"ok": False, "msg": "Expected result to be a single number."})
        if spec["lo"] <= v <= spec["hi"]:
            return json.dumps({"ok": True, "msg": "Correct: " + format(v, ".1f") + "%, close to the 5% the team expected."})
        return json.dumps({"ok": False, "msg": spec.get("too_high", "Not in the expected range.") if v > spec["hi"] else "That's lower than it should be. Check the simulation still counts every test."})
    if kind == "chart":
        if not _is_axes(got):
            _close_figs()
            return json.dumps({"ok": False, "msg": "Set result = ax, the Axes your chart is drawn on."})
        g = _chart(got)
        e = _chart(execute(solution)[0].get("result"))
        ok, msg = _check_chart(g, e, spec)
        _close_figs()
        return json.dumps({"ok": ok, "msg": msg})
    exp = execute(solution)[0]["result"]
    ok, msg = compare(got, exp)
    if not ok:
        bug = execute(buggy)[0].get("result")
        if compare(ns["result"], bug)[0]:
            msg = "That's still the notebook's original answer. Something in the code is still wrong."
    return json.dumps({"ok": ok, "msg": msg})
`;
