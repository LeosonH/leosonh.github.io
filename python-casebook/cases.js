// Lion Coffee Python Casebook: broken analyses to fix.
// Progress is saved by exercise id. Keep ids stable when editing,
// or learners lose the drafts and ticks saved under them.
// check: omitted = compare result with the solution's result;
//        {kind:"range"} = result must fall in [lo, hi];
//        {kind:"chart"} = compare the bars or line in result (an Axes) with the solution's.

export const TABLES = {
  "customers": {
    "cols": "customer_id, customer_name, customer_type, region, acquisition_channel, signup_date",
    "note": "retail or wholesale; signup_date is a datetime"
  },
  "orders": {
    "cols": "order_id, customer_id, order_date, sales_channel, discount_code, status",
    "note": "status is completed or refunded; sales_channel is web, subscription or wholesale"
  },
  "order_items": {
    "cols": "order_item_id, order_id, product_id, quantity, unit_price",
    "note": "line revenue = quantity × unit_price (price actually charged)"
  },
  "products": {
    "cols": "product_id, product_name, category, unit_price, unit_cost",
    "note": "beans, equipment and merch"
  },
  "subscriptions": {
    "cols": "subscription_id, customer_id, plan, promo_code, started_at, cancelled_at, cancel_reason",
    "note": "cancelled_at and cancel_reason are NaT/NaN while active; one per customer"
  },
  "marketing_spend": {
    "cols": "month, channel, spend",
    "note": "month is the first day of the month"
  },
  "checkout_sessions": {
    "cols": "session_id, visitor_id, variant, session_date, purchased",
    "note": "checkout page A/B test, May 2026; visitors were randomized, and one visitor can have many sessions"
  },
  "banner_test": {
    "cols": "visitor_id, variant, device, converted",
    "note": "free-shipping banner A/B test; one row per visitor"
  }
};

export const SECTIONS = [
  {
    "id": "p1",
    "level": "Data wrangling",
    "title": "Numbers that don’t add up",
    "from": "Dana Okafor, CFO",
    "brief": "Our junior analyst left three notebooks behind before going on leave. The numbers in them don't match what finance sees. Each one runs without an error, which is exactly what worries me. Find what's wrong and fix it so the output is right.",
    "exercises": [
      {
        "id": "p1a",
        "title": "January is our best month… every year?",
        "claim": "The chart built from this says January–June earns about 30% more than July–December, and marketing wants to cut autumn spend because of it.",
        "task": "Fix the code so result is completed-order revenue for each calendar month (Jan 2024 to Jun 2026), indexed by month.",
        "expect": "A Series with one row per year-month (30 rows), in month order. A Period or first-of-month index both pass.",
        "code": "lines = order_items.merge(orders, on=\"order_id\")\nlines = lines[lines[\"status\"] == \"completed\"]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\n\nresult = lines.groupby(lines[\"order_date\"].dt.month)[\"revenue\"].sum()\nresult",
        "hints": [
          "Look at the index of the result. How many rows are there, and what do the labels mean?",
          ".dt.month returns 1–12, so January 2024, 2025 and 2026 all land in the same group.",
          "Group by .dt.to_period(\"M\") instead, which keeps the year with the month."
        ],
        "solution": "lines = order_items.merge(orders, on=\"order_id\")\nlines = lines[lines[\"status\"] == \"completed\"]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\n\nresult = lines.groupby(lines[\"order_date\"].dt.to_period(\"M\"))[\"revenue\"].sum()\nresult",
        "takeaway": "Always check how many groups you got. Twelve groups from 30 months of data means three Januaries were added together."
      },
      {
        "id": "p2b",
        "title": "Every channel’s customers look valuable",
        "claim": "This table says paid-social customers spend $92.50 each in their first 180 days, and the CAC model is built on it.",
        "task": "Fix the code so result is the average 180-day revenue per 2025 retail sign-up, by acquisition channel. Customers who never ordered count as $0. Round to 2 decimals.",
        "expect": "A Series indexed by acquisition_channel (5 rows).",
        "code": "cust = customers[(customers[\"customer_type\"] == \"retail\")\n                 & (customers[\"signup_date\"].dt.year == 2025)]\n\nlines = order_items.merge(orders[orders[\"status\"] == \"completed\"], on=\"order_id\")\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines = lines.merge(cust[[\"customer_id\", \"signup_date\", \"acquisition_channel\"]], on=\"customer_id\")\nin_window = (lines[\"order_date\"] >= lines[\"signup_date\"]) & \\\n            (lines[\"order_date\"] < lines[\"signup_date\"] + pd.Timedelta(days=180))\nlines = lines[in_window]\n\nper_customer = lines.groupby([\"customer_id\", \"acquisition_channel\"])[\"revenue\"].sum().reset_index()\nresult = per_customer.groupby(\"acquisition_channel\")[\"revenue\"].mean().round(2)\nresult",
        "hints": [
          "Compare len(per_customer) with len(cust). Who is missing?",
          "Customers with no orders in their first 180 days never appear in lines, so the average only covers people who bought.",
          "Start from cust and merge the per-customer revenue onto it with how=\"left\", then fillna(0) before averaging."
        ],
        "solution": "cust = customers[(customers[\"customer_type\"] == \"retail\")\n                 & (customers[\"signup_date\"].dt.year == 2025)]\n\nlines = order_items.merge(orders[orders[\"status\"] == \"completed\"], on=\"order_id\")\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nlines = lines.merge(cust[[\"customer_id\", \"signup_date\"]], on=\"customer_id\")\nin_window = (lines[\"order_date\"] >= lines[\"signup_date\"]) & \\\n            (lines[\"order_date\"] < lines[\"signup_date\"] + pd.Timedelta(days=180))\nrevenue = lines[in_window].groupby(\"customer_id\")[\"revenue\"].sum()\n\ncust = cust.assign(revenue=cust[\"customer_id\"].map(revenue).fillna(0))\nresult = cust.groupby(\"acquisition_channel\")[\"revenue\"].mean().round(2)\nresult",
        "takeaway": "An inner merge quietly drops everyone with nothing to join. Start from the population you mean, then left-join what they did."
      },
      {
        "id": "p3a",
        "title": "No big wholesale orders, ever?",
        "claim": "The ops dashboard counts wholesale orders over $1,000 and shows zero.",
        "task": "Fix the code so the big_order column is True for wholesale orders over $1,000, and result is how many there are.",
        "expect": "A single integer.",
        "code": "totals = (order_items\n          .assign(revenue=order_items[\"quantity\"] * order_items[\"unit_price\"])\n          .groupby(\"order_id\")[\"revenue\"].sum())\norders[\"total\"] = orders[\"order_id\"].map(totals)\n\norders[\"big_order\"] = False\nwholesale = orders[\"sales_channel\"] == \"wholesale\"\norders[wholesale][\"big_order\"] = orders[wholesale][\"total\"] > 1000\n\nresult = int(orders[\"big_order\"].sum())\nresult",
        "hints": [
          "Read the warning under the output. It’s pointing at the line that does nothing.",
          "orders[wholesale] makes a new, temporary DataFrame. Setting a column on it doesn’t touch orders.",
          "Select and assign in one step: orders.loc[wholesale, \"big_order\"] = orders.loc[wholesale, \"total\"] > 1000"
        ],
        "solution": "totals = (order_items\n          .assign(revenue=order_items[\"quantity\"] * order_items[\"unit_price\"])\n          .groupby(\"order_id\")[\"revenue\"].sum())\norders[\"total\"] = orders[\"order_id\"].map(totals)\n\norders[\"big_order\"] = False\nwholesale = orders[\"sales_channel\"] == \"wholesale\"\norders.loc[wholesale, \"big_order\"] = orders.loc[wholesale, \"total\"] > 1000\n\nresult = int(orders[\"big_order\"].sum())\nresult",
        "takeaway": "Never chain two [ ] selections and then assign. Use .loc[rows, column] = value, and treat a SettingWithCopyWarning as an error."
      }
    ]
  },
  {
    "id": "p2",
    "level": "Statistics and A/B tests",
    "title": "Experiments that prove too much",
    "from": "Marcus Lee, Head of Growth",
    "brief": "We've been shipping on the strength of these test results. Two say we found a winner and one says our process is sound. I'd like a second pair of eyes before the next launch, because if any of these are wrong, we've been shipping noise.",
    "exercises": [
      {
        "id": "q2a",
        "title": "The new checkout is a clear winner?",
        "claim": "Variant B of the checkout page wins with p = 0.0001, so the team wants to ship it today.",
        "task": "Visitors were randomized, not sessions, and a visitor with ten sessions isn’t ten independent people. Redo the test per visitor: a visitor counts as converted if any of their sessions ended in a purchase. result is the p-value, rounded to 4 decimals.",
        "expect": "A single number.",
        "code": "by_variant = checkout_sessions.groupby(\"variant\")[\"purchased\"].agg([\"sum\", \"count\"])\nprint(by_variant)\n\nz, p = proportions_ztest(by_variant[\"sum\"], by_variant[\"count\"])\nresult = round(p, 4)\nresult",
        "hints": [
          "Count the rows per visitor_id. Some visitors have more than ten sessions.",
          "Heavy users’ sessions are counted many times, so the test thinks it has far more independent data than it does.",
          "First collapse to one row per visitor: checkout_sessions.groupby([\"variant\", \"visitor_id\"])[\"purchased\"].max(), then run the same test on that."
        ],
        "solution": "visitors = (checkout_sessions\n            .groupby([\"variant\", \"visitor_id\"])[\"purchased\"].max()\n            .reset_index())\nby_variant = visitors.groupby(\"variant\")[\"purchased\"].agg([\"sum\", \"count\"])\nprint(by_variant)\n\nz, p = proportions_ztest(by_variant[\"sum\"], by_variant[\"count\"])\nresult = round(p, 4)\nresult",
        "takeaway": "Analyze at the level you randomized. Counting sessions, page views or orders as if each were a separate person makes noise look significant."
      },
      {
        "id": "q2b",
        "title": "The free-shipping banner lifts conversion?",
        "claim": "Visitors who saw the banner (B) converted at 9.4% against 7.5% for A, a lift of almost 2 points, with p < 0.001.",
        "task": "Look at who ended up in each group before trusting the lift. Then make result the conversion rate (%) for each device and variant, rounded to 1 decimal: devices as rows, A and B as columns.",
        "expect": "A DataFrame with 2 rows (desktop, mobile) and 2 columns (A, B).",
        "code": "rates = 100 * banner_test.groupby(\"variant\")[\"converted\"].mean()\nprint(rates.round(2))\n\nresult = round(rates[\"B\"] - rates[\"A\"], 2)\nresult",
        "hints": [
          "Run pd.crosstab(banner_test[\"device\"], banner_test[\"variant\"]). Are the groups alike?",
          "A bug sent most B visitors to the desktop site, and desktop visitors buy far more often whatever banner they see.",
          "Compare A and B within each device: banner_test.pivot_table(index=\"device\", columns=\"variant\", values=\"converted\", aggfunc=\"mean\")."
        ],
        "solution": "print(pd.crosstab(banner_test[\"device\"], banner_test[\"variant\"]))\n\nresult = (100 * banner_test.pivot_table(index=\"device\", columns=\"variant\",\n                                         values=\"converted\", aggfunc=\"mean\")).round(1)\nresult",
        "takeaway": "Within each device, B converts worse. The overall “win” came from B getting the better-converting traffic. Check that groups are balanced before you read the result."
      },
      {
        "id": "q2c",
        "title": "Our testing process is 95% reliable?",
        "claim": "The playbook says: check results every day and stop as soon as p < 0.05. The team believes this calls a false winner only 5% of the time.",
        "task": "This simulates 500 A/A tests, where both arms are identical, run the way the playbook says. Change it to the process you’d recommend: fix the length at 28 days and test once, at the end. result is the share of tests that declare a winner anyway, as a % to 1 decimal.",
        "expect": "A single number: the false-winner rate in %.",
        "check": {
          "kind": "range",
          "lo": 2.0,
          "hi": 8.5,
          "too_high": "Still well above 5%. Is the simulation still testing more than once per experiment?"
        },
        "code": "rng = np.random.default_rng(7)\ndays, per_day, rate = 28, 200, 0.05\nfalse_wins = 0\n\nfor test in range(500):\n    a = (rng.random((days, per_day)) < rate).sum(axis=1).cumsum()\n    b = (rng.random((days, per_day)) < rate).sum(axis=1).cumsum()\n    for day in range(days):\n        n = per_day * (day + 1)\n        z, p = proportions_ztest([a[day], b[day]], [n, n])\n        if p < 0.05:\n            false_wins += 1\n            break\n\nresult = round(100 * false_wins / 500, 1)\nresult",
        "hints": [
          "Both arms have the same 5% rate, so every “winner” here is a false one.",
          "Each daily look is another chance for noise to cross p < 0.05. Twenty-eight chances add up.",
          "Drop the daily loop and test once, with the totals on the last day: a[-1], b[-1] and n = per_day * days."
        ],
        "solution": "rng = np.random.default_rng(7)\ndays, per_day, rate = 28, 200, 0.05\nfalse_wins = 0\n\nfor test in range(500):\n    a = (rng.random((days, per_day)) < rate).sum(axis=1).cumsum()\n    b = (rng.random((days, per_day)) < rate).sum(axis=1).cumsum()\n    n = per_day * days\n    z, p = proportions_ztest([a[-1], b[-1]], [n, n])\n    if p < 0.05:\n        false_wins += 1\n\nresult = round(100 * false_wins / 500, 1)\nresult",
        "takeaway": "Peeking every day and stopping at the first p < 0.05 multiplies false winners several times over. Decide the length in advance, or use a method built for repeated looks."
      }
    ]
  },
  {
    "id": "p3",
    "level": "Charts",
    "title": "Charts that say the wrong thing",
    "from": "Priya Natarajan, CMO",
    "brief": "These three charts are in this week's leadership slides, and each one is pushing a decision. The code behind them is correct, as far as it goes. The pictures still mislead. Fix each chart so it shows what the data actually says.",
    "exercises": [
      {
        "id": "q3a",
        "title": "May web revenue was several times February’s?",
        "claim": "On this chart May’s bar is about seven times as tall as February’s, so someone wants to repeat whatever we did in May.",
        "task": "Fix the chart so bar heights are honest: the y-axis must start at zero. Keep result = ax.",
        "expect": "A bar chart (result = ax) with 6 bars, Jan to Jun, on an axis that starts at 0.",
        "check": {
          "kind": "chart",
          "ylim0": true
        },
        "code": "import matplotlib.pyplot as plt\n\nlines = order_items.merge(orders, on=\"order_id\")\nlines = lines[(lines[\"status\"] == \"completed\") & (lines[\"sales_channel\"] == \"web\")\n              & (lines[\"order_date\"] >= \"2026-01-01\")]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nmonthly = lines.groupby(lines[\"order_date\"].dt.to_period(\"M\"))[\"revenue\"].sum()\nmonthly.index = monthly.index.strftime(\"%b\")\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.bar(monthly.index, monthly.values, color=\"#2e6f8e\")\nax.set_ylim(44000, 62000)\nax.set_title(\"Web revenue, Jan–Jun 2026\")\nax.set_ylabel(\"Revenue ($)\")\nresult = ax",
        "hints": [
          "Compare the numbers to the picture: print(monthly). How much bigger is May than February, really?",
          "A bar’s length is read as its value. Start the axis at 44,000 and a 30% gap looks like 800%.",
          "Remove the set_ylim line, or use ax.set_ylim(0, None)."
        ],
        "solution": "import matplotlib.pyplot as plt\n\nlines = order_items.merge(orders, on=\"order_id\")\nlines = lines[(lines[\"status\"] == \"completed\") & (lines[\"sales_channel\"] == \"web\")\n              & (lines[\"order_date\"] >= \"2026-01-01\")]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nmonthly = lines.groupby(lines[\"order_date\"].dt.to_period(\"M\"))[\"revenue\"].sum()\nmonthly.index = monthly.index.strftime(\"%b\")\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.bar(monthly.index, monthly.values, color=\"#2e6f8e\")\nax.set_ylim(0, None)\nax.set_title(\"Web revenue, Jan–Jun 2026\")\nax.set_ylabel(\"Revenue ($)\")\nresult = ax",
        "takeaway": "Bars must start at zero, because people compare their lengths. If small differences matter, use a line or dot chart and say so in the title."
      },
      {
        "id": "q3b",
        "title": "Revenue crashed in the last week of June?",
        "claim": "The final point drops more than 80%. Someone has already opened an incident.",
        "task": "The data ends on Tuesday 30 June, so the last weekly bucket holds only two days. Fix the chart so it shows complete weeks only. Keep result = ax.",
        "expect": "A line chart (result = ax) of 13 complete weeks, the last one ending Sunday 28 June.",
        "check": {
          "kind": "chart"
        },
        "code": "import matplotlib.pyplot as plt\n\nlines = order_items.merge(orders, on=\"order_id\")\nlines = lines[(lines[\"status\"] == \"completed\") & (lines[\"order_date\"] >= \"2026-03-30\")]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nweekly = lines.set_index(\"order_date\")[\"revenue\"].resample(\"W-SUN\").sum()\n\nfig, ax = plt.subplots(figsize=(8, 4))\nax.plot(weekly.index, weekly.values, marker=\"o\", color=\"#e3120b\")\nax.set_ylim(0, None)\nax.set_title(\"Weekly revenue, Q2 2026\")\nax.set_ylabel(\"Revenue ($)\")\nresult = ax",
        "hints": [
          "print(weekly.tail(3)). Each label is the Sunday that ends the week. What dates does the last one cover?",
          "A bucket with 2 days of data compared with buckets of 7 days will always look like a collapse.",
          "Keep weeks ending on or before 2026-06-28: weekly = weekly[weekly.index <= \"2026-06-28\"]."
        ],
        "solution": "import matplotlib.pyplot as plt\n\nlines = order_items.merge(orders, on=\"order_id\")\nlines = lines[(lines[\"status\"] == \"completed\") & (lines[\"order_date\"] >= \"2026-03-30\")]\nlines[\"revenue\"] = lines[\"quantity\"] * lines[\"unit_price\"]\nweekly = lines.set_index(\"order_date\")[\"revenue\"].resample(\"W-SUN\").sum()\nweekly = weekly[weekly.index <= \"2026-06-28\"]   # drop the 2-day final week\n\nfig, ax = plt.subplots(figsize=(8, 4))\nax.plot(weekly.index, weekly.values, marker=\"o\", color=\"#e3120b\")\nax.set_ylim(0, None)\nax.set_title(\"Weekly revenue, Q2 2026\")\nax.set_ylabel(\"Revenue ($)\")\nresult = ax",
        "takeaway": "The last bucket of a time series is often incomplete. Drop it, or label it clearly as partial, before anyone reads it as a trend."
      },
      {
        "id": "q3c",
        "title": "Organic subscribers churn the most?",
        "claim": "Organic has the tallest bar for cancellations, so the plan is to move budget out of content and SEO.",
        "task": "Organic also brings in the most subscribers. Fix the chart to show each channel’s cancellation rate, meaning the % of its subscriptions that have been cancelled, sorted from highest to lowest. Keep result = ax.",
        "expect": "A bar chart (result = ax) with 5 bars of cancellation rates in %, highest first.",
        "check": {
          "kind": "chart"
        },
        "code": "import matplotlib.pyplot as plt\n\nsubs = subscriptions.merge(customers[[\"customer_id\", \"acquisition_channel\"]], on=\"customer_id\")\ncancelled = subs[subs[\"cancelled_at\"].notna()]\ncounts = cancelled[\"acquisition_channel\"].value_counts()\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.bar(counts.index, counts.values, color=\"#e3120b\")\nax.set_title(\"Cancelled subscriptions by acquisition channel\")\nax.set_ylabel(\"Cancellations\")\nresult = ax",
        "hints": [
          "Run subs[\"acquisition_channel\"].value_counts(). Which channel has the most subscribers to begin with?",
          "A big channel has more of everything, cancellations included. You need cancellations divided by subscribers.",
          "subs[\"cancelled\"] = subs[\"cancelled_at\"].notna(), then 100 * subs.groupby(\"acquisition_channel\")[\"cancelled\"].mean(), sorted descending."
        ],
        "solution": "import matplotlib.pyplot as plt\n\nsubs = subscriptions.merge(customers[[\"customer_id\", \"acquisition_channel\"]], on=\"customer_id\")\nsubs[\"cancelled\"] = subs[\"cancelled_at\"].notna()\nrate = (100 * subs.groupby(\"acquisition_channel\")[\"cancelled\"].mean()).sort_values(ascending=False)\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.bar(rate.index, rate.values, color=\"#e3120b\")\nax.set_title(\"Share of subscriptions cancelled, by acquisition channel\")\nax.set_ylabel(\"Cancelled (%)\")\nresult = ax",
        "takeaway": "Counts mostly show which group is biggest. Compare rates when groups differ in size. Here paid social has the highest cancellation rate, and organic is close to partner."
      }
    ]
  }
];
