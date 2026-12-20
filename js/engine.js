'use strict';
// ── Maths Revise · Exercise engine ──────────────────────────────────────────
// Renders a whole exercise page from a topic definition: the header, the
// worked examples, the question cards, the scoring and the results panel.
// Everything that used to be copied into all twelve exercise files lives here.
//
// A topic supplies content only:
//
//   Exercise.run({
//     id: 'u2e1', unit: 2,
//     title: 'Collecting Like Terms',
//     blurb: 'Group the terms that share a letter.',
//     learn:    [ { id, title, text, draw, diagram:{w,h,caption} } ],   (optional)
//     examples: [ { title, steps:[…], draw } ],
//     hint: 'Only combine terms with the same letter.',
//     generate(rng, difficulty) { return [ …question objects… ]; }
//   });
//
// A question object:
//   { prompt, note, tag, draw, diagram:{w,h}, input:{…}, explain, learn }
//
// `learn` names the "Learn it" card that answers the question; "Stuck?" then
// links to it. `hints` is an optional list of nudges, each giving a little
// more away, shown one at a time before the full working. `tip` is a single
// specific nudge, given after the topic's general rule.
//
// `note` sits under the prompt for everyone to see, so it is only for
// instructions a student needs to answer at all ("two answers: x, then the
// angle"). Anything that helps with the method is a `tip`.
//
// A topic marked `untimed: true` hides the countdown and scores by hints
// used instead of by speed: 15 unaided, then 12, 10 and 8. Problem solving
// takes as long as it takes, and a clock would push students to guess.
//
// Input kinds: number, fill, choice, expr, word, spot, match, order, sort,
// label, write, code. A `code` question (js/python.js) is a program the
// student writes and runs, checked against tests. A `write` question is free writing: nothing marks it, so it
// is untimed, earns full points once it is long enough, and then shows a
// checklist and a model for the student to judge their own draft against.
// ─────────────────────────────────────────────────────────────────────────────

const Exercise = (() => {

  const h = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class')      e.className = v;
      else if (k === 'html')  e.innerHTML = v;
      else if (k === 'text')  e.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      e.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
    }
    return e;
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /**
   * Load a different practice set. A plain reload would not do: today's
   * session is seeded from the date, so it would hand back the same five
   * questions. Asking for a new `r` is what makes it different.
   */
  function freshSet() {
    const u = new URL(location.href);
    u.searchParams.set('r', String(Math.floor(Math.random() * 1e6)));
    location.href = u.pathname + u.search;
  }

  // ── Input renderers ───────────────────────────────────────────────────────
  // Each returns { node, filled(), check() → {ok, correctHTML}, lock(), focus() }
  const Inputs = {};

  function numberBox(spec) {
    return h('input', {
      type: 'text', inputmode: spec.decimal ? 'decimal' : 'numeric',
      class: 'ans-box', placeholder: spec.placeholder || '?',
      style: spec.width ? `width:${spec.width}px` : null,
      'aria-label': spec.label || 'answer'
    });
  }

  /** Compare a typed number with the expected one, allowing 1/2 and -3 forms. */
  function numEq(typed, want, tol) {
    const t = String(typed).trim().replace(/[−–—]/g, '-').replace(/\s+/g, '');
    if (t === '') return false;
    let v;
    if (/^-?\d+\/\d+$/.test(t)) { const [a, b] = t.split('/'); v = Number(a) / Number(b); }
    else if (/^-?(\d+\.?\d*|\.\d+)$/.test(t)) v = Number(t);
    else return false;
    return Math.abs(v - want) <= (tol === undefined ? 1e-9 : tol);
  }

  /** fill — a row of static text and answer boxes. The general-purpose type. */
  Inputs.fill = spec => {
    const boxes = [];
    const fracs = [];    // [numerator box, denominator box] pairs, for the simplest-form note
    const row = h('div', { class: 'ans-row' });
    for (const part of spec.parts) {
      if (part.text !== undefined) {
        row.appendChild(h('span', { class: 'ans-text' + (part.dim ? ' dim' : ''), html: part.text }));
      } else if (part.input) {
        const b = numberBox(part.input);
        boxes.push({ el: b, spec: part.input });
        row.appendChild(b);
      } else if (part.frac) {
        // A stacked fraction: numerator box above denominator box.
        const top = numberBox({ ...part.frac.num, width: part.frac.width || 56, label: 'numerator' });
        const bot = numberBox({ ...part.frac.den, width: part.frac.width || 56, label: 'denominator' });
        boxes.push({ el: top, spec: part.frac.num });
        boxes.push({ el: bot, spec: part.frac.den });
        fracs.push([boxes[boxes.length - 2], boxes[boxes.length - 1]]);
        row.appendChild(h('span', { class: 'frac-input' }, top, h('span', { class: 'frac-bar' }), bot));
      }
    }
    return {
      node: row,
      inputs: boxes.map(b => b.el),
      filled: () => boxes.every(b => b.el.value.trim() !== ''),
      focus:  () => boxes[0] && boxes[0].el.focus(),
      lock:   () => boxes.forEach(b => { b.el.disabled = true; }),
      check() {
        let ok = true;
        for (const b of boxes) {
          const good = numEq(b.el.value, b.spec.answer, b.spec.tol);
          b.el.classList.add(good ? 'ok' : 'bad');
          if (!good) ok = false;
        }
        // A fraction typed as an equal but unsimplified one (2/4 for 1/2) is
        // still wrong, since simplifying is the skill, but it is a different
        // mistake from a wrong value and deserves to be told apart.
        let note = '';
        const restOk = boxes.filter(x => !fracs.some(f => f.includes(x))).every(x => x.el.classList.contains('ok'));
        if (!ok && restOk) {
          for (const [t, b] of fracs) {
            const n = Number(t.el.value.trim()), d = Number(b.el.value.trim());
            const N = t.spec.answer, D = b.spec.answer;
            if (Number.isInteger(n) && Number.isInteger(d) && d > 0 && n * D === d * N && d !== D && N !== 0) {
              const k = d / D;
              note = `<span class="spell">Your fraction has the right value, but it is not in its simplest form: ` +
                     `divide the top and the bottom by ${Fmt.num(k)}.</span>`;
            }
          }
        }
        const want = boxes.map(b => Fmt.num(b.spec.answer)).join(', ');
        const shown = fracs.length === 1 && boxes.length === 2
          ? `${Fmt.num(fracs[0][0].spec.answer)}/${Fmt.num(fracs[0][1].spec.answer)}` : want;
        return { ok, correctHTML: note + 'Answer: ' + shown };
      }
    };
  };

  /** number — sugar for a single box with optional prefix and suffix. */
  Inputs.number = spec => Inputs.fill({
    parts: [
      spec.prefix ? { text: spec.prefix } : null,
      { input: { answer: spec.answer, tol: spec.tol, width: spec.width || 74, decimal: spec.decimal, placeholder: spec.placeholder } },
      spec.suffix ? { text: spec.suffix } : null
    ].filter(Boolean)
  });

  /** choice — multiple choice, one correct option. */
  Inputs.choice = spec => {
    let picked = null;
    const btns = [];
    const wrap = h('div', { class: 'choice-grid' + (spec.wide ? ' wide' : '') });
    spec.options.forEach((opt, i) => {
      const b = h('button', {
        type: 'button', class: 'choice', html: opt.html !== undefined ? opt.html : esc(opt),
        onclick() {
          if (b.disabled) return;
          picked = i;
          btns.forEach(x => x.classList.remove('picked'));
          b.classList.add('picked');
          if (spec.instant !== false) wrap.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true }));
        }
      });
      btns.push(b);
      wrap.appendChild(b);
    });
    return {
      node: wrap,
      filled: () => picked !== null,
      focus:  () => btns[0] && btns[0].focus(),
      lock:   () => btns.forEach(b => { b.disabled = true; }),
      check() {
        const ok = picked === spec.correct;
        btns.forEach((b, i) => {
          if (i === spec.correct) b.classList.add('ok');
          else if (i === picked)  b.classList.add('bad');
        });
        const right = spec.options[spec.correct];
        return { ok, correctHTML: 'Answer: ' + (right.html !== undefined ? right.html : esc(right)) };
      }
    };
  };

  /** expr — a typed algebraic expression, compared by value not by spelling. */
  Inputs.expr = spec => {
    const box = h('input', {
      type: 'text', class: 'ans-box wide', autocapitalize: 'off', autocomplete: 'off',
      spellcheck: 'false', placeholder: spec.placeholder || 'type your expression',
      'aria-label': 'answer'
    });
    const row = h('div', { class: 'ans-row' },
      spec.prefix ? h('span', { class: 'ans-text', html: spec.prefix }) : null, box);
    return {
      node: row,
      inputs: [box],
      filled: () => box.value.trim() !== '',
      focus:  () => box.focus(),
      lock:   () => { box.disabled = true; },
      check() {
        let ok, why = null;
        if (spec.mode === 'factorised' || spec.mode === 'brackets' || spec.mode === 'expanded') {
          const r = { factorised: Algebra.checkFactorised, brackets: Algebra.checkBrackets, expanded: Algebra.checkExpanded }[spec.mode](box.value, spec.answer);
          ok = r.ok; why = r.why;
        } else {
          const p = Algebra.tryParse(box.value);
          ok  = p.ok && Algebra.equal(p.expr, spec.answer);
          why = p.ok ? null : p.error;
        }
        box.classList.add(ok ? 'ok' : 'bad');
        const shown = spec.display || '\\(' + Algebra.parse(String(spec.answer)).tex() + '\\)';
        return { ok, correctHTML: 'Answer: ' + shown + (why && !ok ? ` <span class="why">(${esc(why)})</span>` : '') };
      }
    };
  };

  /**
   * word — type a word or short phrase, for spelling and word building.
   * `answer` is the spelling (or a list of acceptable ones). Capitals, outer
   * spaces, a trailing full stop and curly apostrophes are forgiven; the
   * letters themselves must be exact, because spelling is the point.
   *
   * Recall is different: in science the point is remembering the idea, so
   * `forgive` lets through a slip of a letter or two (one in a word of five
   * to eight letters, two from nine), and the feedback shows the spelling.
   * A slip is only forgiven when the answer is the nearest word the student
   * could have meant: `near` lists the real terms it must never be mistaken
   * for (reflection for refraction), and a typed word closer to one of those,
   * or tied with it, is wrong. `also` lists everyday words accepted as right
   * (half moon), where the feedback then names the proper term.
   */
  const normWord = s => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim().replace(/\.$/, '');
  /** Edit distance, counting a swap of two neighbouring letters as one slip. */
  function slips(a, b) {
    const d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  const allowed = w => w.replace(/[^a-z]/g, '').length >= 9 ? 2 : w.replace(/[^a-z]/g, '').length >= 5 ? 1 : 0;
  /**
   * Mark a typed recall answer. Returns 'exact', 'also' (an accepted everyday
   * word), 'slip' (a forgiven misspelling) or '' (wrong). Exported for the
   * checker, which tests every forgiving item against its own near terms.
   */
  function recall(typed, answers, also, near) {
    const t = normWord(typed);
    if (answers.some(a => normWord(a) === t)) return 'exact';
    if ((also || []).some(a => normWord(a) === t)) return 'also';
    if ((near || []).some(a => normWord(a) === t)) return '';
    const best = list => Math.min(Infinity, ...list.map(a => slips(normWord(a), t)));
    const mine = Math.min(...answers.concat(also || []).map(a => {
      const d = slips(normWord(a), t);
      return d <= allowed(normWord(a)) ? d : Infinity;
    }));
    if (mine === Infinity) return '';
    return mine < best(near || []) ? 'slip' : '';
  }
  Inputs.recall = recall;
  Inputs.word = spec => {
    const answers = [].concat(spec.answer);
    const box = h('input', {
      type: 'text', class: 'ans-box', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off',
      spellcheck: 'false', placeholder: spec.placeholder || 'type the word', 'aria-label': 'answer',
      style: `width:${spec.width || 190}px`
    });
    const row = h('div', { class: 'ans-row' },
      spec.prefix ? h('span', { class: 'ans-text', html: spec.prefix }) : null, box,
      spec.suffix ? h('span', { class: 'ans-text', html: spec.suffix }) : null);
    return {
      node: row,
      inputs: [box],
      filled: () => box.value.trim() !== '',
      focus:  () => box.focus(),
      lock:   () => { box.disabled = true; },
      check() {
        const shown = spec.exact ? '<code class="out">' + esc(answers[0]) + '</code>' : '<strong>' + esc(answers[0]) + '</strong>';
        if (spec.forgive || spec.also) {
          const how = recall(box.value, answers, spec.also, spec.near);
          const ok = how !== '';
          box.classList.add(ok ? 'ok' : 'bad');
          const term = '<b>' + esc(answers[0]) + '</b>';
          const note = how === 'slip' ? `<span class="spell">The spelling is ${term}.</span>`
                     : how === 'also' ? `<span class="spell">The proper term is ${term}.</span>` : '';
          return { ok, note, correctHTML: 'Answer: ' + shown };
        }
        // `exact` is for a program's output, where capitals and spacing are
        // part of the answer: only spaces at either end are forgiven.
        const same = spec.exact ? (a, b) => String(a).trim() === String(b).trim() : (a, b) => normWord(a) === normWord(b);
        const ok = answers.some(a => same(a, box.value));
        box.classList.add(ok ? 'ok' : 'bad');
        return { ok, correctHTML: 'Answer: ' + shown };
      }
    };
  };

  /** spot — a worked solution with one wrong line; click the mistake. With `find`, click
   *  the one line that has some feature instead ("uses hyperbole"). */
  Inputs.spot = spec => {
    let picked = null;
    const rows = [];
    const wrap = h('ol', { class: 'spot-list' });
    spec.lines.forEach((ln, i) => {
      const li = h('li', {
        class: 'spot-line', html: ln,
        onclick() {
          if (li.classList.contains('locked')) return;
          picked = i;
          rows.forEach(x => x.classList.remove('picked'));
          li.classList.add('picked');
          wrap.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true }));
        }
      });
      rows.push(li);
      wrap.appendChild(li);
    });
    return {
      node: h('div', {}, h('p', { class: 'spot-cue', text: spec.cue || 'Click the first line that is wrong.' }), wrap),
      filled: () => picked !== null,
      focus:  () => {},
      lock:   () => rows.forEach(r => r.classList.add('locked')),
      check() {
        const ok = picked === spec.wrong;
        // With `find`, the target is not a mistake (e.g. "the line that uses
        // hyperbole"), so it is highlighted neutrally rather than in red.
        rows[spec.wrong].classList.add(spec.find ? 'key-line' : 'bad-line');
        if (!ok && picked !== null) rows[picked].classList.add('miss-line');
        return { ok, correctHTML: spec.find ? `Line ${spec.wrong + 1} ${spec.find}.`
                                            : 'Line ' + (spec.wrong + 1) + ' is where it goes wrong.' };
      }
    };
  };

  /** match — pair each item on the left with one on the right. */
  Inputs.match = spec => {
    const n = spec.left.length;
    const chosen = new Array(n).fill(null);
    let activeLeft = null;
    const leftBtns = [], rightBtns = [];

    const paint = () => {
      leftBtns.forEach((b, i) => {
        b.classList.toggle('active', activeLeft === i);
        const tag = b.querySelector('.pair-tag');
        tag.textContent = chosen[i] === null ? '' : spec.tags[chosen[i]];
        tag.classList.toggle('set', chosen[i] !== null);
      });
      rightBtns.forEach((b, j) => b.classList.toggle('used', chosen.includes(j)));
    };

    spec.left.forEach((item, i) => {
      leftBtns.push(h('button', {
        type: 'button', class: 'match-item',
        onclick() {
          if (leftBtns[i].disabled) return;
          activeLeft = activeLeft === i ? null : i;
          if (chosen[i] !== null) chosen[i] = null;
          paint();
        }
      }, h('span', { class: 'pair-tag' }), h('span', { html: item })));
    });

    spec.right.forEach((item, j) => {
      rightBtns.push(h('button', {
        type: 'button', class: 'match-item right',
        onclick() {
          if (rightBtns[j].disabled) return;
          if (activeLeft === null) return;
          for (let k = 0; k < n; k++) if (chosen[k] === j) chosen[k] = null;
          chosen[activeLeft] = j;
          activeLeft = null;
          paint();
          if (chosen.every(c => c !== null)) {
            rightBtns[j].dispatchEvent(new CustomEvent('ans-submit', { bubbles: true }));
          }
        }
      }, h('span', { class: 'pair-tag set', text: spec.tags[j] }), h('span', { html: item })));
    });

    const node = h('div', {},
      h('p', { class: 'spot-cue', text: spec.cue || 'Click an item, then its partner in the other list.' }),
      h('div', { class: 'match-grid' },
        h('div', { class: 'match-col' }, leftBtns),
        h('div', { class: 'match-col' }, rightBtns)));
    paint();

    return {
      node,
      filled: () => chosen.every(c => c !== null),
      focus:  () => {},
      lock:   () => [...leftBtns, ...rightBtns].forEach(b => { b.disabled = true; }),
      check() {
        let ok = true;
        leftBtns.forEach((b, i) => {
          const good = chosen[i] === spec.answer[i];
          b.classList.add(good ? 'ok' : 'bad');
          if (!good) ok = false;
        });
        const key = spec.left.map((_, i) => spec.tags[spec.answer[i]]).join(', ');
        return { ok, correctHTML: 'Correct pairing, top to bottom: ' + key };
      }
    };
  };

  /** order — click the steps into the right sequence. */
  Inputs.order = spec => {
    const placed = [];
    const btns = [];
    const slotRow = h('div', { class: 'order-slots' });
    const pool    = h('div', { class: 'order-pool' });

    const take = i => { placed.splice(placed.indexOf(i), 1); paint(); };

    const paint = () => {
      slotRow.innerHTML = '';
      // A placed step can be clicked to take it back out, so the order can be
      // edited freely until Check is pressed.
      placed.forEach((idx, pos) => {
        slotRow.appendChild(h('div', {
          class: 'order-slot placed', 'data-n': pos + 1, title: 'Click to take this step back',
          onclick() { if (!btns[idx].disabled) take(idx); }
        }, h('span', { html: spec.items[idx] })));
      });
      for (let k = placed.length; k < spec.items.length; k++) {
        slotRow.appendChild(h('div', { class: 'order-slot empty', 'data-n': k + 1 }));
      }
      btns.forEach((b, i) => { b.classList.toggle('used', placed.includes(i)); });
      // The slots are rebuilt from the raw item markup each time, so any maths
      // in them has to be typeset again.
      MJ.typeset([slotRow]);
    };

    spec.items.forEach((item, i) => {
      btns.push(h('button', {
        type: 'button', class: 'order-chip', html: item,
        onclick() {
          if (btns[i].disabled) return;
          if (placed.includes(i)) take(i);
          else { placed.push(i); paint(); }
        }
      }));
    });
    btns.forEach(b => pool.appendChild(b));

    // Nothing is marked until Check is pressed: placing the last step no
    // longer submits, so a student can still rearrange before committing.
    const check = h('button', { type: 'button', class: 'qsubmit sort-check', html: '&#10003; Check' });
    check.addEventListener('click', () =>
      check.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true })));
    const clear = h('button', { type: 'button', class: 'order-clear', text: 'Start again',
      onclick() { if (!check.disabled) { placed.length = 0; paint(); } } });

    const node = h('div', {},
      h('p', { class: 'spot-cue', text: (spec.cue || 'Click the steps in order. Click one again to take it back.') +
        ' Press Check when you are happy with the order.' }),
      slotRow, pool, h('div', { class: 'sort-foot' }, clear, check));
    paint();

    return {
      node,
      filled: () => placed.length === spec.items.length,
      focus:  () => {},
      lock:   () => { btns.forEach(b => { b.disabled = true; }); check.disabled = true; clear.disabled = true; },
      check() {
        const ok = placed.every((v, i) => v === spec.answer[i]);
        [...slotRow.children].forEach((s, i) => {
          if (placed[i] === spec.answer[i]) s.classList.add('ok'); else s.classList.add('bad');
        });
        return { ok, correctHTML: ok ? '' : 'Correct order: ' + spec.answer.map(i => spec.items[i]).join(' → ') };
      }
    };
  };

  /**
   * Another question of the same kind: same topic, same position in that
   * topic's set, fresh numbers. The position is what carries the meaning —
   * question 4 of Collecting Like Terms is always "two letters, coefficients
   * only" — so regenerating at the same index gives a genuine twin rather
   * than just something from the same topic.
   */
  function similarTo(q, difficulty) {
    const topic = q.origin && window.Topics && window.Topics[q.origin.topicId];
    if (!topic) return null;
    try {
      // A science slot draws from a pool of authored items, so a fresh draw
      // can occasionally land on the very question the student just saw. Try
      // a few times for a different one before settling.
      let twin = null;
      for (let t = 0; t < 8; t++) {
        const fresh = topic.generate(new RNG((Math.random() * 2 ** 32) >>> 0), difficulty);
        twin = fresh[q.origin.index];
        if (!twin || twin.prompt !== q.prompt) break;
      }
      if (!twin) return null;
      // Carry the provenance across so the new card behaves like its parent.
      return { ...twin, origin: q.origin, source: q.source };
    } catch (err) {
      console.error('could not build a similar question', err);
      return null;
    }
  }

  /**
   * sort — put each item into one of a few groups. Each item has a small set
   * of buttons, one per group, which works the same with a mouse or a thumb.
   * There is an explicit Check button: with several items, a student often
   * wants to look back over their sorting before committing to it.
   */
  Inputs.sort = spec => {
    const chosen = new Array(spec.items.length).fill(null);
    const rows = [];
    const allBtns = [];
    const list = h('div', { class: 'sort-list' });

    spec.items.forEach((item, i) => {
      const btns = spec.bins.map((bin, b) => {
        const btn = h('button', {
          type: 'button', class: 'sort-btn', text: bin,
          onclick() {
            if (btn.disabled) return;
            chosen[i] = b;
            btns.forEach((x, k) => x.classList.toggle('picked', k === b));
            row.classList.add('placed');
          }
        });
        allBtns.push(btn);
        return btn;
      });
      const row = h('div', { class: 'sort-row' },
        h('span', { class: 'sort-item', html: item.html }),
        h('span', { class: 'sort-bins' }, btns));
      rows.push(row);
      list.appendChild(row);
    });

    const check = h('button', { type: 'button', class: 'qsubmit sort-check', html: '&#10003; Check' });
    check.addEventListener('click', () =>
      check.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true })));

    return {
      node: h('div', {}, h('p', { class: 'spot-cue', text: spec.cue || 'Choose a group for each one, then check.' }),
                list, h('div', { class: 'sort-foot' }, check)),
      filled: () => chosen.every(c => c !== null),
      focus:  () => {},
      lock:   () => { allBtns.forEach(b => { b.disabled = true; }); check.disabled = true; },
      check() {
        let ok = true;
        const misses = [];
        spec.items.forEach((item, i) => {
          const good = chosen[i] === item.bin;
          rows[i].classList.add(good ? 'ok' : 'bad');
          if (!good) { ok = false; misses.push(`${item.html} → <em>${esc(spec.bins[item.bin])}</em>`); }
        });
        return { ok, correctHTML: ok ? '' : 'These belong elsewhere: ' + misses.join('; ') };
      }
    };
  };

  /**
   * label — numbered markers on a diagram, each named from a drop-down. The
   * diagram itself draws the numbers; this renders one row per number.
   */
  Inputs.label = spec => {
    const selects = spec.markers.map((_, i) => h('select', {
      class: 'label-select', 'aria-label': 'Name for label ' + (i + 1)
    },
      h('option', { value: '', text: 'choose…' }),
      spec.options.map(o => h('option', { value: o, text: o }))));
    const rows = selects.map((sel, i) => h('label', { class: 'label-row' },
      h('span', { class: 'label-num', text: i + 1 }), sel));

    const check = h('button', { type: 'button', class: 'qsubmit sort-check', html: '&#10003; Check' });
    check.addEventListener('click', () =>
      check.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true })));

    return {
      node: h('div', {}, h('div', { class: 'label-list' }, rows), h('div', { class: 'sort-foot' }, check)),
      filled: () => selects.every(s => s.value !== ''),
      focus:  () => selects[0] && selects[0].focus(),
      lock:   () => { selects.forEach(s => { s.disabled = true; }); check.disabled = true; },
      check() {
        let ok = true;
        selects.forEach((s, i) => {
          const good = s.value === spec.markers[i];
          rows[i].classList.add(good ? 'ok' : 'bad');
          if (!good) ok = false;
        });
        return { ok, correctHTML: 'Answer: ' + spec.markers.map((n, i) => `${i + 1} ${esc(n)}`).join(', ') };
      }
    };
  };

  /**
   * write — a short piece of free writing. Nothing can mark writing here, so
   * "Finished" only checks there is enough of it; the review that follows is
   * the student's own, against a checklist and a model. The box stays open
   * afterwards, because the checklist exists to send them back into it.
   * Drafts are kept in the browser, so a reload loses nothing, and "Copy my
   * writing" puts the brief and the draft on the clipboard for the teacher.
   */
  Inputs.write = spec => {
    const min = spec.minWords || 40;
    const key = spec.key ? 'mrg_write_' + spec.key : null;
    const box = h('textarea', {
      class: 'write-box', rows: spec.rows || 7, spellcheck: 'true',
      placeholder: spec.placeholder || 'Write here…', 'aria-label': 'Your writing'
    });
    try { if (key) box.value = localStorage.getItem(key) || ''; } catch (_) {}

    const words = () => (box.value.trim().match(/\S+/g) || []).length;
    const count = h('span', { class: 'write-count' });
    const paint = () => {
      const n = words();
      count.textContent = `${n} word${n === 1 ? '' : 's'}` + (n < min ? ` · aim for at least ${min}` : '');
      count.classList.toggle('short', n < min);
    };
    box.addEventListener('input', () => {
      paint();
      try { if (key) localStorage.setItem(key, box.value); } catch (_) {}
    });
    paint();

    const done = h('button', { type: 'button', class: 'qsubmit sort-check', html: '&#10003; Finished' });
    done.addEventListener('click', () =>
      done.dispatchEvent(new CustomEvent('ans-submit', { bubbles: true })));

    const copy = h('button', {
      type: 'button', class: 'tool-btn write-copy', text: 'Copy my writing',
      onclick() {
        const text = (spec.title ? spec.title + '\n\n' : '') + box.value.trim() + '\n';
        const said = msg => { copy.textContent = msg; setTimeout(() => { copy.textContent = 'Copy my writing'; }, 2500); };
        // The clipboard API needs a secure page and the browser's permission.
        // Failing that, select the draft and try the older copy command; if
        // even that is blocked, the text is left selected for a manual copy.
        const fallback = () => {
          box.focus();
          box.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (_) {}
          said(ok ? 'Copied' : 'Selected: now press Ctrl+C or ⌘C');
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => said('Copied'), fallback);
        else fallback();
      }
    });

    const review = h('div', { class: 'write-review', style: 'display:none' });

    return {
      node: h('div', { class: 'write' }, box,
        h('div', { class: 'sort-foot write-foot' }, count, done), review),
      filled: () => words() >= min,
      focus:  () => box.focus(),
      lock:   () => { done.disabled = true; },
      check() {
        review.appendChild(h('p', { class: 'write-head', text: 'Check your own writing' }));
        review.appendChild(h('ul', { class: 'write-checks' }, (spec.checklist || []).map(c =>
          h('li', {}, h('label', {}, h('input', { type: 'checkbox' }), h('span', { html: c }))))));
        review.appendChild(h('p', { class: 'write-tip',
          text: 'Anything you could not tick? Change your writing above; it is still open.' }));
        if (spec.model) {
          review.appendChild(h('p', { class: 'write-head', text: 'One way to do it' }));
          // The wrapper casts the shadow: the model's torn outline clips its own.
          review.appendChild(h('div', { class: 'write-model-wrap' }, h('div', { class: 'write-model', html: spec.model })));
        }
        review.appendChild(h('div', { class: 'write-foot' }, copy));
        review.style.display = '';
        return { ok: true, written: true, correctHTML: '' };
      }
    };
  };

  // ── One question card ─────────────────────────────────────────────────────
  // `n` is the label shown in the margin: "3" for an original question, "3a"
  // for the follow-up a student asked for after getting 3 wrong.
  function buildCard(state, q, n, depth) {
    depth = depth || 0;
    const card = h('article', { class: 'qcard' + (depth ? ' qcard-follow' : ''), id: 'q' + n });
    // Free writing takes as long as it takes: no clock, and no worked answer
    // to give away before the student has written their own.
    const writing = q.input.kind === 'write';
    // A program, like a piece of writing, takes as long as it takes.
    const longForm = writing || q.input.kind === 'code';

    const bar  = h('div', { class: 'tbar-fill' });
    const wrap = h('div', { class: 'tbar', style: state.level.timerVisible && !state.untimed && !longForm ? '' : 'display:none' }, bar);
    card.appendChild(wrap);

    // A reading passage already shown on this page folds away on later
    // cards, behind a toggle, instead of being printed again in full.
    const qtext = h('div', { class: 'qtext', html: q.prompt });
    if (q.passage) {
      state.passagesShown = state.passagesShown || new Set();
      const box = qtext.querySelector('.passage');
      if (box && state.passagesShown.has(q.passage)) {
        const det = h('details', { class: 'passage-again' }, h('summary', { text: `Read “${q.passage}” again` }));
        box.replaceWith(det);
        det.appendChild(box);
      }
      state.passagesShown.add(q.passage);
    }

    const head = h('div', { class: 'qhead' },
      h('span', { class: 'qnum' + (depth ? ' qnum-follow' : ''), text: n }),
      depth ? h('span', { class: 'follow-flag', text: 'One like it' }) : null,
      qtext,
      // In a mixed session, say which exercise the question came from and link
      // to it, so a student who keeps missing one kind can go and drill it.
      q.source
        ? h('a', {
            class: 'qsource', href: state.base + q.source.href,
            title: 'Practise this on its own: ' + q.source.title
          }, q.source.label)
        : null,
      q.tag ? h('span', { class: 'qtag', text: q.tag }) : null);
    card.appendChild(head);

    if (q.note) card.appendChild(h('p', { class: 'qnote', html: q.note }));

    let body = card;
    if (q.draw) {
      const dw = (q.diagram && q.diagram.w) || 230;
      const dh = (q.diagram && q.diagram.h) || 180;
      const svg = document.createElementNS(Geo.NS, 'svg');
      svg.setAttribute('class', 'qdiagram');
      // Captions live in HTML rather than inside the SVG, so a long one wraps
      // instead of running off the edge of the drawing.
      const dia = h('figure', { class: 'qdia-wrap', style: `width:min(100%, ${dw}px)` }, svg,
        q.diagram && q.diagram.caption
          ? h('figcaption', { class: 'dia-caption', html: q.diagram.caption })
          : null);
      body = h('div', { class: 'qbody with-diagram' });
      card.appendChild(body);
      body.appendChild(dia);
      try { q.draw(Geo.canvas(svg, dw, dh), Geo); }
      catch (err) { console.error('diagram failed on question ' + n, err); }
    }

    const input = Inputs[q.input.kind](q.input);
    const answerArea = h('div', { class: 'qanswer' });
    const submit = h('button', { type: 'button', class: 'qsubmit', title: 'Check this answer', html: '&#10003;' });

    if (['fill', 'number', 'expr', 'word'].includes(q.input.kind)) {
      input.node.appendChild(submit);
      answerArea.appendChild(input.node);
    } else {
      answerArea.appendChild(input.node);
    }

    const fb = h('p', { class: 'qfeedback' });
    answerArea.appendChild(fb);

    // ── Help, in two steps, then one to try unaided ───────────────────────
    // Understanding an explanation is recognition, not recall: watching
    // someone else solve it strengthens nothing. The step that matters is the
    // one they do themselves straight afterwards, so every route through here
    // ends at "Try one like it".
    const helpRow = h('div', { class: 'qhelp' });
    const helpBody = h('div', { class: 'qhelp-body', style: 'display:none' });
    let helpLevel = 0;                       // 0 none, 1 nudge, 2 full working
    // A question's `tip` is help it used to show up front. It now waits
    // behind Stuck?, after the topic's general rule: the idea first, then the
    // specific push, then the full working.
    const ownTopic = q.origin && window.Topics && window.Topics[q.origin.topicId];
    const generalHint = (ownTopic && ownTopic.hint) || state.hint;
    const hints = q.hints || (q.tip ? (generalHint ? [generalHint, q.tip] : [q.tip]) : []);
    let hintsUsed = 0;

    const stuckBtn = h('button', {
      type: 'button', class: 'help-btn',
      onclick() { takeHelp(); }
    }, 'Stuck?');

    const twinBtn = h('button', {
      type: 'button', class: 'help-btn twin-btn', style: 'display:none',
      onclick() { spawnTwin(); }
    }, 'Try one like it');

    if (writing && !hints.length) stuckBtn.style.display = 'none';
    helpRow.appendChild(stuckBtn);
    helpRow.appendChild(twinBtn);
    answerArea.appendChild(helpBody);
    answerArea.appendChild(helpRow);
    body.appendChild(answerArea);

    function takeHelp() {
      if (state.done.has(n) && helpLevel >= 2) return;
      helpBody.style.display = '';

      // A question with its own nudges hands them out one at a time, and
      // only then the full working, in place of the topic's general nudge.
      if (hintsUsed < hints.length) {
        hintsUsed++;
        helpLevel = 1;
        const step = h('p', { class: 'help-step help-nudge' },
          h('strong', { text: hints.length > 1 ? `Nudge ${hintsUsed} of ${hints.length}` : 'Nudge' }));
        step.insertAdjacentHTML('beforeend', hints[hintsUsed - 1]);
        helpBody.appendChild(step);
        if (hintsUsed === 1) {
          const link = learnLink(q);
          if (link) helpBody.appendChild(h('p', { class: 'help-learn' }, link));
        }
        stuckBtn.textContent = hintsUsed < hints.length ? 'Another nudge' : 'Show me how';
        // Writing has nudges only; the model waits until the draft is done.
        if (writing && hintsUsed === hints.length) stuckBtn.style.display = 'none';
        MJ.typeset([step]);
        return;
      }
      if (writing) return;

      helpLevel = hints.length ? 2 : helpLevel + 1;

      if (helpLevel === 1) {
        // The rule, with no numbers in it. Enough for a student who knows the
        // topic but cannot find the first move. In a mixed session this comes
        // from the question's own topic, not the page.
        const topic = q.origin && window.Topics && window.Topics[q.origin.topicId];
        const nudge = (topic && topic.hint) || state.hint ||
                      'Look back at the worked examples at the top of the page.';
        helpBody.innerHTML = '<p class="help-step help-nudge"><strong>Where to start</strong>' + nudge + '</p>';
        const link = learnLink(q);
        if (link) helpBody.appendChild(h('p', { class: 'help-learn' }, link));
        stuckBtn.textContent = 'Show me how';
      } else {
        helpBody.insertAdjacentHTML('beforeend',
          '<p class="help-step"><strong>How it is done</strong>' +
          (q.explain || 'Work through it a line at a time.') + '</p>');
        stuckBtn.style.display = 'none';
        // Taking the full working settles this question: it scores nothing,
        // but nothing is lost either. The marks are available on the twin.
        if (!state.done.has(n)) {
          timer.stop();
          state.done.add(n);
          input.lock();
          submit.disabled = true;
          card.classList.add('answered', 'was-helped');
          markCard(card, 'helped');
          fb.className = 'qfeedback';
          fb.innerHTML = '<strong>Answered with help</strong>' +
            'No marks for this one, and none lost. Try the next one to earn them.';
          if (typeof Sci !== 'undefined') Sci.markSeen(q.pick);
      state.onAnswered();
        }
        offerTwin();
      }
      MJ.typeset([helpBody, fb]);
    }

    function offerTwin() {
      if (depth >= state.maxDepth) {
        twinBtn.style.display = 'none';
        return;
      }
      twinBtn.style.display = '';
    }

    function spawnTwin() {
      const twin = similarTo(q, state.difficulty);
      if (!twin) {
        twinBtn.disabled = true;
        twinBtn.textContent = 'No similar question available';
        return;
      }
      twinBtn.style.display = 'none';
      state.addFollowUp(card, twin, n, depth + 1);
    }

    const timer = new QuestionTimer(bar, state.level.timerSecs);

    const start = () => { if (!longForm && !state.done.has(n) && !timer.hasStarted()) timer.start(); };
    (input.inputs || []).forEach(el => {
      el.addEventListener('focus', start);
      el.addEventListener('keydown', ev => {
        if (ev.key === 'Enter') { ev.preventDefault(); submitCard(); }
      });
    });
    card.addEventListener('pointerdown', start, { once: true });
    card.addEventListener('ans-submit', submitCard);
    submit.addEventListener('click', submitCard);

    function submitCard() {
      if (state.done.has(n)) return;
      if (!input.filled()) { card.classList.add('nudge'); setTimeout(() => card.classList.remove('nudge'), 400); return; }
      const elapsed = timer.stop();
      state.done.add(n);

      const res = input.check();
      input.lock();
      submit.disabled = true;
      card.classList.add('answered', res.ok ? 'was-right' : 'was-wrong');
      markCard(card, res.ok ? 'right' : 'wrong');

      // A follow-up is a second chance, so getting it wrong costs nothing.
      // Charging for it would make "try one like it" something to avoid.
      // Untimed: each nudge taken counts like a slower answer would.
      // Writing long enough earns full marks: the quality is the student's to
      // judge against the checklist, not the engine's.
      // A program is checked as often as the student likes; it scores by how
      // many checks it took to pass, as Unit 6 scores by nudges taken.
      let pts = writing ? 15
        : q.input.kind === 'code' ? (res.ok ? [15, 12, 10, 8][Math.min(res.fails || 0, 3)] : 0)
        : MRG.scoreQuestion(res.ok, state.untimed ? [0, 1e4, 2e4, 4e4][Math.min(hintsUsed, 3)] : elapsed);
      if (depth > 0) pts = Math.max(0, pts);
      state.score += pts;

      fb.className = 'qfeedback ' + (res.ok ? 'good' : 'bad');
      fb.innerHTML = res.written
        ? '<strong>Written</strong>' + (q.explain ? q.explain : '')
        : res.ok
        ? '<strong>Correct</strong>' + (res.note || '') + (q.explain ? q.explain : '')
        : '<strong>Not quite</strong>' + res.correctHTML + (q.explain ? '<br>' + q.explain : '');

      stuckBtn.style.display = 'none';
      // Getting it wrong is the same moment as asking for help, and until now
      // it was a dead end: read the working, move on to an unrelated topic.
      if (!res.ok) offerTwin();

      floatPoints(card, pts);
      MJ.typeset([fb]);
      if (typeof Sci !== 'undefined') Sci.markSeen(q.pick);
      state.onAnswered();
    }

    return { card, focus: input.focus, label: n };
  }

  /**
   * The teacher's mark in the card's top right corner: a tick, a slash for
   * "not yet", or a circled H for answered with help. Drawn as pen strokes,
   * so the CSS can animate each one being written.
   */
  const MARKS = {
    right:  '<path pathLength="1" d="M7 25 C11 28 14 32 18 38 C24 25 32 14 44 6"/>',
    wrong:  '<path pathLength="1" d="M13 38 C21 27 30 17 39 7"/>',
    helped: '<path pathLength="1" d="M26 7 C14 6 7 14 7 24 C7 34 15 41 25 41 C35 41 42 33 42 23 C42 14 35 7 26 8"/>' +
            '<text x="24.5" y="30" font-size="17" text-anchor="middle">H</text>'
  };
  function markCard(card, kind) {
    const old = card.querySelector(':scope > .qmark');
    if (old) old.remove();
    card.insertAdjacentHTML('beforeend', `<svg class="qmark ${kind}" viewBox="0 0 48 44" aria-hidden="true">${MARKS[kind]}</svg>`);
  }

  function floatPoints(card, pts) {
    const pop = h('span', {
      class: 'pts ' + (pts > 0 ? 'pos' : pts < 0 ? 'neg' : 'zero'),
      text: (pts > 0 ? '+' : '') + pts
    });
    card.appendChild(pop);
    setTimeout(() => pop.remove(), 1500);
  }

  // ── Page furniture ────────────────────────────────────────────────────────
  function xpHeader() {
    const info = MRG.getLevelInfo();
    const next = info.next ? `${info.xpToNext} XP to <strong>${info.next.name}</strong>` : '<strong>Top level</strong>';
    return h('div', { class: 'xpbar' },
      h('span', { class: 'xp-rank', text: info.current.name }),
      h('div', { class: 'xp-track' }, h('div', { class: 'xp-fill', style: `width:${info.pct.toFixed(1)}%` })),
      h('span', { class: 'xp-text', html: `${info.xp} XP &middot; ${next}` }));
  }

  function toolbar(cfg) {
    const ch = Manifest.challenge((Manifest.exercise(cfg.id) || {}).unit);
    const set = Seed.setNumber();
    const challenge = !!cfg.hasChallenge && Seed.challenge();
    const mkLink = n => {
      const u = new URL(location.href);
      if (n === null) u.searchParams.delete('set'); else u.searchParams.set('set', n);
      return u.pathname + u.search;
    };
    const picker = h('select', {
      class: 'set-picker', 'aria-label': 'Question set',
      onchange(ev) {
        const v = ev.target.value;
        location.href = mkLink(v === 'free' ? null : v === 'challenge' ? v : Number(v));
      }
    },
      h('option', { value: 'free', text: 'Free practice (new every time)', selected: set === null }),
      [1, 2, 3, 4, 5, 6].map(n => h('option', { value: n, text: 'Set ' + n, selected: set === n })),
      cfg.hasChallenge ? h('option', { value: 'challenge', text: ch.name, selected: challenge }) : null);

    // A practice session has no set picker: its questions are chosen for the
    // student, and today's set is already fixed by the date.
    if (cfg.practice) {
      return h('div', { class: 'toolbar' },
        h('button', { type: 'button', class: 'tool-btn', onclick: freshSet },
          '↻ Shuffle this set'),
        h('span', { class: 'tool-note', text: 'Chosen from the topics you have seen least recently.' }));
    }

    return h('div', { class: 'toolbar' },
      h('button', { type: 'button', class: 'tool-btn primary', onclick: () => location.reload() },
        '↻ New questions'),
      picker,
      set !== null ? h('span', { class: 'tool-note', text: 'Everyone gets the same questions in set ' + set + '.' })
        : challenge ? h('span', { class: 'tool-note', text: ch.note })
        : cfg.hasChallenge ? h('a', { class: 'tool-btn', href: mkLink('challenge') }, '★ ' + ch.name)
        : null);
  }

  // ── Learn it: the short reading section at the top of a page ──────────────
  // Idea cards, each a heading, a sentence or two and usually a diagram. It
  // starts closed, so a confident student goes straight to the questions;
  // "Stuck?" opens it at the card that answers the question.

  const page = { base: '', id: null, openLearn: null };

  function learnBlock(cfg) {
    if (!cfg.learn || !cfg.learn.length) return null;
    const key = 'mrg_learn_open_' + cfg.id;
    const wrap = h('section', { class: 'examples learn', id: 'learn' });
    const body = h('div', { class: 'learn-body', style: 'display:none' });
    const toggle = h('button', {
      type: 'button', class: 'examples-toggle', 'aria-expanded': 'false',
      onclick() {
        setOpen(body.style.display === 'none');
        try { localStorage.setItem(key, body.style.display === 'none' ? '0' : '1'); } catch (_) {}
      }
    }, 'Learn it', h('span', { class: 'learn-count', text: cfg.learn.length + ' key ideas' }));
    wrap.appendChild(toggle);
    wrap.appendChild(body);

    const grid = h('div', { class: 'learn-grid' });
    body.appendChild(grid);
    for (const c of cfg.learn) {
      const card = h('article', { class: 'learn-card' + (c.wide ? ' wide' : ''), id: 'learn-' + c.id });
      if (c.draw) {
        const svg = document.createElementNS(Geo.NS, 'svg');
        svg.setAttribute('class', 'qdiagram');
        const w = (c.diagram && c.diagram.w) || 240;
        card.appendChild(h('figure', { class: 'learn-fig', style: `max-width:${w}px` }, svg,
          c.diagram && c.diagram.caption ? h('figcaption', { class: 'dia-caption', html: c.diagram.caption }) : null));
        try { c.draw(Geo.canvas(svg, w, (c.diagram && c.diagram.h) || 150), Geo); }
        catch (err) { console.error('learn diagram failed', err); }
      }
      if (c.years) card.appendChild(h('span', { class: 'learn-year', text: 'Year ' + c.years }));
      card.appendChild(h('h3', { html: c.title }));
      card.appendChild(h('div', { class: 'learn-text', html: c.text }));
      grid.appendChild(card);
    }

    let typeset = false;
    function setOpen(on) {
      body.style.display = on ? '' : 'none';
      toggle.classList.toggle('open', on);
      toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on && !typeset) { typeset = true; MJ.typeset([body]); }
    }
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (_) {}
    if (saved === '1') setOpen(true);

    page.openLearn = id => {
      setOpen(true);
      const card = document.getElementById('learn-' + id);
      if (!card) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('flash');
      void card.offsetWidth;                 // restart the highlight
      card.classList.add('flash');
    };
    // Arriving from a link in a mixed session: open at that card.
    const m = /^#learn-(.+)$/.exec(location.hash);
    if (m) setTimeout(() => page.openLearn(decodeURIComponent(m[1])), 120);
    return wrap;
  }

  /** A "Read more" link to the card that answers `q`, or null. */
  function learnLink(q) {
    const topicId = (q.origin && q.origin.topicId) || page.id;
    const topic = window.Topics && window.Topics[topicId];
    const card = q.learn && topic && topic.learn && topic.learn.find(c => c.id === q.learn);
    if (!card) return null;
    const label = 'Read about it: ' + card.title;
    if (topicId === page.id && page.openLearn) {
      return h('a', { class: 'learn-link', href: '#learn-' + card.id,
                      onclick(ev) { ev.preventDefault(); page.openLearn(card.id); } }, label);
    }
    // In a mixed session the card lives on the topic's own page.
    const ex = typeof Manifest !== 'undefined' && Manifest.exercise(topicId);
    if (!ex || !ex.href) return null;
    return h('a', { class: 'learn-link', href: page.base + ex.href + '#learn-' + card.id,
                    target: '_blank', rel: 'noopener' }, label + ' ↗');
  }

  function examplesBlock(cfg) {
    if (!cfg.examples || !cfg.examples.length) return null;
    const wrap = h('section', { class: 'examples' });
    // Open on a first visit, when a worked example is worth reading before
    // trying; closed once the exercise has been done, so the questions come
    // first. A student's own choice, once made, is remembered.
    let saved = null;
    try { saved = localStorage.getItem('mrg_ex_open_' + cfg.id); } catch (_) {}
    const open = saved === null ? !((MRG.getExercise(cfg.id) || {}).attempts > 0) : saved !== '0';
    const body = h('div', { class: 'examples-body', style: open ? '' : 'display:none' });
    const toggle = h('button', {
      type: 'button', class: 'examples-toggle' + (open ? ' open' : ''),
      onclick() {
        const now = body.style.display === 'none';
        body.style.display = now ? '' : 'none';
        toggle.classList.toggle('open', now);
        try { localStorage.setItem('mrg_ex_open_' + cfg.id, now ? '1' : '0'); } catch (_) {}
      }
    }, 'Worked examples', h('span', { class: 'learn-count', text: String(cfg.examples.length) }));
    wrap.appendChild(toggle);
    wrap.appendChild(body);

    for (const ex of cfg.examples) {
      const box = h('div', { class: 'example' });
      if (ex.title) box.appendChild(h('h3', { html: ex.title }));
      const inner = h('div', { class: ex.draw ? 'example-inner with-diagram' : 'example-inner' });
      if (ex.draw) {
        const svg = document.createElementNS(Geo.NS, 'svg');
        svg.setAttribute('class', 'qdiagram');
        const exW = (ex.diagram && ex.diagram.w) || 250;
        inner.appendChild(h('figure', { class: 'qdia-wrap', style: `width:min(100%, ${exW}px)` }, svg,
          ex.diagram && ex.diagram.caption
            ? h('figcaption', { class: 'dia-caption', html: ex.diagram.caption })
            : null));
        try { ex.draw(Geo.canvas(svg, exW, (ex.diagram && ex.diagram.h) || 190), Geo); }
        catch (err) { console.error('example diagram failed', err); }
      }
      const steps = h('div', { class: 'example-steps' });
      (ex.steps || []).forEach((s, i) => {
        steps.appendChild(h('p', { class: 'step' },
          h('span', { class: 'step-n', text: i + 1 }),
          h('span', { html: s })));
      });
      if (ex.result) steps.appendChild(h('p', { class: 'step-result', html: ex.result }));
      inner.appendChild(steps);
      box.appendChild(inner);
      body.appendChild(box);
    }
    if (cfg.hint) body.appendChild(h('div', { class: 'hint', html: '<strong>Remember:</strong> ' + cfg.hint }));
    return wrap;
  }

  function levelUpModal() {
    const name = h('strong');
    const desc = h('p', { class: 'lvl-desc' });
    const box = h('div', { class: 'lvl-box' },
      h('div', { class: 'lvl-emoji', text: '✨' }),
      h('h2', { text: 'Level up' }),
      h('p', {}, 'You are now a ', name, '.'),
      desc,
      h('button', { type: 'button', class: 'tool-btn primary', onclick() { modal.classList.remove('show'); } }, 'Continue'));
    const modal = h('div', { class: 'lvl-modal' }, box);
    modal.addEventListener('click', ev => { if (ev.target === modal) modal.classList.remove('show'); });
    return {
      node: modal,
      show(lvl) {
        const notes = {
          2: 'Timers are on now, and a wrong answer costs 3 points.',
          3: 'The countdown is tighter: 15 seconds for full marks.',
          4: 'Expert questions unlocked across every exercise.'
        };
        name.textContent = lvl.name;
        desc.textContent = notes[lvl.level] || '';
        modal.classList.add('show');
      }
    };
  }

  // ── Main ──────────────────────────────────────────────────────────────────
  function run(cfg) {
    // A practice session is not inside a unit, and its page sits at the site
    // root rather than two levels down.
    const practice = !!cfg.practice;
    const base  = cfg.base === undefined ? '../../' : cfg.base;
    // The manifest says which unit an exercise belongs to; the topic's own
    // `unit` field is only a fallback.
    const unit  = practice ? null : ((Manifest.exercise(cfg.id) || {}).unit || Manifest.unit(cfg.unit));
    const level = MRG.getCurrentLevel();
    const rng   = Seed.rng(cfg.id);
    // Prefer science items this student has not met, except in a shared set.
    if (typeof Sci !== 'undefined') Sci.memory = Seed.setNumber() === null;
    // ?set=challenge builds the Year 9 set, for topics that have one.
    const challenge = !practice && !!cfg.hasChallenge && Seed.challenge();
    if (typeof Sci !== 'undefined') Sci.challenge = challenge;
    const difficulty = level.level >= 4 ? 'expert' : level.level >= 3 ? 'hard' : 'core';

    let questions;
    try {
      questions = cfg.questions || cfg.generate(rng, difficulty);
    } catch (err) {
      console.error('question generation failed', err);
      document.body.appendChild(h('p', { class: 'fatal', text: 'Could not build the questions: ' + err.message }));
      return;
    }
    if (!questions || !questions.length) {
      document.body.appendChild(h('p', { class: 'fatal', text: 'No questions could be built.' }));
      return;
    }
    // Follow-up questions add cards as the student asks for them, so the
    // number on the page grows. The score ceiling stays pegged to the original
    // set: a follow-up is a chance to win back marks already forfeited, not a
    // way to push the total higher.
    // Each question remembers where it came from, which is what makes "one
    // like it" possible: same topic, same index, fresh numbers.
    questions.forEach((q, i) => {
      if (!q.origin) q.origin = { topicId: cfg.id, index: i };
    });

    const originalTotal = questions.length;
    const maxScore = originalTotal * 15;

    const state = {
      level, done: new Set(), score: 0, base, difficulty,
      hint: cfg.hint, maxDepth: 2, untimed: !!cfg.untimed,
      onAnswered: () => {}, addFollowUp: () => {}
    };

    // ── Page chrome ──
    document.title = cfg.title + ' · Revision';
    const root = document.getElementById('app') || document.body;
    root.innerHTML = '';

    root.appendChild(practice
      ? h('nav', { class: 'crumbs' },
          h('a', { href: base + 'index.html', text: 'Home' }),
          h('span', { text: '/' }),
          h('span', { class: 'here', text: cfg.title }))
      : h('nav', { class: 'crumbs' },
          h('a', { href: base + 'index.html', text: 'Home' }),
          h('span', { text: '/' }),
          h('a', { href: base + unit.page, text: unit.name }),
          h('span', { text: '/' }),
          h('span', { class: 'here', text: cfg.title })));

    // A compact header, as on the unit pages: the title, one line about it,
    // and the facts (code, year, which set) on a line of their own.
    const exInfo = practice ? null : Manifest.exercise(cfg.id);
    const facts = practice ? [cfg.eyebrow || 'Daily practice'] : [
      exInfo && (unit.subject === 'maths' ? `${unit.short} · Exercise ${exInfo.n}` : exInfo.label),
      exInfo && (exInfo.year ? 'Year ' + exInfo.year : exInfo.years ? 'Years ' + exInfo.years : null),
      challenge ? '★ ' + Manifest.challenge(unit).name.replace(/^(?!.*set$)(.*)$/, '$1 set') : null
    ];
    if (difficulty === 'expert') facts.push('Expert mode: the hard set');
    root.appendChild(h('header', { class: 'unit-head' },
      h('div', { class: 'unit-title' },
        h('h1', { text: cfg.title }),
        h('p', { text: cfg.blurb || (unit ? unit.name : '') }),
        h('p', { class: 'unit-facts', text: facts.filter(Boolean).join(' · ') })),
      h('div', { class: 'unit-side' }, xpHeader())));

    const main = h('main');
    root.appendChild(main);

    // Learn it and the worked examples side by side, each opening in place.
    page.base = base; page.id = cfg.id;
    const study = [learnBlock(cfg), examplesBlock(cfg)].filter(Boolean);
    if (study.length) {
      main.appendChild(h('section', { class: 'study' },
        h('div', { class: 'study-bar' }, study.map(b => b.querySelector('.examples-toggle'))),
        study));
    }

    main.appendChild(toolbar(cfg));
    if (practice && cfg.topics && cfg.topics.length) {
      main.appendChild(h('p', { class: 'practice-drawn' },
        'Drawn from ',
        cfg.topics.map((t, i) => [
          i ? ', ' : '',
          h('a', { href: base + t.href, title: Practice.reason(t) },
            `${t.label} ${t.title}`)
        ]).flat()));
    }

    const progress = h('div', { class: 'progress' },
      h('div', { class: 'progress-fill' }),
      h('span', { class: 'progress-text' }));
    main.appendChild(h('div', { class: 'turn-bar' },
      h('h2', { text: practice ? 'Mixed questions' : 'Your turn' }), progress));

    const list = h('div', { class: 'qlist' });
    main.appendChild(list);

    const cards = questions.map((q, i) => buildCard(state, q, i + 1, 0));
    cards.forEach(c => list.appendChild(c.card));

    // A student asking for "one like it" inserts a new card directly beneath
    // the one they were stuck on, labelled 3a, 3b and so on, so the record of
    // where they needed help stays visible.
    state.addFollowUp = (afterCard, twinQ, parentLabel, depth) => {
      const root = String(parentLabel).replace(/[a-z]+$/, '');
      const label = root + 'abcdef'[Math.min(depth, 6) - 1];
      const built = buildCard(state, twinQ, label, depth);
      afterCard.insertAdjacentElement('afterend', built.card);
      cards.splice(cards.indexOf(cards.find(c => c.card === afterCard)) + 1, 0, built);
      // The session is no longer over, if it had been.
      state.finished = false;
      results.style.display = 'none';
      MJ.typeset([built.card]);
      built.card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => built.focus(), 320);
      paintProgress();
    };

    const results = h('section', { class: 'results', style: 'display:none' });
    main.appendChild(results);

    root.appendChild(h('footer', { class: 'page-foot',
      text: 'Revision · ' + (unit ? unit.name : cfg.footer || 'Daily practice') }));

    const modal = levelUpModal();
    root.appendChild(modal.node);

    // ── Progress and finishing ──
    function paintProgress() {
      const n = state.done.size;
      progress.querySelector('.progress-fill').style.width = (n / cards.length * 100) + '%';
      progress.querySelector('.progress-text').textContent =
        `${n} of ${cards.length} answered · ${Math.max(0, state.score)} pts`;
    }
    paintProgress();

    state.onAnswered = () => {
      paintProgress();
      if (state.done.size === cards.length) setTimeout(finish, 450);
    };

    function finish() {
      const score = Math.max(0, state.score);

      // Answering a follow-up can complete the session a second time. Only an
      // improvement is banked, so the panel can be re-rendered as often as
      // needed without awarding the same work twice.
      if (!state.finished || score > state.bankedScore) {
        state.lastResult = practice
          ? MRG.finishPractice(score, maxScore, cfg.topicIds)
          : MRG.finishExercise(cfg.id, score, maxScore);
        state.bankedScore = score;
        state.finished = true;
      }
      const result = state.lastResult;

      const wrong  = cards.filter(c => c.card.classList.contains('was-wrong')).map(c => c.label);
      const helped = cards.filter(c => c.card.classList.contains('was-helped')).map(c => c.label);
      const right  = cards.filter(c => c.card.classList.contains('was-right')).length;

      results.innerHTML = '';

      if (practice) {
        results.appendChild(h('div', { class: 'results-tick', text: '✓' }));
        results.appendChild(h('p', { class: 'results-score',
          text: result.firstToday ? "That is today's practice done"
                                  : `${right} of ${cards.length} right` }));
        if (result.firstToday) {
          results.appendChild(h('p', { class: 'results-note',
            text: `${right} of ${cards.length} right.` }));
        }
      } else {
        const stars = '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars);
        results.appendChild(h('div', { class: 'results-stars', text: stars }));
        results.appendChild(h('p', { class: 'results-score', text: `${score} / ${maxScore} points` }));
      }

      if (result.xpGained > 0) {
        results.appendChild(h('p', { class: 'results-xp',
          html: `+${result.xpGained} XP &rarr; ${result.newTotal} XP total` }));
      } else if (!practice && result.stars === 0) {
        results.appendChild(h('p', { class: 'results-note',
          html: `No XP yet. Reach one star (${Math.ceil(maxScore * 0.47)} pts) to earn some.` }));
      } else if (!practice) {
        results.appendChild(h('p', { class: 'results-note',
          text: 'No new XP: you have already matched your best here.' }));
      }

      // The week's progress, which is the thing we actually want them to come
      // back for. Never framed as something lost.
      const wk = result.week;
      if (wk) {
        results.appendChild(h('p', { class: 'results-week' },
          result.firstToday ? '' : 'Already counted for today. ',
          wk.met
            ? h('strong', { text: `${wk.done} days this week — target met.` })
            : h('strong', { text: `${wk.done} of ${wk.target} days this week.` })));
      }

      // Say plainly that turning up again tomorrow beats doing more now. The
      // per-day XP cap already works this way; without saying so, nobody knows.
      if (practice && result.firstToday) {
        results.appendChild(h('p', { class: 'results-note',
          text: 'Coming back tomorrow counts for more than doing extra now.' }));
      }

      if (wrong.length) {
        results.appendChild(h('p', { class: 'results-note' },
          'Worth another look: ',
          wrong.map((n, i) => [i ? ', ' : '', h('a', { href: '#q' + n, text: 'Q' + n })]).flat()));
      }
      if (helped.length) {
        results.appendChild(h('p', { class: 'results-note' },
          'Taken with help: ',
          helped.map((n, i) => [i ? ', ' : '', h('a', { href: '#q' + n, text: 'Q' + n })]).flat(),
          '. Worth coming back to these.'));
      }

      // After the daily mix the main action is to stop. Going again is still
      // there, but quietly, as the secondary button.
      results.appendChild(h('div', { class: 'results-btns' },
        practice
          ? h('a', { class: 'tool-btn primary', href: base + 'index.html' }, 'Done for today')
          : h('button', { type: 'button', class: 'tool-btn primary', onclick: () => location.reload() },
              'Try a new set'),
        practice
          ? h('button', { type: 'button', class: 'tool-btn', onclick: freshSet },
              'Five more')
          : h('a', { class: 'tool-btn', href: base + unit.page }, 'Back to ' + unit.short)));
      results.style.display = '';
      results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      const bar = document.querySelector('.xpbar');
      bar.replaceWith(xpHeader());
      if (result.leveledUp) setTimeout(() => modal.show(result.newLevel), 600);
    }

    MJ.typeset();
  }

  return { run, Inputs, h, esc, markCard };
})();
