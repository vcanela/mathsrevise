'use strict';
// ── Revision · Coding, Python Basics (Years 9–10) ────────────────────────────
// Python from scratch, run in the page by Skulpt (js/python.js). Pitched at
// the computational thinking progress outcomes for Years 9–10 (PO4 to PO5):
// programs with inputs, outputs, sequence, selection with comparative and
// logical operators, variables of different data types, and iteration, with
// an organised approach to testing and debugging.
//
// Each exercise follows PRIMM (Predict, Run, Investigate, Modify, Make):
// predict what a program prints, read its error, spot the line that breaks,
// put scrambled lines in order, trace its variables, then change a program
// and write one, checked by running it against tests.
//
// Every question that shows a program carries it in `q.py`, with the output
// or error it must produce. tools/check-coding.js runs each one through both
// Skulpt and real Python and fails if either disagrees with the answer, so a
// "predict the output" question can never be marked against the wrong output.
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const C = Sci.choice, TF = Sci.tf;
  const P = Py.block, I = Py.inline, O = Py.output;
  const EXT = 'Extension';

  /** Attach the program(s) a question shows, with what each must print or raise. */
  const py = (q, cases) => { q.py = [].concat(cases); return q; };
  /** How Python prints a float: a whole number keeps its ".0". */
  const pf = x => (Number.isInteger(x) ? x + '.0' : String(x));
  /** Typed output, matched exactly (capitals and spaces count). */
  const out = (rng, o) => Sci.word(rng, { ...o, exact: true, placeholder: o.placeholder || 'type the output', width: o.width || 240 });

  const ERRORS = ['SyntaxError', 'NameError', 'TypeError', 'No error'];
  /** "Which error?" with the options always in the same order. */
  function whichError(code, ans, why, o) {
    const opts = (o && o.options) || ERRORS;
    return {
      prompt: (o && o.prompt) || 'What happens when this program runs?' + P(code),
      tag: o && o.tag, hints: o && o.hints,
      input: { kind: 'choice', options: opts.map(x => ({ html: x, right: x === ans })), correct: opts.indexOf(ans), wide: false },
      explain: why
    };
  }

  const NAMES = ['Aroha', 'Sam', 'Mere', 'Leo', 'Tama', 'Mia', 'Hemi', 'Ana', 'Jack', 'Priya', 'Tui', 'Noah'];

  // ═══ C1 Output and Strings ══════════════════════════════════════════════════

  Sci.topic({
    id: 'cb1', unit: 'basics', untimed: true,
    title: 'Output and Strings',
    blurb: 'print(), text in quotes, joining and repeating, and what Python’s error messages are telling you.',
    hint: 'print() shows what is in its brackets, then starts a new line. Text goes in quote marks. A comma between items adds a space ' +
          'and can mix text and numbers; + joins text to text with no space; * repeats text. An error names what went wrong and the line it happened on.',

    learn: [
      { id: 'print', title: 'print()',
        text: '<p><code>print()</code> shows whatever is in its brackets, then moves to a new line.</p>' + P('print("Kia ora")\nprint(7 + 3)') +
              '<p>Text (a <strong>string</strong>) goes inside quote marks. A number does not.</p>' },
      { id: 'quotes', title: 'Quotes inside text',
        text: '<p>Either kind of quote mark works, as long as both ends match. To show one kind, wrap the text in the other:</p>' +
              P('print("It\'s my turn")\nprint(\'She said "hi"\')') + '<p>Or put a backslash before it: <code>\\"</code>.</p>' },
      { id: 'join', title: 'Comma, plus, times',
        text: Sci.table(['Code', 'Prints'], [[I('print("Kia", "ora")'), 'Kia ora'], [I('print("Kia" + "ora")'), 'Kiaora'],
                [I('print("Age:", 14)'), 'Age: 14'], [I('print("ha" * 3)'), 'hahaha']]) +
              '<p>A comma adds a space and mixes text and numbers. <code>+</code> joins text to text only.</p>' },
      { id: 'index', title: 'Inside a string',
        text: Sci.table(['Code', 'Gives'], [[I('len("rugby")'), '5'], [I('"rugby"[0]'), 'r (counting starts at 0)'],
                [I('"rugby"[-1]'), 'y (the last letter)'], [I('"rugby"[1:3]'), 'ug'], [I('"rugby".upper()'), 'RUGBY']]) },
      { id: 'errors', title: 'Reading an error', wide: true,
        text: '<p>An error message names what went wrong and the line it happened on. Read it from the bottom up.</p>' +
              Sci.table(['Error', 'Usually means', 'Example'], [
                ['<strong>SyntaxError</strong>', 'Python cannot read the line: a missing quote, bracket or colon', I('print("hi)')],
                ['<strong>NameError</strong>', 'a name Python does not know: a typo, a capital letter, or text without quotes', I('Print("hi")')],
                ['<strong>TypeError</strong>', 'types that do not go together, such as text + a number', I('print("Age: " + 14)')]]) },
      { id: 'sepend', title: 'Extension: sep and end',
        text: '<p><code>sep</code> sets what goes <em>between</em> items; <code>end</code> sets what goes at the end instead of a new line.</p>' +
              P('print("a", "b", sep="-")\nprint("c", end="!")') + '<p>prints <code>a-b</code>, then <code>c!</code> with no new line.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: a comma or a plus?',
        steps: [I('print("Kia", "ora")') + ' prints <code>Kia ora</code>: the comma adds a space.',
                I('print("Kia" + "ora")') + ' prints <code>Kiaora</code>: + joins with nothing between.',
                I('print("Age:", 14)') + ' works, but ' + I('print("Age: " + 14)') + ' is a TypeError: + cannot join text to a number.']
      },
      {
        title: 'Example 2: reading an error',
        steps: [P('Print("Hello")'),
                'Python says <strong>NameError</strong> on line 1: it does not know the name <code>Print</code>.',
                'Python cares about capitals: the command is <code>print</code>, all lower case.']
      }
    ],

    slots: [
      // ── The walk-through: one idea at a time, seen running before it is
      //    predicted, then changed. The Challenge set (below) asks for more.

      // 1 · See it run.
      { name: 'Your first program', learn: 'print',
        items: [Sci.gen(rng => {
          const msg = rng.pick(['Kia ora', 'Hello, world', 'Good morning', 'Coding is fun', 'Hi there']);
          const code = `print("${msg}")`;
          return py(out(rng, { prompt: 'This is a whole Python program. Press <strong>▶ Run</strong> to run it. What does it print?' + Py.tryIt(code), answer: msg,
            hints: ['Press ▶ Run under the program, and look in the dark box that appears.',
                    'Type exactly what is in the dark box. The quote marks are not printed: they only show Python where the text starts and ends.'],
            explain: '<code>print()</code> shows the text inside its brackets. The quote marks tell Python where the text starts and ends; they are not printed.' }),
            { code, output: msg });
        })] },

      // 2 · Predict it.
      { name: 'Predict it', learn: 'print',
        items: [Sci.gen(rng => {
          const msg = rng.pick(['See you soon', 'Python rocks', 'Go team', 'Ka pai', 'Lunch time']);
          const code = `print("${msg}")`;
          return py(out(rng, { prompt: 'No Run button this time. What will this program print?' + P(code), answer: msg,
            hints: ['It works like the last one: print() shows the text in its brackets.', 'Leave out the quote marks.'],
            explain: 'print() shows the text between the quote marks, without the quote marks.' }), { code, output: msg });
        })] },

      // 3 · One line each.
      { name: 'Two lines', learn: 'print',
        items: [Sci.gen(rng => {
          const [a, b] = rng.sample(['Kia ora', 'Ready', 'Steady', 'Go', 'Hello', 'Goodbye'], 2);
          const code = `print("${a}")\nprint("${b}")`;
          return py(C(rng, { prompt: 'Run this program. Which shows what it printed?' + Py.tryIt(code), right: O(`${a}\n${b}`),
            wrong: [O(`${a} ${b}`), O(`${a}${b}`), O(`${b}\n${a}`)],
            hints: ['Press ▶ Run and compare the dark box with the answers.', 'Each print() starts its own new line, and the lines run from the top down.'],
            explain: 'Each print() prints one line, and Python runs the lines in order, from the top down.' }), { code, output: `${a}\n${b}` });
        })] },

      // 4 · Numbers are worked out; text is not.
      { name: 'Sums and text', learn: 'print',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(2, 9), second = rng.chance();
          const code = `print(${a} + ${b})\nprint("${a} + ${b}")`;
          const ans = second ? `${a} + ${b}` : String(a + b);
          return py(out(rng, { prompt: `Run this program. What did the <strong>${second ? 'second' : 'first'}</strong> line print?` + Py.tryIt(code), answer: ans, width: 140,
            hints: ['Press ▶ Run: there are two lines of output, one for each print().', 'The first line has no quote marks, so Python works the sum out. The second has quote marks, so it is printed just as it is written.'],
            explain: 'Without quote marks, Python works the sum out. With quote marks it is text, printed exactly as written.' }),
            { code, output: `${a + b}\n${a} + ${b}` });
        })] },

      // 5 · Predict: quotes or not.
      { name: 'Predict: quotes or not?', learn: 'print',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(2, 9), quoted = rng.chance();
          const code = quoted ? `print("${a} * ${b}")` : `print(${a} * ${b})`;
          const ans = quoted ? `${a} * ${b}` : String(a * b);
          return py(out(rng, { prompt: 'In Python, <code>*</code> means times. What will this print?' + P(code), answer: ans, width: 140,
            hints: ['Look for quote marks inside the brackets.', 'No quote marks: Python works it out. Quote marks: it prints the text exactly as written.'],
            explain: quoted ? 'The quote marks make it text, so it is printed exactly as written.' : `No quote marks, so Python works it out: ${a} × ${b} = ${a * b}.` }),
            { code, output: ans });
        })] },

      // 6 · A comma between items.
      { name: 'A comma between', learn: 'join',
        items: [Sci.gen(rng => {
          const label = rng.pick(['Score:', 'Age:', 'Lives:', 'Level']), n = rng.int(2, 99);
          const code = `print("${label}", ${n})`;
          const ans = `${label} ${n}`;
          return py(out(rng, { prompt: 'This print() has two things in it, with a comma between. Run it. What does it print?' + Py.tryIt(code), answer: ans,
            hints: ['Run it and look closely at the gap.', 'A comma prints the two things one after the other, with one space between.'],
            explain: 'A comma prints each item with a space between them. It can mix text and numbers.' }), { code, output: ans });
        })] },

      // 7 · Joining with +.
      { name: 'Joining with +', learn: 'join',
        items: [Sci.gen(rng => {
          const [a, b] = rng.pick([['sun', 'shine'], ['foot', 'ball'], ['rain', 'bow'], ['star', 'fish'], ['pop', 'corn']]);
          const code = `print("${a}" + "${b}")`;
          return py(out(rng, { prompt: 'Now a <code>+</code> between two pieces of text. Run it. What does it print?' + Py.tryIt(code), answer: a + b,
            hints: ['Run it, and look for a space this time.', '+ joins text straight on, with nothing between: no space.'],
            explain: '+ joins pieces of text together with nothing between them. A comma would have added a space.' }), { code, output: a + b });
        })] },

      // 8 · Change one thing.
      { name: 'Change one thing', learn: 'print',
        items: [Sci.gen(rng => {
          const to = rng.pick(['Mere', 'Leo', 'Priya', 'Hemi', 'Ana']);
          const starter = 'print("Kia ora, Sam")';
          const target = `Kia ora, ${to}`;
          return {
            prompt: `This program prints <code>Kia ora, Sam</code>. Change it so it says hello to <strong>${to}</strong> instead. ` +
                    'Press ▶ Run to try it, then ✓ Check when it is right.',
            input: { kind: 'code', key: 'cb1-hello', starter, model: `print("${target}")`, tests: [{ expect: target }] },
            hints: ['Click in the box and change the name between the quote marks.', 'Keep everything else exactly the same: the comma, the space, the quote marks and the brackets.'],
            explain: 'One way to do it:' + P(`print("${target}")`)
          };
        })] },

      // 9 · Meet an error.
      { name: 'Your first error', learn: 'errors',
        items: [
          ['Print("Hello")', 'NameError', 'Python cares about capitals. It knows print, but not Print, so it reports a NameError: a name it does not know.'],
          ['print("Hello)', 'SyntaxError', 'The closing quote mark is missing, so Python cannot read the line: a SyntaxError.'],
          ['print("Age: " + 14)', 'TypeError', '+ cannot join text to a number. Mixing types like that is a TypeError.']
        ].map(([code, ans, why]) => rng => py(whichError(code, ans, why, {
          options: ['SyntaxError', 'NameError', 'TypeError'],
          prompt: 'This program has a mistake. Run it: instead of running, Python shows an error message. What is the error called?' + Py.tryIt(code),
          hints: ['Press ▶ Run and read the first word of the message in the dark box.', 'Every error message starts with its name, then the line it happened on.'] }),
          { code, error: ans })) },

      // 10 · Fix it.
      { name: 'Fix it', learn: 'errors',
        items: [
          ['Print("Hello")', 'Hello', 'Print needs a small p: print.'],
          ['print("Kia ora)', 'Kia ora', 'The closing quote mark is missing, after Kia ora.'],
          ['print("Ready"', 'Ready', 'The closing bracket is missing, at the very end.']
        ].map(([starter, target, why]) => rng => ({
          prompt: `This program should print <code>${target}</code>, but it has a mistake. Fix it, then press ✓ Check.`,
          input: { kind: 'code', key: 'cb1-fix', starter, model: `print("${target}")`, tests: [{ expect: target }] },
          hints: ['Press ▶ Run first: the error message names the problem and the line.', why],
          explain: why + ' The fixed program:' + P(`print("${target}")`)
        })) },

      // 11 · Make it.
      { name: 'Make it: two lines', learn: 'print',
        items: [Sci.gen(rng => {
          const a = rng.pick(['Kia ora', 'Hello']), b = rng.pick(['I am learning Python', 'This is my first program', 'Coding is fun']);
          const target = `${a}\n${b}`;
          const model = `print("${a}")\nprint("${b}")`;
          return {
            prompt: 'Now write a program from nothing. It should print exactly these two lines:' + O(target),
            input: { kind: 'code', key: 'cb1-first', starter: '# Write your program below this line\n', model, tests: [{ expect: target }] },
            hints: ['You need two print() lines, one for each line of output.', 'Put each line of text inside quote marks, inside the brackets: print("…").'],
            explain: 'One way to do it:' + P(model) + 'A line starting with # is a comment: Python ignores it.'
          };
        })] },

      // ── Challenge set: the same ideas, taken to a high standard.
      // 1 · Predict: a comma or a plus.
      { challenge: 'only', name: 'What does it print?', learn: 'join',
        items: [Sci.gen(rng => {
          const [a, b] = rng.pick([['Kia', 'ora'], ['Good', 'morning'], ['Hello', 'world'], ['Team', 'Blue'], ['Level', 'up'], ['Game', 'over']]);
          const n = rng.int(2, 99);
          const forms = [
            [`print("${a}", "${b}")`, `${a} ${b}`, 'A comma between items prints a space between them.'],
            [`print("${a}" + "${b}")`, `${a}${b}`, '+ joins the two strings with nothing between them.'],
            [`print("${a}" + " " + "${b}")`, `${a} ${b}`, 'The space is its own string, joined in the middle.'],
            [`print("${a}", ${n})`, `${a} ${n}`, 'A comma can mix text and a number, with a space between.']
          ];
          const [code, ans, why] = rng.pick(forms);
          return py(out(rng, { prompt: 'What does this print? Type it exactly.' + P(code), answer: ans, explain: why }), { code, output: ans });
        })] },

      // 2 · Predict: joining and repeating.
      { challenge: 'only', name: 'Joining and repeating', learn: 'join',
        items: [Sci.gen(rng => {
          const s = rng.pick(['ha', 'Go', 'na', 'ab', 'yo']), k = rng.int(2, 4);
          const a = rng.int(1, 9), b = rng.int(1, 9);
          const forms = [
            [`print("${s}" * ${k})`, s.repeat(k), `* repeats the string ${k} times.`],
            [`print("${a}" + "${b}")`, `${a}${b}`, 'In quotes, these are text, not numbers: + joins them side by side.'],
            [`print(${a} + ${b})`, String(a + b), 'Without quotes these are numbers, so + adds them.'],
            [`print("${s}" * ${k} + "!")`, s.repeat(k) + '!', '* happens first, then + adds the "!" on the end.']
          ];
          const [code, ans, why] = rng.pick(forms);
          return py(out(rng, { prompt: 'What does this print? Type it exactly.' + P(code), answer: ans, explain: why }), { code, output: ans });
        })] },

      // 3 · Predict: lines of output.
      { challenge: 'only', name: 'Lines of output', learn: 'sepend',
        items: [Sci.gen(rng => {
          const [a, b, c] = rng.sample(['Red', 'Blue', 'Gold', 'Green', 'Black', 'White'], 3);
          const gap = rng.pick([' ', '']);
          const code = `print("${a}", end="${gap}")\nprint("${b}")\nprint("${c}")`;
          const right = `${a}${gap}${b}\n${c}`;
          const wrong = [`${a}\n${b}\n${c}`, `${a}${gap}${b}${gap}${c}`, `${a}${gap === ' ' ? '' : ' '}${b}\n${c}`];
          return py(C(rng, { prompt: 'Which shows what this program prints?' + P(code), right: O(right), wrong: wrong.map(O),
            explain: `<code>end="${gap}"</code> replaces the usual new line after <em>${a}</em>, so <em>${b}</em> follows on the same line. The next print starts a new line as normal.` }),
            { code, output: right });
        })] },

      // 4 · Read the error.
      { challenge: 'only', name: 'Read the error', learn: 'errors',
        items: [
          ['print("Kia ora)', 'SyntaxError', 'The closing quote mark is missing, so Python cannot tell where the text ends.'],
          ['print("Hello"', 'SyntaxError', 'The closing bracket is missing.'],
          ["print('It's late')", 'SyntaxError', 'The apostrophe ends the string early. Use double quotes around text that contains an apostrophe.'],
          ['print(hello)', 'NameError', 'Without quotes, hello is a name, and Python has no variable called hello. Text needs quote marks.'],
          ['Print("Hello")', 'NameError', 'Python cares about capitals: Print is not the same as print.'],
          ['prnt("Hello")', 'NameError', 'A typo: Python does not know any command called prnt.'],
          ['print("Age: " + 14)', 'TypeError', '+ cannot join text to a number. Use a comma, or str(14).'],
          ['print("Level " + 9 + "!")', 'TypeError', '"Level " is text and 9 is a number, so + cannot join them.'],
          ['print("Age:", 14)', 'No error', 'A comma can mix text and numbers. It prints Age: 14.', 'Age: 14'],
          ['print("5" + "5")', 'No error', 'Both are text, so + joins them: it prints 55.', '55'],
          ['print(\'She said "hi"\')', 'No error', 'Single quotes around the text let it contain double quotes.', 'She said "hi"'],
          ['print("Go" * 3)', 'No error', '* repeats text: it prints GoGoGo.', 'GoGoGo']
        ].map(([code, ans, why, output]) => rng => py(whichError(code, ans, why), ans === 'No error' ? { code, output } : { code, error: ans })) },

      // 5 · Spot the line that breaks.
      { challenge: 'only', name: 'Spot the bug', learn: 'errors',
        items: [Sci.gen(rng => {
          const name = rng.pick(NAMES), row = rng.pick('ABCDEF'), seat = rng.int(2, 30);
          const lines = [`print("Ticket for", "${name}")`, `print("Seat:", "${row}${seat}")`, 'print("Doors open at 7 pm")', 'print("Enjoy the show!")'];
          const at = rng.int(0, 3);
          // A missing bracket is only noticed on the next line, so its error
          // points one line too low: worth knowing, and said in the working.
          const [broken, err, why, later] = rng.pick([
            [l => l.replace(/"\)$/, ')'), 'SyntaxError', 'the closing quote mark is missing', false],
            [l => l.replace(/^print/, 'Print'), 'NameError', 'Print has a capital P, and Python only knows print', false],
            [l => l.replace(/\)$/, ''), 'SyntaxError', 'the closing bracket is missing', true]
          ]);
          const shown = lines.slice();
          shown[at] = broken(lines[at]);
          return py(Sci.spot(rng, {
            prompt: 'This program prints a ticket, but one line stops it from running. Which line?',
            lines: shown.map(l => I(l)), wrong: at, find: true, cue: 'Click the line with the mistake.',
            explain: `On line ${at + 1}, ${why}: <strong>${err}</strong>. The fixed line is ${I(lines[at])}.` +
              (later ? ' Python only notices a missing bracket when the next line starts, so its error message points one line lower than the mistake. When an error makes no sense, look at the line above.' : '')
          }), later ? { code: shown.join('\n'), error: err } : { code: shown.join('\n'), error: err, line: at + 1 });
        })] },

      // 6 · Parsons: put the lines in order.
      { challenge: 'only', name: 'Put it in order', learn: 'print',
        items: [Sci.gen(rng => {
          const [shop, item1, item2] = rng.pick([['Corner Dairy', 'Pie', 'Milk'], ['School Canteen', 'Wrap', 'Juice'], ['Surf Shop', 'Wax', 'Leash']]);
          const p1 = rng.int(2, 9), p2 = rng.int(2, 9);
          const seq = [`print("${shop}")`, `print("${item1}", ${p1})`, `print("${item2}", ${p2})`, `print("Total:", ${p1} + ${p2})`];
          const target = `${shop}\n${item1} ${p1}\n${item2} ${p2}\nTotal: ${p1 + p2}`;
          return py(Sci.order(rng, 'Put these lines in order so the program prints this receipt.' + O(target), seq.map(l => I(l)),
            'Each print() makes one line of output, in the order the lines run: top to bottom.'), { code: seq.join('\n'), output: target });
        })] },

      // 7 · Quotes inside text.
      { challenge: 'only', name: 'Quotes inside text', learn: 'quotes',
        items: [
          ["It's my turn", 'print("It\'s my turn")', ["print('It's my turn')", "print(It's my turn)", 'print("It\'s my turn)']],
          ['She said "Kia ora"', 'print(\'She said "Kia ora"\')', ['print("She said "Kia ora"")', 'print(She said "Kia ora")', 'print(\'She said "Kia ora")']],
          ['"Stop!" he yelled', 'print(\'"Stop!" he yelled\')', ['print(""Stop!" he yelled")', 'print("Stop!" he yelled)', 'print(\'"Stop!" he yelled"']],
          ["Don't say \"never\"", 'print("Don\'t say \\"never\\"")', ['print("Don\'t say "never"")', 'print(\'Don\'t say "never"\')', 'print(Don\'t say "never")']]
        ].map(([target, right, wrong]) => rng => py(C(rng, {
          prompt: `Which line prints exactly this?` + O(target), right: I(right), wrong: wrong.map(w => I(w)),
          explain: 'Wrap the text in the kind of quote mark it does not contain, or put a backslash before a quote mark inside it.' }),
          { code: right, output: target })) },

      // 8 · Inside a string.
      { challenge: 'only', name: 'Inside a string', learn: 'index',
        items: [Sci.gen(rng => {
          const w = rng.pick(['python', 'kowhai', 'planet', 'silver', 'guitar', 'school', 'rocket']);
          const forms = [
            [`print(len("${w}"))`, String(w.length), 'len() counts the characters.'],
            [`print("${w}"[0])`, w[0], 'Positions start at 0, so [0] is the first letter.'],
            [`print("${w}"[-1])`, w[w.length - 1], '[-1] counts from the end: the last letter.'],
            [`print("${w}".upper())`, w.toUpperCase(), '.upper() gives the string in capitals.'],
            [`print("${w}"[1:4])`, w.slice(1, 4), '[1:4] takes positions 1, 2 and 3: it stops before 4.']
          ];
          const [code, ans, why] = rng.pick(forms);
          return py(out(rng, { prompt: 'What does this print?' + P(code), answer: ans, explain: why }), { code, output: ans });
        })] },

      // 9 · Make: print exactly this.
      { challenge: 'only', name: 'Make it: print exactly this', learn: 'print',
        items: [Sci.gen(rng => {
          const name = rng.pick(NAMES), team = rng.pick(['Blue', 'Gold', 'Green']), n = rng.int(3, 12);
          const target = `Player: ${name}\nTeam: ${team}\nNumber: ${n}`;
          const model = `print("Player: ${name}")\nprint("Team: ${team}")\nprint("Number: ${n}")`;
          return {
            prompt: 'Write a program that prints exactly this, on three lines.' + O(target),
            input: { kind: 'code', key: 'cb1-make', starter: '# Write your program below\n', model, tests: [{ expect: target }] },
            hints: ['Each line of output needs its own print().', 'Copy the text exactly, inside quote marks: capitals, spaces and the colons all count.'],
            explain: 'One way to do it:' + P(model) + 'A comma also works: <code>print("Number:", ' + n + ')</code> prints the same line.'
          };
        })] },

      // 10 · Modify: change a working program.
      { challenge: 'only', name: 'Change it', learn: 'join',
        items: [Sci.gen(rng => {
          const from = rng.pick(['Sam', 'Ana']), to = rng.pick(['Mere', 'Leo', 'Priya']), k = rng.int(2, 4);
          const starter = `name = "${from}"\nprint("Kia ora " + name)`;
          const model = `name = "${to}"\nprint("Kia ora " + name + "!" * ${k})`;
          const target = `Kia ora ${to}${'!'.repeat(k)}`;
          return {
            prompt: `This program prints <code>Kia ora ${from}</code>. Change it so it prints exactly this:` + O(target) +
                    `Use <code>*</code> for the exclamation marks rather than typing them.`,
            input: { kind: 'code', key: 'cb1-change', starter, model, tests: [{ expect: target }] },
            hints: ['Two changes: the name in the first line, and something added on the end of the print.', `${I('"!" * ' + k)} makes ${k} exclamation marks; join it on with +.`],
            explain: 'One way to do it:' + P(model)
          };
        })] },

      // 11 · Extension: sep and end.
      { challenge: 'only', name: 'Extension: sep and end', learn: 'sepend',
        items: [Sci.gen(rng => {
          const [a, b, c] = rng.sample(['x', 'y', 'z', '1', '2', '3'], 3);
          const sep = rng.pick(['-', '', ', ', '...']);
          const code = `print("${a}", "${b}", "${c}", sep="${sep}")`;
          const ans = [a, b, c].join(sep);
          return py(out(rng, { tag: EXT, prompt: 'What does this print?' + P(code), answer: ans,
            explain: `<code>sep="${sep}"</code> goes between the items instead of the usual space.` }), { code, output: ans });
        })] }
    ]
  });


  // ═══ C2 Variables and Types ═════════════════════════════════════════════════

  Sci.topic({
    id: 'cb2', unit: 'basics', untimed: true,
    title: 'Variables and Types',
    blurb: 'Storing values in variables, the four basic types, dividing, converting, and f-strings.',
    hint: 'A variable is a name for a value: x = 5 stores 5 under the name x, working out the right side first. Lines run top to bottom, so a later ' +
          'change does not reach back. Types matter: 5 is an int, 5.0 a float, "5" a str, True a bool. int(), float() and str() convert between them.',

    learn: [
      { id: 'store', title: 'A variable stores a value',
        text: P('score = 5\nscore = score + 2\nprint(score)') +
              '<p><code>=</code> means “store”, not “equals”. Python works out the right side first, then stores it under the name on the left. This prints 7.</p>' },
      { id: 'reassign', title: 'Order matters',
        text: P('a = 3\nb = a + 1\na = 10\nprint(b)') +
              '<p>This prints 4. <code>b</code> was worked out when its line ran; changing <code>a</code> later does not change <code>b</code>.</p>' },
      { id: 'types', title: 'Four types',
        text: Sci.table(['Type', 'Holds', 'Examples'], [['<strong>int</strong>', 'whole numbers', '7, -3, 0'], ['<strong>float</strong>', 'decimals', '7.0, 0.5'],
                ['<strong>str</strong>', 'text, in quotes', '"7", "hi"'], ['<strong>bool</strong>', 'true or false', 'True, False']]) +
              '<p><code>type(x)</code> tells you which one a value is.</p>' },
      { id: 'divide', title: 'Three kinds of divide',
        text: Sci.table(['Code', 'Gives'], [[I('7 / 2'), '3.5 (always a float)'], [I('8 / 2'), '4.0'], [I('7 // 2'), '3 (whole number part)'], [I('7 % 2'), '1 (the remainder)']]) },
      { id: 'convert', title: 'Converting types',
        text: Sci.table(['Code', 'Gives'], [[I('int("12") + 3'), '15'], [I('str(5) + "5"'), '55'], [I('float("2.5") * 2'), '5.0'], [I('int("3.5")'), 'ValueError']]) +
              '<p>Converting text that does not look like the type gives a <strong>ValueError</strong>.</p>' },
      { id: 'fstring', title: 'f-strings',
        text: '<p>An <strong>f</strong> before the quotes lets you put values straight into text, in curly brackets:</p>' +
              P('name = "Aroha"\nage = 14\nprint(f"{name} is {age}, nearly {age + 1}")') + '<p>prints <code>Aroha is 14, nearly 15</code>.</p>' },
      { id: 'names', title: 'Allowed names', wide: true,
        text: '<p>A variable name uses letters, digits and underscores, and cannot start with a digit or contain a space. It cannot be one of Python’s own words, such as ' +
              '<code>if</code>, <code>for</code> or <code>class</code>. Capitals matter: <code>Score</code> and <code>score</code> are different names.</p>' +
              '<p>Allowed: <code>score</code>, <code>total_2</code>, <code>_count</code>, <code>firstName</code>. Not allowed: <code>2nd</code>, <code>my score</code>, <code>first-name</code>, <code>class</code>.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: storing and changing',
        steps: [P('score = 5\nscore = score + 2\nprint(score)'),
                'The right side is worked out first: <code>score + 2</code> is 7.',
                'Then 7 is stored back in <code>score</code>, so the program prints 7.']
      },
      {
        title: 'Example 2: text or number?',
        steps: [P('age = "14"\nprint(age + 1)'),
                'The quotes make <code>"14"</code> text (a str), so <code>age + 1</code> is a <strong>TypeError</strong>.',
                'Convert it first: ' + I('print(int(age) + 1)') + ' prints 15.']
      }
    ],

    slots: [
      // ── The walk-through: one idea at a time, seen running before it is
      //    predicted, then changed. The Challenge set (below) asks for more.

      // 1 · A variable stores a value.
      { name: 'A box with a name', learn: 'store',
        items: [Sci.gen(rng => {
          const n = rng.int(11, 16);
          const code = `age = ${n}\nprint(age)`;
          return py(out(rng, { prompt: 'The first line stores a number under the name <code>age</code>. Run the program. What does it print?' + Py.tryIt(code), answer: String(n), width: 100,
            hints: ['Press ▶ Run and look in the dark box.', 'print(age) has no quote marks, so it prints what is stored in age, not the word age.'],
            explain: `<code>age = ${n}</code> stores ${n} under the name age. <code>print(age)</code> shows what is stored there.` }), { code, output: String(n) });
        })] },

      // 2 · Predict it.
      { name: 'Predict it', learn: 'store',
        items: [Sci.gen(rng => {
          const v = rng.pick(['lives', 'goals', 'points', 'year']), n = rng.int(2, 30);
          const code = `${v} = ${n}\nprint(${v})`;
          return py(out(rng, { prompt: 'What will this print?' + P(code), answer: String(n), width: 100,
            hints: [`The first line stores ${n} in ${v}.`, `print(${v}) shows what is stored in ${v}.`],
            explain: `${v} holds ${n}, so that is what is printed.` }), { code, output: String(n) });
        })] },

      // 3 · Change the value.
      { name: 'Change the value', learn: 'store',
        items: [Sci.gen(rng => {
          const m = rng.intExcept(10, 18, [13]);
          return {
            prompt: `This program prints 13. Change it so it prints <strong>${m}</strong>, by changing only the first line. Run it to try, then ✓ Check.`,
            input: { kind: 'code', key: 'cb2-value', starter: 'age = 13\nprint(age)', model: `age = ${m}\nprint(age)`, tests: [{ expect: String(m) }] },
            hints: ['The number on the first line is what gets stored.', `Change 13 to ${m} on the first line, and leave the second line alone.`],
            explain: 'Changing what is stored changes what is printed:' + P(`age = ${m}\nprint(age)`)
          };
        })] },

      // 4 · Two variables in a sum.
      { name: 'Two variables', learn: 'store',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(2, 9);
          const code = `apples = ${a}\npears = ${b}\nprint(apples + pears)`;
          return py(out(rng, { prompt: 'Two variables this time. Run it. What does it print?' + Py.tryIt(code), answer: String(a + b), width: 100,
            hints: ['Run it first.', `apples holds ${a} and pears holds ${b}, so apples + pears is ${a} + ${b}.`],
            explain: `Python looks up each name and adds what they hold: ${a} + ${b} = ${a + b}.` }), { code, output: String(a + b) });
        })] },

      // 5 · Text in a variable.
      { name: 'Text in a variable', learn: 'store',
        items: [Sci.gen(rng => {
          const nm = rng.pick(NAMES);
          const code = `name = "${nm}"\nprint("Hi", name)`;
          const ans = `Hi ${nm}`;
          return py(out(rng, { prompt: 'A variable can hold text too. Run it. What does it print?' + Py.tryIt(code), answer: ans,
            hints: ['Run it and copy the dark box exactly.', 'The comma puts a space between Hi and whatever name holds.'],
            explain: `name holds the text ${nm}, so the program prints Hi, a space, then ${nm}.` }), { code, output: ans });
        })] },

      // 6 · Predict: the name or what it holds?
      { name: 'Quotes or not?', learn: 'store',
        items: [Sci.gen(rng => {
          const nm = rng.pick(NAMES), quoted = rng.chance();
          const code = `name = "${nm}"\nprint(${quoted ? '"name"' : 'name'})`;
          const ans = quoted ? 'name' : nm;
          return py(C(rng, { prompt: 'What will this print?' + P(code), right: O(ans), wrong: [O(quoted ? nm : 'name'), 'An error'], wide: false,
            hints: ['Look at what is inside print(): does it have quote marks?', 'With quote marks, "name" is just the word name. Without, name means the variable, and what it holds is printed.'],
            explain: quoted ? 'The quote marks make "name" plain text, so the word name is printed.' : `Without quote marks, name is the variable, so what it holds is printed: ${nm}.` }),
            { code, output: ans });
        })] },

      // 7 · Adding to a variable.
      { name: 'Adding to a variable', learn: 'store',
        items: [Sci.gen(rng => {
          const s0 = rng.int(3, 20), k = rng.int(2, 9);
          const code = `score = ${s0}\nscore = score + ${k}\nprint(score)`;
          return py(out(rng, { prompt: 'The second line looks odd: score is on both sides. Run it. What does it print?' + Py.tryIt(code), answer: String(s0 + k), width: 100,
            hints: ['Run it first.', `Python works out the right side first: score + ${k} is ${s0} + ${k}. Then it stores that back in score.`],
            explain: `= means "store", not "equals". The right side, ${s0} + ${k}, is worked out first, and the answer ${s0 + k} is stored back in score.` }),
            { code, output: String(s0 + k) });
        })] },

      // 8 · Dividing gives a decimal.
      { name: 'Dividing', learn: 'types',
        items: [Sci.gen(rng => {
          const a = 2 * rng.int(3, 20);
          const code = `print(${a} / 2)`;
          const ans = `${a / 2}.0`;
          return py(out(rng, { prompt: 'Run it. What does it print? Look carefully at the end.' + Py.tryIt(code), answer: ans, width: 100,
            hints: ['Run it and copy exactly what appears, including the end.', 'Dividing with / always gives a decimal number (a float), so even a whole answer ends in .0.'],
            explain: `/ always gives a float: a number with a decimal point. So ${a} / 2 prints ${ans}, not ${a / 2}.` }), { code, output: ans });
        })] },

      // 9 · Change one thing.
      { name: 'Change one thing', learn: 'store',
        items: [Sci.gen(rng => {
          const p = rng.int(2, 9);
          const starter = `price = ${p}\ncount = 3\nprint(price * count)`;
          const model = starter.replace('count = 3', 'count = 5');
          return {
            prompt: `This program works out the cost of 3 pies at $${p} each. Change it so it works out the cost of <strong>5</strong> pies. Run it to try, then ✓ Check.`,
            input: { kind: 'code', key: 'cb2-pies', starter, model, tests: [{ expect: String(p * 5) }] },
            hints: ['Which variable holds how many pies?', 'Change count = 3 to count = 5. The last line works the cost out for you.'],
            explain: 'Only the stored value needed to change:' + P(model)
          };
        })] },

      // 10 · Make it: use the variable.
      { name: 'Make it: use the variable', learn: 'store',
        items: [Sci.gen(rng => {
          const nm = rng.pick(NAMES), other = rng.pick(NAMES.filter(x => x !== nm));
          const starter = `name = "${nm}"\n# Print Kia ora, then the name, using the variable\n`;
          const model = `name = "${nm}"\nprint("Kia ora", name)`;
          return {
            prompt: `Finish the program so it prints <code>Kia ora ${nm}</code>, using the variable <code>name</code>. ` +
                    'The checker will also try a different name, so use the variable rather than typing the name in.',
            input: { kind: 'code', key: 'cb2-name', starter, model,
                     tests: [{ expect: `Kia ora ${nm}` }, { set: { name: `"${other}"` }, expect: `Kia ora ${other}` }] },
            hints: ['print("Kia ora", name) prints Kia ora, a space, then whatever name holds.', `Use name, without quote marks, not the word "${nm}".`],
            explain: 'One way to do it:' + P(model) + 'Because it uses the variable, it works whatever name holds.'
          };
        })] },

      // ── Challenge set: the same ideas, taken to a high standard.
      // 1 · Predict: reassigning.
      { challenge: 'only', name: 'What does it print?', learn: 'reassign',
        items: [Sci.gen(rng => {
          const p = rng.int(2, 9), q = rng.int(2, 9), r = rng.intExcept(2, 20, [p]);
          const code = `a = ${p}\nb = a + ${q}\na = ${r}\nprint(a, b)`;
          const ans = `${r} ${p + q}`;
          return py(out(rng, { prompt: 'What does this print? Type it exactly.' + P(code), answer: ans,
            explain: `<code>b</code> was worked out on line 2, when <code>a</code> was ${p}: so b is ${p + q}. Changing <code>a</code> on line 3 does not change <code>b</code>.` }),
            { code, output: ans });
        })] },

      // 2 · Trace the variables.
      { challenge: 'only', name: 'Trace the program', learn: 'store',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(1, 9), c = rng.int(2, 4);
          const x1 = a, y2 = a + b, x3 = y2 * c, y4 = x3 - y2;
          const lines = [`x = ${a}`, `y = x + ${b}`, `x = y * ${c}`, 'y = x - y'];
          const traced = lines.flatMap((l, i) => [l, `print(${i % 2 ? 'y' : 'x'})`]).join('\n');
          return py({
            prompt: 'Trace this program. What is stored after each line?' + P(lines.join('\n')),
            input: { kind: 'fill', parts: [
              { text: 'After line 1, x =' }, { input: { answer: x1, width: 60 } },
              { text: 'line 2, y =' }, { input: { answer: y2, width: 60 } },
              { text: 'line 3, x =' }, { input: { answer: x3, width: 60 } },
              { text: 'line 4, y =' }, { input: { answer: y4, width: 60 } }] },
            explain: `x = ${a}; y = ${a} + ${b} = ${y2}; x = ${y2} × ${c} = ${x3}; y = ${x3} − ${y2} = ${y4}. Each line uses the values as they are at that moment.`
          }, { code: traced, output: [x1, y2, x3, y4].join('\n') });
        })] },

      // 3 · Which type?
      { challenge: 'only', name: 'Which type?', learn: 'types',
        items: [rng => {
          const bank = [['7', 0], ['-3', 0], ['100', 0], ['7.0', 1], ['0.5', 1], ['-2.25', 1], ['"7"', 2], ['"hello"', 2], ['"3.5"', 2], ['"True"', 2],
                        ['True', 3], ['False', 3]];
          const BINS = ['int', 'float', 'str', 'bool'];
          const q = Sci.sort(rng, { prompt: 'What type is each value?', bins: BINS, items: bank.map(([v, b]) => ({ text: I(v), bin: b })), pick: 6,
            explain: 'Quotes make anything a str, even "7" or "True". A decimal point makes a float. True and False, with capitals and no quotes, are bools.' });
          return py(q, bank.map(([v, b]) => ({ code: `print(type(${v}).__name__)`, output: BINS[b] })));
        }] },

      // 4 · Dividing.
      { challenge: 'only', name: 'Dividing', learn: 'divide',
        items: [Sci.gen(rng => {
          // Dividing by 2, 4 or 8 gives a decimal that binary stores exactly:
          // Skulpt and real Python print others differently (41 / 5).
          const b = rng.pick([2, 4, 8]), a = rng.int(b + 1, 9 * b);
          const forms = [
            [`print(${a} / ${b})`, pf(a / b), `${a} ÷ ${b} = ${a / b}, and / always gives a float, even when it divides exactly.`],
            [`print(${a} // ${b})`, String(Math.floor(a / b)), `${a} ÷ ${b} is ${Math.floor(a / b)} remainder ${a % b}. // keeps only the whole-number part, ${Math.floor(a / b)}.`],
            [`print(${a} % ${b})`, String(a % b), `${a} ÷ ${b} is ${Math.floor(a / b)} remainder ${a % b}. % keeps only the remainder, ${a % b}.`]
          ];
          const [code, ans, why] = rng.pick(forms);
          return py(out(rng, { prompt: 'What does this print? Type it exactly.' + P(code), answer: ans, explain: why, width: 160 }), { code, output: ans });
        })] },

      // 5 · Converting types.
      { challenge: 'only', name: 'Converting', learn: 'convert',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(10, 40), k = rng.int(2, 4), h = rng.int(1, 9);
          const forms = [
            [`print(str(${a}) + "${a}")`, `${a}${a}`, [String(2 * a), `${a} ${a}`, 'TypeError'], 'str() turns the number into text, so + joins two pieces of text.'],
            [`print(int("${b}") + ${a})`, String(b + a), [`${b}${a}`, `${b} ${a}`, 'TypeError'], 'int() turns the text into a number, so + adds.'],
            [`print(float("${h}.5") * 2)`, pf((h + 0.5) * 2), [String(2 * h + 1), `${h}.5${h}.5`, 'TypeError'], 'float() makes a decimal number; doubling it gives a float.'],
            [`print(int("${h}.5"))`, 'ValueError', [String(h), `${h}.5`, String(h + 1)], 'int() cannot convert text with a decimal point: that is a ValueError.'],
            [`print("${a}" * ${k})`, String(a).repeat(k), [String(a * k), Array(k).fill(a).join(' '), 'TypeError'], 'The 7 is text here, so * repeats it.']
          ];
          const [code, right, wrong, why] = rng.pick(forms);
          return py(C(rng, { prompt: 'What does this print?' + P(code), right: right === 'ValueError' ? 'ValueError' : O(right),
            wrong: wrong.map(w => /Error$/.test(w) ? w : O(w)), wide: false, explain: why.replace('The 7', `The ${a}`) }),
            right === 'ValueError' ? { code, error: 'ValueError' } : { code, output: right });
        })] },

      // 6 · Read the error.
      { challenge: 'only', name: 'Read the error', learn: 'convert',
        items: [
          ['score = 10\nprint(Score)', 'NameError', 'Score with a capital S is a different name from score, and it was never given a value.'],
          ['print(age)\nage = 14', 'NameError', 'Lines run top to bottom: age has no value yet when line 1 runs.'],
          ['age = 14\nprint("Age: " + age)', 'TypeError', 'age is an int, so + cannot join it to text. Use str(age), or a comma.'],
          ['n = "5"\nprint(n + 1)', 'TypeError', 'n is the text "5", so + cannot add the number 1 to it. Use int(n).'],
          ['1st_place = "Aroha"', 'SyntaxError', 'A variable name cannot start with a digit.'],
          ['my score = 10', 'SyntaxError', 'A variable name cannot contain a space. Use my_score.'],
          ['n = int("ten")', 'ValueError', 'int() can only convert text that looks like a whole number.'],
          ['x = int("2.5")', 'ValueError', 'int() cannot convert text with a decimal point. float("2.5") can.'],
          ['age = 14\nprint("Age: " + str(age))', 'No error', 'str(age) turns 14 into text, so + can join it. It prints Age: 14.', 'Age: 14'],
          ['n = "5"\nprint(int(n) + 1)', 'No error', 'int(n) turns "5" into the number 5, so it prints 6.', '6']
        ].map(([code, ans, why, output]) => rng => py(whichError(code, ans, why, { options: ['SyntaxError', 'NameError', 'TypeError', 'ValueError', 'No error'] }),
          ans === 'No error' ? { code, output } : { code, error: ans })) },

      // 7 · Allowed names.
      { challenge: 'only', name: 'Allowed names?', learn: 'names',
        items: [rng => {
          const bank = [['score', 0], ['total_2', 0], ['_count', 0], ['firstName', 0], ['Year9', 0], ['max_speed', 0],
                        ['2nd', 1], ['my score', 1], ['first-name', 1], ['class', 1], ['9year', 1], ['for', 1]];
          const q = Sci.sort(rng, { prompt: 'Can each of these be used as a variable name?', bins: ['Allowed', 'Not allowed'],
            items: bank.map(([v, b]) => ({ text: I(v), bin: b })), pick: 6,
            explain: 'Letters, digits and underscores only, not starting with a digit, no spaces or hyphens, and not one of Python’s own words such as class or for.' });
          return py(q, bank.map(([v, b]) => (b ? { code: `${v} = 1`, error: 'SyntaxError' } : { code: `${v} = 1\nprint(${v})`, output: '1' })));
        }] },

      // 8 · f-strings.
      { challenge: 'only', name: 'f-strings', learn: 'fstring',
        items: [Sci.gen(rng => {
          const name = rng.pick(NAMES), age = rng.int(12, 15), k = rng.int(2, 5);
          const code = `name = "${name}"\nage = ${age}\nprint(f"{name} will be {age + ${k}} in ${k} years")`;
          const ans = `${name} will be ${age + k} in ${k} years`;
          return py(out(rng, { prompt: 'What does this print? Type it exactly.' + P(code), answer: ans, width: 320,
            explain: 'Inside an f-string, whatever is in curly brackets is worked out and put into the text.' }), { code, output: ans });
        })] },

      // 9 · Parsons: swap two values.
      { challenge: 'only', name: 'Swap two values', learn: 'reassign',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.intExcept(2, 9, [a]);
          const seq = ['temp = a', 'a = b', 'b = temp', 'print(a, b)'];
          return py(Sci.order(rng, `The program starts with ${I(`a = ${a}`)} and ${I(`b = ${b}`)}. Put these lines in order so it swaps them and prints <code>${b} ${a}</code>.`,
            seq.map(l => I(l)), 'Keep a copy of a in temp first, or it is lost when a is changed. Then a takes b, and b takes the copy.'),
            { code: `a = ${a}\nb = ${b}\n` + seq.join('\n'), output: `${b} ${a}` });
        })] },

      // 10 · Make: speed.
      { challenge: 'only', name: 'Make it: speed', learn: 'divide',
        items: [Sci.gen(rng => {
          const [d, t] = rng.pick([[120, 1.5], [90, 2], [150, 3], [60, 0.5]]);
          const starter = `distance = ${d}\ntime = ${t}\n# Print the speed, worked out from distance and time\n`;
          const model = `distance = ${d}\ntime = ${t}\nspeed = distance / time\nprint("Speed:", speed, "km/h")`;
          const tests = [[d, t], [100, 4], [45, 1.5]].map(([dd, tt]) => ({ set: { distance: String(dd), time: String(tt) }, expect: `Speed: ${pf(dd / tt)} km/h` }));
          return {
            prompt: `A car travels <code>distance</code> kilometres in <code>time</code> hours. Finish the program so it prints the speed like this:` +
                    O(tests[0].expect) + 'Work it out from the variables, so it would still be right if they changed.',
            input: { kind: 'code', key: 'cb2-speed', starter, model, tests },
            hints: ['Speed is distance divided by time: <code>distance / time</code>.', 'A comma between the parts of print() puts the spaces in for you.'],
            explain: 'One way to do it:' + P(model) + 'The checker also tries other distances and times, so typing the number in will not pass.'
          };
        })] },

      // 11 · Make: temperature.
      { challenge: 'only', name: 'Make it: temperature', learn: 'fstring',
        items: [Sci.gen(rng => {
          const c = rng.pick([25, 30, 15]);
          const starter = `celsius = ${c}\n# Print the temperature in Fahrenheit\n`;
          const model = `celsius = ${c}\nfahrenheit = celsius * 9 / 5 + 32\nprint(f"{celsius} C is {fahrenheit} F")`;
          const tests = [c, 0, 100, -40].map(cc => ({ set: { celsius: String(cc) }, expect: `${cc} C is ${pf(cc * 9 / 5 + 32)} F` }));
          return {
            prompt: 'To change Celsius to Fahrenheit, multiply by 9, divide by 5, then add 32. Finish the program so it prints, for example:' + O(tests[0].expect),
            input: { kind: 'code', key: 'cb2-temp', starter, model, tests },
            hints: ['Store the answer in a new variable: <code>fahrenheit = celsius * 9 / 5 + 32</code>.', 'An f-string puts both values into one line of text: <code>f"{celsius} C is …"</code>.'],
            explain: 'One way to do it:' + P(model) + 'Because / always gives a float, Fahrenheit prints with a decimal point.'
          };
        })] },

      // 12 · Extension: hours and minutes.
      { challenge: 'only', name: 'Extension: hours and minutes', learn: 'divide',
        items: [Sci.gen(rng => {
          const m = rng.int(61, 299);
          const code = `minutes = ${m}\nprint(minutes // 60, "h", minutes % 60, "min")`;
          const ans = `${Math.floor(m / 60)} h ${m % 60} min`;
          return py(out(rng, { tag: EXT, prompt: 'What does this print?' + P(code), answer: ans,
            explain: '// 60 counts the whole hours; % 60 is the minutes left over.' }), { code, output: ans });
        })] }
    ]
  });


  // ═══ C3 Input and Calculation ═══════════════════════════════════════════════

  Sci.topic({
    id: 'cb3', unit: 'basics', untimed: true,
    title: 'Input and Calculation',
    blurb: 'Asking the user with input(), turning what they type into numbers, and calculating with them.',
    hint: 'input() waits for the user to type, and always gives back text. Wrap it in int() for a whole number or float() for a decimal before ' +
          'doing maths. Python follows the order of operations: brackets, then **, then * / // %, then + and −.',

    learn: [
      { id: 'input', title: 'input() asks the user',
        text: '<p><code>input()</code> pauses the program and waits for the user to type and press Enter. What they type comes back, to be stored:</p>' +
              P('name = input("What is your name? ")\nprint("Kia ora", name)') + '<p>The text in the brackets is the question shown to the user.</p>' },
      { id: 'text', title: 'What comes back is text',
        text: '<p>Whatever the user types, input() gives back <strong>text</strong> (a str), even if it looks like a number.</p>' +
              Sci.table(['The user types 5', 'Prints'], [[I('print(a + a)'), '55 (text joined)'], [I('print(int(a) + int(a))'), '10 (numbers added)']]) },
      { id: 'convert', title: 'Turning text into numbers',
        text: Sci.table(['Code', 'Gives'], [[I('int(input("Age? "))'), 'a whole number'], [I('float(input("Height? "))'), 'a decimal number']]) +
              '<p>If the user types something that is not a number, such as <em>ten</em>, Python stops with a <strong>ValueError</strong>.</p>' },
      { id: 'ops', title: 'Maths in Python',
        text: Sci.table(['Sign', 'Means', 'Example'], [['+ − *', 'add, subtract, times', I('3 * 4') + ' is 12'], ['/', 'divide (always a float)', I('7 / 2') + ' is 3.5'],
                ['//', 'whole times it divides', I('7 // 2') + ' is 3'], ['%', 'the remainder', I('7 % 2') + ' is 1'], ['**', 'to the power of', I('2 ** 3') + ' is 8']]) },
      { id: 'order', title: 'Order of operations',
        text: '<p>Python works things out in the same order as maths: <strong>brackets</strong> first, then <strong>**</strong>, then <strong>* / // %</strong> from left to right, then <strong>+ −</strong>.</p>' +
              P('print(2 + 3 * 4)\nprint((2 + 3) * 4)') + '<p>prints 14, then 20.</p>' },
      { id: 'format', title: 'Extension: two decimal places', wide: true,
        text: '<p>In an f-string, <code>:.2f</code> after a value shows it with exactly two decimal places, as money is written:</p>' +
              P('cost = 3 * 2.5\nprint(f"Total: ${cost:.2f}")') + '<p>prints <code>Total: $7.50</code>. The $ before the brackets is just a dollar sign.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: asking for a number',
        steps: [P('n = input("Type a number: ")\nprint(n * 2)'),
                'If the user types 4, this prints <code>44</code>: n is the text "4", and * repeats text.',
                'Wrap input() in int() to get a number: ' + I('n = int(input("Type a number: "))') + ' and it prints 8.']
      },
      {
        title: 'Example 2: a tiny calculator',
        steps: [P('a = int(input("First number? "))\nb = int(input("Second number? "))\nprint(a + b)'),
                'Each input() asks once, in order, top to bottom.',
                'Both answers are converted with int(), so + adds them.']
      }
    ],

    slots: [
      // ── The walk-through.

      // 1 · See input() run.
      { name: 'Asking a question', learn: 'input',
        items: [Sci.gen(rng => {
          const nm = rng.pick(['Tama', 'Mere', 'Leo', 'Priya', 'Ana']);
          const code = 'name = input("What is your name? ")\nprint("Kia ora", name)';
          const ans = `Kia ora ${nm}`;
          return py(out(rng, { prompt: `Run this program. When it asks, type <strong>${nm}</strong> and press Enter. What does the last line print?` + Py.tryIt(code), answer: ans,
            hints: ['Press ▶ Run, click in the box that appears in the dark output, type the name, and press Enter.', 'name stores what was typed, and print shows Kia ora, a space, then the name.'],
            explain: 'input() waits for the user, and what they type is stored in name. The last line prints it after Kia ora.' }),
            { code, inputs: [nm], output: ans });
        })] },

      // 2 · Predict it.
      { name: 'Predict it', learn: 'input',
        items: [Sci.gen(rng => {
          const food = rng.pick(['pizza', 'sushi', 'hangi', 'nachos', 'curry']);
          const code = 'food = input("Favourite food? ")\nprint("I like", food, "too!")';
          const ans = `I like ${food} too!`;
          return py(out(rng, { prompt: `The user types <strong>${food}</strong>. What does the last line print?` + P(code), answer: ans,
            hints: ['food stores what the user typed.', 'The commas put a space between each part.'],
            explain: `food holds ${food}, so the program prints I like, ${food}, then too!, with spaces between.` }),
            { code, inputs: [food], output: ans });
        })] },

      // 3 · What comes back is text.
      { name: 'Input is text', learn: 'text',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 9);
          const code = 'a = input("Type a number: ")\nprint(a + a)';
          return py(out(rng, { prompt: `Run this, and type <strong>${n}</strong>. What does it print? It may not be what you expect.` + Py.tryIt(code), answer: `${n}${n}`, width: 100,
            hints: ['Run it and type the number when it asks.', `input() gives back text: "${n}". Adding two pieces of text joins them.`],
            explain: `input() always gives text, so a is "${n}", and "${n}" + "${n}" joins them: ${n}${n}.` }),
            { code, inputs: [String(n)], output: `${n}${n}` });
        })] },

      // 4 · int() turns it into a number.
      { name: 'Convert with int()', learn: 'convert',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 9);
          const code = 'a = int(input("Type a number: "))\nprint(a + a)';
          return py(out(rng, { prompt: `Now with <code>int()</code> around the input. Run it, and type <strong>${n}</strong>. What does it print?` + Py.tryIt(code), answer: String(2 * n), width: 100,
            hints: ['Run it and type the number when it asks.', 'int() turns the text into a whole number, so + adds.'],
            explain: `int() turns "${n}" into the number ${n}, so a + a is ${2 * n}.` }),
            { code, inputs: [String(n)], output: String(2 * n) });
        })] },

      // 5 · Predict: int() or not?
      { name: 'Predict: int() or not?', learn: 'convert',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 9), k = rng.int(2, 3), conv = rng.chance();
          const code = conv ? `n = int(input("Number? "))\nprint(n * ${k})` : `n = input("Number? ")\nprint(n * ${k})`;
          const ans = conv ? String(n * k) : String(n).repeat(k);
          return py(out(rng, { prompt: `The user types <strong>${n}</strong>. What does this print?` + P(code), answer: ans, width: 120,
            hints: ['Is input() wrapped in int()?', 'With int(), * multiplies. Without it, n is text, and * repeats the text.'],
            explain: conv ? `int() makes n the number ${n}, so * ${k} multiplies: ${n * k}.` : `Without int(), n is the text "${n}", so * ${k} repeats it: ${ans}.` }),
            { code, inputs: [String(n)], output: ans });
        })] },

      // 6 · Powers.
      { name: 'Powers', learn: 'ops',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), p = rng.pick([2, 3]);
          const code = `print(${a} ** ${p})`;
          return py(out(rng, { prompt: '<code>**</code> means “to the power of”. Run it. What does it print?' + Py.tryIt(code), answer: String(a ** p), width: 100,
            hints: ['Run it first.', `${a} ** ${p} means ${Array(p).fill(a).join(' × ')}.`],
            explain: `${a} ** ${p} is ${a} to the power of ${p}: ${Array(p).fill(a).join(' × ')} = ${a ** p}.` }), { code, output: String(a ** p) });
        })] },

      // 7 · Order of operations.
      { name: 'Order of operations', learn: 'order',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.int(2, 6), c = rng.int(2, 6), br = rng.chance();
          const code = br ? `print((${a} + ${b}) * ${c})` : `print(${a} + ${b} * ${c})`;
          const ans = String(br ? (a + b) * c : a + b * c);
          return py(out(rng, { prompt: 'What will this print?' + P(code), answer: ans, width: 100,
            hints: ['Python uses the same order as maths: brackets first, then ×, then +.', br ? `The brackets come first: ${a} + ${b} = ${a + b}.` : `The * comes first: ${b} × ${c} = ${b * c}.`],
            explain: br ? `Brackets first: ${a} + ${b} = ${a + b}, then × ${c} = ${ans}.` : `× before +: ${b} × ${c} = ${b * c}, then + ${a} = ${ans}.` }), { code, output: ans });
        })] },

      // 8 · Change one thing.
      { name: 'Change one thing', learn: 'convert',
        items: [rng => ({
          prompt: 'This program doubles the number the user types. Change it so it <strong>triples</strong> the number instead. Run it to try, then ✓ Check.',
          input: { kind: 'code', key: 'cb3-triple', starter: 'n = int(input("Number? "))\nprint(n * 2)', model: 'n = int(input("Number? "))\nprint(n * 3)',
                   tests: [{ inputs: ['4'], expect: '12' }, { inputs: ['10'], expect: '30' }] },
          hints: ['Which number in the program does the doubling?', 'Change * 2 to * 3. The checker types in its own numbers.'],
          explain: 'Only the 2 needed to change:' + P('n = int(input("Number? "))\nprint(n * 3)')
        })] },

      // 9 · Fix it.
      { name: 'Fix it', learn: 'text',
        items: [rng => ({
          prompt: 'This program should print how old the user will be next year, but it stops with an error. Fix it, then ✓ Check.',
          input: { kind: 'code', key: 'cb3-fix', starter: 'age = input("How old are you? ")\nprint(age + 1)', model: 'age = int(input("How old are you? "))\nprint(age + 1)',
                   tests: [{ inputs: ['14'], expect: '15' }, { inputs: ['9'], expect: '10' }] },
          hints: ['Press ▶ Run, type an age, and read the error: a TypeError.', 'age is text. Wrap input() in int() so it becomes a number.'],
          explain: 'input() gives text, and + cannot add 1 to text. int() fixes it:' + P('age = int(input("How old are you? "))\nprint(age + 1)')
        })] },

      // 10 · Make it.
      { name: 'Make it: add two numbers', learn: 'convert',
        items: [rng => ({
          prompt: 'Write a program that asks for two whole numbers, one at a time, then prints their sum. Print only the sum: the checker types in its own numbers.',
          input: { kind: 'code', key: 'cb3-sum', starter: '# Ask for two numbers, then print their sum\n',
                   model: 'a = int(input("First number? "))\nb = int(input("Second number? "))\nprint(a + b)',
                   tests: [{ inputs: ['3', '4'], expect: '7' }, { inputs: ['10', '25'], expect: '35' }, { inputs: ['0', '0'], expect: '0' }] },
          hints: ['You need two input() lines, one for each number, each wrapped in int().', 'Store them in two variables, such as a and b, then print(a + b).'],
          explain: 'One way to do it:' + P('a = int(input("First number? "))\nb = int(input("Second number? "))\nprint(a + b)') +
                   'The questions inside input() are not checked, so they can say anything.'
        })] },

      // ── Challenge set: the same ideas, taken to a high standard.

      { challenge: 'only', name: 'Decimals from input', learn: 'convert',
        items: [Sci.gen(rng => {
          const h0 = rng.int(1, 9), k = rng.pick([2, 4]);
          const code = `x = float(input("Length? "))\nprint(x * ${k})`;
          const ans = pf((h0 + 0.5) * k);
          return py(out(rng, { prompt: `The user types <strong>${h0}.5</strong>. What does this print?` + P(code), answer: ans, width: 120,
            explain: 'float() turns the text into a decimal number, and a float times a whole number is still a float, so it keeps its decimal point.' }),
            { code, inputs: [`${h0}.5`], output: ans });
        })] },

      { challenge: 'only', name: 'Read the error', learn: 'convert',
        items: [
          ['n = int(input("Number? "))', 'ten', 'ValueError', 'int() can only convert text that looks like a whole number.'],
          ['n = int(input("Number? "))', '2.5', 'ValueError', 'int() cannot convert text with a decimal point. float() can.'],
          ['n = input("Number? ")\nprint(n + 2)', '4', 'TypeError', 'n is text, so + cannot add the number 2 to it.'],
          ['n = int(input("Number? ")\nprint(n)', '4', 'SyntaxError', 'The first line is missing a closing bracket: int( and input( both need closing.'],
          ['n = input("Number? ")\nprint(n * 2)', '4', 'No error', 'n is the text "4", and * repeats text: it prints 44.', '44'],
          ['n = float(input("Number? "))\nprint(n + 2)', '2.5', 'No error', 'float() makes 2.5 a number, so it prints 4.5.', '4.5']
        ].map(([code, typed, ans, why, output]) => rng => py(whichError(code, ans, why, {
          options: ['SyntaxError', 'TypeError', 'ValueError', 'No error'],
          prompt: `What happens when this runs and the user types <strong>${typed}</strong>?` + P(code) }),
          ans === 'No error' ? { code, inputs: [typed], output } : { code, inputs: [typed], error: ans })) },

      { challenge: 'only', name: 'Sharing out', learn: 'ops',
        items: [Sci.gen(rng => {
          const p = rng.int(3, 6), s = rng.int(2 * p + 1, 6 * p);
          const code = 'slices = int(input("Slices? "))\npeople = int(input("People? "))\nprint(slices // people, slices % people)';
          const ans = `${Math.floor(s / p)} ${s % p}`;
          return py(out(rng, { prompt: `The user types <strong>${s}</strong>, then <strong>${p}</strong>. What does this print?` + P(code), answer: ans, width: 120,
            explain: `// gives how many whole slices each person gets (${Math.floor(s / p)}); % gives how many are left over (${s % p}).` }),
            { code, inputs: [String(s), String(p)], output: ans });
        })] },

      { challenge: 'only', name: 'Order of operations', learn: 'order',
        items: [Sci.gen(rng => {
          const a = rng.int(10, 40), b = rng.int(2, 5), c = rng.int(2, 3), d = rng.int(3, 7);
          const forms = [
            [`print(${a} - ${b} * ${c} ** 2)`, a - b * c ** 2, `** first: ${c} ** 2 = ${c ** 2}; then × ${b} = ${b * c ** 2}; then ${a} − ${b * c ** 2} = ${a - b * c ** 2}.`],
            [`print((${a} - ${b}) * ${c})`, (a - b) * c, `Brackets first: ${a} − ${b} = ${a - b}; then × ${c} = ${(a - b) * c}.`],
            [`print(${a} * ${b} % ${d})`, (a * b) % d, `* and % have the same priority, so left to right: ${a} × ${b} = ${a * b}, then the remainder after dividing by ${d}: ${(a * b) % d}.`]
          ];
          const [code, v, why] = rng.pick(forms);
          return py(out(rng, { prompt: 'What does this print?' + P(code), answer: String(v), width: 100, explain: why }), { code, output: String(v) });
        })] },

      { challenge: 'only', name: 'Put it in order', learn: 'convert',
        items: [Sci.gen(rng => {
          const c = rng.pick([10, 20, 25, 30, 35]);
          const seq = ['c = float(input("Celsius? "))', 'f = c * 9 / 5', 'f = f + 32', 'print(c, "C is", f, "F")'];
          const ans = `${pf(c)} C is ${pf(c * 9 / 5 + 32)} F`;
          return py(Sci.order(rng, `Put these lines in order. When the user types <strong>${c}</strong>, the program should print:` + O(ans), seq.map(l => I(l)),
            'Each line needs what the line before it made: c must be asked for before f is worked out, and f is finished (+ 32) before it is printed.'),
            { code: seq.join('\n'), inputs: [String(c)], output: ans });
        })] },

      { challenge: 'only', name: 'Trace with input', learn: 'order',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 9);
          const lines = ['a = int(input("Number? "))', 'b = a * 3', 'a = b - a', 'print(a, b)'];
          const traced = ['a = int(input("Number? "))', 'print(a)', 'b = a * 3', 'print(b)', 'a = b - a', 'print(a)'].join('\n');
          return py({
            prompt: `The user types <strong>${n}</strong>. What is stored after each line?` + P(lines.join('\n')),
            input: { kind: 'fill', parts: [
              { text: 'After line 1, a =' }, { input: { answer: n, width: 60 } },
              { text: 'line 2, b =' }, { input: { answer: 3 * n, width: 60 } },
              { text: 'line 3, a =' }, { input: { answer: 2 * n, width: 60 } }] },
            explain: `a = ${n}; b = ${n} × 3 = ${3 * n}; a = ${3 * n} − ${n} = ${2 * n}. Line 3 uses the a from line 1, then replaces it.`
          }, { code: traced, inputs: [String(n)], output: [n, 3 * n, 2 * n].join('\n') });
        })] },

      { challenge: 'only', name: 'Make it: hours and minutes', learn: 'ops',
        items: [rng => ({
          prompt: 'Write a program that asks for a number of minutes and prints it as hours and minutes, exactly like this for 135:' + O('2 h 15 min'),
          input: { kind: 'code', key: 'cb3-hours', starter: '# Ask for minutes, then print hours and minutes\n',
                   model: 'total = int(input("Minutes? "))\nprint(total // 60, "h", total % 60, "min")',
                   tests: [{ inputs: ['135'], expect: '2 h 15 min' }, { inputs: ['60'], expect: '1 h 0 min' }, { inputs: ['59'], expect: '0 h 59 min' }] },
          hints: ['// 60 gives the whole hours.', '% 60 gives the minutes left over. A comma between the parts puts the spaces in.'],
          explain: 'One way to do it:' + P('total = int(input("Minutes? "))\nprint(total // 60, "h", total % 60, "min")')
        })] },

      { challenge: 'only', name: 'Make it: average', learn: 'order',
        items: [rng => ({
          prompt: 'Write a program that asks for three whole numbers and prints their average, exactly like this for 3, 4 and 5:' + O('Average: 4.0'),
          input: { kind: 'code', key: 'cb3-average', starter: '# Ask for three numbers, then print their average\n',
                   model: 'a = int(input("First? "))\nb = int(input("Second? "))\nc = int(input("Third? "))\nprint("Average:", (a + b + c) / 3)',
                   tests: [{ inputs: ['3', '4', '5'], expect: 'Average: 4.0' }, { inputs: ['10', '20', '30'], expect: 'Average: 20.0' }, { inputs: ['1', '2', '6'], expect: 'Average: 3.0' }] },
          hints: ['Three input() lines, each with int().', 'Add them in brackets before dividing: (a + b + c) / 3. Without the brackets, only c is divided.'],
          explain: 'One way to do it:' + P('a = int(input("First? "))\nb = int(input("Second? "))\nc = int(input("Third? "))\nprint("Average:", (a + b + c) / 3)') +
                   'The brackets matter: a + b + c / 3 divides only c.'
        })] },

      { challenge: 'only', name: 'Extension: two decimal places', learn: 'format',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 6), p = rng.pick([1.5, 2.25, 2.5, 3.75, 0.5, 4.25]);
          const code = `cost = ${n} * ${p}\nprint(f"Total: \${cost:.2f}")`;
          const ans = `Total: $${(n * p).toFixed(2)}`;
          return py(out(rng, { tag: EXT, prompt: 'What does this print?' + P(code), answer: ans, width: 200,
            explain: `cost is ${n} × ${p} = ${n * p}. :.2f shows it with exactly two decimal places, and the $ is printed as it is.` }), { code, output: ans });
        })] }
    ]
  });


  // ═══ C4 Decisions ═══════════════════════════════════════════════════════════

  Sci.topic({
    id: 'cb4', unit: 'basics', untimed: true,
    title: 'Decisions',
    blurb: 'Comparisons that are True or False, and if, elif and else to choose what a program does.',
    hint: 'A comparison (==, !=, <, >, <=, >=) gives True or False. if runs its indented lines only when its test is True; else runs when it is ' +
          'False; elif adds more tests, and the first True one wins. The if line ends in a colon, and the lines inside are indented by four spaces.',

    learn: [
      { id: 'compare', title: 'Comparisons',
        text: Sci.table(['Code', 'Asks'], [[I('x == 5'), 'is x equal to 5?'], [I('x != 5'), 'is x not equal to 5?'], [I('x < 5') + ' ' + I('x > 5'), 'less than, greater than'],
                [I('x <= 5') + ' ' + I('x >= 5'), 'or equal to']]) + '<p>Each one gives <code>True</code> or <code>False</code>. One = stores; two == asks.</p>' },
      { id: 'if', title: 'if',
        text: P('age = 14\nif age >= 13:\n    print("Teenager")\nprint("Done")') +
              '<p>The indented line runs only when the test is True. <code>Done</code> is not indented, so it always runs.</p>' },
      { id: 'else', title: 'else',
        text: P('if score >= 50:\n    print("Pass")\nelse:\n    print("Try again")') + '<p>Exactly one of the two runs.</p>' },
      { id: 'elif', title: 'elif',
        text: P('if score >= 80:\n    print("Excellence")\nelif score >= 65:\n    print("Merit")\nelse:\n    print("Keep going")') +
              '<p>Tests are tried from the top, and the <strong>first</strong> True one wins: the rest are skipped.</p>' },
      { id: 'logic', title: 'and, or, not',
        text: Sci.table(['Code', 'True when'], [[I('x > 3 and x < 10'), 'both are true'], [I('x < 3 or x > 10'), 'at least one is true'], [I('not x == 5'), 'x == 5 is false']]) },
      { id: 'indent', title: 'The colon and the indent', wide: true,
        text: '<p>An <code>if</code>, <code>elif</code> or <code>else</code> line ends in a <strong>colon</strong>. The lines that belong to it are <strong>indented</strong>: four spaces (the editor adds them after a colon).</p>' +
              '<p>Forget the colon or the indent and Python stops with a <strong>SyntaxError</strong> (real Python may call a missing indent an <strong>IndentationError</strong>).</p>' }
    ],

    examples: [
      {
        title: 'Example 1: if and else',
        steps: [P('temp = 28\nif temp > 25:\n    print("Hot day")\nelse:\n    print("Not so hot")'),
                'The test <code>temp > 25</code> is 28 > 25: True.',
                'So the first indented line runs, and the else part is skipped. It prints <code>Hot day</code>.']
      },
      {
        title: 'Example 2: the first True test wins',
        steps: [P('score = 85\nif score >= 50:\n    print("Achieved")\nelif score >= 80:\n    print("Excellence")'),
                '85 >= 50 is True, so it prints <code>Achieved</code> and skips the rest.',
                'Put the hardest test first: <code>score >= 80</code> before <code>score >= 50</code>.']
      }
    ],

    slots: [
      // ── The walk-through.

      // 1 · True or False.
      { name: 'True or False?', learn: 'compare',
        items: [Sci.gen(rng => {
          const a = rng.int(1, 20), b = rng.intExcept(1, 20, [a]);
          const code = `print(${a} > ${b})`;
          const ans = a > b ? 'True' : 'False';
          return py(out(rng, { prompt: 'A comparison gives True or False. Run it. What does it print?' + Py.tryIt(code), answer: ans, width: 100,
            hints: ['Run it first.', `${a} > ${b} asks: is ${a} greater than ${b}?`],
            explain: `${a} is ${a > b ? '' : 'not '}greater than ${b}, so it prints ${ans}. True and False have capital letters.` }), { code, output: ans });
        })] },

      // 2 · == asks.
      { name: 'Is it equal?', learn: 'compare',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), same = rng.chance(), b = same ? a : rng.intExcept(2, 9, [a]);
          const code = `x = ${a}\nprint(x == ${b})`;
          const ans = same ? 'True' : 'False';
          return py(out(rng, { prompt: 'One = stores a value; two == ask whether two things are equal. Run it. What does it print?' + Py.tryIt(code), answer: ans, width: 100,
            hints: ['Run it first.', `x holds ${a}. x == ${b} asks: is ${a} equal to ${b}?`],
            explain: `x holds ${a}, and ${a} ${same ? 'is' : 'is not'} equal to ${b}, so it prints ${ans}.` }), { code, output: ans });
        })] },

      // 3 · Predict comparisons.
      { name: 'Predict: comparisons', learn: 'compare',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 9), b = rng.pick([a, a + 1, a - 1]);
          const [op, test, words] = rng.pick([['<=', a <= b, 'less than or equal to'], ['>=', a >= b, 'greater than or equal to'], ['!=', a !== b, 'not equal to'], ['<', a < b, 'less than']]);
          const code = `print(${a} ${op} ${b})`;
          const ans = test ? 'True' : 'False';
          return py(out(rng, { prompt: 'What will this print?' + P(code), answer: ans, width: 100,
            hints: [`${op} means ${words}.`, `Is ${a} ${words} ${b}?`],
            explain: `${a} ${op} ${b} asks whether ${a} is ${words} ${b}: ${ans}.` }), { code, output: ans });
        })] },

      // 4 · A first if.
      { name: 'Your first if', learn: 'if',
        items: [Sci.gen(rng => {
          const n = rng.int(13, 17);
          const code = `age = ${n}\nif age >= 13:\n    print("Teenager")\nprint("Done")`;
          return py(C(rng, { prompt: 'Run this program. Which shows what it printed?' + Py.tryIt(code), right: O('Teenager\nDone'),
            wrong: [O('Done'), O('Teenager'), O('Done\nTeenager')],
            hints: ['Press ▶ Run and compare the dark box with the answers.', `${n} >= 13 is True, so the indented line runs. Done is not indented, so it always runs.`],
            explain: `The test ${n} >= 13 is True, so the indented line prints Teenager. Then Done, which is not indented, always prints.` }),
            { code, output: 'Teenager\nDone' });
        })] },

      // 5 · When the test is False.
      { name: 'When the test is False', learn: 'if',
        items: [Sci.gen(rng => {
          const n = rng.int(9, 12);
          const code = `age = ${n}\nif age >= 13:\n    print("Teenager")\nprint("Done")`;
          return py(C(rng, { prompt: 'Same program, a different age. What will it print?' + P(code), right: O('Done'),
            wrong: [O('Teenager\nDone'), O('Teenager'), 'Nothing at all'],
            hints: [`Is ${n} >= 13?`, 'When the test is False, the indented line is skipped. The last line is not indented, so it still runs.'],
            explain: `${n} >= 13 is False, so the indented line is skipped. Done is not part of the if, so it prints.` }),
            { code, output: 'Done' });
        })] },

      // 6 · if and else.
      { name: 'if and else', learn: 'else',
        items: [Sci.gen(rng => {
          const sc = rng.pick([rng.int(20, 49), rng.int(50, 95)]);
          const code = `score = ${sc}\nif score >= 50:\n    print("Pass")\nelse:\n    print("Try again")`;
          const ans = sc >= 50 ? 'Pass' : 'Try again';
          return py(out(rng, { prompt: 'Run it. What does it print?' + Py.tryIt(code), answer: ans,
            hints: ['Run it first.', `Is ${sc} >= 50? If yes, the first part runs; if not, the else part does.`],
            explain: `${sc} >= 50 is ${sc >= 50}, so ${sc >= 50 ? 'the if part' : 'the else part'} runs: ${ans}. Exactly one of the two runs.` }), { code, output: ans });
        })] },

      // 7 · Change the condition.
      { name: 'Change the test', learn: 'else',
        items: [rng => {
          const starter = 'score = 55\nif score >= 50:\n    print("Pass")\nelse:\n    print("Try again")';
          const model = starter.replace('>= 50', '>= 60');
          return {
            prompt: 'The pass mark has gone up from 50 to <strong>60</strong>. Change the program so 60 or more passes. The checker will try other scores. Run it to try, then ✓ Check.',
            input: { kind: 'code', key: 'cb4-mark', starter, model,
                     tests: [{ set: { score: '55' }, expect: 'Try again' }, { set: { score: '60' }, expect: 'Pass' }, { set: { score: '75' }, expect: 'Pass' }, { set: { score: '40' }, expect: 'Try again' }] },
            hints: ['Which number is the pass mark?', 'Change 50 to 60 in the if line. Keep the >= so that exactly 60 passes.'],
            explain: 'Only the test needed to change:' + P(model)
          };
        }] },

      // 8 · The colon and the indent.
      { name: 'Colon and indent', learn: 'indent',
        items: [
          ['age = 15\nif age > 12\n    print("Teenager")', 'The if line is missing its colon at the end.'],
          ['age = 15\nif age > 12:\nprint("Teenager")', 'The line after the if is not indented, so Python cannot tell it belongs to the if.']
        ].map(([code, why]) => rng => py(whichError(code, 'SyntaxError', why + (code.includes(':\nprint') ? ' Real Python calls this an IndentationError, which is a kind of SyntaxError.' : ''), {
          options: ['SyntaxError', 'NameError', 'TypeError'],
          prompt: 'This program has a mistake. Run it. What is the error called?' + Py.tryIt(code),
          hints: ['Press ▶ Run and read the first word of the error.', 'Look at the end of the if line, and at the start of the line after it.'] }),
          { code, error: 'SyntaxError' })) },

      // 9 · Fix it.
      { name: 'Fix it', learn: 'indent',
        items: [
          ['age = 15\nif age > 12\n    print("Teenager")', 'Add a colon at the end of the if line.'],
          ['age = 15\nif age > 12:\nprint("Teenager")', 'Indent the print line by four spaces, so it belongs to the if.']
        ].map(([starter, why]) => rng => ({
          prompt: 'This program should print <code>Teenager</code> when age is more than 12, and nothing otherwise. It has a mistake. Fix it, then ✓ Check.',
          input: { kind: 'code', key: 'cb4-fix', starter, model: 'age = 15\nif age > 12:\n    print("Teenager")',
                   tests: [{ set: { age: '15' }, expect: 'Teenager' }, { set: { age: '10' }, expect: '' }] },
          hints: ['Press ▶ Run to see the error and its line.', why],
          explain: why + P('age = 15\nif age > 12:\n    print("Teenager")')
        })) },

      // 10 · Make it.
      { name: 'Make it: odd or even', learn: 'else',
        items: [rng => ({
          prompt: 'Write a program that asks for a whole number, then prints <code>Even</code> if it is even, or <code>Odd</code> if it is not.',
          input: { kind: 'code', key: 'cb4-even', starter: '# Ask for a number, then print Even or Odd\n',
                   model: 'n = int(input("Number? "))\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
                   tests: [{ inputs: ['4'], expect: 'Even' }, { inputs: ['7'], expect: 'Odd' }, { inputs: ['0'], expect: 'Even' }, { inputs: ['13'], expect: 'Odd' }] },
          hints: ['A number is even when dividing by 2 leaves no remainder: n % 2 == 0.', 'Use if … else, with print("Even") under the if and print("Odd") under the else.'],
          explain: 'One way to do it:' + P('n = int(input("Number? "))\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")')
        })] },

      // ── Challenge set: the same ideas, taken to a high standard.

      { challenge: 'only', name: 'elif', learn: 'elif',
        items: [Sci.gen(rng => {
          const sc = rng.pick([rng.int(30, 49), rng.int(50, 64), rng.int(65, 79), rng.int(80, 100)]);
          const code = `score = ${sc}\nif score >= 80:\n    print("Excellence")\nelif score >= 65:\n    print("Merit")\nelif score >= 50:\n    print("Achieved")\nelse:\n    print("Not achieved")`;
          const ans = sc >= 80 ? 'Excellence' : sc >= 65 ? 'Merit' : sc >= 50 ? 'Achieved' : 'Not achieved';
          return py(out(rng, { prompt: 'What does this print?' + P(code), answer: ans, width: 160,
            explain: 'The tests are tried from the top, and the first True one wins.' }), { code, output: ans });
        })] },

      { challenge: 'only', name: 'and, or, not', learn: 'logic',
        items: [Sci.gen(rng => {
          const x = rng.int(1, 15);
          const T = b => (b ? 'True' : 'False');
          const [expr, v, why] = rng.pick([
            [`x > 3 and x < 10`, x > 3 && x < 10, `x is ${x}: x > 3 is ${T(x > 3)} and x < 10 is ${T(x < 10)}. and needs both to be True.`],
            [`x < 5 or x > 12`, x < 5 || x > 12, `x is ${x}: x < 5 is ${T(x < 5)} and x > 12 is ${T(x > 12)}. or needs at least one to be True.`],
            [`not x == ${x}`, false, `x == ${x} is True, and not turns it into False.`],
            [`x % 2 == 0 and x > 6`, x % 2 === 0 && x > 6, `x is ${x}: x % 2 == 0 (even) is ${T(x % 2 === 0)} and x > 6 is ${T(x > 6)}. and needs both to be True.`],
            [`x != 7 or x == 7`, true, `Whatever x is, one of x != 7 and x == 7 is True, so or gives True.`]]);
          const code = `x = ${x}\nprint(${expr})`;
          const ans = v ? 'True' : 'False';
          return py(out(rng, { prompt: 'What does this print?' + P(code), answer: ans, width: 100,
            explain: why }), { code, output: ans });
        })] },

      { challenge: 'only', name: 'Order matters', learn: 'elif',
        items: [Sci.gen(rng => {
          const sc = rng.int(82, 99);
          const code = `score = ${sc}\nif score >= 50:\n    print("Achieved")\nelif score >= 65:\n    print("Merit")\nelif score >= 80:\n    print("Excellence")`;
          return py(C(rng, { prompt: 'This program has its tests in a risky order. What does it print?' + P(code), right: 'Achieved', wrong: ['Excellence', 'Merit', 'Achieved, Merit and Excellence'], wide: false,
            explain: `${sc} >= 50 is already True, so Achieved prints and the other tests are never tried. Put the hardest test first.` }), { code, output: 'Achieved' });
        })] },

      { challenge: 'only', name: 'Read the error', learn: 'indent',
        items: [
          ['x = 5\nif x = 5:\n    print("five")', 'SyntaxError', 'One = stores a value; a test needs two: ==.'],
          ['x = 5\nif x > 3\n    print("big")', 'SyntaxError', 'The if line is missing its colon.'],
          ['x = 5\nIf x > 3:\n    print("big")', 'SyntaxError', 'If with a capital I is not a Python word, so Python cannot read the line.'],
          ['x = 5\nif x > "3":\n    print("big")', 'TypeError', 'x is a number and "3" is text: they cannot be compared with >.'],
          ['if score > 50:\n    print("Pass")', 'NameError', 'score was never given a value.'],
          ['x = 5\nif x == 5:\n    print("five")', 'No error', 'This one is fine: it prints five.', 'five']
        ].map(([code, ans, why, output]) => rng => py(whichError(code, ans, why), ans === 'No error' ? { code, output } : { code, error: ans })) },

      { challenge: 'only', name: 'Put it in order', learn: 'elif',
        items: [Sci.gen(rng => {
          const t = rng.pick([12, 18, 22, 28, 31]);
          const seq = ['if t > 25:', '    print("Hot")', 'elif t > 15:', '    print("Warm")', 'else:', '    print("Cold")'];
          const ans = t > 25 ? 'Hot' : t > 15 ? 'Warm' : 'Cold';
          return py(Sci.order(rng, `The program starts with ${I('t = ' + t)}. Put these lines in order so it prints Hot above 25, Warm above 15, and Cold otherwise.`,
            seq.map(l => I(l)), 'if comes first and else last; each print goes straight under the test it belongs to, indented.'),
            { code: `t = ${t}\n` + seq.join('\n'), output: ans });
        })] },

      { challenge: 'only', name: 'True or False?', learn: 'logic',
        items: [rng => {
          const bank = [['x > 5 and x < 10', 1], ['x < 5 or x > 10', 0], ['not x == 7', 0], ['x % 2 == 1', 1], ['x != 7', 0], ['x >= 7', 1],
                        ['5 < x < 7', 0], ['x == 7 or x == 8', 1]];
          const q = Sci.sort(rng, { prompt: `With ${I('x = 7')}, is each of these True or False?`, bins: ['False', 'True'],
            items: bank.map(([e, b]) => ({ text: I(e), bin: b })), pick: 6,
            explain: 'and needs both sides True; or needs one; not flips the answer; 5 < x < 7 means x is between 5 and 7, not counting either.' });
          return py(q, bank.map(([e, b]) => ({ code: `x = 7\nprint(${e})`, output: b ? 'True' : 'False' })));
        }] },

      { challenge: 'only', name: 'Make it: ticket price', learn: 'elif',
        items: [rng => ({
          prompt: 'Movie tickets cost $5 for under 13, $7 for 65 and over, and $12 for everyone else. Write a program that asks for an age and prints the price, like this for 30:' + O('Price: $12'),
          input: { kind: 'code', key: 'cb4-ticket', starter: '# Ask for an age, then print the price\n',
                   model: 'age = int(input("Age? "))\nif age < 13:\n    print("Price: $5")\nelif age >= 65:\n    print("Price: $7")\nelse:\n    print("Price: $12")',
                   tests: [['8', '5'], ['12', '5'], ['13', '12'], ['64', '12'], ['65', '7'], ['90', '7']].map(([a, p]) => ({ inputs: [a], expect: `Price: $${p}` })) },
          hints: ['Three possible prices means if, elif and else.', 'Check the edges: is 13 under 13? Is 65 "65 and over"? The checker tries both.'],
          explain: 'One way to do it:' + P('age = int(input("Age? "))\nif age < 13:\n    print("Price: $5")\nelif age >= 65:\n    print("Price: $7")\nelse:\n    print("Price: $12")') +
                   'The checker tries the ages either side of each boundary, where most mistakes hide.'
        })] },

      { challenge: 'only', name: 'Make it: password', learn: 'else',
        items: [rng => ({
          prompt: 'Write a program that asks for a password. If it is exactly <code>kiwi123</code>, print <code>Welcome</code>; otherwise print <code>Wrong password</code>.',
          input: { kind: 'code', key: 'cb4-password', starter: '# Ask for a password, then check it\n',
                   model: 'pw = input("Password? ")\nif pw == "kiwi123":\n    print("Welcome")\nelse:\n    print("Wrong password")',
                   tests: [['kiwi123', 'Welcome'], ['Kiwi123', 'Wrong password'], ['kiwi', 'Wrong password'], ['', 'Wrong password']].map(([p, e]) => ({ inputs: [p], expect: e })) },
          hints: ['Do not use int() here: a password is text.', 'Compare with == and the password in quote marks: if pw == "kiwi123":'],
          explain: 'One way to do it:' + P('pw = input("Password? ")\nif pw == "kiwi123":\n    print("Welcome")\nelse:\n    print("Wrong password")') +
                   'Text comparisons are exact: Kiwi123 with a capital K does not match.'
        })] },

      { challenge: 'only', name: 'Extension: in', learn: 'logic',
        items: [Sci.gen(rng => {
          const w = rng.pick(['kiwi', 'python', 'rugby', 'planet']), c = rng.pick(['i', 'y', 'an', 'ug', 'z', 'k']);
          const code = `print("${c}" in "${w}")`;
          const ans = w.includes(c) ? 'True' : 'False';
          return py(out(rng, { tag: EXT, prompt: 'What does this print?' + P(code), answer: ans, width: 100,
            explain: `in asks whether the first piece of text appears anywhere inside the second: "${c}" ${w.includes(c) ? 'is' : 'is not'} in "${w}".` }), { code, output: ans });
        })] }
    ]
  });
})();
