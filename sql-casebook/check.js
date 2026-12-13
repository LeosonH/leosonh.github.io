// Result checking shared by the app and the test harness.
const PANEL = `SELECT o.order_id, o.order_date, o.status, sum(oi.quantity * oi.unit_price) AS order_total
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.customer_id = 41 GROUP BY o.order_id ORDER BY o.order_date DESC, o.order_id DESC LIMIT 5`;
const DAILY = `SELECT o.order_date AS day, count(DISTINCT o.order_id) AS orders, sum(oi.quantity * oi.unit_price) AS revenue
FROM orders o JOIN order_items oi USING (order_id) WHERE o.status = 'completed' GROUP BY o.order_date ORDER BY day`;

export function norm(v) {
  if (v === null || v === undefined) return null;
  if (v instanceof Date) {
    const iso = v.toISOString();
    return iso.endsWith('T00:00:00.000Z') ? iso.slice(0, 10) : iso;
  }
  if (typeof v === 'bigint') return Number(v);
  if (typeof v === 'number') return v;
  if (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v.trim())) return Number(v);
  if (typeof v === 'boolean') return v;
  return String(v);
}

const same = (a, b) => {
  if (a === null || b === null) return a === b;
  if (typeof a === 'number' && typeof b === 'number')
    return Math.abs(a - b) <= Math.max(0.011, Math.abs(b) * 1e-6);
  return a === b;
};

const show = (v) => (v === null ? 'NULL' : typeof v === 'string' ? `'${v}'` : String(v));

// compare learner rows/fields with expected rows/fields
export function compare(got, exp) {
  const gf = got.fields.length, ef = exp.fields.length;
  if (gf !== ef)
    return { ok: false, msg: `Expected ${ef} column${ef > 1 ? 's' : ''}, got ${gf}. Check the column list in the task.` };
  const G = got.rows.map(r => got.fields.map(f => norm(r[f.name])));
  const E = exp.rows.map(r => exp.fields.map(f => norm(r[f.name])));
  if (G.length !== E.length)
    return { ok: false, msg: `Expected ${E.length} row${E.length === 1 ? '' : 's'}, got ${G.length}. Check your filters and grouping.` };
  for (let i = 0; i < E.length; i++)
    for (let j = 0; j < ef; j++)
      if (!same(G[i][j], E[i][j])) {
        const sameSet = E.some(er => er.every((x, k) => same(G[i][k], x)));
        if (sameSet) return { ok: false, msg: `Right values, but row ${i + 1} is in the wrong place. Check the ORDER BY.` };
        return { ok: false, msg: `Row ${i + 1}, column ${j + 1} (${exp.fields[j].name}): expected ${show(E[i][j])}, got ${show(G[i][j])}.` };
      }
  return { ok: true, msg: `Matches: ${E.length} row${E.length === 1 ? '' : 's'} × ${ef} column${ef > 1 ? 's' : ''}.` };
}

// task-specific checks; `last` is the learner's last result set (may be null)
export async function checkTask(db, task, last) {
  if (task.check === 'plan') {
    const plan = (await db.query('EXPLAIN ' + PANEL)).rows.map(r => r['QUERY PLAN']).join('\n');
    const so = /Seq Scan on orders/.test(plan), si = /Seq Scan on order_items/.test(plan);
    if (!so && !si) return { ok: true, msg: 'The panel query now uses indexes on both tables.' };
    const which = [so && 'orders', si && 'order_items'].filter(Boolean).join(' and ');
    return { ok: false, msg: `The plan still does a Seq Scan on ${which}. Which column does the query look up in ${so ? 'orders' : 'order_items'}?` };
  }
  if (task.check === 'matview') {
    const mv = await db.query(`SELECT 1 FROM pg_matviews WHERE matviewname = 'daily_revenue'`);
    if (!mv.rows.length) {
      const v = await db.query(`SELECT 1 FROM pg_class WHERE relname = 'daily_revenue'`);
      return { ok: false, msg: v.rows.length ? 'daily_revenue exists but is not a materialized view. Drop it and use CREATE MATERIALIZED VIEW.' : 'No materialized view named daily_revenue yet.' };
    }
    const got = await db.query('SELECT * FROM daily_revenue ORDER BY 1');
    const exp = await db.query(DAILY);
    return compare(got, exp);
  }
  if (!last || !last.fields || !last.fields.length)
    return { ok: false, msg: 'Run a SELECT first. The check compares your last result with the expected one.' };
  const exp = await db.query(task.reference || task.solution);
  return compare(last, exp);
}
