'use strict';
// ── Maths Revise · Unit 3 topics ────────────────────────────────────────────
// Angles, triangles, parallel lines, polygons, circles and solids.
//
// Every diagram here is built from the numbers in the question. Where a shape
// is drawn first and measured afterwards, the labels are read off the finished
// drawing, so a student who estimates from the picture gets the same answer as
// one who uses the rule.
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const Topics = window.Topics || (window.Topics = {});
  const m = Fmt.tex;
  const deg = n => Fmt.num(n) + '°';

  /** Round to whole degrees, for labels read off a measured shape. */
  const r0 = v => Math.round(v);
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

  // ═══ 3.1 Angle types and rules ════════════════════════════════════════════
  Topics.u3e1 = {
    id: 'u3e1', unit: 3,
    title: 'Angle Types and Rules',
    blurb: 'Naming angles, and the two rules that let you find a missing one.',
    hint: 'Angles on a straight line add to 180°. Angles round a full point add to 360°. Name by size: under 90° acute, exactly 90° right, between 90° and 180° obtuse, over 180° reflex.',

    examples: [
      {
        title: 'Example 1: naming by size',
        diagram: { w: 240, h: 150, caption: 'Less than 90°, so this one is acute' },
        draw(d) {
          Dia.angleFan(d, { rays: [0, 40], marks: [{ from: 0, to: 1, label: '40°' }] });
        },
        steps: [
          'Under 90° is <strong>acute</strong>; exactly 90° is a <strong>right angle</strong>.',
          'Between 90° and 180° is <strong>obtuse</strong>; exactly 180° is a <strong>straight angle</strong>.',
          'More than 180° is <strong>reflex</strong>.'
        ]
      },
      {
        title: 'Example 2: angles on a straight line',
        diagram: { w: 250, h: 150 },
        draw(d) {
          Dia.angleFan(d, {
            rays: [0, 115, 180], baseline: true,
            marks: [{ from: 0, to: 1, label: '115°' }, { from: 1, to: 2, label: '?', unknown: true, r: 34 }]
          });
        },
        steps: [
          'The two angles together make a straight line, so they add to 180°.',
          'Subtract what you know: \\(180 - 115 = 65\\).',
          'Check: \\(115 + 65 = 180\\). ✓'
        ],
        result: 'Answer: 65°'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';

      // Q1–2: naming angles. The first is typed: the name of a drawn angle, or
      // of a pair that adds to 90° or 180°. The second is chosen from a list,
      // or is an estimate of a drawn angle's size.
      const RULE = { acute: 'less than 90°', right: 'exactly 90°', obtuse: 'between 90° and 180°', reflex: 'more than 180°' };
      const angleOf = kind => kind === 'right' ? 90 : kind === 'acute' ? rng.int(15, 80)
                            : kind === 'obtuse' ? rng.int(100, 170) : rng.int(200, 330);
      const drawAngle = (a, label) => d => Dia.angleFan(d, {
        rays: [0, a > 180 ? 360 - a : a],
        marks: [a > 180 ? { from: 1, to: 0, label, r: 30, unknown: label === '?' }
                        : { from: 0, to: 1, label, unknown: label === '?' }]
      });
      const kind1 = rng.pick(['acute', 'obtuse', 'reflex', 'right']);
      if (rng.chance(0.6)) {
        const a = angleOf(kind1);
        out.push({
          prompt: 'What kind of angle is marked? Type its name.',
          diagram: { w: 210, h: 150 },
          draw: drawAngle(a, deg(a)),
          input: { kind: 'word', answer: [kind1, kind1 + ' angle'], forgive: true, placeholder: 'type the name',
                   near: ['acute', 'right', 'obtuse', 'reflex', 'straight'].filter(k => k !== kind1) },
          explain: `<span class="work">${deg(a)} is ${Fmt.an(kind1 + ' angle')}: it is ${RULE[kind1]}.</span>`
        });
      } else {
        const [word, total, other] = rng.pick([['complementary', 90, 'supplementary'], ['supplementary', 180, 'complementary']]);
        out.push({
          prompt: `Two angles that add up to ${total}° are called ____ angles. Type the missing word.`,
          input: { kind: 'word', answer: word, forgive: true, near: [other], placeholder: 'type the word' },
          explain: `<span class="work">Complementary angles add to 90°; supplementary angles add to 180°. ` +
                   `To keep them apart: C comes before S in the alphabet, as 90 comes before 180.</span>`
        });
      }

      if (rng.chance()) {
        const kind = rng.pick(['acute', 'obtuse', 'reflex', 'right'].filter(k => k !== kind1));
        const a = angleOf(kind);
        const names = ['acute angle', 'right angle', 'obtuse angle', 'reflex angle'];
        out.push({
          prompt: 'What kind of angle is marked?',
          diagram: { w: 210, h: 150 },
          draw: drawAngle(a, deg(a)),
          input: { kind: 'choice', options: names, correct: names.indexOf(kind + ' angle') },
          explain: `<span class="work">${deg(a)} is ${Fmt.an(kind + ' angle')}: it is ${RULE[kind]}.</span>`
        });
      } else {
        // Estimating. The angles are drawn to scale; 180 − a is what you read
        // off the wrong scale of a protractor, so it is always an option.
        const a = rng.pick([25, 35, 40, 50, 65, 70, 110, 115, 130, 140, 155]);
        const vals = [a, 180 - a];
        for (const v of rng.shuffle([a + 40, a - 40, a + 70, a - 70, a + 55, a - 55])) {
          if (vals.length < 4 && v > 5 && v < 178 && vals.every(x => Math.abs(x - v) >= 20)) vals.push(v);
        }
        const opts = rng.shuffle(vals.map((v, k) => ({ html: deg(v), right: k === 0 })));
        out.push({
          prompt: 'Without a protractor, which is closest to the size of the marked angle?',
          tip: 'Is it more or less than a right angle? Then compare it with half a right angle, or with a right angle and a half.',
          diagram: { w: 210, h: 150 },
          draw: drawAngle(a, '?'),
          input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right) },
          explain: `<span class="work">The angle is ${a < 90 ? 'acute, so less than 90°' : 'obtuse, so between 90° and 180°'}. It is ${deg(a)}. ` +
                   `${deg(180 - a)} is what you get if you read the wrong scale on a protractor.</span>`
        });
      }

      // Q3: match sizes to names.
      (() => {
        const picks = [
          { a: rng.int(20, 80),   name: 'acute' },
          { a: 90,                name: 'right' },
          { a: rng.int(100, 170), name: 'obtuse' },
          { a: rng.int(190, 340), name: 'reflex' }
        ];
        const left = picks.map(p => deg(p.a));
        const order = rng.shuffle([0, 1, 2, 3]);
        const right = order.map(i => picks[i].name);
        out.push({
          prompt: 'Match each angle to its name.',
          input: { kind: 'match', left, right, tags: ['A', 'B', 'C', 'D'], answer: [0, 1, 2, 3].map(i => order.indexOf(i)) },
          explain: '<span class="work">Acute &lt; 90°, right = 90°, obtuse between 90° and 180°, reflex &gt; 180°.</span>'
        });
      })();

      // Q4: angles on a straight line.
      (() => {
        const known = hard ? rng.int(25, 155) : rng.int(30, 150);
        out.push({
          prompt: 'Find the missing angle on the straight line.',
          diagram: { w: 240, h: 145 },
          draw: d => Dia.angleFan(d, {
            rays: [0, known, 180], baseline: true,
            marks: [{ from: 0, to: 1, label: deg(known) }, { from: 1, to: 2, label: 'x', unknown: true, r: 36 }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: 180 - known, width: 76 },
          explain: `<span class="work">Angles on a straight line add to 180°: \\(180 - ${known} = ${180 - known}\\)</span>`
        });
      })();

      // Q5: two lines cross. The angle opposite is equal; the one beside it
      // makes a straight line.
      (() => {
        const a = rng.intExcept(25, 155, [90]);
        const askOpposite = rng.chance(0.6);
        out.push({
          prompt: 'Two straight lines cross. Find ' + m('x') + '.',
          diagram: { w: 210, h: 160 },
          draw: d => Dia.angleFan(d, {
            lowCentre: false,
            rays: [0, a, 180, 180 + a],
            marks: askOpposite
              ? [{ from: 0, to: 1, label: deg(a) }, { from: 2, to: 3, label: 'x', unknown: true, r: 34 }]
              : [{ from: 0, to: 1, label: deg(a) }, { from: 1, to: 2, label: 'x', unknown: true, r: 34 }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: askOpposite ? a : 180 - a, width: 76 },
          explain: askOpposite
            ? `<span class="work">Vertically opposite angles are equal, so \\(x = ${a}\\).</span>`
            : `<span class="work">These two sit side by side on a straight line, so they add to 180°: \\(180 - ${a} = ${180 - a}\\).</span>`
        });
      })();

      // Q6: angles at a point: three angles, or one angle and the reflex one
      // that completes the turn.
      if (rng.chance(0.35)) {
        const a = rng.int(40, 160);
        out.push({
          prompt: 'Two angles meet at a point. Find the reflex angle ' + m('x') + '.',
          diagram: { w: 220, h: 160 },
          draw: d => Dia.angleFan(d, {
            rays: [0, a],
            marks: [{ from: 0, to: 1, label: deg(a) }, { from: 1, to: 0, label: 'x', unknown: true, r: 30 }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: 360 - a, width: 76 },
          explain: `<span class="work">Angles at a point add to 360°: \\(360 - ${a} = ${360 - a}\\)</span>`
        });
      } else (() => {
        const parts = rng.partition(360, 3, 50);
        const a1 = parts[0], a2 = parts[1], a3 = parts[2];
        out.push({
          prompt: 'The three angles meet at a point. Find ' + m('x') + '.',
          diagram: { w: 230, h: 175 },
          draw: d => Dia.angleFan(d, {
            lowCentre: false,
            rays: [0, a1, a1 + a2],
            marks: [
              { from: 0, to: 1, label: deg(a1) },
              { from: 1, to: 2, label: deg(a2) },
              { from: 2, to: 0, label: 'x', unknown: true, r: 30 }
            ]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: a3, width: 76 },
          explain: `<span class="work">Angles at a point add to 360°: \\(360 - ${a1} - ${a2} = ${a3}\\)</span>`
        });
      })();

      // Q7: spot the mistake: 360 used for a straight line, or vertically
      // opposite angles treated as if they added to 180°.
      if (rng.chance(0.4)) {
        const a = rng.intExcept(40, 140, [90]);
        out.push({
          prompt: 'Two straight lines cross. Somebody found ' + m('x') + ' like this.',
          diagram: { w: 210, h: 160 },
          draw: d => Dia.angleFan(d, {
            lowCentre: false,
            rays: [0, a, 180, 180 + a],
            marks: [{ from: 0, to: 1, label: deg(a) }, { from: 2, to: 3, label: 'x', unknown: true, r: 34 }]
          }),
          input: { kind: 'spot', lines: [
            'The two angles are vertically opposite.',
            'Vertically opposite angles add to 180°.',
            m(`x = 180 - ${a}`),
            m(`x = ${180 - a}`)
          ], wrong: 1 },
          explain: `<span class="work">Line 2 is the mistake: vertically opposite angles are <em>equal</em>, so \\(x = ${a}\\). Angles that add to 180° sit side by side on a straight line.</span>`
        });
      } else (() => {
        const known = rng.int(40, 140);
        const lines = [
          'The two angles are on a straight line.',
          m(`x + ${known} = 360`),
          m(`x = 360 - ${known}`),
          m(`x = ${360 - known}`)
        ];
        out.push({
          prompt: 'Somebody found the missing angle on a straight line like this.',
          diagram: { w: 220, h: 135 },
          draw: d => Dia.angleFan(d, {
            rays: [0, known, 180], baseline: true,
            marks: [{ from: 0, to: 1, label: deg(known) }, { from: 1, to: 2, label: 'x', unknown: true, r: 34 }]
          }),
          input: { kind: 'spot', lines, wrong: 1 },
          explain: `<span class="work">Line 2 used 360° instead of 180°. On a straight line \\(x + ${known} = 180\\). Subtract ${known} from both sides: \\(x = ${180 - known}\\).</span>`
        });
      })();

      // Q8: complementary or supplementary.
      (() => {
        const a = rng.int(20, 70);
        const comp = rng.chance();
        out.push({
          prompt: comp
            ? `Two angles are <strong>complementary</strong> and one of them is ${deg(a)}. What is the other?`
            : `Two angles are <strong>supplementary</strong> and one of them is ${deg(a + 40)}. What is the other?`,
          tip: comp ? 'Complementary angles add to 90°.' : 'Supplementary angles add to 180°.',
          input: { kind: 'number', suffix: '°', answer: comp ? 90 - a : 180 - (a + 40), width: 76 },
          explain: comp
            ? `<span class="work">\\(90 - ${a} = ${90 - a}\\)</span>`
            : `<span class="work">\\(180 - ${a + 40} = ${180 - a - 40}\\)</span>`
        });
      })();

      // Q9: three angles on a straight line.
      (() => {
        const parts = rng.partition(180, 3, 35);
        out.push({
          prompt: 'Three angles sit on a straight line. Find ' + m('x') + '.',
          tag: 'Challenge',
          diagram: { w: 250, h: 145 },
          draw: d => Dia.angleFan(d, {
            rays: [0, parts[0], parts[0] + parts[1], 180], baseline: true,
            marks: [
              { from: 0, to: 1, label: deg(parts[0]) },
              { from: 1, to: 2, label: deg(parts[1]), r: 44 },
              { from: 2, to: 3, label: 'x', unknown: true }
            ]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: parts[2], width: 76 },
          explain: `<span class="work">Angles on a straight line add to 180°: \\(180 - ${parts[0]} - ${parts[1]} = ${parts[2]}\\)</span>`
        });
      })();

      // Q10: equal angles round a point, or along a straight line. Only
      // counts that divide the total exactly, so every answer is whole.
      (() => {
        const hard = diff !== 'core';
        const onLine = rng.chance(0.35);
        const total = onLine ? 180 : 360;
        const n = onLine ? rng.pick(hard ? [2, 3, 4, 5, 6, 9, 10] : [2, 3, 4, 5, 6])
                         : rng.pick(hard ? [3, 4, 5, 6, 8, 9, 10, 12, 15, 18] : [3, 4, 5, 6, 8, 9, 10, 12]);
        const each = total / n;
        out.push({
          prompt: onLine ? `${n} equal angles sit along a straight line. How big is each one?`
                         : `${n} equal angles meet at a point. How big is each one?`,
          tag: 'Challenge',
          diagram: { w: 200, h: onLine ? 140 : 175 },
          draw: d => onLine
            ? Dia.angleFan(d, { baseline: true, rays: Array.from({ length: n + 1 }, (_, i) => i * each),
                                marks: [{ from: 0, to: 1, label: '?', unknown: true, r: 26 }] })
            : Dia.angleFan(d, { lowCentre: false, rays: Array.from({ length: n }, (_, i) => i * each),
                                marks: [{ from: 0, to: 1, label: '?', unknown: true, r: 26 }] }),
          input: { kind: 'number', suffix: '°', answer: each, width: 76 },
          explain: `<span class="work">${onLine ? 'Angles on a straight line add to 180°' : 'Angles at a point add to 360°'}, shared equally: \\(${total} \\div ${n} = ${each}\\)</span>`
        });
      })();

      return out;
    }
  };

  // ═══ 3.2 Angles in triangles ══════════════════════════════════════════════
  Topics.u3e2 = {
    id: 'u3e2', unit: 3,
    title: 'Angles in Triangles',
    blurb: 'The three angles of any triangle add to 180°, and what follows from that.',
    hint: 'The three interior angles always total 180°. In an isosceles triangle the two angles opposite the equal sides are equal. An exterior angle equals the two interior angles it is not next to, added together.',

    examples: [
      {
        title: 'Example 1: the angles add to 180°',
        diagram: { w: 240, h: 170 },
        draw(d, G) {
          const p = G.fit(G.triangleFromAngles(50, 70, 60), 240, 170, 34);
          d.polygon(p);
          d.angleArc(p, 0, { label: '50°' });
          d.angleArc(p, 1, { label: '70°', colour: 'var(--dia-known)' });
          d.angleArc(p, 2, { label: '60°', colour: 'var(--dia-unknown)' });
        },
        steps: [
          'This triangle really is drawn with these three angles.',
          '\\(50 + 70 + 60 = 180\\).',
          'That holds for every triangle, whatever its shape.'
        ]
      },
      {
        title: 'Example 2: finding the third angle',
        diagram: { w: 240, h: 170 },
        draw(d, G) {
          const p = G.fit(G.triangleFromAngles(65, 80, 35), 240, 170, 34);
          d.polygon(p);
          d.angleArc(p, 0, { label: '65°' });
          d.angleArc(p, 1, { label: '80°', colour: 'var(--dia-known)' });
          d.angleArc(p, 2, { label: '?', unknown: true });
        },
        steps: [
          'Add the two you know: \\(65 + 80 = 145\\).',
          'Take that from 180: \\(180 - 145 = 35\\).',
          'Check: \\(65 + 80 + 35 = 180\\). ✓'
        ],
        result: 'Answer: 35°'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';

      /** Three whole-number angles adding to 180, none too thin to draw. */
      const triAngles = (min) => {
        min = min || 25;
        for (;;) {
          const a = rng.int(min, 180 - 2 * min);
          const b = rng.int(min, 180 - a - min);
          const c = 180 - a - b;
          if (c >= min) return rng.shuffle([a, b, c]);
        }
      };

      // Q1–3: missing angle, drawn to scale.
      for (let i = 0; i < 3; i++) {
        const A = i === 1 ? [90, 0, 0] : null;
        let ang;
        if (i === 1) { const x = rng.int(20, 70); ang = [90, x, 90 - x]; }
        else ang = triAngles(hard ? 20 : 30);
        const hide = rng.int(0, 2);
        out.push({
          prompt: 'Find the missing angle.',
          diagram: { w: 215, h: 160 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(ang[0], ang[1], ang[2]), 215, 160, 32);
            d.polygon(p);
            ang.forEach((a, k) => {
              if (k === hide) d.angleArc(p, k, { label: 'x', unknown: true });
              else d.angleArc(p, k, { label: deg(a), colour: k === 0 ? undefined : 'var(--dia-known)' });
            });
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: ang[hide], width: 76 },
          explain: `<span class="work">The angles in a triangle add to 180°: \\(180 - ${ang.filter((_, k) => k !== hide).join(' - ')} = ${ang[hide]}\\)</span>`
        });
      }

      // Q4: isosceles.
      (() => {
        const base = rng.int(35, 75);
        const apex = 180 - 2 * base;
        const askApex = rng.chance();
        const ang = [base, base, apex];
        out.push({
          prompt: askApex
            ? 'This triangle is isosceles. Find the angle at the top.'
            : 'This triangle is isosceles. Find each of the equal base angles.',
          diagram: { w: 215, h: 165 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(base, base, apex), 215, 165, 34);
            d.polygon(p);
            d.sideTicks(p, 1, 1); d.sideTicks(p, 2, 1);
            if (askApex) {
              d.angleArc(p, 0, { label: deg(base), colour: 'var(--dia-known)' });
              d.angleArc(p, 1, { label: deg(base), colour: 'var(--dia-known)' });
              d.angleArc(p, 2, { label: 'x', unknown: true });
            } else {
              d.angleArc(p, 0, { label: 'x', unknown: true });
              d.angleArc(p, 1, { label: 'x', unknown: true });
              d.angleArc(p, 2, { label: deg(apex), colour: 'var(--dia-known)' });
            }
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: askApex ? apex : base, width: 76 },
          explain: askApex
            ? `<span class="work">\\(180 - ${base} - ${base} = ${apex}\\)</span>`
            : `<span class="work">The two equal angles share what is left: \\((180 - ${apex}) \\div 2 = ${base}\\)</span>`
        });
      })();

      // Q5: name a triangle by its angles or by its sides (never both at
      // once, so there is only ever one right answer), or decide whether
      // three angles could make a triangle at all.
      (() => {
        const mode = rng.pick(['angles', 'sides', 'exists']);
        if (mode === 'exists') {
          const ok = rng.chance();
          let ang;
          if (ok) ang = triAngles(25);
          else { const t3 = triAngles(25); const k = rng.int(0, 2); t3[k] += rng.pick([-20, -10, 10, 20]); ang = t3; }
          const sum = ang.reduce((x, y) => x + y, 0);
          out.push({
            prompt: `Could a triangle have angles of ${ang.map(deg).join(', ').replace(/, ([^,]*)$/, ' and $1')}?`,
            input: { kind: 'choice', options: ['Yes', 'No'], correct: ok ? 0 : 1 },
            explain: `<span class="work">\\(${ang.join(' + ')} = ${sum}\\). ${ok ? 'That is 180°, so yes.' : 'The angles of a triangle must add to exactly 180°, so no.'}</span>`
          });
          return;
        }
        let ang, name, opts, why;
        if (mode === 'angles') {
          name = rng.pick(['acute', 'right-angled', 'obtuse']);
          if (name === 'right-angled') { const x = rng.intExcept(25, 65, [45]); ang = rng.shuffle([90, x, 90 - x]); }
          else if (name === 'obtuse') { const a1 = rng.int(100, 140); const b1 = rng.int(20, 180 - a1 - 20); ang = rng.shuffle([a1, b1, 180 - a1 - b1]); }
          else { do { ang = triAngles(35); } while (ang.some(x => x >= 90)); }
          opts = ['acute', 'right-angled', 'obtuse'];
          why = name === 'acute' ? 'every angle is less than 90°' : name === 'right-angled' ? 'one angle is exactly 90°' : 'one angle is more than 90°';
        } else {
          name = rng.pick(['equilateral', 'isosceles', 'scalene']);
          if (name === 'equilateral') ang = [60, 60, 60];
          else if (name === 'isosceles') { const b1 = rng.intExcept(35, 75, [60, 45]); ang = rng.shuffle([b1, b1, 180 - 2 * b1]); }
          else { do { ang = triAngles(30); } while (new Set(ang).size < 3 || ang.includes(90)); }
          opts = ['equilateral', 'isosceles', 'scalene'];
          why = name === 'equilateral' ? 'all three angles are equal, so all three sides are too'
              : name === 'isosceles' ? 'two angles are equal, so the two sides opposite them are equal'
              : 'no two angles are equal, so no two sides are equal';
        }
        out.push({
          prompt: `Name this triangle by its <strong>${mode}</strong>.`,
          tip: mode === 'sides' ? 'Equal angles sit opposite equal sides.' : 'Look for the biggest angle.',
          diagram: { w: 200, h: 155 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(ang[0], ang[1], ang[2]), 200, 155, 32);
            d.polygon(p);
            ang.forEach((x, k) => d.angleArc(p, k, { label: deg(x), size: 12 }));
          },
          input: { kind: 'choice', options: opts, correct: opts.indexOf(name) },
          explain: `<span class="work">Its angles are ${ang.map(deg).join(', ')}: ${why}, so it is ${Fmt.an(name)} triangle.</span>`
        });
      })();

      // Q6: spot the mistake.
      (() => {
        const ang = triAngles(30);
        const [a, b, c] = ang;
        const lines = [
          `The angles of a triangle add to 180°.`,
          m(`x = ${a} + ${b}`),
          m(`x = ${a + b}`),
          m(`\\text{So the third angle is } ${a + b}°.`)
        ];
        out.push({
          prompt: `A triangle has angles ${deg(a)}, ${deg(b)} and ${m('x')}. Somebody worked it out like this.`,
          input: { kind: 'spot', lines, wrong: 1 },
          explain: `<span class="work">Line 2 added the known angles instead of subtracting them from 180°. \\(x = 180 - ${a} - ${b} = ${c}\\).</span>`
        });
      })();

      // Q7: exterior angle. Sometimes the exterior angle is given and one of
      // the two opposite interior angles is the unknown.
      (() => {
        const ang = triAngles(30);
        const [a, b, c] = ang;
        const ext = 180 - c;
        const inside = rng.chance(0.4);
        if (inside) {
          out.push({
            prompt: `The exterior angle at one corner of a triangle is ${deg(ext)}. One of the two opposite angles is ${deg(a)}. Find the other, ${m('x')}.`,
            diagram: { w: 235, h: 160 },
            draw: (d, G) => {
              const p = G.fit(G.triangleFromAngles(a, b, c), 235, 160, 40);
              d.polygon(p);
              d.angleArc(p, 0, { label: deg(a) });
              d.angleArc(p, 1, { label: 'x', unknown: true });
              const u = G.norm(G.sub(p[2], p[1]));
              const far = G.add(p[2], G.scale(u, 34));
              d.line(p[2], far, { stroke: 'var(--dia-muted)', width: 1.8, dash: '4 3' });
              d.markAngle(p[2], G.dirOf(G.sub(p[0], p[2])), -(180 - c) * Math.sign(
                ((G.dirOf(G.sub(far, p[2])) - G.dirOf(G.sub(p[0], p[2])) + 360) % 360) > 180 ? 1 : -1),
                { r: 20, label: deg(ext), colour: 'var(--dia-known)' });
            },
            input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: b, width: 76 },
            explain: `<span class="work">An exterior angle equals the two opposite interior angles added together, so \\(${a} + x = ${ext}\\) and \\(x = ${ext} - ${a} = ${b}\\).</span>`
          });
          return;
        }
        out.push({
          prompt: `Two angles of a triangle are ${deg(a)} and ${deg(b)}. The exterior angle at the third corner is ${m('x')}. Find ${m('x')}.`,
          diagram: { w: 235, h: 160 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(a, b, c), 235, 160, 40);
            d.polygon(p);
            d.angleArc(p, 0, { label: deg(a) });
            d.angleArc(p, 1, { label: deg(b), colour: 'var(--dia-known)' });
            // Extend the side into the exterior angle at vertex 2.
            const u = G.norm(G.sub(p[2], p[1]));
            const far = G.add(p[2], G.scale(u, 34));
            d.line(p[2], far, { stroke: 'var(--dia-muted)', width: 1.8, dash: '4 3' });
            d.markAngle(p[2], G.dirOf(G.sub(p[0], p[2])), -(180 - c) * Math.sign(
              ((G.dirOf(G.sub(far, p[2])) - G.dirOf(G.sub(p[0], p[2])) + 360) % 360) > 180 ? 1 : -1),
              { r: 20, label: 'x', unknown: true });
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: ext, width: 76 },
          explain: `<span class="work">An exterior angle equals the two opposite interior angles: \\(${a} + ${b} = ${ext}\\). (Or \\(180 - ${c} = ${ext}\\).)</span>`
        });
      })();

      // Q8: the third angle when one is a right angle, or from two given in
      // words with no diagram to lean on.
      if (rng.chance(0.6)) {
        const x = rng.intExcept(20, 70, [45]);
        const ang = rng.shuffle([90, x, 90 - x]);
        const hide = ang.indexOf(90 - x);
        out.push({
          prompt: 'This triangle has a right angle. Find ' + m('x') + '.',
          diagram: { w: 215, h: 160 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(ang[0], ang[1], ang[2]), 215, 160, 32);
            d.polygon(p);
            ang.forEach((a, k) => {
              if (k === hide) d.angleArc(p, k, { label: 'x', unknown: true });
              else if (a === 90) d.angleArc(p, k, {});
              else d.angleArc(p, k, { label: deg(a), colour: 'var(--dia-known)' });
            });
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: 90 - x, width: 76 },
          explain: `<span class="work">The right angle uses 90° of the 180°, so the other two angles add to 90°: \\(90 - ${x} = ${90 - x}\\).</span>`
        });
      } else {
        const [a, b, c] = triAngles(20);
        out.push({
          prompt: `Two angles of a triangle are ${deg(a)} and ${deg(b)}. How big is the third angle?`,
          input: { kind: 'number', suffix: '°', answer: c, width: 76 },
          explain: `<span class="work">The angles in a triangle add to 180°: \\(180 - ${a} - ${b} = ${c}\\).</span>`
        });
      }

      // Q9: angles in a given ratio.
      (() => {
        const parts = rng.shuffle([rng.int(1, 3), rng.int(2, 4), rng.int(3, 6)]);
        const tot = parts.reduce((s, p) => s + p, 0);
        if (180 % tot !== 0) {
          // Fall back to a ratio that divides 180 exactly.
          const nice = rng.pick([[1, 2, 3], [2, 3, 4], [1, 1, 4], [1, 3, 5], [2, 2, 5], [1, 2, 2]]);
          const t = nice.reduce((s, p) => s + p, 0);
          const unit = 180 / t;
          const big = Math.max(...nice);
          out.push({
            prompt: `The angles of a triangle are in the ratio ${nice.join(' : ')}. How big is the largest angle?`,
            tag: 'Challenge',
            tip: `The ${t} parts together make 180°.`,
            input: { kind: 'number', suffix: '°', answer: unit * big, width: 76 },
            explain: `<span class="work">\\(180 \\div ${t} = ${unit}\\) per part, so the largest is \\(${big} \\times ${unit} = ${unit * big}\\).</span>`
          });
        } else {
          const unit = 180 / tot;
          const big = Math.max(...parts);
          out.push({
            prompt: `The angles of a triangle are in the ratio ${parts.join(' : ')}. How big is the largest angle?`,
            tag: 'Challenge',
            tip: `The ${tot} parts together make 180°.`,
            input: { kind: 'number', suffix: '°', answer: unit * big, width: 76 },
            explain: `<span class="work">\\(180 \\div ${tot} = ${unit}\\) per part, so the largest is \\(${big} \\times ${unit} = ${unit * big}\\).</span>`
          });
        }
      })();

      // Q10: two-step, isosceles inside a straight line.
      (() => {
        const base = rng.int(35, 70);
        const apex = 180 - 2 * base;
        out.push({
          prompt: `An isosceles triangle has base angles of ${deg(base)}. The base is extended beyond one corner. ` +
                  `Find the angle between the extension and the sloping side.`,
          tag: 'Challenge',
          diagram: { w: 245, h: 160 },
          draw: (d, G) => {
            const p = G.fit(G.triangleFromAngles(base, base, apex), 245, 160, 42);
            d.polygon(p);
            d.sideTicks(p, 1, 1); d.sideTicks(p, 2, 1);
            d.angleArc(p, 0, { label: deg(base), colour: 'var(--dia-known)' });
            d.angleArc(p, 1, { label: deg(base), colour: 'var(--dia-known)' });
            const u = G.norm(G.sub(p[1], p[0]));
            const far = G.add(p[1], G.scale(u, 36));
            d.line(p[1], far, { stroke: 'var(--dia-muted)', width: 1.8, dash: '4 3' });
            const a1 = G.dirOf(G.sub(far, p[1]));
            const a2 = G.dirOf(G.sub(p[2], p[1]));
            let span = ((a2 - a1) % 360 + 360) % 360; if (span > 180) span -= 360;
            d.markAngle(p[1], a1, span, { r: 19, label: 'x', unknown: true });
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: 180 - base, width: 76 },
          explain: `<span class="work">The base angle and \\(x\\) sit on a straight line: \\(180 - ${base} = ${180 - base}\\).</span>`
        });
      })();

      return out;
    }
  };

  // ═══ 3.3 Parallel line angles ═════════════════════════════════════════════
  Topics.u3e3 = {
    id: 'u3e3', unit: 3,
    title: 'Parallel Line Angles',
    blurb: 'Corresponding, alternate and co-interior angles on a transversal.',
    hint: 'Corresponding angles (F shape) are equal. Alternate angles (Z shape) are equal. Co-interior angles (C shape) add to 180°. All three only work when the lines really are parallel.',

    examples: [
      {
        title: 'Example 1: corresponding angles are equal',
        diagram: { w: 260, h: 175, caption: 'The same corner at each crossing: the F shape' },
        draw(d) {
          Dia.transversal(d, 62, {
            mark: [{ at: '1BR', label: '62°' }, { at: '2BR', label: '62°', colour: 'var(--dia-known)' }]
          });
        },
        steps: [
          'Both marked angles sit in the same position at their crossing.',
          'When the lines are parallel, corresponding angles are equal.',
          'So the second angle is also 62°.'
        ]
      },
      {
        title: 'Example 2: co-interior angles add to 180°',
        diagram: { w: 260, h: 175, caption: 'Between the lines, on the same side: the C shape' },
        draw(d) {
          Dia.transversal(d, 70, {
            mark: [{ at: '1BR', label: '70°' }, { at: '2TL', label: '110°', colour: 'var(--dia-known)' }]
          });
        },
        steps: [
          'These two are both between the parallel lines and on the same side of the transversal.',
          'Co-interior angles add to 180°.',
          '\\(180 - 70 = 110\\).'
        ],
        result: 'Answer: 110°'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const RELATIONS = [
        { name: 'corresponding', pairs: [['1TL', '2TL'], ['1TR', '2TR'], ['1BL', '2BL'], ['1BR', '2BR']], equal: true,
          why: 'Corresponding angles are equal.' },
        { name: 'alternate',     pairs: [['1BL', '2TR'], ['1BR', '2TL']], equal: true,
          why: 'Alternate angles are equal.' },
        { name: 'co-interior',   pairs: [['1BR', '2TR'], ['1BL', '2TL']], equal: false,
          why: 'Co-interior angles add to 180°.' }
      ];

      const angleAt = (a, pos) => {
        // Dia.transversal draws angle `a` between the line going right and the
        // transversal going down: the BR corner, and TL opposite it. The other
        // two corners are 180 − a. Labels must come from here so they match
        // the picture.
        const quad = pos.slice(1);
        return (quad === 'BR' || quad === 'TL') ? a : 180 - a;
      };
      const VOPP = { name: 'vertically opposite', pairs: [['1TL', '1BR'], ['1TR', '1BL'], ['2TL', '2BR'], ['2TR', '2BL']] };
      const NAMES = ['corresponding', 'alternate', 'co-interior', 'vertically opposite'];

      // Q1: type the relationship between two marked angles.
      const [rel1, rel2] = rng.sample(RELATIONS.concat([VOPP]), 2);
      (() => {
        const [p1, p2] = rng.pick(rel1.pairs);
        const a = rng.int(40, 75) + (rng.chance() ? 0 : 35);
        out.push({
          prompt: 'What is the relationship between the two marked angles? Type its name.',
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: p1, label: 'a' }, { at: p2, label: 'b', colour: 'var(--dia-known)' }]
          }),
          input: { kind: 'word', placeholder: 'type the name', forgive: true,
                   answer: rel1.name === 'co-interior' ? ['co-interior', 'cointerior', 'co interior'] : [rel1.name],
                   near: NAMES.filter(n => n !== rel1.name) },
          explain: `<span class="work">${rel1.name === 'vertically opposite' ? 'They are opposite each other where two lines cross, so they are equal.' : rel1.why}</span>`
        });
      })();

      // Q2: choose the relationship, or pick which angle has it.
      if (rng.chance()) {
        const [p1, p2] = rng.pick(rel2.pairs);
        const a = rng.int(40, 75) + (rng.chance() ? 0 : 35);
        out.push({
          prompt: 'What is the relationship between the two marked angles?',
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: p1, label: 'a' }, { at: p2, label: 'b', colour: 'var(--dia-known)' }]
          }),
          input: { kind: 'choice', options: NAMES, correct: NAMES.indexOf(rel2.name) },
          explain: `<span class="work">${rel2.name === 'vertically opposite' ? 'They are opposite each other where two lines cross, so they are equal.' : rel2.why}</span>`
        });
      } else {
        const rel = rng.pick(RELATIONS);
        const from = rng.pick(['1BL', '1BR']);
        const target = rel.name === 'corresponding' ? '2' + from.slice(1)
                     : rel.name === 'alternate' ? (from === '1BL' ? '2TR' : '2TL')
                     : (from === '1BL' ? '2TL' : '2TR');
        const spots = ['2TL', '2TR', '2BL', '2BR'];
        const letters = rng.shuffle(['p', 'q', 'r', 's']);
        const a = rng.int(45, 75) + (rng.chance() ? 0 : 30);
        const opts = ['p', 'q', 'r', 's'];
        out.push({
          prompt: `Which angle is <strong>${rel.name}</strong> to the angle marked ${m('a')}?`,
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: from, label: 'a' }].concat(spots.map((sp, k) => ({ at: sp, label: letters[k], colour: 'var(--dia-known)', r: sp === '2TL' || sp === '2BR' ? 14 : 24 })))
          }),
          input: { kind: 'choice', options: opts.map(o => ({ html: m(o) })), correct: opts.indexOf(letters[spots.indexOf(target)]) },
          explain: `<span class="work">${rel.name === 'corresponding' ? 'Corresponding angles sit in the same position at each crossing (the F shape).'
                    : rel.name === 'alternate' ? 'Alternate angles are between the parallel lines, on opposite sides of the transversal (the Z shape).'
                    : 'Co-interior angles are between the parallel lines, on the same side of the transversal (the C shape).'} ` +
                   `That is angle \\(${letters[spots.indexOf(target)]}\\).</span>`
        });
      }

      // Q3–5: find the angle.
      const order35 = rng.shuffle([0, 1, 2]);
      for (let i = 0; i < 3; i++) {
        const rel = RELATIONS[order35[i]];
        const [p1, p2] = rng.pick(rel.pairs);
        const a = rng.int(35, 80) + (rng.chance() ? 0 : 30);
        const known = angleAt(a, p1);
        const want  = rel.equal ? known : 180 - known;
        out.push({
          prompt: 'Find ' + m('x') + '.',
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: p1, label: deg(known) }, { at: p2, label: 'x', unknown: true }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: want, width: 76 },
          explain: `<span class="work">${rel.why} ${rel.equal ? `So \\(x = ${known}\\).` : `So \\(x = 180 - ${known} = ${want}\\).`}</span>`
        });
      }

      // Q6: spot the mistake: co-interior treated as equal, or alternate
      // angles treated as if they added to 180°.
      if (rng.chance(0.4)) {
        const a = rng.intExcept(50, 120, [90]);
        out.push({
          prompt: 'Somebody worked out ' + m('x') + ' like this.',
          diagram: { w: 235, h: 165 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: '1BR', label: deg(a) }, { at: '2TL', label: 'x', unknown: true }]
          }),
          input: { kind: 'spot', lines: [
            'These angles are alternate.',
            'Alternate angles add to 180°.',
            m(`x = 180 - ${a}`),
            `So ${m('x')} is ${deg(180 - a)}.`
          ], wrong: 1 },
          explain: `<span class="work">Alternate angles (the Z shape) are equal, so \\(x = ${a}\\). It is co-interior angles that add to 180°.</span>`
        });
      } else (() => {
        const a = rng.int(50, 120);
        const lines = [
          'These angles are co-interior.',
          'Co-interior angles are equal.',
          m(`x = ${a}`),
          `So ${m('x')} is ${deg(a)}.`
        ];
        out.push({
          prompt: 'Somebody worked out ' + m('x') + ' like this.',
          diagram: { w: 235, h: 165 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: '1BR', label: deg(a) }, { at: '2TR', label: 'x', unknown: true }]
          }),
          input: { kind: 'spot', lines, wrong: 1 },
          explain: `<span class="work">Co-interior angles add to 180°, they are not equal. \\(x = 180 - ${a} = ${180 - a}\\).</span>`
        });
      })();

      // Q7: match the name to the shape it makes.
      (() => {
        // Each name has two descriptions, one shown at random.
        const rows = [
          { n: 'corresponding', d: rng.pick(['makes an F shape; the angles are equal',
                                             'in the same position at each crossing; the angles are equal']) },
          { n: 'alternate',     d: rng.pick(['makes a Z shape; the angles are equal',
                                             'between the parallel lines, on opposite sides of the crossing line; the angles are equal']) },
          { n: 'co-interior',   d: rng.pick(['makes a C shape; the angles add to 180°',
                                             'between the parallel lines, on the same side of the crossing line; they add to 180°']) },
          { n: 'vertically opposite', d: rng.pick(['formed where two lines cross; the angles are equal',
                                                   'opposite each other where two lines cross; the angles are equal']) }
        ];
        const order = rng.shuffle([0, 1, 2, 3]);
        out.push({
          prompt: 'Match each name to what it means.',
          input: {
            kind: 'match',
            left: rows.map(r => r.n),
            right: order.map(i => rows[i].d),
            tags: ['A', 'B', 'C', 'D'],
            answer: [0, 1, 2, 3].map(i => order.indexOf(i))
          },
          explain: '<span class="work">Corresponding (F) and alternate (Z) angles are equal; co-interior (C) angles add to 180°; vertically opposite angles are equal.</span>'
        });
      })();

      // Q8–9: two steps. In Q8 the second step is a straight line; in Q9
      // it is a vertically opposite angle. No single rule joins the pair.
      (() => {
        const a = rng.int(40, 80) + (rng.chance() ? 30 : 0);
        const [p1, p2] = rng.pick([['1TR', '2BR', '2TR'], ['1TL', '2BL', '2TL']]);
        const known = angleAt(a, p1);
        out.push({
          prompt: 'Find ' + m('x') + '. You will need two steps.',
          tag: 'Challenge',
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: p1, label: deg(known) }, { at: p2, label: 'x', unknown: true }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: 180 - known, width: 76 },
          explain: `<span class="work">First, the angle in the same position at the lower crossing is corresponding, so it is also ${deg(known)}. ` +
                   `It sits on a straight line with \\(x\\), so \\(x = 180 - ${known} = ${180 - known}\\).</span>`
        });
      })();
      (() => {
        const a = rng.int(40, 80) + (rng.chance() ? 30 : 0);
        const [p1, p2] = rng.pick([['1TL', '2BR'], ['1TR', '2BL']]);
        const known = angleAt(a, p1);
        out.push({
          prompt: 'Find ' + m('x') + '. You will need two steps.',
          tag: 'Challenge',
          diagram: { w: 250, h: 170 },
          draw: d => Dia.transversal(d, a, {
            mark: [{ at: p1, label: deg(known) }, { at: p2, label: 'x', unknown: true }]
          }),
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: known, width: 76 },
          explain: `<span class="work">First, the angle vertically opposite ${deg(known)} is equal to it. ` +
                   `That angle and \\(x\\) are corresponding, so \\(x = ${known}\\) too.</span>`
        });
      })();

      // Q10: are the lines parallel?
      (() => {
        const a = rng.int(50, 120);
        const parallel = rng.chance();
        const other = parallel ? a : a + rng.pick([-15, -10, 10, 15]);
        out.push({
          prompt: `A transversal crosses two lines. The corresponding angles measure ${deg(a)} and ${deg(other)}. ` +
                  'Are the two lines parallel?',
          tag: 'Challenge',
          input: {
            kind: 'choice',
            options: ['Yes, they must be parallel', 'No, they cannot be parallel'],
            correct: parallel ? 0 : 1
          },
          explain: parallel
            ? '<span class="work">Equal corresponding angles mean the lines are parallel.</span>'
            : `<span class="work">Corresponding angles are only equal when the lines are parallel, and ${deg(a)} ≠ ${deg(other)}.</span>`
        });
      })();

      return out;
    }
  };

  // ═══ 3.4 Angles in polygons (new) ═════════════════════════════════════════
  Topics.u3e4 = {
    id: 'u3e4', unit: 3,
    title: 'Angles in Polygons',
    blurb: 'The interior angles of an n-sided polygon add to 180(n − 2).',
    hint: 'Split the polygon into triangles from one corner: an n-sided shape gives n − 2 triangles, each worth 180°. For a regular polygon, divide the total by n to get each angle. Exterior angles always add to 360°, whatever the shape.',

    examples: [
      {
        title: 'Example 1: why the rule is 180(n − 2)',
        diagram: { w: 230, h: 165, caption: '5 sides &rarr; 3 triangles &rarr; \\(3 \\times 180 = 540°\\)' },
        draw(d, G) {
          const p = G.fit(G.regularPolygon(5), 230, 165, 22);
          d.polygon(p);
          // Diagonals from the first vertex split it into three triangles.
          d.line(p[0], p[2], { stroke: 'var(--dia-accent)', width: 1.6, dash: '4 3' });
          d.line(p[0], p[3], { stroke: 'var(--dia-accent)', width: 1.6, dash: '4 3' });
        },
        steps: [
          'Pick one corner and join it to every other corner.',
          'A pentagon splits into 3 triangles. In general, an \\(n\\)-sided polygon splits into \\(n - 2\\).',
          'Each triangle contributes 180°, so the total is \\(180(n - 2)\\).'
        ],
        result: 'Pentagon: \\(180(5 - 2) = 540°\\)'
      },
      {
        title: 'Example 2: one angle of a regular hexagon',
        diagram: { w: 210, h: 170 },
        draw(d, G) {
          const p = G.fit(G.regularPolygon(6), 210, 170, 30);
          d.polygon(p);
          d.angleArc(p, 0, { label: '120°', r: 18, size: 11.5 });
        },
        steps: [
          'Total: \\(180(6 - 2) = 720°\\).',
          'A regular hexagon has 6 equal angles.',
          '\\(720 \\div 6 = 120\\).'
        ],
        result: 'Answer: 120°'
      }
    ],

    generate(rng, diff) {
      const out = [];
      const hard = diff !== 'core';
      const SIDES = hard ? [5, 6, 7, 8, 9, 10, 12] : [4, 5, 6, 7, 8];

      // Q1: sum of interior angles.
      (() => {
        const n = rng.pick(SIDES);
        out.push({
          prompt: `What do the interior angles of ${Fmt.an(Fmt.polyName(n))} (${n} sides) add up to?`,
          diagram: { w: 175, h: 150 },
          draw: (d, G) => {
            const p = G.fit(G.regularPolygon(n, { rotate: rng.int(0, 30) }), 175, 150, 18);
            d.polygon(p);
          },
          input: { kind: 'number', suffix: '°', answer: 180 * (n - 2), width: 84 },
          explain: `<span class="work">The interior angles of an \\(n\\)-sided polygon add to \\(180(n - 2)\\), because it splits into \\(n - 2\\) triangles. Here \\(180(${n} - 2) = 180 \\times ${n - 2} = ${180 * (n - 2)}°\\).</span>`
        });
      })();

      // Q2: which formula?
      // Q2: the angle-sum rule, asked one of several ways.
      (() => {
        const choice = (prompt, right, wrong, explain) => {
          const opts = rng.shuffle([{ html: right, right: true }, ...wrong.map(w => ({ html: w, right: false }))]);
          out.push({ prompt, input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right) },
                     explain: `<span class="work">${explain}</span>` });
        };
        const n = rng.int(5, 10);
        switch (rng.int(0, 4)) {
          case 0:
            choice('Which formula gives the sum of the interior angles of a polygon with ' + m('n') + ' sides?',
              m('180(n - 2)'), [m('180n - 2'), m('360(n - 2)'), m('180(n + 2)')],
              'The shape splits into \\(n - 2\\) triangles, each worth 180°.');
            break;
          case 1:
            choice(`Lines are drawn from one corner of ${Fmt.an(Fmt.polyName(n))} to every other corner. How many triangles does it split into?`,
              String(n - 2), [String(n), String(n - 1), String(n - 3)],
              `From one corner, any polygon splits into \\(n - 2\\) triangles: \\(${n} - 2 = ${n - 2}\\).`);
            break;
          case 2:
            choice('Why does the angle-sum formula ' + m('180(n - 2)') + ' subtract 2?',
              'From one corner, a polygon with ' + m('n') + ' sides splits into ' + m('n - 2') + ' triangles.',
              ['Two of the angles are always right angles.', 'Two of the sides never count.', 'It takes off 2° to make the answer more accurate.'],
              'Each of the \\(n - 2\\) triangles has angles adding to 180°.');
            break;
          case 3:
            choice('What do the <strong>exterior</strong> angles of any polygon add up to?',
              '360°', ['180°', '540°', 'It depends on the number of sides'],
              'Walking round any polygon, you turn through one full turn: 360°.');
            break;
          default:
            choice(`Which calculation gives the angle sum of ${Fmt.an(Fmt.polyName(n))}?`,
              m(`180(${n} - 2)`), [m(`180 \\times ${n}`), m(`180(${n} - 1)`), m(`360(${n} - 2)`)],
              `The angle sum of an \\(n\\)-sided polygon is \\(180(n - 2)\\). ${cap(Fmt.an(Fmt.polyName(n)))} has \\(n = ${n}\\) sides.`);
        }
      })();

      // Q3–4: missing angle in an irregular polygon, built to have exact angles.
      for (let i = 0; i < 2; i++) {
        const n = rng.pick(hard ? [5, 6, 7] : [4, 5]);
        const total = 180 * (n - 2);
        // Whole-number angles, none too sharp or too flat to draw clearly.
        let angles;
        do {
          angles = rng.partition(total - 50 * n, n, 0).map(v => v + 50);
        } while (!angles.every(v => v >= 50 && v <= 165) || angles.every(v => v === 90));
        const pts = Geo.polygonFromAngles(angles, rng);
        if (!pts) { i--; continue; }
        // The unknown is never a right angle: its corner mark would give it away.
        let hide;
        do { hide = rng.int(0, n - 1); } while (angles[hide] === 90);
        out.push({
          prompt: `Find the missing angle in this ${Fmt.polyName(n)}.`,
          diagram: { w: 250, h: 200 },
          draw: (d, G) => {
            const p = G.fit(pts, 250, 200, 44);
            d.polygon(p);
            // Labels are read back off the finished shape, never assumed.
            const measured = G.interiorAngles(p);
            measured.forEach((a, k) => {
              if (k === hide) d.angleArc(p, k, { label: 'x', unknown: true, noRight: true, size: 12, gap: 11 });
              else d.angleArc(p, k, { label: deg(r0(a)), size: 11.5, gap: 11, colour: 'var(--dia-known)' });
            });
          },
          input: { kind: 'number', prefix: m('x') + ' =', suffix: '°', answer: angles[hide], width: 78 },
          explain: `<span class="work">The interior angles of an \\(n\\)-sided polygon add to \\(180(n - 2)\\). A ${Fmt.polyName(n)} has ${n} sides, so the angles total \\(180(${n} - 2) = ${total}\\). Subtract the ones shown: \\(${total} - ${angles.filter((_, k) => k !== hide).join(' - ')} = ${angles[hide]}\\).</span>`
        });
      }

      // Regular polygons whose angles are whole numbers: n divides 360. The
      // bigger ones are kept for the harder levels.
      const REG = hard ? [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24] : [3, 4, 5, 6, 8, 9, 10, 12];
      const regular = n => n === 3 ? 'an equilateral triangle' : n === 4 ? 'a square' : 'a regular ' + Fmt.polyName(n);

      // Q5: one angle of a regular polygon.
      (() => {
        const n = rng.pick(REG);
        const each = 180 * (n - 2) / n;
        out.push({
          prompt: `How big is each interior angle of ${regular(n).replace('regular', '<strong>regular</strong>')}?`,
          diagram: { w: 175, h: 155 },
          draw: (d, G) => {
            const p = G.fit(G.regularPolygon(n), 175, 155, 20);
            d.polygon(p);
            d.angleArc(p, 0, { label: '?', unknown: true, noRight: true, r: 14, size: 11 });
          },
          input: { kind: 'number', suffix: '°', answer: each, tol: 0.01, decimal: !Number.isInteger(each), width: 84 },
          explain: `<span class="work">The interior angles add to \\(180(n - 2) = 180(${n} - 2) = ${180 * (n - 2)}°\\). A regular polygon's ${n} angles are all equal, so each is \\(${180 * (n - 2)} \\div ${n} = ${Fmt.dp(each, 2)}°\\).</span>`
        });
      })();

      // Q6: find n from the angle sum.
      (() => {
        const n = hard ? rng.int(4, 20) : rng.int(4, 12);
        out.push({
          prompt: `The interior angles of a polygon add to ${deg(180 * (n - 2))}. How many sides does it have?`,
          tip: 'Solve ' + m(`180(n - 2) = ${180 * (n - 2)}`) + ' for ' + m('n') + '.',
          input: { kind: 'number', prefix: m('n') + ' =', answer: n, width: 76 },
          explain: `<span class="work">The interior angles of an \\(n\\)-sided polygon add to \\(180(n - 2)\\), so \\(180(n - 2) = ${180 * (n - 2)}\\). Divide both sides by 180: \\(n - 2 = ${n - 2}\\). Add 2 to both sides: \\(n = ${n}\\).</span>`
        });
      })();

      // Q7: exterior angle of a regular polygon.
      (() => {
        const n = rng.pick(REG);
        out.push({
          prompt: `How big is each <strong>exterior</strong> angle of ${regular(n)}?`,
          tip: 'The exterior angles of any polygon add to 360°.',
          diagram: { w: 190, h: 165 },
          draw: (d, G) => {
            const p = G.fit(G.regularPolygon(n), 190, 165, 34);
            d.polygon(p);
            const u = G.norm(G.sub(p[0], p[n - 1]));
            const far = G.add(p[0], G.scale(u, 26));
            d.line(p[0], far, { stroke: 'var(--dia-muted)', width: 1.6, dash: '4 3' });
            const a1 = G.dirOf(G.sub(far, p[0]));
            const a2 = G.dirOf(G.sub(p[1], p[0]));
            let span = ((a2 - a1) % 360 + 360) % 360; if (span > 180) span -= 360;
            d.markAngle(p[0], a1, span, { r: 15, label: '?', unknown: true, noRight: true, size: 12 });
          },
          input: { kind: 'number', suffix: '°', answer: 360 / n, tol: 0.01, decimal: !Number.isInteger(360 / n), width: 84 },
          explain: `<span class="work">The exterior angles of any polygon add to 360°. A regular polygon's ${n} exterior angles are all equal, so each is \\(360 \\div ${n} = ${Fmt.dp(360 / n, 2)}°\\).</span>`
        });
      })();

      // Q8: spot the mistake in finding each angle of a regular polygon. The
      // first wrong line moves around: miscounted sides, a dropped "- 2", the
      // brackets ignored, or dividing by the triangles instead of the angles.
      (() => {
        const n = rng.pick([5, 6, 7, 8, 9, 10, 12]);
        const name = Fmt.polyName(n);
        const S = 180 * (n - 2), each = Fmt.dp(S / n, 2);
        const sumLine = k => m(`\\text{Sum} = 180(${k} - 2)`);
        const eachLine = (tot, by, val) => `Each angle is ${m(`${tot} \\div ${by} = ${val}`)}°.`;
        const right = `and each of the ${n} equal angles is \\(${S} \\div ${n} = ${each}°\\)`;
        let lines, wrong, explain;
        switch (rng.int(0, 3)) {
          case 0: {
            const k = n - 1, Sk = 180 * (k - 2);
            lines = [`A regular ${name} has ${k} sides.`, sumLine(k), m(`\\text{Sum} = ${Sk}°`), eachLine(Sk, k, Fmt.dp(Sk / k, 2))];
            wrong = 0;
            explain = `Line 1 is wrong: a ${name} has ${n} sides, not ${k}. The angle sum is \\(180(n - 2) = 180(${n} - 2) = ${S}°\\), ${right}.`;
            break;
          }
          case 1:
            lines = [`A regular ${name} has ${n} sides.`, m(`\\text{Sum} = 180 \\times ${n}`), m(`\\text{Sum} = ${180 * n}°`), eachLine(180 * n, n, 180)];
            wrong = 1;
            explain = `Line 2 forgot the \\(-2\\). The polygon splits into \\(n - 2\\) triangles, so the angle sum is \\(180(${n} - 2) = ${S}°\\), ${right}.`;
            break;
          case 2:
            lines = [`A regular ${name} has ${n} sides.`, sumLine(n), m(`\\text{Sum} = 180 \\times ${n} - 2 = ${180 * n - 2}°`), eachLine(180 * n - 2, n, Fmt.dp((180 * n - 2) / n, 2))];
            wrong = 2;
            explain = `Line 3 ignored the brackets. \\(180(${n} - 2)\\) means \\(180 \\times ${n - 2} = ${S}°\\), one 180° for each of the \\(n - 2\\) triangles, ${right}.`;
            break;
          default:
            lines = [`A regular ${name} has ${n} sides.`, sumLine(n), m(`\\text{Sum} = ${S}°`), eachLine(S, n - 2, 180)];
            wrong = 3;
            explain = `Line 4 divided by the number of triangles, ${n - 2}. The ${S}° is shared between the ${n} equal angles, not the ${n - 2} triangles, so each angle is \\(${S} \\div ${n} = ${each}°\\). (An angle of 180° would be a straight line, not a corner.)`;
        }
        out.push({
          prompt: `Somebody worked out each interior angle of a regular ${name} like this.`,
          input: { kind: 'spot', lines, wrong },
          explain: `<span class="work">${explain}</span>`
        });
      })();

      // Q9: find n from one interior angle.
      (() => {
        const n = rng.pick(hard ? [5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36] : [5, 6, 8, 9, 10, 12]);
        const each = 180 * (n - 2) / n;
        out.push({
          prompt: `Each interior angle of a regular polygon is ${deg(each)}. How many sides does it have?`,
          tag: 'Challenge',
          tip: 'Try the exterior angle: it is ' + m(`180 - ${each}`) + ', and they add to 360°.',
          input: { kind: 'number', prefix: m('n') + ' =', answer: n, width: 76 },
          explain: `<span class="work">An interior and exterior angle make a straight line, so each exterior angle is \\(180 - ${each} = ${180 - each}°\\). The exterior angles add to 360°, so there are \\(360 \\div ${180 - each} = ${n}\\) of them: \\(n = ${n}\\).</span>`
        });
      })();

      // Q10: match polygons to their angle sums.
      (() => {
        const ns = rng.sample([3, 4, 5, 6, 7, 8, 9, 10, 12], 4);
        const order = rng.shuffle([0, 1, 2, 3]);
        out.push({
          prompt: 'Match each polygon to the sum of its interior angles.',
          tag: 'Challenge',
          input: {
            kind: 'match',
            left:  ns.map(n => Fmt.polyName(n) + ' (' + n + ' sides)'),
            right: order.map(i => deg(180 * (ns[i] - 2))),
            tags: ['A', 'B', 'C', 'D'],
            answer: [0, 1, 2, 3].map(i => order.indexOf(i))
          },
          explain: `<span class="work">The interior angles of an \\(n\\)-sided polygon add to \\(180(n - 2)\\). ${ns.map(n => `${cap(Fmt.polyName(n))}: \\(180(${n} - 2) = ${180 * (n - 2)}°\\).`).join(' ')}</span>`
        });
      })();

      return out;
    }
  };

  // ═══ 3.5 Parts of a circle ════════════════════════════════════════════════
  // Sectors and segments are drawn here as solid shaded regions with the whole
  // edge outlined on top of the circle, so they read as areas rather than as
  // a chord or a pair of radii. 'chords' is a circle with two ordinary chords,
  // used when the diagram must not give away the diameter. Every other part
  // comes from Dia.circlePart.
  function circleDiagram(d, part) {
    if (part !== 'sector' && part !== 'segment' && part !== 'chords') return Dia.circlePart(d, part);
    const INK = 'var(--dia-ink)', HL = 'var(--dia-accent)';
    const c = [d.w / 2, d.h / 2];
    const R = Math.min(d.w, d.h) * 0.36;
    const at = a => Geo.add(c, Geo.fromDir(a, R)).map(v => +v.toFixed(2));
    d.circle(c, R, { stroke: INK, width: 2 });
    const region = path => d.add('path', {
      d: path, fill: HL, 'fill-opacity': 0.32, stroke: HL, 'stroke-width': 2.6, 'stroke-linejoin': 'round'
    });
    if (part === 'sector') {
      const A = at(-65), B = at(35);
      region(`M ${c[0]} ${c[1]} L ${A[0]} ${A[1]} A ${R} ${R} 0 0 1 ${B[0]} ${B[1]} Z`);
    }
    if (part === 'segment') {
      const A = at(-155), B = at(-25);
      region(`M ${A[0]} ${A[1]} A ${R} ${R} 0 0 1 ${B[0]} ${B[1]} Z`);
    }
    if (part === 'chords') {
      d.line(at(-150), at(-60), { stroke: HL, width: 3 });
      d.line(at(110), at(10), { stroke: HL, width: 3 });
    }
    d.dot(c, { r: 3, fill: INK });
    return d;
  }

  Topics.u3e5 = {
    id: 'u3e5', unit: 3,
    title: 'Parts of a Circle',
    blurb: 'Naming the lines, curves and regions of a circle.',
    hint: 'A chord joins two points on the circle; a diameter is the chord that passes through the centre. An arc is a piece of the circumference. A sector is the pizza slice; a segment is what a chord cuts off.',

    examples: [
      {
        title: 'Example 1: radius and diameter',
        diagram: { w: 190, h: 165, caption: 'A diameter passes through the centre' },
        draw(d) { Dia.circlePart(d, 'diameter'); },
        steps: [
          'The <strong>radius</strong> goes from the centre to the edge.',
          'The <strong>diameter</strong> goes right across, through the centre.',
          'The diameter is always twice the radius.'
        ]
      },
      {
        title: 'Example 2: sector and segment',
        diagram: { w: 190, h: 165, caption: 'A sector is bounded by two radii and an arc' },
        draw(d) { circleDiagram(d, 'sector'); },
        steps: [
          'A <strong>sector</strong> is cut by two radii, like a slice of pizza.',
          'A <strong>segment</strong> is cut off by a single straight chord.',
          'Both are regions; an arc is just the curved edge.'
        ]
      }
    ],

    generate(rng, diff) {
      const out = [];
      const NAMES = ['radius', 'diameter', 'chord', 'circumference', 'tangent', 'arc', 'sector', 'segment'];
      const DEFS = {
        radius: 'a straight line from the centre to the edge',
        diameter: 'a straight line right across, through the centre',
        chord: 'a straight line joining two points on the circle',
        circumference: 'the distance all the way round the edge',
        tangent: 'a straight line that touches the circle at exactly one point',
        arc: 'a piece of the curved edge',
        sector: 'a region between two radii and an arc',
        segment: 'a region cut off by a chord'
      };
      const art = w => (w === 'circumference' ? 'The' : /^[aeiou]/.test(w) ? 'An' : 'A');

      // Q1–5: name the highlighted part.
      const chosen = rng.sample(NAMES, 5);
      chosen.forEach(part => {
        // A diameter is also a chord, so 'chord' would be a second right answer.
        const distractors = rng.sample(NAMES.filter(n => n !== part && !(part === 'diameter' && n === 'chord')), 3);
        const opts = rng.shuffle([part, ...distractors]);
        out.push({
          prompt: 'What is the highlighted part called?',
          diagram: { w: 165, h: 150 },
          draw: d => circleDiagram(d, part),
          input: { kind: 'choice', options: opts, correct: opts.indexOf(part) },
          explain: `<span class="work">${art(part)} <strong>${part}</strong> is ${DEFS[part]}.</span>`
        });
      });

      // Q6: match names to definitions.
      (() => {
        const picks = rng.sample(NAMES, 4);
        const order = rng.shuffle([0, 1, 2, 3]);
        out.push({
          prompt: 'Match each name to its meaning.',
          input: {
            kind: 'match',
            left: picks,
            right: order.map(i => DEFS[picks[i]]),
            tags: ['A', 'B', 'C', 'D'],
            answer: [0, 1, 2, 3].map(i => order.indexOf(i))
          },
          explain: '<span class="work">' + picks.map(p => `${art(p)} <strong>${p}</strong> is ${DEFS[p]}.`).join(' ') +
            (picks.includes('diameter') && picks.includes('chord')
              ? ' A diameter is a special chord: the one that passes through the centre.' : '') + '</span>'
        });
      })();

      // Q7–8: radius and diameter arithmetic.
      for (let i = 0; i < 2; i++) {
        // Whole centimetres at core; at the harder levels, sometimes a half.
        const r = diff === 'core' ? rng.int(2, 40) : rng.int(3, 80) / 2;
        const unit = rng.chance(0.2) ? 'mm' : 'cm';
        const fromRadius = i === 0;
        const R = Fmt.num(r), D = Fmt.num(2 * r);
        out.push({
          prompt: fromRadius
            ? `A circle has a radius of ${R} ${unit}. What is its diameter?`
            : `A circle has a diameter of ${D} ${unit}. What is its radius?`,
          input: { kind: 'number', suffix: unit, answer: fromRadius ? 2 * r : r, tol: 0.01,
                   decimal: !Number.isInteger(fromRadius ? 2 * r : r), width: 80 },
          explain: fromRadius
            ? `<span class="work">The diameter is twice the radius: \\(2 \\times ${R} = ${D}\\) ${unit}.</span>`
            : `<span class="work">The radius is half the diameter: \\(${D} \\div 2 = ${R}\\) ${unit}.</span>`
        });
      }

      // Q9: true or false about a diameter.
      (() => {
        const claims = [
          { text: 'Every diameter is also a chord.',        ok: true,  why: 'A diameter joins two points on the circle, so it is a chord — the longest one.' },
          { text: 'Every chord is also a diameter.',        ok: false, why: 'Only chords that pass through the centre are diameters.' },
          { text: 'A tangent crosses the circle twice.',    ok: false, why: 'A tangent touches at exactly one point.' },
          { text: 'A sector is bounded by two radii.',      ok: true,  why: 'Two radii and the arc between them.' },
          { text: 'An arc is a straight line.',             ok: false, why: 'An arc is part of the curved edge.' },
          { text: 'Every radius of a circle is the same length.', ok: true, why: 'Every point on the circle is the same distance from the centre.' },
          { text: 'The diameter is half the radius.',       ok: false, why: 'It is the other way round: the diameter is twice the radius.' },
          { text: 'A chord always passes through the centre.', ok: false, why: 'Only a diameter does. Most chords miss the centre.' },
          { text: 'The circumference is the distance all the way round the circle.', ok: true, why: 'That is what circumference means.' },
          { text: 'A segment is bounded by a chord and an arc.', ok: true, why: 'A chord cuts the segment off; the arc is its curved edge.' },
          { text: 'A tangent touches the circle at exactly one point.', ok: true, why: 'It touches the circle once without crossing into it.' },
          { text: 'A sector and a segment are the same thing.', ok: false, why: 'A sector is bounded by two radii and an arc; a segment by a chord and an arc.' }
        ];
        const c = rng.pick(claims);
        out.push({
          prompt: 'True or false? <em>' + c.text + '</em>',
          tag: 'Challenge',
          input: { kind: 'choice', options: ['True', 'False'], correct: c.ok ? 0 : 1 },
          explain: `<span class="work">${c.why}</span>`
        });
      })();

      // Q10: what makes up a part of the circle, asked one of several ways.
      (() => {
        const ask = rng.pick([
          { prompt: 'The edge of a <strong>sector</strong> is made up of what?', part: 'sector',
            right: 'two radii and an arc', wrong: ['two chords and an arc', 'a chord and an arc', 'three radii'],
            why: 'Two straight radii, plus the arc joining their ends.' },
          { prompt: 'The edge of a <strong>segment</strong> is made up of what?', part: 'segment',
            right: 'a chord and an arc', wrong: ['two radii and an arc', 'two chords', 'a radius and a tangent'],
            why: 'A straight chord cuts it off, and the arc is its curved edge.' },
          { prompt: 'What is the longest chord a circle can have?', part: 'chords',
            right: 'a diameter', wrong: ['a radius', 'a tangent', 'an arc'],
            why: 'A diameter is a chord through the centre, and no chord is longer.' },
          { prompt: 'How many radii laid end to end make one diameter?', part: 'diameter',
            right: '2', wrong: ['1', '3', '4'],
            why: 'The diameter is twice the radius.' }
        ]);
        const opts = rng.shuffle([{ html: ask.right, right: true }, ...ask.wrong.map(w => ({ html: w, right: false }))]);
        out.push({
          prompt: ask.prompt,
          tag: 'Challenge',
          diagram: { w: 150, h: 135 },
          draw: d => circleDiagram(d, ask.part),
          input: { kind: 'choice', options: opts, correct: opts.findIndex(o => o.right), wide: true },
          explain: `<span class="work">${ask.why}</span>`
        });
      })();

      return out;
    }
  };

  // ═══ 3.6 Nets and scale factors ═══════════════════════════════════════════
  const SOLIDS = {
    cube:            { name: 'cube',                   faces: 6, edges: 12, vertices: 8 },
    cuboid:          { name: 'cuboid',                 faces: 6, edges: 12, vertices: 8 },
    squarePyramid:   { name: 'square-based pyramid',   faces: 5, edges: 8,  vertices: 5 },
    triangularPrism: { name: 'triangular prism',       faces: 5, edges: 9,  vertices: 6 },
    openBox:         { name: 'open box (no lid)',      faces: 5, edges: 12, vertices: 8 },
    tetrahedron:     { name: 'triangular-based pyramid', faces: 4, edges: 6, vertices: 4 },
    pentagonalPrism: { name: 'pentagonal prism',       faces: 7, edges: 15, vertices: 10, noNet: true },
    hexagonalPrism:  { name: 'hexagonal prism',        faces: 8, edges: 18, vertices: 12, noNet: true }
  };
  // The cube is drawn from one of several different nets.
  const CUBE_NETS = ['cube', 'cube2', 'cube3', 'cube4', 'cube5', 'cube6', 'cube7'];
  const netFor = (rng, k) => (k === 'cube' ? rng.pick(CUBE_NETS) : k);
  // What each net is made of, and how it folds up.
  const NET_FOLD = {
    cube:            'six identical squares, one for each face, fold up into a cube',
    cuboid:          'six rectangles, in three matching pairs, fold up into a cuboid: opposite faces match',
    squarePyramid:   'one square and four triangles fold into a square-based pyramid: the square is the base and the triangles fold up to meet at a point',
    triangularPrism: 'two triangles and three rectangles (squares here) fold into a triangular prism: the rectangles wrap round to make the sides and the triangles close the two ends',
    openBox:         'five squares fold into an open box: one is the base and four fold up as the sides, and there is no sixth square for a lid',
    tetrahedron:     'four equal triangles fold into a triangular-based pyramid: one is the base and the other three fold up to meet at a point'
  };

  Topics.u3e6 = {
    id: 'u3e6', unit: 3,
    title: 'Nets and Scale Factors',
    blurb: 'Folding flat shapes into solids, and what enlargement does to lengths and areas.',
    hint: 'A net is the solid unfolded. Count faces on the net to count faces on the solid. Under a scale factor k every length is multiplied by k, and every area by k².',

    examples: [
      {
        title: 'Example 1: the net of a cube',
        diagram: { w: 210, h: 165, caption: 'Six squares, folding into a cube' },
        draw(d) { Dia.net(d, 'cube'); },
        steps: [
          'Count the squares: six of them, one for each face.',
          'Folding the four in a row makes the sides; the other two become top and bottom.',
          'A cube has 6 faces, 12 edges and 8 vertices.'
        ]
      },
      {
        title: 'Example 2: enlarging by a scale factor of 3',
        steps: [
          'Every length is multiplied by 3: a 4 cm side becomes 12 cm.',
          'Area is length × width, so both are tripled: the area is multiplied by \\(3^2 = 9\\).',
          'A 4 cm by 5 cm rectangle has area 20 cm²; the enlargement is 12 cm by 15 cm, area 180 cm². And \\(20 \\times 9 = 180\\). ✓'
        ]
      }
    ],

    generate(rng, diff) {
      const out = [];
      const kinds = Object.keys(SOLIDS);
      const withNets = kinds.filter(k => !SOLIDS[k].noNet);

      // Q1–3: which solid does this net fold into?
      rng.sample(withNets, 3).forEach(k => {
        // A cube is also a cuboid, so 'cuboid' would be a second right answer.
        const wrong = rng.sample(withNets.filter(x => x !== k && !(k === 'cube' && x === 'cuboid')), 3).map(x => SOLIDS[x].name);
        const opts = rng.shuffle([SOLIDS[k].name, ...wrong]);
        const drawn = netFor(rng, k);
        out.push({
          prompt: 'Which solid does this net fold into?',
          diagram: { w: 180, h: 160 },
          draw: d => Dia.net(d, drawn),
          input: { kind: 'choice', options: opts, correct: opts.indexOf(SOLIDS[k].name), wide: true },
          explain: `<span class="work">${cap(NET_FOLD[k])}.</span>`
        });
      });

      // Q4: count faces, edges and vertices.
      (() => {
        const k = rng.pick(kinds);
        const s = SOLIDS[k];
        const drawn = netFor(rng, k);
        out.push({
          prompt: `How many faces, edges and vertices does ${Fmt.an(s.name)} have?`,
          diagram: s.noNet ? undefined : { w: 165, h: 145 },
          draw: s.noNet ? undefined : d => Dia.net(d, drawn),
          input: {
            kind: 'fill',
            parts: [
              { text: 'Faces' },    { input: { answer: s.faces, width: 58 } },
              { text: 'Edges' },    { input: { answer: s.edges, width: 58 } },
              { text: 'Vertices' }, { input: { answer: s.vertices, width: 58 } }
            ]
          },
          explain: `<span class="work">${cap(Fmt.an(s.name))} has ${s.faces} faces, ${s.edges} edges and ${s.vertices} vertices. ` +
            (s.faces + s.vertices - s.edges === 2
              ? `Check with Euler's rule for solids, \\(F + V - E = 2\\): \\(${s.faces} + ${s.vertices} - ${s.edges} = 2\\). ✓`
              : `Euler's rule \\(F + V - E = 2\\) is for closed solids. Here \\(${s.faces} + ${s.vertices} - ${s.edges} = ${s.faces + s.vertices - s.edges}\\), one less, because the missing lid is a missing face: put it back and \\(${s.faces + 1} + ${s.vertices} - ${s.edges} = ${s.faces + 1 + s.vertices - s.edges}\\).`) +
            '</span>'
        });
      })();

      // Q5–6: enlarge a length.
      for (let i = 0; i < 2; i++) {
        const k = rng.int(2, 5), L = rng.int(3, 14);
        const reverse = i === 1;
        out.push({
          prompt: reverse
            ? `A shape is enlarged by a scale factor of ${k}. A side on the enlargement is ${L * k} cm. How long was it originally?`
            : `A shape is enlarged by a scale factor of ${k}. A side of ${L} cm becomes how long?`,
          input: { kind: 'number', suffix: 'cm', answer: reverse ? L : L * k, width: 76 },
          explain: reverse
            ? `<span class="work">An enlargement multiplies every length by the scale factor, so to go back, divide by it: \\(${L * k} \\div ${k} = ${L}\\) cm.</span>`
            : `<span class="work">An enlargement multiplies every length by the scale factor: \\(${L} \\times ${k} = ${L * k}\\) cm.</span>`
        });
      }

      // Q7: area under enlargement.
      (() => {
        const k = rng.int(2, 4), A = rng.int(4, 20);
        out.push({
          prompt: `A shape of area ${A} cm² is enlarged by a scale factor of ${k}. What is the new area?`,
          tip: 'Area scales by the square of the scale factor.',
          input: { kind: 'number', suffix: 'cm²', answer: A * k * k, width: 84 },
          explain: `<span class="work">Length and width are both multiplied by ${k}, so area is multiplied by the scale factor squared: \\(${A} \\times ${k}^2 = ${A} \\times ${k * k} = ${A * k * k}\\) cm².</span>`
        });
      })();

      // Q8: spot the mistake in enlarging an area. The first wrong line moves
      // around: the wrong rule stated, k used instead of k², k² worked out as
      // 2k, or k² added instead of multiplied.
      (() => {
        const variant = rng.int(0, 3);
        // k = 2 would make 2k the same as k², hiding the variant-2 mistake.
        const k = variant === 2 ? rng.int(3, 5) : rng.int(2, 5), A = rng.int(3, 20);
        const calc = `\\(${A} \\times ${k}^2 = ${A} \\times ${k * k} = ${A * k * k}\\) cm²`;
        const right = `Area is multiplied by the scale factor squared: ${calc}.`;
        let lines, wrong, explain;
        switch (variant) {
          case 0:
            lines = [`Lengths are multiplied by ${k}, so the area is multiplied by ${k} too.`,
                     m(`\\text{New area} = ${A} \\times ${k}`), m(`\\text{New area} = ${A * k}\\text{ cm}^2`),
                     `So the enlarged shape has area ${A * k} cm².`];
            wrong = 0;
            explain = `Line 1 is wrong: length and width are both multiplied by ${k}, so area is multiplied by \\(${k}^2\\), not ${k}: ${calc}.`;
            break;
          case 1:
            lines = [`The scale factor is ${k}.`, m(`\\text{New area} = ${A} \\times ${k}`),
                     m(`\\text{New area} = ${A * k}\\text{ cm}^2`), `So the enlarged shape has area ${A * k} cm².`];
            wrong = 1;
            explain = `Line 2 used the scale factor once. ${right}`;
            break;
          case 2:
            lines = [`The scale factor is ${k}.`, `Area is multiplied by the scale factor squared.`, m(`${k}^2 = ${2 * k}`),
                     m(`\\text{New area} = ${A} \\times ${2 * k} = ${A * 2 * k}\\text{ cm}^2`)];
            wrong = 2;
            explain = `Line 3 worked out \\(${k}^2\\) as \\(2 \\times ${k}\\). Squaring means multiplying by itself: \\(${k}^2 = ${k} \\times ${k} = ${k * k}\\). ${right}`;
            break;
          default:
            lines = [`The scale factor is ${k}.`, `Area is multiplied by the scale factor squared.`, m(`${k}^2 = ${k * k}`),
                     m(`\\text{New area} = ${A} + ${k * k} = ${A + k * k}\\text{ cm}^2`)];
            wrong = 3;
            explain = `Line 4 added \\(${k * k}\\) instead of multiplying by it. ${right}`;
        }
        out.push({
          prompt: `Somebody enlarged a shape of area ${A} cm² by a scale factor of ${k} like this.`,
          input: { kind: 'spot', lines, wrong },
          explain: `<span class="work">${explain}</span>`
        });
      })();

      // Q9: find the scale factor.
      (() => {
        const k = rng.int(2, 6), L = rng.int(2, 9);
        out.push({
          prompt: `${L === 8 ? 'An' : 'A'} ${L} cm side is enlarged to ${L * k} cm. What is the scale factor?`,
          tag: 'Challenge',
          input: { kind: 'number', answer: k, width: 76 },
          explain: `<span class="work">The scale factor is new length ÷ original length: \\(${L * k} \\div ${L} = ${k}\\).</span>`
        });
      })();

      // Q10: match solids to their face counts.
      (() => {
        // A cube and a cuboid have the same face, edge and vertex counts, so
        // only one of them may appear or the pairing has two right answers.
        const drop = rng.chance() ? 'cube' : 'cuboid';
        const pool = kinds.filter(k => k !== drop);
        const picks = rng.sample(pool, 4);
        const order = rng.shuffle([0, 1, 2, 3]);
        out.push({
          prompt: 'Match each solid to its description.',
          tag: 'Challenge',
          input: {
            kind: 'match',
            left: picks.map(k => SOLIDS[k].name),
            right: order.map(i => `${SOLIDS[picks[i]].faces} faces, ${SOLIDS[picks[i]].edges} edges, ${SOLIDS[picks[i]].vertices} vertices`),
            tags: ['A', 'B', 'C', 'D'],
            answer: [0, 1, 2, 3].map(i => order.indexOf(i))
          },
          explain: '<span class="work">Count them on each solid: the faces, the edges where two faces meet, and the corners (vertices).</span>'
        });
      })();

      return out;
    }
  };

})();
