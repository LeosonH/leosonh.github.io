# Generates the two A/B test datasets for the Python Casebook (deterministic).
import numpy as np, pandas as pd
out = "/home/claude/pycase/app/data/"

# 1) Checkout page test: many sessions per visitor (unit-of-analysis trap)
rng = np.random.default_rng(2)
N = 12000
var = np.where(rng.random(N) < 0.5, "A", "B")
base = rng.beta(0.6, 6, N)
lift = np.where(var == "B", 1.06, 1.0)
nsess = 1 + rng.poisson(np.where(base > 0.15, 7, 2))
rows = []
start = pd.Timestamp("2026-05-04")
for i in range(N):
    first = int(rng.integers(0, 28))
    for s in range(nsess[i]):
        day = min(27, first + int(rng.integers(0, 6)) * s // max(1, nsess[i]) + s // 2)
        rows.append((i + 50001, var[i], (start + pd.Timedelta(days=day)).date(), int(rng.random() < min(base[i] * lift[i], 1))))
df = pd.DataFrame(rows, columns=["visitor_id", "variant", "session_date", "purchased"])
df = df.sort_values(["session_date", "visitor_id"], kind="stable").reset_index(drop=True)
df.insert(0, "session_id", np.arange(1, len(df) + 1) + 900000)
df.to_csv(out + "checkout_sessions.csv", index=False)

# 2) Free-shipping banner test: assignment bug sent B mostly to desktop (Simpson's paradox)
rng = np.random.default_rng(14)
M = 10000
v = np.where(rng.random(M) < 0.5, "A", "B")
desk_p = np.where(v == "B", 0.70, 0.30)
device = np.where(rng.random(M) < desk_p, "desktop", "mobile")
rate = np.select([(device == "desktop") & (v == "A"), (device == "desktop") & (v == "B"),
                  (device == "mobile") & (v == "A")], [0.120, 0.112, 0.050], 0.044)
conv = (rng.random(M) < rate).astype(int)
pd.DataFrame({"visitor_id": np.arange(1, M + 1) + 80000, "variant": v, "device": device, "converted": conv}).to_csv(out + "banner_test.csv", index=False)
print("ok", len(df), M)
