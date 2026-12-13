// Lion Coffee Co. casebook: scenarios, tasks, reference SQL and checks.
// "result" tasks compare the learner's last result set with the reference query
// (column order and row order matter, column names do not; numbers within a small tolerance).

export const TABLES = {
  customers: 'One row per customer. customer_type is retail or wholesale. acquisition_channel is how a retail customer found us (wholesale accounts are direct_sales).',
  orders: 'One row per order. sales_channel is web, subscription or wholesale. status is completed or refunded; refunded orders are not revenue.',
  order_items: 'Lines on each order. unit_price is what was actually charged per unit, after any discount. Line revenue = quantity * unit_price.',
  products: 'Catalog: beans, equipment and merch, with list price and unit cost.',
  subscriptions: 'Coffee subscriptions. Each customer has at most one. cancelled_at is NULL while active. promo_code HALFOFF = first box 50% off (Sep-Oct 2025 campaign).',
  marketing_spend: 'Monthly spend per paid acquisition channel. month is the first day of the month. Organic has no spend.'
};

export const SCENARIOS = [
{
  id: 's1', level: 'Starter', title: 'The Q2 revenue miss',
  from: 'Dana Okafor, CFO',
  brief: `The board pack is due Friday. Q2 2026 revenue came in below Q1, but the ops team swears we shipped more orders than ever. Find out what actually happened and give me one paragraph I can put in front of the board, with the numbers behind it.`,
  context: 'Revenue means quantity × unit_price on completed orders. Q1 = Jan–Mar 2026, Q2 = Apr–Jun 2026.',
  skills: ['JOIN', 'GROUP BY', 'date_trunc', 'COUNT(DISTINCT)', 'FILTER', 'NOT EXISTS'],
  tasks: [
    {
      id: 's1t1', title: 'Monthly revenue and orders, 2026',
      ask: 'Return one row per month of 2026 with the number of completed orders and total revenue.',
      columns: ['month (date, first day of month)', 'orders', 'revenue'],
      order: 'month ascending',
      hints: [
        'orders → order_items is one-to-many. After the join, each order appears once per line item.',
        'count(DISTINCT o.order_id) counts orders, not lines. Filter status = \'completed\'.',
        'date_trunc(\'month\', order_date)::date gives the first day of the month.'
      ],
      solution: `SELECT date_trunc('month', o.order_date)::date AS month,
       count(DISTINCT o.order_id)          AS orders,
       sum(oi.quantity * oi.unit_price)    AS revenue
FROM orders o
JOIN order_items oi USING (order_id)
WHERE o.status = 'completed'
  AND o.order_date >= '2026-01-01'
GROUP BY 1
ORDER BY 1;`,
      takeaway: 'Order counts held steady while revenue dropped sharply from April. So something changed in what we sold, or to whom, not in how much demand there was.'
    },
    {
      id: 's1t2', title: 'Q1 vs Q2 by sales channel',
      ask: 'Compare revenue by sales_channel for Q1 and Q2 2026, with the percent change.',
      columns: ['sales_channel', 'q1_revenue', 'q2_revenue', 'pct_change (rounded to 1 decimal)'],
      order: 'sales_channel ascending',
      hints: [
        'One pass over the data is enough: an aggregate can carry its own filter.',
        'sum(x) FILTER (WHERE order_date < \'2026-04-01\') AS q1_revenue',
        'Use 100.0 * (q2 - q1) / q1 so you don\'t get integer division, then round(…, 1).'
      ],
      solution: `WITH q AS (
  SELECT o.sales_channel,
         sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-01-01' AND '2026-03-31') AS q1_revenue,
         sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-04-01' AND '2026-06-30') AS q2_revenue
  FROM orders o
  JOIN order_items oi USING (order_id)
  WHERE o.status = 'completed'
  GROUP BY o.sales_channel
)
SELECT sales_channel, q1_revenue, q2_revenue,
       round(100.0 * (q2_revenue - q1_revenue) / q1_revenue, 1) AS pct_change
FROM q
ORDER BY sales_channel;`,
      takeaway: 'Web and subscription grew. Wholesale roughly halved, and that one channel is the whole story.'
    },
    {
      id: 's1t3', title: 'Which wholesale accounts went quiet?',
      ask: 'List wholesale customers who had completed orders in Q1 2026 but none at all in Q2 2026.',
      columns: ['customer_name', 'q1_revenue', 'last_order_date'],
      order: 'q1_revenue descending',
      hints: [
        'This is an anti-join: rows in one set with no match in another.',
        'WHERE NOT EXISTS (SELECT 1 FROM orders o2 WHERE o2.customer_id = c.customer_id AND o2.order_date >= \'2026-04-01\' AND o2.status = \'completed\')',
        'last_order_date is max(order_date) across the account\'s completed orders.'
      ],
      solution: `SELECT c.customer_name,
       sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-01-01' AND '2026-03-31') AS q1_revenue,
       max(o.order_date) AS last_order_date
FROM customers c
JOIN orders o       ON o.customer_id = c.customer_id AND o.status = 'completed'
JOIN order_items oi ON oi.order_id = o.order_id
WHERE c.customer_type = 'wholesale'
  AND NOT EXISTS (
        SELECT 1 FROM orders o2
        WHERE o2.customer_id = c.customer_id
          AND o2.status = 'completed'
          AND o2.order_date BETWEEN '2026-04-01' AND '2026-06-30')
GROUP BY c.customer_name
HAVING sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-01-01' AND '2026-03-31') > 0
ORDER BY q1_revenue DESC;`,
      takeaway: 'Two accounts, Harbor Hotels Group and Copperline Offices, both stopped ordering in mid-March. Those were our two largest wholesale customers.'
    },
    {
      id: 's1t4', title: 'Everything else, Q1 vs Q2',
      ask: 'Leave out every order from customers 7001 and 7002 (the two lost accounts). How did the rest of the business do from Q1 to Q2?',
      columns: ['q1_revenue', 'q2_revenue', 'pct_change (rounded to 1 decimal)'],
      order: 'a single row',
      hints: [
        'Same FILTER pattern as before, with o.customer_id NOT IN (7001, 7002) in the WHERE clause.',
        'Hard-coding ids is fine for a one-off. In a recurring report you would reuse the query from the last task.'
      ],
      solution: `WITH t AS (
  SELECT sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-01-01' AND '2026-03-31') AS q1_revenue,
         sum(oi.quantity * oi.unit_price) FILTER (WHERE o.order_date BETWEEN '2026-04-01' AND '2026-06-30') AS q2_revenue
  FROM orders o
  JOIN order_items oi USING (order_id)
  WHERE o.status = 'completed'
    AND o.customer_id NOT IN (7001, 7002)
)
SELECT q1_revenue, q2_revenue,
       round(100.0 * (q2_revenue - q1_revenue) / q1_revenue, 1) AS pct_change
FROM t;`,
      takeaway: 'Without those two accounts, revenue grew quarter over quarter. The miss is a concentration-risk problem, not a demand problem.'
    }
  ],
  memo: {
    prompt: 'Write the paragraph for the board. Lead with the cause, size it, and say what you would do next.',
    model: `Q2 revenue fell about 13% from Q1 ($372K to $325K) even though completed orders rose about 6%. The entire decline is in wholesale, which roughly halved: Harbor Hotels Group and Copperline Offices, our two largest wholesale accounts, stopped ordering in mid-March, taking about $58K of quarterly revenue with them. Excluding those two accounts, revenue grew about 3% quarter over quarter, with web and subscription both up. Next steps: find out why both accounts left (price, service, or a competitor), and set a concentration alert so that no single account above ~5% of revenue can go quiet for two weeks without someone noticing.`
  }
},
{
  id: 's2', level: 'Intermediate', title: 'Should we run HALFOFF again?',
  from: 'Marcus Lee, Head of Growth',
  brief: `Our HALFOFF promo (first subscription box 50% off) ran Sep–Oct 2025 and subscriptions jumped. The team wants to run it again for the holidays. Before I sign off: did those subscribers actually stay? I need a yes or no, plus what to change if it's a no.`,
  context: 'A subscription is active at a date if started_at <= that date and cancelled_at is NULL or later than that date. Each customer has at most one subscription.',
  skills: ['generate_series', 'CTEs', 'conditional aggregation', 'avoiding join fan-out', 'window functions'],
  tasks: [
    {
      id: 's2t1', title: 'Active subscribers, month by month',
      ask: 'For each month from July 2025 to June 2026, count the subscriptions active on the last day of that month.',
      columns: ['month_end (date)', 'active_subs'],
      order: 'month_end ascending',
      hints: [
        'Make a calendar first: generate_series(\'2025-07-01\'::date, \'2026-06-01\', interval \'1 month\').',
        'Month end = (month + interval \'1 month - 1 day\')::date.',
        'Join subscriptions ON started_at <= month_end AND (cancelled_at IS NULL OR cancelled_at > month_end).'
      ],
      solution: `WITH months AS (
  SELECT (m + interval '1 month - 1 day')::date AS month_end
  FROM generate_series('2025-07-01'::date, '2026-06-01'::date, interval '1 month') AS m
)
SELECT mo.month_end, count(s.subscription_id) AS active_subs
FROM months mo
LEFT JOIN subscriptions s
  ON s.started_at <= mo.month_end
 AND (s.cancelled_at IS NULL OR s.cancelled_at > mo.month_end)
GROUP BY mo.month_end
ORDER BY mo.month_end;`,
      takeaway: 'The base jumped during the promo, then gave most of it back within a few months. A jump that fades like this is a warning sign.'
    },
    {
      id: 's2t2', title: '3-month retention by start cohort',
      ask: 'Group 2025 subscriptions by the month they started. For each cohort, what share were still active 3 months after their own start date?',
      columns: ['cohort_month (date)', 'subscribers', 'retained_3m', 'retention_pct (1 decimal)'],
      order: 'cohort_month ascending',
      hints: [
        'Retained = cancelled_at IS NULL OR cancelled_at > started_at + interval \'3 months\'.',
        'count(*) FILTER (WHERE …) counts just the retained ones.',
        'Every 2025 cohort has had at least 3 months to show its retention, so they compare fairly.'
      ],
      solution: `SELECT date_trunc('month', started_at)::date AS cohort_month,
       count(*) AS subscribers,
       count(*) FILTER (WHERE cancelled_at IS NULL OR cancelled_at > started_at + interval '3 months') AS retained_3m,
       round(100.0 * count(*) FILTER (WHERE cancelled_at IS NULL OR cancelled_at > started_at + interval '3 months') / count(*), 1) AS retention_pct
FROM subscriptions
WHERE started_at BETWEEN '2025-01-01' AND '2025-12-31'
GROUP BY 1
ORDER BY 1;`,
      takeaway: 'Retention sits in the 80s for most cohorts and falls off a cliff for September and October, the promo months.'
    },
    {
      id: 's2t3', title: 'Promo vs. no promo: retention and revenue',
      ask: 'Compare subscriptions started Sep–Oct 2025 with and without HALFOFF: count, 3-month retention, and average subscription revenue per subscriber through June 2026.',
      columns: ['promo_group (\'HALFOFF\' or \'no promo\')', 'subscribers', 'retention_pct (1 decimal)', 'revenue_per_sub (2 decimals)'],
      order: 'promo_group ascending',
      hints: [
        'Joining subscriptions straight to orders repeats each subscription once per box, which inflates counts and retention. Total up revenue per customer in its own CTE first, then join.',
        'Subscription revenue = completed orders with sales_channel = \'subscription\'.',
        'COALESCE(promo_code, \'no promo\') gives you the label. COALESCE(revenue, 0) keeps subscribers who never paid.'
      ],
      solution: `WITH subs AS (
  SELECT customer_id, COALESCE(promo_code, 'no promo') AS promo_group,
         (cancelled_at IS NULL OR cancelled_at > started_at + interval '3 months') AS retained
  FROM subscriptions
  WHERE started_at BETWEEN '2025-09-01' AND '2025-10-31'
),
rev AS (
  SELECT o.customer_id, sum(oi.quantity * oi.unit_price) AS revenue
  FROM orders o
  JOIN order_items oi USING (order_id)
  WHERE o.sales_channel = 'subscription' AND o.status = 'completed'
  GROUP BY o.customer_id
)
SELECT s.promo_group,
       count(*) AS subscribers,
       round(100.0 * avg(s.retained::int), 1) AS retention_pct,
       round(avg(COALESCE(r.revenue, 0)), 2) AS revenue_per_sub
FROM subs s
LEFT JOIN rev r USING (customer_id)
GROUP BY s.promo_group
ORDER BY s.promo_group;`,
      takeaway: 'Same months, same product. HALFOFF subscribers retained at less than half the rate and brought in far less revenue each.'
    },
    {
      id: 's2t4', title: 'Why did they cancel?',
      ask: 'For Sep–Oct 2025 subscriptions that have since cancelled, show each cancel_reason\'s share within its promo group.',
      columns: ['promo_group', 'cancel_reason', 'cancellations', 'pct_of_group (1 decimal)'],
      order: 'promo_group ascending, then cancellations descending, then cancel_reason ascending',
      hints: [
        'Group by promo_group and cancel_reason, then divide by the group total.',
        'The group total is a window over the aggregate: sum(count(*)) OVER (PARTITION BY promo_group).',
        'Window functions run after GROUP BY, so you can wrap an aggregate inside one.'
      ],
      solution: `SELECT COALESCE(promo_code, 'no promo') AS promo_group,
       cancel_reason,
       count(*) AS cancellations,
       round(100.0 * count(*) / sum(count(*)) OVER (PARTITION BY COALESCE(promo_code, 'no promo')), 1) AS pct_of_group
FROM subscriptions
WHERE started_at BETWEEN '2025-09-01' AND '2025-10-31'
  AND cancelled_at IS NOT NULL
GROUP BY 1, 2
ORDER BY 1, 3 DESC, 2;`,
      takeaway: 'Promo cancellations are mostly about price: "too expensive" and "only wanted the discount". These people came for the deal, not the coffee.'
    }
  ],
  memo: {
    prompt: 'Yes or no on running HALFOFF again, and what you would change. Two to four sentences.',
    model: `No, not in its current form. HALFOFF subscribers were still subscribed after 3 months at well under half the rate of non-promo subscribers who started in the same months (≈32% vs ≈85%), and brought in about a third of the revenue per head (≈$95 vs ≈$275). Most of them cancelled over price or said they only wanted the discount. If we want a holiday push, test a smaller discount spread across the first three boxes, or a free gift with the third box, so the incentive rewards staying instead of trying once. Judge it on 3-month retention, not on sign-ups.`
  }
},
{
  id: 's3', level: 'Intermediate', title: 'Where should Q3 marketing go?',
  from: 'Priya Natarajan, CMO',
  brief: `Paid social is our cheapest way to get a customer, so the draft Q3 plan doubles it and trims everything else. Before I present it, check that logic. Cheap customers are only good news if they're worth something. Use the 2025 sign-up cohorts so everyone has had a full 180 days.`,
  context: 'CAC = spend ÷ new customers acquired in the same period. 180-day revenue = completed-order revenue from signup_date up to (not including) signup_date + 180 days. Retail customers only.',
  skills: ['pre-aggregating before joins', 'LEFT JOIN + COALESCE', 'date arithmetic', 'window frames'],
  tasks: [
    {
      id: 's3t1', title: 'CAC by channel, 2025',
      ask: 'For each paid channel, total 2025 spend, the number of retail customers who signed up in 2025 through that channel, and CAC.',
      columns: ['channel', 'spend', 'new_customers', 'cac (2 decimals)'],
      order: 'cac ascending',
      hints: [
        'Joining marketing_spend to customers row by row repeats each month\'s spend once per customer, so spend gets multiplied.',
        'Make one CTE that totals spend per channel and another that counts customers per channel, then join the two small results.',
        'Inner-join them: organic has no spend, so it drops out.'
      ],
      solution: `WITH spend AS (
  SELECT channel, sum(spend) AS spend
  FROM marketing_spend
  WHERE month BETWEEN '2025-01-01' AND '2025-12-01'
  GROUP BY channel
),
acq AS (
  SELECT acquisition_channel AS channel, count(*) AS new_customers
  FROM customers
  WHERE customer_type = 'retail'
    AND signup_date BETWEEN '2025-01-01' AND '2025-12-31'
  GROUP BY acquisition_channel
)
SELECT s.channel, s.spend, a.new_customers,
       round(s.spend / a.new_customers, 2) AS cac
FROM spend s
JOIN acq a USING (channel)
ORDER BY cac;`,
      takeaway: 'Paid social really is the cheapest per customer. That claim holds up.'
    },
    {
      id: 's3t2', title: 'What a customer is worth in 180 days',
      ask: 'For each acquisition channel (organic included), the number of 2025 retail sign-ups and their average revenue in the first 180 days. Customers who never bought count as $0.',
      columns: ['acquisition_channel', 'customers', 'avg_revenue_180d (2 decimals)'],
      order: 'avg_revenue_180d descending',
      hints: [
        'Start from customers and LEFT JOIN their revenue. An inner join silently drops everyone who never ordered, which makes every channel look better than it is.',
        'Total each customer\'s revenue in a CTE: o.order_date >= c.signup_date AND o.order_date < c.signup_date + 180.',
        'avg(COALESCE(revenue, 0)), then round(…, 2).'
      ],
      solution: `WITH cust AS (
  SELECT customer_id, acquisition_channel, signup_date
  FROM customers
  WHERE customer_type = 'retail'
    AND signup_date BETWEEN '2025-01-01' AND '2025-12-31'
),
rev AS (
  SELECT c.customer_id, sum(oi.quantity * oi.unit_price) AS revenue
  FROM cust c
  JOIN orders o       ON o.customer_id = c.customer_id
                     AND o.status = 'completed'
                     AND o.order_date >= c.signup_date
                     AND o.order_date <  c.signup_date + 180
  JOIN order_items oi ON oi.order_id = o.order_id
  GROUP BY c.customer_id
)
SELECT c.acquisition_channel,
       count(*) AS customers,
       round(avg(COALESCE(r.revenue, 0)), 2) AS avg_revenue_180d
FROM cust c
LEFT JOIN rev r USING (customer_id)
GROUP BY c.acquisition_channel
ORDER BY avg_revenue_180d DESC;`,
      takeaway: 'Paid social customers are worth well under half of what referral, search or partner customers are worth in their first six months.'
    },
    {
      id: 's3t3', title: 'Revenue per marketing dollar',
      ask: 'Put the last two together: for each paid channel, CAC, 180-day revenue per customer, and revenue earned per $1 of acquisition spend.',
      columns: ['channel', 'cac (2 decimals)', 'avg_revenue_180d (2 decimals)', 'revenue_per_dollar (2 decimals)'],
      order: 'revenue_per_dollar descending',
      hints: [
        'Reuse both CTEs from the previous tasks and join them on channel.',
        'Divide the unrounded values and round only at the end, or your answer can be off by a cent.'
      ],
      solution: `WITH spend AS (
  SELECT channel, sum(spend) AS spend
  FROM marketing_spend
  WHERE month BETWEEN '2025-01-01' AND '2025-12-01'
  GROUP BY channel
),
cust AS (
  SELECT customer_id, acquisition_channel AS channel, signup_date
  FROM customers
  WHERE customer_type = 'retail'
    AND signup_date BETWEEN '2025-01-01' AND '2025-12-31'
),
rev AS (
  SELECT c.customer_id, sum(oi.quantity * oi.unit_price) AS revenue
  FROM cust c
  JOIN orders o       ON o.customer_id = c.customer_id AND o.status = 'completed'
                     AND o.order_date >= c.signup_date AND o.order_date < c.signup_date + 180
  JOIN order_items oi ON oi.order_id = o.order_id
  GROUP BY c.customer_id
),
per_channel AS (
  SELECT c.channel, count(*) AS customers, avg(COALESCE(r.revenue, 0)) AS avg_rev
  FROM cust c LEFT JOIN rev r USING (customer_id)
  GROUP BY c.channel
)
SELECT p.channel,
       round(s.spend / p.customers, 2) AS cac,
       round(p.avg_rev, 2) AS avg_revenue_180d,
       round(p.avg_rev / (s.spend / p.customers), 2) AS revenue_per_dollar
FROM per_channel p
JOIN spend s USING (channel)
ORDER BY revenue_per_dollar DESC;`,
      takeaway: 'Referral returns the most per dollar by a wide margin. Paid social is cheap, but it lands well behind referral once you count what its customers spend.'
    },
    {
      id: 's3t4', title: 'Is paid social getting more expensive?',
      ask: 'Monthly paid_social CAC for 2025 sign-ups, with a 3-month moving average.',
      columns: ['month (date)', 'cac (2 decimals)', 'cac_3mo_avg (2 decimals)'],
      order: 'month ascending',
      hints: [
        'Compute monthly CAC first: spend for that month ÷ paid_social sign-ups in that month.',
        'avg(cac) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW). The first two months average over fewer rows, and that\'s expected.',
        'Average the unrounded monthly CAC, then round.'
      ],
      solution: `WITH monthly AS (
  SELECT ms.month,
         ms.spend / count(c.customer_id) AS cac
  FROM marketing_spend ms
  JOIN customers c
    ON c.acquisition_channel = ms.channel
   AND c.customer_type = 'retail'
   AND date_trunc('month', c.signup_date) = ms.month
  WHERE ms.channel = 'paid_social'
    AND ms.month BETWEEN '2025-01-01' AND '2025-12-01'
  GROUP BY ms.month, ms.spend
)
SELECT month,
       round(cac, 2) AS cac,
       round(avg(cac) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS cac_3mo_avg
FROM monthly
ORDER BY month;`,
      takeaway: 'Monthly CAC bounces around, and the moving average shows the trend under the noise. Always check the trend before scaling a channel. Doubling spend usually pushes CAC up.'
    }
  ],
  memo: {
    prompt: 'Should Q3 double paid social? Reply to Priya in three or four sentences.',
    model: `I'd hold off on doubling paid social. It does have the lowest CAC (~$21), but those customers spend only about $81 in their first 180 days, roughly $3.8 back per dollar. Referral customers cost more (~$33) and spend about $195, nearly $6 per dollar. Search and partner return around $2.5–3. I'd shift incremental budget toward referral (bigger credits, more prompts after the second order), keep paid social flat while we test better onboarding to raise its repeat rate, and trim partner first. One caveat: 180-day revenue isn't margin, and referral credits cost us twice, so we should confirm with gross margin next.`
  }
},
{
  id: 's4', level: 'Advanced', title: 'The slow support screen',
  from: 'Jo Alvarez, Engineering Lead',
  brief: `Two complaints this week. Support agents say the "recent orders" panel on a customer's page crawls when the site is busy. Finance says their daily-revenue dashboard recomputes everything from raw orders on every page load. Fix both at the database level and show me the before and after.`,
  context: 'You can create indexes and views here. Your changes last until you click Reset database or reload the page. EXPLAIN ANALYZE <query> shows the plan Postgres chose and how long each step took.',
  skills: ['EXPLAIN ANALYZE', 'indexes on foreign keys', 'materialized views', 'window frames (RANGE)'],
  tasks: [
    {
      id: 's4t1', title: 'Write the panel query',
      ask: 'For customer 41, return their 5 most recent orders with an order total.',
      columns: ['order_id', 'order_date', 'status', 'order_total'],
      order: 'order_date descending, then order_id descending; 5 rows',
      hints: [
        'Join to order_items and GROUP BY the order.',
        'ORDER BY o.order_date DESC, o.order_id DESC LIMIT 5.',
        'Include refunded orders too. Agents need to see them.'
      ],
      solution: `SELECT o.order_id, o.order_date, o.status,
       sum(oi.quantity * oi.unit_price) AS order_total
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.customer_id = 41
GROUP BY o.order_id
ORDER BY o.order_date DESC, o.order_id DESC
LIMIT 5;`,
      takeaway: 'Now put EXPLAIN ANALYZE in front of it and read the plan. Look for "Seq Scan": Postgres reads every row of orders and order_items to find one customer\'s handful.'
    },
    {
      id: 's4t2', title: 'Make it use indexes',
      ask: 'Create whatever indexes are needed so the panel query stops scanning all of orders and all of order_items. Run EXPLAIN ANALYZE before and after.',
      columns: ['(no result to match: this task checks the query plan)'],
      order: '—',
      check: 'plan',
      hints: [
        'Postgres indexes primary keys automatically, but not foreign key columns.',
        'The query filters orders by customer_id and finds line items by order_id. Neither column has an index yet.',
        'CREATE INDEX orders_customer_id_idx ON orders (customer_id); then do the same for order_items (order_id).'
      ],
      solution: `-- before: note the Seq Scans and the total time
EXPLAIN ANALYZE
SELECT o.order_id, o.order_date, o.status, sum(oi.quantity * oi.unit_price) AS order_total
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.customer_id = 41
GROUP BY o.order_id ORDER BY o.order_date DESC, o.order_id DESC LIMIT 5;

CREATE INDEX orders_customer_id_idx   ON orders (customer_id);
CREATE INDEX order_items_order_id_idx ON order_items (order_id);

-- after: Index Scan / Bitmap Index Scan, and a fraction of the time
EXPLAIN ANALYZE
SELECT o.order_id, o.order_date, o.status, sum(oi.quantity * oi.unit_price) AS order_total
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.customer_id = 41
GROUP BY o.order_id ORDER BY o.order_date DESC, o.order_id DESC LIMIT 5;`,
      takeaway: 'Indexes on foreign keys are among the cheapest wins in any schema. They are not free: each one slows writes a little and takes up space, so add them where queries need them.'
    },
    {
      id: 's4t3', title: 'Precompute daily revenue',
      ask: 'Create a materialized view named daily_revenue with one row per day: the date, completed orders, and revenue.',
      columns: ['day (date)', 'orders', 'revenue'],
      order: 'checked with SELECT * FROM daily_revenue ORDER BY day',
      check: 'matview',
      hints: [
        'CREATE MATERIALIZED VIEW daily_revenue AS SELECT … ;',
        'Name the columns day, orders, revenue, in that order. Use count(DISTINCT o.order_id) for orders.',
        'The view saves a snapshot. REFRESH MATERIALIZED VIEW daily_revenue; updates it when new orders arrive.'
      ],
      solution: `CREATE MATERIALIZED VIEW daily_revenue AS
SELECT o.order_date AS day,
       count(DISTINCT o.order_id)       AS orders,
       sum(oi.quantity * oi.unit_price) AS revenue
FROM orders o
JOIN order_items oi USING (order_id)
WHERE o.status = 'completed'
GROUP BY o.order_date;

CREATE UNIQUE INDEX ON daily_revenue (day);  -- lets you REFRESH ... CONCURRENTLY later

SELECT * FROM daily_revenue ORDER BY day;`,
      takeaway: 'The dashboard now reads about 900 small rows instead of joining tens of thousands. The trade-off is staleness: someone has to schedule the refresh.'
    },
    {
      id: 's4t4', title: 'Rolling 7-day revenue for June',
      ask: 'Using daily_revenue, show each day in June 2026 with its revenue and the trailing 7-day revenue, meaning that day plus the 6 before it.',
      columns: ['day', 'revenue', 'revenue_7d'],
      order: 'day ascending',
      hints: [
        'The trap: if you filter to June in the same query as the window, June 1 can\'t see May 26–31. Compute the window first and filter in an outer query.',
        'sum(revenue) OVER (ORDER BY day RANGE BETWEEN interval \'6 days\' PRECEDING AND CURRENT ROW)',
        'RANGE with an interval still gives the right answer if a day has no rows. ROWS BETWEEN 6 PRECEDING would quietly stretch further back.'
      ],
      solution: `SELECT day, revenue, revenue_7d
FROM (
  SELECT day, revenue,
         sum(revenue) OVER (ORDER BY day
                            RANGE BETWEEN interval '6 days' PRECEDING AND CURRENT ROW) AS revenue_7d
  FROM daily_revenue
) w
WHERE day BETWEEN '2026-06-01' AND '2026-06-30'
ORDER BY day;`,
      reference: `WITH daily_revenue AS (
  SELECT o.order_date AS day, count(DISTINCT o.order_id) AS orders, sum(oi.quantity * oi.unit_price) AS revenue
  FROM orders o JOIN order_items oi USING (order_id) WHERE o.status = 'completed' GROUP BY o.order_date)
SELECT day, revenue, revenue_7d FROM (
  SELECT day, revenue, sum(revenue) OVER (ORDER BY day RANGE BETWEEN interval '6 days' PRECEDING AND CURRENT ROW) AS revenue_7d
  FROM daily_revenue) w
WHERE day BETWEEN '2026-06-01' AND '2026-06-30' ORDER BY day;`,
      takeaway: 'Window functions see only the rows that survive WHERE. Compute the window wide, then filter narrow.'
    }
  ],
  memo: {
    prompt: 'Reply to Jo: what you changed, what it cost, and what still needs an owner.',
    model: `Support panel: added indexes on orders(customer_id) and order_items(order_id). The plan moved from two sequential scans to index scans, and the query now runs in a fraction of the time it took before. The cost is slightly slower inserts and some extra disk, which is fine at our write volume. Finance dashboard: built a daily_revenue materialized view (about 900 rows) with a unique index on day, so the dashboard reads a small table instead of re-joining every order. Open item: it is only as fresh as its last REFRESH MATERIALIZED VIEW CONCURRENTLY. Someone needs to own a nightly (or hourly) refresh job and an alert if it fails.`
  }
}
];
