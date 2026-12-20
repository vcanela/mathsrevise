'use strict';
// ── Maths Revise · Unit 1 topics ────────────────────────────────────────────
// Decimals and fractions. Answers are checked with a small tolerance where a
// decimal is involved, so a student is never marked wrong by floating point.
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const Topics = window.Topics || (window.Topics = {});
  const m = Fmt.tex;
  const TOL = 1e-6;

  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  const simplify = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const texFrac = (n, d) => (d === 1 ? String(n) : `\\frac{${n}}{${d}}`);

  /** Round to `p` decimal places, avoiding the usual floating point crumbs. */
  const round = (v, p) => Math.round(v * 10 ** p) / 10 ** p;

  /** How many decimal places a number is written with. */
  const dp = v => (String(v).split('.')[1] || '').length;

  /** A proper fraction n/d already in simplest form, with d in [lo, hi]. */
  const coprime = (rng, lo, hi) => {
    const d = rng.int(lo, hi);
    let n;
    do { n = rng.int(1, d - 1); } while (gcd(n, d) !== 1);
    return [n, d];
  };

  // ═══ 1.1 Adding and subtracting decimals ══════════════════════════════════
  Topics.u1e1 = {
    id: 'u1e1', unit: 1,
    title: 'Adding & Subtracting Decimals',
    blurb: 'Line up the decimal points, then add or subtract as usual.',
    hint: 'Write the numbers so the decimal points sit in a column, filling any gaps with zeros. Then the columns line up and it is ordinary addition.',

    examples: [
      {
        title: 'Example 1: \\(3.7 + 12.45\\)',
        steps: [
          'Line up the points, padding the shorter number: \\(3.70\\) and \\(12.45\\).',
          'Add the hundredths, then tenths, then whole numbers.',
          'The point in the answer goes straight under the others.'
        ],
        result: 'Answer: \\(16.15\\)'
      },
      {
        title: 'Example 2: \\(8 - 2.65\\)',
        steps: [
          'Write 8 as \\(8.00\\) so both numbers have two decimal places.',
          'Subtract column by column, borrowing where needed.',
          'Check by adding back: \\(5.35 + 2.65 = 8\\). ✓'
        ],
        result: 'Answer: \\(5.35\\)'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';
      // A decimal with exactly `places` decimal places (the last digit is never 0).
      const dec = (whole, places) => round(rng.int(whole[0], whole[1]) +
        (places === 1 ? rng.int(1, 9) / 10 : (rng.int(0, 9) * 10 + rng.int(1, 9)) / 100), places);
      const pad = (v, p) => v.toFixed(p);

      // Q1–4: sums and differences. The second of each pair always mixes one
      // and two decimal places, so lining up the point is actually needed;
      // sometimes it asks for the missing number instead.
      for (let i = 0; i < 4; i++) {
        const add = i < 2;
        const mixed = hard || i % 2 === 1;
        const p1 = rng.int(1, 2), p2 = mixed ? 3 - p1 : p1;
        const a = dec([1, 40], p1);
        let b = dec([1, 30], p2);
        if (b === a) b = round(b + 1, 2);
        const big = Math.max(a, b), small = Math.min(a, b);
        const P = Math.max(dp(a), dp(b));
        const ans = round(add ? a + b : big - small, 2);
        if (i % 2 === 1 && rng.chance(0.4)) {
          out.push({
            prompt: add ? `Find the missing number: ${m(`${a} + {?} = ${ans}`)}`
                        : `Find the missing number: ${m(`${big} - {?} = ${ans}`)}`,
            tip: add ? 'Undo the adding: take the number you know away from the total.'
                     : 'The missing number is the gap between the two numbers you know.',
            input: { kind: 'number', prefix: '? =', answer: add ? b : small, tol: TOL, decimal: true, width: 96 },
            explain: add
              ? `<span class="work">\\(${pad(ans, P)} - ${pad(a, P)} = ${b}\\). Check: \\(${a} + ${b} = ${ans}\\).</span>`
              : `<span class="work">\\(${pad(big, P)} - ${pad(ans, P)} = ${small}\\). Check: \\(${big} - ${small} = ${ans}\\).</span>`
          });
          continue;
        }
        out.push({
          prompt: m(add ? `${a} + ${b}` : `${big} - ${small}`),
          tip: 'Line up the decimal points before you start.',
          input: { kind: 'number', prefix: '=', answer: ans, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">${dp(a) !== dp(b) ? 'Pad with a zero so the points line up: ' : ''}` +
                   `\\(${add ? `${pad(a, P)} + ${pad(b, P)}` : `${pad(big, P)} - ${pad(small, P)}`} = ${ans}\\)</span>`
        });
      }

      // Q5: a whole number minus a decimal, the classic trap.
      (() => {
        const w = rng.int(4, 20), b = dec([1, w - 1], 2);
        const ans = round(w - b, 2);
        const plank = rng.chance(0.4);
        out.push({
          prompt: plank ? `A plank is ${w} m long. You cut ${b} m off it. How much is left?` : m(`${w} - ${b}`),
          tip: 'Write the whole number with two decimal places first.',
          input: plank
            ? { kind: 'number', suffix: 'm', answer: ans, tol: TOL, decimal: true, width: 96 }
            : { kind: 'number', prefix: '=', answer: ans, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">Write ${w} as ${w}.00, then \\(${w}.00 - ${b} = ${ans}\\). Check: \\(${ans} + ${b} = ${w}\\).</span>`
        });
      })();

      // Q6: spot the mistake. Either the digits were lined up by their right-
      // hand ends, or the smaller digit was taken from the larger in a column.
      if (rng.chance()) {
        const a = dec([2, 9], 1), b = dec([10, 40], 2);
        const wrong = round(Number(String(a).replace('.', '')) / 100 + b, 2);
        out.push({
          prompt: `Somebody added ${m(`${a} + ${b}`)} like this.`,
          input: { kind: 'spot', lines: [
            m(`${a} + ${b}`),
            'Line up the last digits of each number.',
            m(`= ${wrong}`),
            `So the answer is ${wrong}.`
          ], wrong: 1 },
          explain: `<span class="work">Line 2 is the mistake: line up the <em>decimal points</em>, not the last digits. \\(${pad(a, 2)} + ${b} = ${round(a + b, 2)}\\).</span>`
        });
      } else {
        const h = rng.int(0, 7), t = rng.int(h + 1, 9), u = rng.int(1, 9);
        const V = rng.int(1, 9), W = rng.int(V + 2, V + 12);
        const a = round(W + t / 10, 1), b = round(V + h / 10 + u / 100, 2);
        const wrong = round((W - V) + (t - h) / 10 + u / 100, 2);
        out.push({
          prompt: `Somebody worked out ${m(`${a} - ${b}`)} like this.`,
          input: { kind: 'spot', lines: [
            `Write ${a} as ${pad(a, 2)}.`,
            `Hundredths: ${m(`0 - ${u}`)} cannot be done, so work out ${m(`${u} - 0 = ${u}`)} instead.`,
            `Tenths: ${m(`${t} - ${h} = ${t - h}`)}. Ones: ${m(`${W} - ${V} = ${W - V}`)}.`,
            `So the answer is ${wrong}.`
          ], wrong: 1 },
          explain: `<span class="work">Line 2 is the mistake: the digits cannot swap places. Borrow one tenth, so the hundredths are \\(10 - ${u} = ${10 - u}\\). The answer is \\(${round(a - b, 2)}\\); check: \\(${round(a - b, 2)} + ${b} = ${a}\\).</span>`
        });
      }

      // Q7: put decimals in order.
      (() => {
        const base = rng.int(2, 8);
        const set = rng.pick([[0.5, 0.45, 0.05, 0.4, 0.54, 0.09], [0.3, 0.33, 0.303, 0.03, 0.035, 0.31]]);
        const vals = rng.sample(set.map(x => round(base + x, 3)), 4);
        const sorted = [...vals].sort((a, b) => a - b);
        const P = Math.max(...vals.map(dp));
        out.push({
          prompt: 'Put these decimals in order, smallest first.',
          tip: 'Pad them all to the same number of decimal places, then compare.',
          input: {
            kind: 'order',
            items: vals.map(v => m(String(v))),
            answer: sorted.map(v => vals.indexOf(v))
          },
          explain: `<span class="work">Padded: ${sorted.map(v => pad(v, P)).join(' &lt; ')}</span>`
        });
      })();

      // Q8: estimating. Either use an estimate to pick the exact answer, or
      // find which sum lands closest to 10.
      if (rng.chance()) {
        const a = dec([10, 40], 2), b = dec([10, 40], 2);
        const real = round(a + b, 2);
        const opts = rng.shuffle([
          { html: m(String(real)),                right: true },
          { html: m(String(round(real / 10, 3))), right: false },
          { html: m(String(round(real * 10, 1))), right: false },
          { html: m(String(round(real - 1, 2))),  right: false }
        ]);
        out.push({
          prompt: `Roughly, ${m(`${a} + ${b}`)} is about ${Math.round(a) + Math.round(b)}. Which of these is the exact answer?`,
          tip: 'Use the estimate to rule out two answers, then work out the whole-number part.',
          input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right) },
          explain: `<span class="work">Two answers are ten times too big or too small, so the estimate rules them out. Of the two left, \\(${a} + ${b} = ${real}\\).</span>`
        });
      } else {
        const offs = [rng.pick([-0.1, -0.05, 0.05, 0.1])]
          .concat(rng.sample([0.4, 0.6, 0.9, 1.3], 3).map(o => (rng.chance() ? o : -o)));
        const pairs = offs.map(o => {
          const x = round(rng.int(25, 70) / 10 + rng.int(1, 9) / 100, 2);
          return { x, y: round(10 + o - x, 2), sum: round(10 + o, 2) };
        });
        const opts = rng.shuffle(pairs.map((p, k) => ({ html: m(`${p.x} + ${p.y}`), right: k === 0, sum: p.sum })));
        out.push({
          prompt: 'Which sum is closest to 10?',
          tip: 'Add the whole numbers first, then see what the decimal parts add up to.',
          input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right) },
          explain: `<span class="work">The sums are ${opts.map(o => o.sum).join(', ')}. The closest to 10 is ${pairs[0].sum}.</span>`
        });
      }

      // Q9: three numbers, plain or as lengths.
      (() => {
        const a = dec([1, 9], 2), b = dec([1, 9], rng.int(1, 2)), c = dec([1, 9], 2);
        const ans = round(a + b + c, 2);
        const walk = rng.chance(0.4);
        out.push({
          prompt: walk ? `A walk has three parts: ${a} km, ${b} km and ${c} km. How long is it altogether?` : m(`${a} + ${b} + ${c}`),
          tag: 'Challenge',
          input: walk
            ? { kind: 'number', suffix: 'km', answer: ans, tol: TOL, decimal: true, width: 96 }
            : { kind: 'number', prefix: '=', answer: ans, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">\\(${a} + ${b} = ${round(a + b, 2)}\\), then \\(+ ${c} = ${ans}\\)</span>`
        });
      })();

      // Q10: two steps, as change from a note or room left in a bag.
      if (rng.chance(0.6)) {
        const items = [dec([1, 6], 2), dec([1, 9], 2)];
        const total = round(items[0] + items[1], 2);
        const paid = rng.pick([10, 20, 50].filter(p => p > total));
        out.push({
          prompt: `Two items cost $${items[0].toFixed(2)} and $${items[1].toFixed(2)}. You pay with $${paid}. How much change do you get?`,
          tag: 'Challenge',
          tip: 'Two steps: add the items, then subtract from what you paid.',
          input: { kind: 'number', prefix: '$', answer: round(paid - total, 2), tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">Total \\(${items[0]} + ${items[1]} = ${total}\\); change \\(${paid} - ${total} = ${round(paid - total, 2)}\\)</span>`
        });
      } else {
        const cap = rng.int(8, 12);
        const items = [dec([1, 3], 2), dec([1, 3], 1)];
        const total = round(items[0] + items[1], 2);
        out.push({
          prompt: `A bag can safely hold ${cap} kg. It already has ${items[0]} kg and ${items[1]} kg in it. How much more can it hold?`,
          tag: 'Challenge',
          tip: 'Two steps: add what is in the bag, then subtract from what it can hold.',
          input: { kind: 'number', suffix: 'kg', answer: round(cap - total, 2), tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">In the bag: \\(${pad(items[0], 2)} + ${pad(items[1], 2)} = ${total}\\); room left: \\(${cap} - ${total} = ${round(cap - total, 2)}\\)</span>`
        });
      }

      return out;
    }
  };

  // ═══ 1.2 Multiplying and dividing decimals ════════════════════════════════
  Topics.u1e2 = {
    id: 'u1e2', unit: 1,
    title: 'Multiplying & Dividing Decimals',
    blurb: 'Count the decimal places, and know what × 10 and ÷ 100 really do.',
    hint: 'To multiply: ignore the points, multiply the whole numbers, then put back as many decimal places as the two numbers had between them. Multiplying by 10 moves every digit one place to the left.',

    examples: [
      {
        title: 'Example 1: \\(0.4 \\times 0.3\\)',
        steps: [
          'Ignore the points: \\(4 \\times 3 = 12\\).',
          'Count decimal places: one in \\(0.4\\), one in \\(0.3\\), so two altogether.',
          'Put two decimal places back into 12: \\(0.12\\).'
        ],
        result: 'Answer: \\(0.12\\)'
      },
      {
        title: 'Example 2: \\(7.2 \\div 100\\)',
        diagram: { w: 250, h: 100 },
        draw(d) {
          Dia.numberLine(d, 0, 8, [{ at: 7.2, label: '7.2' }, { at: 0.072 * 10, label: '', colour: 'var(--dia-known)' }],
                         { y: 45, step: 1 });
        },
        steps: [
          'Dividing by 100 makes the number 100 times smaller.',
          'Every digit moves two places to the right.',
          '\\(7.2 \\to 0.72 \\to 0.072\\).'
        ],
        result: 'Answer: \\(0.072\\)'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';

      // Q1–2: decimal × whole number; the second is sometimes an area.
      for (let i = 0; i < 2; i++) {
        const p = hard ? 2 : 1;
        const a = round(rng.int(1, 9) + rng.int(1, 10 ** p - 1) / 10 ** p, p);
        const b = rng.int(2, 9);
        const ans = round(a * b, 4);
        const area = i === 1 && rng.chance(0.4);
        out.push({
          prompt: area ? `A rectangle is ${a} m long and ${b} m wide. What is its area?` : m(`${a} \\times ${b}`),
          input: area
            ? { kind: 'number', suffix: 'm²', answer: ans, tol: TOL, decimal: true, width: 96 }
            : { kind: 'number', prefix: '=', answer: ans, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">${area ? `Area is length times width. ` : ''}\\(${Math.round(a * 10 ** p)} \\times ${b} = ${Math.round(a * 10 ** p) * b}\\), then put ${p} decimal place${p > 1 ? 's' : ''} back: \\(${ans}\\)</span>`
        });
      }

      // Q3–4: decimal × decimal. The second is sometimes an estimate instead.
      for (let i = 0; i < 2; i++) {
        if (i === 1 && rng.chance(0.4)) {
          const r1 = rng.int(2, 9), r2 = rng.int(2, 9);
          const A = round(r1 + rng.pick([-0.1, -0.2, 0.1, 0.2]), 1), B = round(r2 + rng.pick([-0.1, 0.1]), 1);
          const P = r1 * r2;
          out.push({
            prompt: `Estimate ${m(`${A} \\times ${B}`)} by rounding each number to the nearest whole number first.`,
            tip: 'Estimating first tells you roughly where the decimal point belongs.',
            input: { kind: 'number', prefix: '≈', answer: P, width: 96 },
            explain: `<span class="work">\\(${A} \\approx ${r1}\\) and \\(${B} \\approx ${r2}\\), so it is about \\(${r1} \\times ${r2} = ${P}\\). Exactly, it is \\(${round(A * B, 2)}\\).</span>`
          });
          continue;
        }
        const a = round(rng.int(1, 9) / 10, 1);
        const b = hard ? round(rng.int(11, 99) / 100, 2) : round(rng.int(1, 9) / 10, 1);
        const pa = 1, pb = hard ? 2 : 1;
        out.push({
          prompt: m(`${a} \\times ${b}`),
          tip: 'Count the decimal places in both numbers, then put them all back at the end.',
          input: { kind: 'number', prefix: '=', answer: round(a * b, 5), tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">\\(${Math.round(a * 10)} \\times ${Math.round(b * 10 ** pb)} = ${Math.round(a * 10) * Math.round(b * 10 ** pb)}\\), with ${pa + pb} decimal places: \\(${round(a * b, 5)}\\)</span>`
        });
      }

      // Q5–6: multiply or divide by a power of ten, or find which power it was.
      for (let i = 0; i < 2; i++) {
        const a = round(rng.int(1, 90) + rng.int(1, 99) / 100, 2);
        const pow = rng.pick([10, 100, 1000]);
        const k = String(pow).length - 1;
        const mult = i === 0;
        const res = round(mult ? a * pow : a / pow, 6);
        const op = mult ? '\\times' : '\\div';
        const moved = `Every digit moves ${k} place${k > 1 ? 's' : ''} to the ${mult ? 'left' : 'right'}.`;
        if (rng.chance(0.35)) {
          out.push({
            prompt: `Find the missing number: ${m(`${a} ${op} {?} = ${res}`)}`,
            tip: 'Count how many places the digits have moved.',
            input: { kind: 'number', prefix: '? =', answer: pow, width: 96 },
            explain: `<span class="work">The digits moved ${k} place${k > 1 ? 's' : ''} to the ${mult ? 'left' : 'right'}, so it was ${mult ? 'multiplied' : 'divided'} by ${pow}.</span>`
          });
          continue;
        }
        out.push({
          prompt: m(`${a} ${op} ${pow}`),
          input: { kind: 'number', prefix: '=', answer: res, tol: TOL, decimal: true, width: 106 },
          explain: `<span class="work">${moved} \\(${a} ${op} ${pow} = ${res}\\)</span>`
        });
      }

      // Q7: spot the mistake: a lost decimal place, or digits moved the wrong way.
      if (rng.chance(0.6)) {
        const a = round(rng.int(2, 9) / 10, 1), b = round(rng.int(2, 9) / 10, 1);
        const whole = Math.round(a * 10) * Math.round(b * 10);
        out.push({
          prompt: `Somebody worked out ${m(`${a} \\times ${b}`)} like this.`,
          input: { kind: 'spot', lines: [
            m(`${a} \\times ${b}`),
            m(`${Math.round(a * 10)} \\times ${Math.round(b * 10)} = ${whole}`),
            `There is one decimal place altogether, so put one back.`,
            m(`= ${round(whole / 10, 2)}`)
          ], wrong: 2 },
          explain: `<span class="work">Line 3 miscounted: there is one decimal place in each number, so <em>two</em> altogether. The answer is \\(${round(a * b, 2)}\\).</span>`
        });
      } else {
        const a = round(rng.int(2, 90) + rng.int(1, 9) / 10, 1);
        out.push({
          prompt: `Somebody worked out ${m(`${a} \\div 100`)} like this.`,
          input: { kind: 'spot', lines: [
            m(`${a} \\div 100`),
            'Dividing by 100 moves every digit two places.',
            'The digits move two places to the left.',
            m(`= ${round(a * 100, 1)}`)
          ], wrong: 2 },
          explain: `<span class="work">Line 3 is the mistake. Dividing makes the number smaller, so the digits move to the <em>right</em>: \\(${a} \\div 100 = ${round(a / 100, 4)}\\).</span>`
        });
      }

      // Q8: divide a decimal by a whole number, or by a decimal.
      if (hard || rng.chance()) {
        const dv = rng.int(2, 9), q = rng.int(2, 12);
        const a = round(q * dv / 10, 1), d = round(dv / 10, 1);
        out.push({
          prompt: m(`${a} \\div ${d}`),
          tip: 'Multiply both numbers by 10 so you are dividing by a whole number.',
          input: { kind: 'number', prefix: '=', answer: q, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">Multiply both by 10: \\(${round(a * 10, 1)} \\div ${dv} = ${q}\\). It asks how many ${d}s fit into ${a}. Check: \\(${q} \\times ${d} = ${a}\\).</span>`
        });
      } else {
        const b = rng.int(2, 9);
        const q = round(rng.int(1, 9) + rng.int(1, 9) / 10, 1);
        const a = round(q * b, 3);
        out.push({
          prompt: m(`${a} \\div ${b}`),
          tip: 'Divide as if the point were not there, then keep the point in the same place.',
          input: { kind: 'number', prefix: '=', answer: q, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">\\(${a} \\div ${b} = ${q}\\). Check: \\(${q} \\times ${b} = ${a}\\).</span>`
        });
      }

      // Q9: which gives the largest, or the smallest, answer?
      (() => {
        const base = round(rng.int(2, 9) + rng.int(1, 9) / 10, 1);
        const groups = [
          [['\\times 10', 10], ['\\div 0.1', 10]],
          [['\\times 0.1', 0.1], ['\\div 10', 0.1]],
          [['\\times 0.5', 0.5], ['\\div 2', 0.5]],
          [['\\div 0.5', 2], ['\\times 2', 2]],
          [['\\div 0.2', 5], ['\\times 5', 5]],
          [['\\times 1.5', 1.5]]
        ];
        const largest = rng.chance();
        const pool = rng.shuffle(rng.sample(groups, 4).map(g => rng.pick(g)))
          .map(([t, f]) => ({ html: m(`${base} ${t}`), v: round(base * f, 3) }));
        const best = pool.reduce((a, b) => ((largest ? b.v > a.v : b.v < a.v) ? b : a));
        out.push({
          prompt: `Which of these gives the <strong>${largest ? 'largest' : 'smallest'}</strong> answer?`,
          tag: 'Challenge',
          tip: 'Multiplying by a number below 1 makes things smaller; dividing by one makes them bigger.',
          input: { kind: 'choice', options: pool, correct: pool.indexOf(best) },
          explain: `<span class="work">Working them out: ${pool.map(o => o.v).join(', ')}.</span>`
        });
      })();

      // Q10: a short context problem.
      if (rng.chance(0.6)) {
        const price = round(rng.int(1, 9) + rng.int(1, 19) * 5 / 100, 2);
        const n = rng.int(3, 12);
        out.push({
          prompt: `One notebook costs $${price.toFixed(2)}. How much do ${n} of them cost?`,
          tag: 'Challenge',
          input: { kind: 'number', prefix: '$', answer: round(price * n, 2), tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">\\(${price} \\times ${n} = ${round(price * n, 2)}\\)</span>`
        });
      } else {
        const price = round(rng.int(12, 69) / 10, 1);
        const kg = rng.pick([0.5, 1.5, 2.5, 3.5]);
        const ans = round(price * kg, 2);
        out.push({
          prompt: `Apples cost $${price.toFixed(2)} per kilogram. How much do ${kg} kg cost?`,
          tag: 'Challenge',
          input: { kind: 'number', prefix: '$', answer: ans, tol: TOL, decimal: true, width: 96 },
          explain: `<span class="work">\\(${price} \\times ${kg} = ${ans}\\), so $${ans.toFixed(2)}.</span>`
        });
      }

      return out;
    }
  };

  // ═══ 1.3 Adding and subtracting fractions ═════════════════════════════════
  Topics.u1e3 = {
    id: 'u1e3', unit: 1,
    title: 'Adding & Subtracting Fractions',
    blurb: 'Same denominator, add the tops. Different denominators, match them first.',
    hint: 'Fractions can only be added when the denominators match. Find a common denominator, rewrite both fractions, then add or subtract the numerators only. Simplify at the end.',

    examples: [
      {
        title: 'Example 1: \\(\\frac{2}{7} + \\frac{3}{7}\\)',
        steps: [
          'The denominators already match.',
          'Add the numerators only: \\(2 + 3 = 5\\).',
          'The denominator stays as 7.'
        ],
        result: 'Answer: \\(\\frac{5}{7}\\)'
      },
      {
        title: 'Example 2: \\(\\frac{1}{4} + \\frac{2}{3}\\)',
        steps: [
          'The denominators 4 and 3 do not match. A common denominator is \\(4 \\times 3 = 12\\).',
          'Rewrite each: \\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\).',
          'Now add: \\(\\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}\\).'
        ],
        result: 'Answer: \\(\\frac{11}{12}\\)'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';
      const NOTE = 'Give your answer in its simplest form. An improper fraction is fine.';
      const fracIn = (n, d) => ({ kind: 'fill', parts: [{ text: '=' }, { frac: { num: { answer: n }, den: { answer: d } } }] });

      // Q1–2: same denominator. Never a zero or whole-number answer.
      for (let i = 0; i < 2; i++) {
        const add = i === 0;
        let d, a, b;
        do {
          d = rng.int(5, 12); a = rng.int(1, d - 1); b = rng.int(1, d - 1);
        } while (gcd(a, d) !== 1 || gcd(b, d) !== 1 || a === b || (add && (a + b) % d === 0));
        const big = Math.max(a, b), small = Math.min(a, b);
        const raw = add ? a + b : big - small;
        const [n, dd] = simplify(raw, d);
        out.push({
          prompt: m(add ? `\\frac{${a}}{${d}} + \\frac{${b}}{${d}}` : `\\frac{${big}}{${d}} - \\frac{${small}}{${d}}`),
          note: NOTE,
          tip: 'The denominators already match, so only the tops change.',
          input: fracIn(n, dd),
          explain: `<span class="work">\\(${add ? `${a} + ${b}` : `${big} - ${small}`} = ${raw}\\) over ${d}` +
                   (dd !== d ? `, which simplifies to \\(${texFrac(n, dd)}\\).` : `: \\(${texFrac(n, dd)}\\).`) + `</span>`
        });
      }

      // Q3: getting ready to add: the lowest common denominator, or
      // rewriting a fraction over a bigger denominator.
      if (rng.chance(0.6)) {
        let d1, d2;
        do { d1 = rng.int(2, 8); d2 = rng.int(3, 10); } while (d1 === d2 || lcm(d1, d2) === d1 * d2 && rng.chance(0.6));
        const L = lcm(d1, d2);
        out.push({
          prompt: `To work out ${m(`\\frac{1}{${d1}} + \\frac{1}{${d2}}`)}, what is the lowest common denominator?`,
          tip: `List the multiples of ${Math.max(d1, d2)} until you reach one that ${Math.min(d1, d2)} also divides.`,
          input: { kind: 'number', answer: L, width: 76 },
          explain: `<span class="work">The lowest number both ${d1} and ${d2} divide into is ${L}.` +
                   (L !== d1 * d2 ? ` \\(${d1} \\times ${d2} = ${d1 * d2}\\) also works, but it is not the lowest, so the numbers get bigger than they need to.` : '') + `</span>`
        });
      } else {
        const [n, d] = coprime(rng, 2, 9);
        const k = rng.int(2, 6);
        out.push({
          prompt: `Fill in the missing number: ${m(`\\frac{${n}}{${d}} = \\frac{?}{${d * k}}`)}`,
          tip: 'What was the bottom multiplied by? Do the same to the top.',
          input: { kind: 'number', prefix: '? =', answer: n * k, width: 76 },
          explain: `<span class="work">\\(${d} \\times ${k} = ${d * k}\\), so multiply the top by ${k} too: \\(${n} \\times ${k} = ${n * k}\\).</span>`
        });
      }

      // Q4–6: different denominators. The last is sometimes a word problem.
      // Never a zero or whole-number answer.
      for (let i = 0; i < 3; i++) {
        let n1, d1, n2, d2, L, t1, t2;
        const pick = () => {
          [n1, d1] = coprime(rng, 2, 8); [n2, d2] = coprime(rng, 2, 9);
          L = lcm(d1, d2); t1 = n1 * (L / d1); t2 = n2 * (L / d2);
        };
        if (i === 2 && rng.chance(0.4)) {
          do { pick(); } while (d1 === d2 || t1 + t2 >= L);
          const left = L - t1 - t2;
          const [n, dd] = simplify(left, L);
          const [who1, who2] = rng.sample(['Aroha', 'Sam', 'Mere', 'Jordan', 'Tama', 'Alex'], 2);
          out.push({
            prompt: `${who1} eats ${m(`\\frac{${n1}}{${d1}}`)} of a pizza and ${who2} eats ${m(`\\frac{${n2}}{${d2}}`)} of it. What fraction of the pizza is left?`,
            note: 'Give your answer in its simplest form.',
            tip: `The whole pizza is ${m(`\\frac{${L}}{${L}}`)}.`,
            input: fracIn(n, dd),
            explain: `<span class="work">Eaten: \\(${texFrac(t1, L)} + ${texFrac(t2, L)} = ${texFrac(t1 + t2, L)}\\). Left: \\(${texFrac(L, L)} - ${texFrac(t1 + t2, L)} = ${texFrac(left, L)}\\)` +
                     (dd !== L ? ` \\(= ${texFrac(n, dd)}\\)` : '') + `.</span>`
          });
          continue;
        }
        const add = i < 2;
        do { pick(); } while (d1 === d2 || t1 === t2 || (add && (t1 + t2) % L === 0));
        const raw = add ? t1 + t2 : Math.abs(t1 - t2);
        const [n, dd] = simplify(raw, L);
        const big = t1 >= t2 ? [n1, d1] : [n2, d2];
        const small = t1 >= t2 ? [n2, d2] : [n1, d1];
        const tb = Math.max(t1, t2), ts = Math.min(t1, t2);
        out.push({
          prompt: m(add
            ? `\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}`
            : `\\frac{${big[0]}}{${big[1]}} - \\frac{${small[0]}}{${small[1]}}`),
          note: NOTE,
          tip: 'Rewrite both fractions over a common denominator first.',
          input: fracIn(n, dd),
          explain: `<span class="work">Over ${L}: \\(${add ? `${texFrac(t1, L)} + ${texFrac(t2, L)}` : `${texFrac(tb, L)} - ${texFrac(ts, L)}`} = ${texFrac(raw, L)}\\)` +
                   (dd !== L ? `, which simplifies to \\(${texFrac(n, dd)}\\).` : '.') + `</span>`
        });
      }

      // Q7: spot the mistake: added the denominators, or changed the
      // denominators without changing the tops.
      (() => {
        let n1, d1, n2, d2;
        do { [n1, d1] = coprime(rng, 3, 7); [n2, d2] = coprime(rng, 3, 8); } while (d1 === d2);
        const L = lcm(d1, d2);
        const t1 = n1 * (L / d1), t2 = n2 * (L / d2);
        const [n, dd] = simplify(t1 + t2, L);
        const sum = m(`\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}`);
        if (rng.chance()) {
          out.push({
            prompt: `Somebody added ${sum} like this.`,
            input: { kind: 'spot', lines: [
              sum,
              'Add the tops, and add the bottoms.',
              m(`= \\frac{${n1 + n2}}{${d1 + d2}}`),
              `So the answer is ${m(texFrac(...simplify(n1 + n2, d1 + d2)))}.`
            ], wrong: 1 },
            explain: `<span class="work">Denominators are never added: they say what size the pieces are. Rewrite both over ${L} first: \\(${texFrac(t1, L)} + ${texFrac(t2, L)} = ${texFrac(n, dd)}\\).</span>`
          });
        } else {
          out.push({
            prompt: `Somebody added ${sum} like this.`,
            input: { kind: 'spot', lines: [
              `Use ${L} as the common denominator.`,
              m(`= \\frac{${n1}}{${L}} + \\frac{${n2}}{${L}}`),
              m(`= ${texFrac(n1 + n2, L)}`),
              `So the answer is ${m(texFrac(...simplify(n1 + n2, L)))}.`
            ], wrong: 1 },
            explain: `<span class="work">Line 2 changed the bottoms but not the tops. Whatever the bottom is multiplied by, the top must be too: \\(\\frac{${n1}}{${d1}} = ${texFrac(t1, L)}\\) and \\(\\frac{${n2}}{${d2}} = ${texFrac(t2, L)}\\). The answer is \\(${texFrac(n, dd)}\\).</span>`
          });
        }
      })();

      // Q8: fraction of an amount.
      (() => {
        const [n, d] = coprime(rng, 3, 10);
        const whole = d * rng.int(2, 12);
        const ans = whole / d * n;
        const cls = rng.chance(0.4);
        out.push({
          prompt: cls ? `There are ${whole} students in a year group, and ${m(`\\frac{${n}}{${d}}`)} of them walk to school. How many walk?`
                      : `What is ${m(`\\frac{${n}}{${d}}`)} of ${whole}?`,
          tip: 'Divide by the bottom, then multiply by the top.',
          input: { kind: 'number', answer: ans, width: 84 },
          explain: `<span class="work">\\(${whole} \\div ${d} = ${whole / d}\\) in each ${d === 2 ? 'half' : 'part'}, then \\(\\times ${n} = ${ans}\\)</span>`
        });
      })();

      // Q9: order fractions.
      (() => {
        const picks = rng.sample([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10]], 4);
        const vals = picks.map(([n, d]) => n / d);
        const order = picks.map((_, i) => i).sort((a, b) => vals[a] - vals[b]);
        out.push({
          prompt: 'Put these fractions in order, smallest first.',
          tag: 'Challenge',
          tip: 'Comparing over a common denominator, or as decimals, both work.',
          input: { kind: 'order', items: picks.map(([n, d]) => m(`\\frac{${n}}{${d}}`)), answer: order },
          explain: `<span class="work">As decimals: ${order.map(i => `\\(\\frac{${picks[i][0]}}{${picks[i][1]}} = ${round(vals[i], 3)}\\)`).join(', ')}.</span>`
        });
      })();

      // Q10: mixed numbers. Adding with a carry, or subtracting with a borrow.
      (() => {
        const d = rng.int(3, 8);
        let n1, n2;
        const mixIn = (w, n, dd) => ({
          kind: 'fill',
          parts: [{ text: '=' }, { input: { answer: w, width: 54 } }, { frac: { num: { answer: n }, den: { answer: dd }, width: 50 } }]
        });
        if (rng.chance()) {
          const w = rng.int(1, 4);
          do { n1 = rng.int(1, d - 1); n2 = rng.int(1, d - 1); } while (gcd(n1, d) !== 1 || gcd(n2, d) !== 1 || (n1 + n2) % d === 0);
          const totalN = n1 + n2;
          const wholeOut = w + Math.floor(totalN / d);
          const [rn, rd] = simplify(totalN % d, d);
          out.push({
            prompt: m(`${w}\\frac{${n1}}{${d}} + \\frac{${n2}}{${d}}`),
            tag: 'Challenge',
            tip: 'Add the fraction parts. If they make more than a whole, carry it over.',
            input: mixIn(wholeOut, rn, rd),
            explain: `<span class="work">\\(\\frac{${n1}}{${d}} + \\frac{${n2}}{${d}} = ${texFrac(totalN, d)}\\)` +
                     (totalN > d ? `, which is \\(1${texFrac(totalN - d, d)}\\)` : '') +
                     `, so altogether \\(${wholeOut}${texFrac(rn, rd)}\\).</span>`
          });
        } else {
          do { n1 = rng.int(1, d - 2); n2 = rng.int(n1 + 1, d - 1); } while (gcd(n1, d) !== 1 || gcd(n2, d) !== 1);
          const w1 = rng.int(3, 6), w2 = rng.int(1, w1 - 2);
          const [rn, rd] = simplify(d + n1 - n2, d);
          out.push({
            prompt: m(`${w1}\\frac{${n1}}{${d}} - ${w2}\\frac{${n2}}{${d}}`),
            tag: 'Challenge',
            tip: `${m(`\\frac{${n1}}{${d}}`)} is smaller than ${m(`\\frac{${n2}}{${d}}`)}, so borrow one whole first.`,
            input: mixIn(w1 - 1 - w2, rn, rd),
            explain: `<span class="work">Borrow a whole: \\(${w1}\\frac{${n1}}{${d}} = ${w1 - 1}\\frac{${d + n1}}{${d}}\\). ` +
                     `Then \\(\\frac{${d + n1}}{${d}} - \\frac{${n2}}{${d}} = ${texFrac(d + n1 - n2, d)}\\) and \\(${w1 - 1} - ${w2} = ${w1 - 1 - w2}\\), ` +
                     `so \\(${w1 - 1 - w2}${texFrac(rn, rd)}\\).</span>`
          });
        }
      })();

      return out;
    }
  };

  // ═══ 1.4 Multiplying and dividing fractions ═══════════════════════════════
  Topics.u1e4 = {
    id: 'u1e4', unit: 1,
    title: 'Multiplying & Dividing Fractions',
    blurb: 'Multiply straight across. To divide, keep, change, flip.',
    hint: 'Multiplying needs no common denominator: tops times tops, bottoms times bottoms. To divide, keep the first fraction, change ÷ to ×, and flip the second one over.',

    examples: [
      {
        title: 'Example 1: \\(\\frac{2}{3} \\times \\frac{4}{5}\\)',
        steps: [
          'Multiply the numerators: \\(2 \\times 4 = 8\\).',
          'Multiply the denominators: \\(3 \\times 5 = 15\\).',
          'No common factor, so it is already simplest.'
        ],
        result: 'Answer: \\(\\frac{8}{15}\\)'
      },
      {
        title: 'Example 2: \\(\\frac{3}{4} \\div \\frac{2}{5}\\)',
        steps: [
          '<strong>Keep</strong> the first fraction: \\(\\frac{3}{4}\\).',
          '<strong>Change</strong> the divide to a multiply.',
          '<strong>Flip</strong> the second: \\(\\frac{2}{5} \\to \\frac{5}{2}\\).',
          'Now multiply: \\(\\frac{3}{4} \\times \\frac{5}{2} = \\frac{15}{8}\\).'
        ],
        result: 'Answer: \\(\\frac{15}{8}\\)'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';
      const NOTE = 'Give your answer in its simplest form. An improper fraction is fine.';
      const fracIn = (n, d) => ({ kind: 'fill', parts: [{ text: '=' }, { frac: { num: { answer: n }, den: { answer: d } } }] });
      const f = (n, d) => `\\frac{${n}}{${d}}`;

      // Q1–3: multiply. The third sometimes invites cancelling first.
      for (let i = 0; i < 3; i++) {
        let n1, d1, n2, d2, cancel = false;
        if (i === 2 && rng.chance(0.5)) {
          for (let t = 0; t < 400 && !cancel; t++) {
            [n1, d1] = coprime(rng, 3, 12); [n2, d2] = coprime(rng, 3, 12);
            cancel = gcd(n1, d2) > 1 && gcd(n2, d1) > 1;
          }
        }
        if (!cancel) { [n1, d1] = coprime(rng, 2, 9); [n2, d2] = coprime(rng, 2, 9); }
        const [n, d] = simplify(n1 * n2, d1 * d2);
        let explain;
        if (cancel) {
          const g1 = gcd(n1, d2), g2 = gcd(n2, d1);
          explain = `<span class="work">Cancel first: ${n1} and ${d2} share a factor of ${g1}, and ${n2} and ${d1} share ${g2}. ` +
                    `That leaves \\(${f(n1 / g1, d1 / g2)} \\times ${f(n2 / g2, d2 / g1)} = ${texFrac(n, d)}\\), already in simplest form.</span>`;
        } else {
          explain = `<span class="work">\\(\\frac{${n1} \\times ${n2}}{${d1} \\times ${d2}} = ${texFrac(n1 * n2, d1 * d2)}` +
                    (d !== d1 * d2 ? ` = ${texFrac(n, d)}` : '') + `\\)</span>`;
        }
        out.push({
          prompt: m(`${f(n1, d1)} \\times ${f(n2, d2)}`),
          note: NOTE,
          tip: cancel ? 'Look for a top and a bottom that share a factor, and cancel before you multiply.' : 'Multiply straight across, then simplify.',
          input: fracIn(n, d),
          explain
        });
      }

      // Q4: what does "keep, change, flip" mean?
      (() => {
        let n1, d1, n2, d2;
        do { [n1, d1] = coprime(rng, 2, 7); [n2, d2] = coprime(rng, 2, 7); } while (n1 * d2 === n2 * d1);
        const opts = rng.shuffle([
          { html: m(`${f(n1, d1)} \\times ${f(d2, n2)}`), right: true },
          { html: m(`${f(d1, n1)} \\times ${f(n2, d2)}`), right: false },
          { html: m(`${f(n1, d1)} \\times ${f(n2, d2)}`), right: false },
          { html: m(`${f(d1, n1)} \\times ${f(d2, n2)}`), right: false }
        ]);
        out.push({
          prompt: `Which multiplication is the same as ${m(`${f(n1, d1)} \\div ${f(n2, d2)}`)}?`,
          input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right) },
          explain: `<span class="work">Keep the first, change the sign, flip the second: \\(${f(n1, d1)} \\times ${f(d2, n2)}\\).</span>`
        });
      })();

      // Q5–7: divide. The second is sometimes "how many fit?", the third
      // sometimes starts from a mixed number. Never a whole-number fraction.
      for (let i = 0; i < 3; i++) {
        if (i === 1 && rng.chance(0.4)) {
          const [n, d] = coprime(rng, 2, 4);
          const k = rng.int(2, 6), W = n * k, ans = k * d;
          out.push({
            prompt: `A pot holds ${W} cups of soup. How many ${m(f(n, d))}-cup servings is that?`,
            tip: `This is ${m(`${W} \\div ${f(n, d)}`)}: how many ${m(f(n, d))}s fit into ${W}?`,
            input: { kind: 'fill', parts: [{ input: { answer: ans, width: 76 } }, { text: 'servings' }] },
            explain: `<span class="work">\\(${W} \\div ${f(n, d)} = ${W} \\times ${f(d, n)} = ${ans}\\). Check: \\(${ans} \\times ${f(n, d)} = ${W}\\).</span>`
          });
          continue;
        }
        if (i === 2 && rng.chance(0.4)) {
          let w, a, b, c, dd, N, D;
          do {
            w = rng.int(1, 3); [a, b] = coprime(rng, 2, 5); [c, dd] = coprime(rng, 2, 6);
            [N, D] = simplify((w * b + a) * c, b * dd);
          } while (D === 1);
          const top = w * b + a;
          out.push({
            prompt: m(`${w}${f(a, b)} \\times ${f(c, dd)}`),
            note: NOTE,
            tip: 'Turn the mixed number into an improper fraction first.',
            input: fracIn(N, D),
            explain: `<span class="work">\\(${w}${f(a, b)} = ${f(top, b)}\\), then \\(${f(top, b)} \\times ${f(c, dd)} = ${texFrac(top * c, b * dd)}` +
                     (D !== b * dd ? ` = ${texFrac(N, D)}` : '') + `\\)</span>`
          });
          continue;
        }
        let n1, d1, n2, d2, n, d;
        do {
          [n1, d1] = coprime(rng, 2, 8); [n2, d2] = coprime(rng, 2, 8);
          [n, d] = simplify(n1 * d2, d1 * n2);
        } while (d === 1);
        out.push({
          prompt: m(`${f(n1, d1)} \\div ${f(n2, d2)}`),
          note: NOTE,
          tip: 'Keep, change, flip. The answer may be bigger than 1.',
          input: fracIn(n, d),
          explain: `<span class="work">\\(${f(n1, d1)} \\times ${f(d2, n2)} = ${texFrac(n1 * d2, d1 * n2)}` +
                   (d !== d1 * n2 ? ` = ${texFrac(n, d)}` : '') + `\\)</span>`
        });
      }

      // Q8: spot the mistake: flipped the first, flipped both, or never flipped.
      (() => {
        let n1, d1, n2, d2;
        do { [n1, d1] = coprime(rng, 3, 7); [n2, d2] = coprime(rng, 3, 7); } while (n1 * d2 === n2 * d1);
        const [n, d] = simplify(n1 * d2, d1 * n2);
        const kind = rng.pick(['first', 'both', 'none']);
        const [L, R, why] = kind === 'first' ? [f(d1, n1), f(n2, d2), 'flipped the first fraction instead of the second']
                          : kind === 'both'  ? [f(d1, n1), f(d2, n2), 'flipped both fractions; only the second one flips']
                          :                    [f(n1, d1), f(n2, d2), 'changed the sign but forgot to flip the second fraction'];
        const wn = kind === 'none' ? n1 * n2 : d1 * (kind === 'both' ? d2 : n2);
        const wd = kind === 'none' ? d1 * d2 : n1 * (kind === 'both' ? n2 : d2);
        out.push({
          prompt: `Somebody worked out ${m(`${f(n1, d1)} \\div ${f(n2, d2)}`)} like this.`,
          input: { kind: 'spot', lines: [
            m(`${f(n1, d1)} \\div ${f(n2, d2)}`),
            m(`= ${L} \\times ${R}`),
            m(`= ${texFrac(wn, wd)}`),
            `So the answer is ${m(texFrac(...simplify(wn, wd)))}.`
          ], wrong: 1 },
          explain: `<span class="work">Line 2 ${why}. It should be \\(${f(n1, d1)} \\times ${f(d2, n2)} = ${texFrac(n, d)}\\).</span>`
        });
      })();

      // Q9: fraction times a whole number, plain or in a recipe.
      (() => {
        const [n, d] = coprime(rng, 2, 9);
        const w = d * rng.int(2, 9);
        const ans = n * w / d;
        const recipe = rng.chance(0.4);
        out.push({
          prompt: recipe ? `One batch of muffins needs ${m(f(n, d))} of a cup of sugar. How many cups are needed for ${w} batches?`
                         : m(`${f(n, d)} \\times ${w}`),
          tag: 'Challenge',
          tip: 'A whole number is just that number over 1.',
          input: recipe ? { kind: 'number', answer: ans, width: 84, suffix: 'cups' } : { kind: 'number', prefix: '=', answer: ans, width: 84 },
          explain: `<span class="work">\\(${f(n, d)} \\times ${w} = ${f(`${n} \\times ${w}`, d)} = ${texFrac(n * w, d)} = ${ans}\\)</span>`
        });
      })();

      // Q10: bigger or smaller? Multiplying or dividing, by a fraction below
      // or above 1, so the answer genuinely varies.
      (() => {
        const div = rng.chance();
        const below = rng.chance();
        let n, d;
        if (below) [n, d] = coprime(rng, 2, 6);
        else { do { d = rng.int(2, 5); n = rng.int(d + 1, 2 * d - 1); } while (gcd(n, d) !== 1); }
        const bigger = div === below;
        const opts = rng.shuffle(['bigger', 'smaller', 'it depends on the number']);
        const verb = div ? 'Dividing' : 'Multiplying';
        out.push({
          prompt: `${verb} a positive number by ${m(f(n, d))} makes it…`,
          tag: 'Challenge',
          tip: 'Try it with a number you like, such as 12.',
          input: { kind: 'choice', options: opts, correct: opts.indexOf(bigger ? 'bigger' : 'smaller') },
          explain: `<span class="work">${m(f(n, d))} is ${below ? 'less' : 'more'} than 1. ` +
                   (div ? `Dividing by it is the same as multiplying by ${m(f(d, n))}, which is ${below ? 'more' : 'less'} than 1, ` : `Multiplying by it takes ${below ? 'only part' : 'more than all'} of the number, `) +
                   `so the result is ${bigger ? 'bigger' : 'smaller'}. Try 12: \\(12 ${div ? '\\div' : '\\times'} ${f(n, d)} = ${Fmt.num(round(div ? 12 * d / n : 12 * n / d, 2))}\\).</span>`
        });
      })();

      return out;
    }
  };

})();
