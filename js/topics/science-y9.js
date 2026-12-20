'use strict';
// ── Revision · Year 9 science ───────────────────────────────────────────────
// Phase 4 (Years 9–10) of the Science Years 0–10 learning area, August 2026.
// Each exercise follows one Year 9 knowledge heading and draws its practice
// questions from the matching practices column. As in Years 7 and 8, the
// questions stay inside what the knowledge statements say: no V = IR, since
// the curriculum does not ask for it at this level.
//
// Each exercise has a normal set and a Challenge set (?set=challenge).
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const m = Fmt.tex;
  const C = Sci.choice;
  const EXT = 'Extension';
  const num = x => String(+(+x).toFixed(2));

  // ═══ 9.1 Atoms and the periodic table ═════════════════════════════════════
  // Knowledge: The periodic table; Atomic theory (Matter, Year 9, p. 24).
  // Practices: predict properties from position and check against data;
  // pattern seeking between atomic structure and position; standard symbols
  // for atomic structure; strengths and limitations of models; how atomic
  // theory developed; elements in short supply.

  /** The first 20 elements: atomic number, symbol, name, mass number of the commonest atom. */
  const ELEMENTS = [
    [1, 'H', 'hydrogen', 1], [2, 'He', 'helium', 4], [3, 'Li', 'lithium', 7], [4, 'Be', 'beryllium', 9],
    [5, 'B', 'boron', 11], [6, 'C', 'carbon', 12], [7, 'N', 'nitrogen', 14], [8, 'O', 'oxygen', 16],
    [9, 'F', 'fluorine', 19], [10, 'Ne', 'neon', 20], [11, 'Na', 'sodium', 23], [12, 'Mg', 'magnesium', 24],
    [13, 'Al', 'aluminium', 27], [14, 'Si', 'silicon', 28], [15, 'P', 'phosphorus', 31], [16, 'S', 'sulfur', 32],
    [17, 'Cl', 'chlorine', 35], [18, 'Ar', 'argon', 40], [19, 'K', 'potassium', 39], [20, 'Ca', 'calcium', 40]
  ].map(([z, sym, name, A]) => {
    const { g, p } = SciDia.place(z);
    const shells = SciDia.shellsOf(z);
    return { z, sym, name, A, n: A - z, g, p, shells, valence: shells[shells.length - 1] };
  });
  const el = z => ELEMENTS[z - 1];
  const Name = e => e.name[0].toUpperCase() + e.name.slice(1);
  const arr = e => e.shells.join(', ');
  /** Every reasonable way of typing an arrangement: 2,8,1 · 2, 8, 1 · 2 8 1 · 2.8.1 */
  const arrAnswers = e => [',', ', ', ' ', '.', '-', ' , '].map(sep => e.shells.join(sep));
  const nuclide = e => m(`{}^{${e.A}}_{${e.z}}\\text{${e.sym}}`);
  const FAMILY = { 1: 'alkali metals', 2: 'alkaline earth metals', 17: 'halogens', 18: 'noble gases' };
  const METAL = new Set([3, 4, 11, 12, 13, 19, 20]);

  Sci.topic({
    id: 's9e1', unit: 'atoms-reactions',
    title: 'Atoms and the Periodic Table',
    blurb: 'What atoms are made of, how their electrons are arranged, and how the periodic table organises the elements.',
    hint: 'The atomic number is the number of protons, and in a neutral atom the number of electrons too. The mass number is protons plus ' +
          'neutrons, so neutrons = mass number − atomic number. Electrons fill shells of 2, then 8, then 8. The number of shells is the period; ' +
          'the outer (valence) electrons match the group (groups 1 and 2, or the group minus 10 for groups 13 to 18).',

    learn: [
      { id: 'atom', title: 'Atoms and elements',
        text: '<p>An <strong>atom</strong> is the smallest unit of matter that keeps the chemical properties of an element.</p>' +
              '<p>An <strong>element</strong> is a substance made of one type of atom, with a name and a symbol: argon, Ar. ' +
              'There are 118 known elements; 94 occur naturally.</p>' },
      { id: 'particles', title: 'Inside an atom',
        text: Sci.table(['Particle', 'Charge', 'Where', 'Mass'], [['proton', '+ (positive)', 'nucleus', 'about 1'], ['neutron', '0 (none)', 'nucleus', 'about 1'],
                ['electron', '− (negative)', 'shells around the nucleus', 'almost none']]) +
              '<p>Nearly all the mass is in the tiny nucleus.</p>' },
      { id: 'numbers', title: 'Atomic number and mass number',
        text: '<p><strong>Atomic number</strong> = protons. It identifies the element. In a neutral atom, electrons = protons.</p>' +
              '<p><strong>Mass number</strong> = protons + neutrons.</p>' +
              '<p style="text-align:center">' + m('{}^{23}_{11}\\text{Na}') + '&emsp;23 is the mass number, 11 the atomic number: 11 protons, 11 electrons, 23 − 11 = 12 neutrons.</p>' },
      { id: 'bohr', title: 'The Bohr model', diagram: { w: 150, h: 150, caption: 'Sodium: 11p and 12n in the nucleus; electrons 2, 8, 1.' },
        draw(d) { SciDia.bohr(d, { p: 11, n: 12 }); },
        text: '<p>Electrons sit in <strong>shells</strong> (energy levels) around the nucleus. For the first 20 elements they fill <strong>2</strong>, then <strong>8</strong>, then <strong>8</strong>, then the rest.</p>' +
              '<p>Sodium has 11 electrons: <strong>2, 8, 1</strong>. The outermost shell is the <strong>valence shell</strong>.</p>' },
      { id: 'table', title: 'Groups and periods', wide: true, diagram: { w: 330, h: 112, caption: 'Metals are shaded: left and centre. Non-metals are on the right.' },
        draw(d) { SciDia.periodic(d, { groups: true, periods: true, shade: true }); },
        text: '<p>Elements are in order of atomic number. Columns are <strong>groups</strong> (1 to 18); rows are <strong>periods</strong>. ' +
              'Metals, which generally conduct thermal energy and electric charge, are on the left and in the centre; non-metals, which generally do not, are on the right.</p>' },
      { id: 'families', title: 'Families of elements',
        text: '<p>Elements in the same group have similar properties.</p>' +
              Sci.table(['Group', 'Family', 'For example'], [['1', 'alkali metals', 'lithium, sodium, potassium'], ['2', 'alkaline earth metals', 'magnesium, calcium'],
                ['17', 'halogens', 'fluorine, chlorine'], ['18', 'noble gases', 'helium, neon, argon']]) },
      { id: 'pattern', title: 'Structure and position',
        text: '<ul><li>The <strong>period</strong> is the number of shells: sodium (2, 8, 1) has 3 shells, period 3.</li>' +
              '<li>The <strong>valence electrons</strong> match the group: 1 for group 1, 2 for group 2, then 3 to 8 for groups 13 to 18.</li>' +
              '<li>Valence electrons take part in bonding: atoms react by transferring or sharing electrons to get a full outer shell.</li></ul>' },
      { id: 'history', title: 'How the ideas developed',
        text: '<ul><li><strong>Dmitri Mendeleev</strong> (late 1800s) organised the table and left gaps, predicting elements not yet discovered.</li>' +
              '<li><strong>Ernest Rutherford</strong>, from Aotearoa New Zealand, found most of an atom’s mass is in a small, positive core: the nucleus.</li>' +
              '<li><strong>Niels Bohr</strong> placed the electrons in shells around it.</li></ul>' +
              '<p>Atomic theory was built by many scientists, refined as evidence grew and agreed by consensus.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: the particles in an atom',
        steps: [
          'Aluminium is ' + m('{}^{27}_{13}\\text{Al}') + '. The bottom number, 13, is the atomic number; the top, 27, is the mass number.',
          'Protons = atomic number = 13. A neutral atom has as many electrons: 13.',
          'Neutrons = mass number − atomic number = 27 − 13 = 14.'
        ],
        result: '13 protons, 14 neutrons, 13 electrons'
      },
      {
        title: 'Example 2: from electrons to the periodic table',
        diagram: { w: 160, h: 160 }, draw(d) { SciDia.bohr(d, { p: 13, n: 14 }); },
        steps: [
          'Aluminium’s 13 electrons fill the shells in turn: 2 in the first, 8 in the second, 3 left for the third. Its arrangement is 2, 8, 3.',
          'Three shells: aluminium is in period 3.',
          'Three valence electrons: group 13 (groups 13 to 18 have 3 to 8).'
        ],
        result: 'Arrangement 2, 8, 3: period 3, group 13'
      }
    ],

    slots: [
      // 1 · The parts of an atom, labelled on a diagram.
      { name: 'Label the atom', learn: 'particles',
        items: [Sci.gen(rng => {
          const e = el(rng.pick([2, 3, 4]));
          const markers = rng.sample(['proton', 'neutron', 'electron', 'shell', 'nucleus'], 4);
          return Sci.label(rng, {
            prompt: `An atom of ${e.name}, drawn much bigger than it is. Name each numbered part.`,
            diagram: { w: 300, h: 214 }, draw: d => SciDia.atomParts(d, e.z, e.n, markers),
            markers, options: ['proton', 'neutron', 'electron', 'shell', 'nucleus'],
            explain: 'Protons (+) and neutrons sit together in the nucleus at the centre. Electrons are in shells around it.'
          });
        })] },

      // 2 · Charges, places and definitions.
      { name: 'Particles and charges', learn: 'particles',
        items: [
          rng => C(rng, { prompt: 'Which particle has a <strong>positive</strong> charge?', right: 'proton', wrong: ['neutron', 'electron', 'the whole atom'], wide: false,
                          explain: 'Protons are positive, electrons negative, and neutrons have no charge. A whole neutral atom has no overall charge.' }),
          rng => C(rng, { prompt: 'Which particle has <strong>no</strong> charge?', right: 'neutron', wrong: ['proton', 'electron', 'nucleus'], wide: false,
                          explain: 'Neutrons are neutral. The nucleus as a whole is positive, because of its protons.' }),
          rng => C(rng, { prompt: 'Where are the electrons in an atom?', right: 'In shells around the nucleus',
                          wrong: ['Inside the nucleus, with the protons', 'Stuck to the outside of each proton', 'Spread evenly through the nucleus'],
                          explain: 'The nucleus holds the protons and neutrons; the electrons are in shells (energy levels) around it.' }),
          rng => C(rng, { prompt: 'Which particles make up almost all the mass of an atom?', right: 'Protons and neutrons', wrong: ['Electrons', 'Protons and electrons', 'Neutrons and electrons'],
                          explain: 'Protons and neutrons have about the same mass; an electron’s mass is tiny by comparison.' }),
          rng => C(rng, { learn: 'atom', prompt: 'What is an element?', right: 'A substance made of only one type of atom',
                          wrong: ['Two or more different atoms bonded together', 'Any pure substance, such as water or salt', 'A substance that conducts electricity'],
                          explain: 'An element is made of one type of atom, with its own name and symbol. Water is pure, but it is a compound: two kinds of atom joined together.' }),
          rng => C(rng, { learn: 'atom', prompt: 'What is an atom?', right: 'The smallest piece of an element that still has its properties',
                          wrong: ['A negatively charged particle that moves around a nucleus', 'A small group of different elements joined in a fixed ratio', 'The positive centre of an element, holding nearly all its mass'],
                          explain: 'Break an element down to a single atom and it still behaves chemically like that element. The other options describe an electron, a compound and a nucleus.' })
        ] },

      // 3 · Atomic number gives protons and electrons.
      { name: 'Atomic number', learn: 'numbers',
        items: [Sci.gen((rng, diff) => {
          const e = el(rng.int(1, diff === 'core' ? 12 : 20));
          const k = rng.int(0, 2);
          if (k === 0) return { prompt: `${Name(e)} has atomic number ${e.z}. How many protons are in a ${e.name} atom?`,
            input: { kind: 'number', answer: e.z, width: 70 }, explain: `The atomic number is the number of protons: ${e.z}.` };
          if (k === 1) return { prompt: `${Name(e)} has atomic number ${e.z}. How many electrons does a neutral ${e.name} atom have?`,
            input: { kind: 'number', answer: e.z, width: 70 }, explain: `A neutral atom has as many electrons as protons, and the atomic number is the number of protons: ${e.z}.` };
          return { prompt: `An atom has ${e.z} proton${e.z > 1 ? 's' : ''}. What is its atomic number?`,
            input: { kind: 'number', answer: e.z, width: 70 }, explain: `The atomic number is the number of protons, ${e.z}: the element is ${e.name}.` };
        })] },

      // 4 · Mass number and neutrons, in words and in symbols.
      { name: 'Mass number and neutrons', learn: 'numbers',
        items: [Sci.gen((rng, diff) => {
          const e = el(rng.int(diff === 'core' ? 2 : 3, 20));
          const k = rng.int(0, diff === 'core' ? 2 : 3);
          if (k === 0) return { prompt: `${Name(e)} has atomic number ${e.z} and mass number ${e.A}. How many neutrons are in its nucleus?`,
            input: { kind: 'number', answer: e.n, width: 70 }, explain: `Neutrons = mass number − atomic number = ${e.A} − ${e.z} = ${e.n}.` };
          if (k === 1) return { prompt: `An atom has ${e.z} protons and ${e.n} neutrons. What is its mass number?`,
            input: { kind: 'number', answer: e.A, width: 70 }, explain: `Mass number = protons + neutrons = ${e.z} + ${e.n} = ${e.A}.` };
          if (k === 3) return { prompt: `An atom has mass number ${e.A} and ${e.n} neutrons in its nucleus. What is its atomic number?`,
            input: { kind: 'number', answer: e.z, width: 70 },
            explain: `The mass number counts protons and neutrons, so protons = ${e.A} − ${e.n} = ${e.z}. The atomic number is the number of protons: ${e.z} (${e.name}).` };
          return { prompt: `How many neutrons are in the atom ${nuclide(e)}?`,
            input: { kind: 'number', answer: e.n, width: 70 },
            explain: `The top number is the mass number (${e.A}), the bottom the atomic number (${e.z}): ${e.A} − ${e.z} = ${e.n} neutrons.` };
        })] },

      // 5 · Electron arrangement.
      { name: 'Electron arrangement', learn: 'bohr',
        items: [Sci.gen((rng, diff) => {
          const e = el(rng.int(3, diff === 'core' ? 12 : diff === 'hard' ? 18 : 20));
          return Sci.word(rng, {
            prompt: `${Name(e)} has atomic number ${e.z}. Write its electron arrangement, with commas: for example <strong>2, 8, 1</strong>.`,
            answer: arrAnswers(e), placeholder: 'type the arrangement', width: 190,
            hints: ['How many electrons? The same as the atomic number.', 'Fill the first shell with 2, the next with up to 8, then the next with up to 8.'],
            explain: `${e.z} electrons: ${e.shells.map((k, i) => `${k} in shell ${i + 1}`).join(', ')}. The arrangement is ${arr(e)}.`
          });
        })] },

      // 6 · Reading a Bohr diagram.
      { name: 'Read a Bohr diagram', learn: 'bohr',
        items: [Sci.gen(rng => {
          const e = el(rng.int(3, 20));
          const k = rng.int(0, 3);
          const ask = ['What is the atomic number of this atom?', 'What is the mass number of this atom?',
                       'How many valence (outer-shell) electrons does this atom have?', 'Which period of the periodic table is this element in?'][k];
          const ans = [e.z, e.A, e.valence, e.p][k];
          const why = [`It has ${e.z} protons (${e.z}p), so its atomic number is ${e.z}. Count the electrons to check: ${arr(e)}.`,
                       `Protons + neutrons: ${e.z} + ${e.n} = ${e.A}.`,
                       `The outermost shell holds ${e.valence}. (Arrangement ${arr(e)}.)`,
                       `It has ${e.shells.length} shells, so it is in period ${e.p}.`][k];
          return { prompt: ask, diagram: { w: 170, h: 170 }, draw: d => SciDia.bohr(d, { p: e.z, n: e.n }),
                   input: { kind: 'number', answer: ans, width: 70 }, explain: why };
        })] },

      // 7 · Groups and periods on the table.
      { name: 'Groups and periods', learn: 'table',
        items: [Sci.gen(rng => {
          const tests = [
            { ask: 'Which letter is in <strong>group 18</strong>?', ok: e => e.g === 18, why: 'Group 18 is the last column.' },
            { ask: 'Which letter is in <strong>group 1</strong>?', ok: e => e.g === 1, why: 'Group 1 is the first column.' },
            { ask: 'Which letter is in <strong>period 3</strong>?', ok: e => e.p === 3, why: 'Period 3 is the third row.' },
            { ask: 'Which letter is in <strong>period 2</strong>?', ok: e => e.p === 2, why: 'Period 2 is the second row.' },
            { ask: 'Which letter is a <strong>halogen</strong>?', ok: e => e.g === 17, why: 'The halogens are group 17, next to the noble gases.' },
            { ask: 'Which letter is an <strong>alkali metal</strong>?', ok: e => e.g === 1 && e.z > 1, why: 'The alkali metals are group 1 (but not hydrogen).' }
          ];
          const t = rng.pick(tests);
          const good = ELEMENTS.filter(t.ok), bad = ELEMENTS.filter(e => !t.ok(e));
          const right = rng.pick(good);
          // Three others that fail the test, in different places, so no two letters share a cell or a column with the answer.
          const others = rng.sample(bad.filter(e => e.g !== right.g && e.p !== right.p), 3);
          const four = rng.shuffle([right, ...others]);
          // W to Z: no element in the first four periods has these symbols.
          const letters = ['W', 'X', 'Y', 'Z'];
          const marks = {}; four.forEach((e, i) => { marks[e.z] = letters[i]; });
          const ri = four.indexOf(right);
          return {
            prompt: t.ask, diagram: { w: 380, h: 126 }, draw: d => SciDia.periodic(d, { groups: true, periods: true, symbols: true, marks }),
            input: { kind: 'choice', options: letters.map((L, i) => ({ html: L, right: i === ri })), correct: ri, wide: false },
            explain: `${t.why} ${letters[ri]} is ${right.name} (${right.sym}), group ${right.g}, period ${right.p}.`
          };
        })] },

      // 8 · Families.
      { name: 'Families of elements', learn: 'families',
        items: [
          // Family name to member: the typed slot below asks the other way round.
          ...[1, 2, 17, 18].map(g => rng => {
            const one = { 1: 'an alkali metal', 2: 'an alkaline earth metal', 17: 'a halogen', 18: 'a noble gas' }[g];
            const from = gg => rng.pick(ELEMENTS.filter(e => e.g === gg && e.z > 1));
            const right = from(g), others = [1, 2, 17, 18].filter(x => x !== g).map(from);
            return C(rng, { prompt: `Which of these elements is ${one}?`, right: Name(right), wrong: others.map(Name), wide: false,
              explain: `${Name(right)} is in group ${g}, the ${FAMILY[g]}. ` + others.map((e, i) => `${i ? e.name : Name(e)} is in group ${e.g} (${FAMILY[e.g]})`).join('; ') + '.' });
          }),
          rng => C(rng, { learn: 'pattern', prompt: 'Why do elements in the same group have similar chemical properties?',
            right: 'Their atoms have the same number of outer electrons',
            wrong: ['Their atoms have the same number of protons', 'Their atoms have the same number of electron shells', 'Their atoms have nearly the same mass number'],
            explain: 'Valence (outer-shell) electrons take part in reactions, and every atom in a group has the same number of them. Having the same number of shells is what a period shares, not a group.' })
        ] },

      // 9 · Metals and non-metals, from position.
      { name: 'Metals and non-metals', learn: 'table',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these elements. Metals are on the left and in the centre of the periodic table; non-metals are on the right.',
          bins: ['Metal', 'Non-metal'], pick: 6,
          items: [...['lithium (Li)', 'sodium (Na)', 'magnesium (Mg)', 'aluminium (Al)', 'potassium (K)', 'calcium (Ca)', 'iron (Fe)', 'copper (Cu)', 'zinc (Zn)'].map(text => ({ text, bin: 0 })),
                  ...['carbon (C)', 'nitrogen (N)', 'oxygen (O)', 'fluorine (F)', 'neon (Ne)', 'phosphorus (P)', 'sulfur (S)', 'chlorine (Cl)', 'argon (Ar)'].map(text => ({ text, bin: 1 }))],
          explain: 'Metals (left and centre) generally conduct thermal energy and electric charge; non-metals (right) generally do not.'
        })] },

      // 10 · How we know.
      { name: 'How the ideas developed', learn: 'history',
        items: [
          rng => C(rng, { prompt: 'When Mendeleev organised the periodic table, why did he leave gaps?',
            right: 'For elements not yet discovered',
            wrong: ['Because he ran out of room on the page', 'For elements that had been destroyed', 'To separate the metals from the non-metals'],
            explain: 'Keeping similar elements in the same column meant leaving gaps. He predicted the properties of the missing elements, and they were later found.' }),
          rng => C(rng, { prompt: 'What did Ernest Rutherford discover about the atom?',
            right: 'Its mass is in a tiny, positive core: the nucleus', wrong: ['Its electrons are arranged in shells around the core', 'Atoms cannot be split into smaller particles', 'It is a ball of positive charge with electrons dotted through'],
            explain: 'Rutherford found the nucleus: tiny, positive, and holding almost all the mass. That overturned the idea of the atom as a positive ball with electrons dotted through it. Bohr later placed the electrons in shells.' }),
          rng => C(rng, { prompt: 'In the Bohr model, how are an atom’s electrons arranged?',
            right: 'In shells (energy levels) around the nucleus', wrong: ['Dotted evenly through a ball of positive charge', 'Inside the nucleus, alongside the protons', 'In a single ring, whatever the element'],
            explain: 'Bohr described a positive nucleus with electrons in shells, or energy levels, around it. Electrons dotted through a positive ball was the older model that Rutherford’s nucleus replaced.' }),
          rng => C(rng, { learn: 'atom', prompt: 'How many elements are known, and how many of those occur naturally?',
            right: '118 known; 94 occur naturally', wrong: ['92 known; all occur naturally', '118 known; all occur naturally', '1000 known; 118 occur naturally'],
            explain: '118 elements are known. 94 occur naturally; the rest have only been made by scientists.' }),
          rng => C(rng, { prompt: 'Why has atomic theory changed over time?',
            right: 'New evidence led scientists to refine it', wrong: ['Atoms themselves have changed since the 1800s', 'Each scientist chose the model they liked best', 'Older scientists made up their results'],
            explain: 'Atomic theory has been refined as new evidence appeared, and is accepted through scientific consensus.' })
        ] },

      // 11 · A worked electron arrangement with one wrong step.
      { name: 'Spot the shell mistake', learn: 'bohr',
        items: [Sci.gen(rng => {
          // Either the second shell is overfilled (2, 9 and up) or, for
          // potassium and calcium, the third shell is.
          const e = el(rng.int(11, 20));
          const start = [`${Name(e)} has atomic number ${e.z}, so a neutral atom has ${e.z} electrons.`,
                         `The first shell holds 2 electrons, leaving ${e.z - 2}.`];
          if (e.z <= 18) return Sci.spot(rng, {
            prompt: `Aroha works out the electron arrangement of ${e.name}. Which line is wrong?`,
            lines: [...start, `The second shell takes all ${e.z - 2} of them.`, `So the arrangement is 2, ${e.z - 2}.`], wrong: 2,
            explain: `The second shell holds at most 8. It takes 8, and the other ${e.z - 10} go into the third shell: ${arr(e)}.` });
          return Sci.spot(rng, {
            prompt: `Aroha works out the electron arrangement of ${e.name}. Which line is wrong?`,
            lines: [...start, `The second shell holds 8, leaving ${e.z - 10}.`, `The third shell takes the other ${e.z - 10}, so the arrangement is 2, 8, ${e.z - 10}.`], wrong: 3,
            explain: `For the first 20 elements the third shell holds 8, then the rest start a fourth shell: ${arr(e)}. That is why ${e.name} is in period 4.` });
        })] },

      // 12 · Typed recall: families, rows and columns, and the people.
      { name: 'Name the term', learn: 'families',
        items: [
          rng => Sci.recall(rng, { prompt: 'Lithium, sodium and potassium are in group 1. What is this family of elements called?',
            answer: ['alkali metals', 'alkali metal'], near: ['alkaline earth metals'],
            explain: 'Group 1 is the alkali metals: soft, reactive metals that make an alkaline solution with water. Group 2 is the alkaline earth metals.' }),
          rng => Sci.recall(rng, { prompt: 'Beryllium, magnesium and calcium are in group 2. What is this family of elements called?',
            answer: ['alkaline earth metals', 'alkaline earth metal'], near: ['alkali metals'],
            explain: 'Group 2 is the alkaline earth metals. Group 1, next to them, is the alkali metals.' }),
          rng => Sci.recall(rng, { prompt: 'Fluorine and chlorine are in group 17. What is this family of elements called?',
            answer: ['halogens', 'halogen'],
            explain: 'Group 17 is the halogens: reactive non-metals, one electron short of a full outer shell.' }),
          rng => Sci.recall(rng, { prompt: 'Helium, neon and argon are in group 18. What is this family of elements called?',
            answer: ['noble gases', 'noble gas'], also: ['inert gases', 'inert gas'],
            explain: 'Group 18 is the noble gases. Their outer shells are full, so they hardly react.' }),
          rng => Sci.recall(rng, { learn: 'table', prompt: 'What is a horizontal row of the periodic table called?', answer: ['period', 'periods'], near: ['group'],
            explain: 'Rows are periods; columns are groups. The period number is the number of electron shells.' }),
          rng => Sci.recall(rng, { learn: 'table', prompt: 'What is a vertical column of the periodic table called?', answer: ['group', 'groups'], near: ['period'],
            explain: 'Columns are groups, numbered 1 to 18; rows are periods. Elements in a group have similar properties.' }),
          rng => Sci.recall(rng, { learn: 'history', prompt: 'Which scientist from Aotearoa New Zealand discovered the nucleus?', answer: ['Rutherford', 'Ernest Rutherford'],
            near: ['Bohr', 'Mendeleev'],
            explain: 'Ernest Rutherford found that an atom’s mass is in a tiny, positive nucleus. Niels Bohr then placed the electrons in shells.' }),
          rng => Sci.recall(rng, { learn: 'history', prompt: 'Which chemist organised the periodic table in the late 1800s, leaving gaps for elements not yet discovered?',
            answer: ['Mendeleev', 'Mendeleyev', 'Dmitri Mendeleev'], near: ['Rutherford', 'Bohr'],
            explain: 'Dmitri Mendeleev left gaps and predicted the missing elements’ properties; germanium and others were later found to fit.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Which element?', learn: 'numbers',
        items: [Sci.gen(rng => {
          const e = el(rng.int(3, 20));
          const near = [e.n, e.z - 1, e.z + 1, e.A - e.z - 1, e.z + 2].filter(z => z >= 1 && z <= 20 && z !== e.z);
          const wrong = [...new Set(near)].slice(0, 3).map(z => Name(el(z)));
          while (wrong.length < 3) wrong.push(Name(el(rng.intExcept(1, 20, [e.z, ...wrong.map(w => ELEMENTS.find(x => Name(x) === w).z)]))));
          return C(rng, { prompt: `An atom has mass number ${e.A} and ${e.n} neutrons. Which element is it?`, right: Name(e), wrong, wide: false,
            explain: `Protons = ${e.A} − ${e.n} = ${e.z}. Atomic number ${e.z} is ${e.name}. (The neutron number does not identify an element.)` });
        })] },

      { challenge: 'only', name: 'Arrangement to position', learn: 'pattern',
        items: [Sci.gen(rng => {
          const e = el(rng.int(5, 18));
          const right = `Group ${e.g}, period ${e.p}`;
          const cands = [`Group ${e.valence}, period ${e.p}`, `Group ${e.g}, period ${e.shells.length + 1}`, `Group ${e.p}, period ${e.g}`,
                         `Group ${e.g === 18 ? 17 : e.g + 1}, period ${e.p}`, `Group ${e.g}, period ${e.valence}`];
          const wrong = [...new Set(cands)].filter(w => w !== right).slice(0, 3);
          // Groups are numbered 1 to 18, so "group 6" for six valence electrons is
          // wrong here, although some older tables number the groups 1 to 8.
          return C(rng, { prompt: `An atom has the electron arrangement <strong>${arr(e)}</strong>. Where is it in the periodic table? (Groups are numbered 1 to 18.)`, right, wrong, wide: false,
            explain: `${e.shells.length} shells: period ${e.p}. ${e.valence} valence electrons: group ${e.g}` +
                     (e.g >= 13 ? `, because groups 13 to 18 have 3 to 8. (Older tables numbered the groups 1 to 8, which would call it group ${e.valence}.)` : '.') + ` It is ${e.name}.` });
        })] },

      { challenge: 'only', name: 'Predict from the table', learn: 'families',
        items: [
          rng => C(rng, { prompt: 'Lithium, sodium and potassium (group 1) are soft metals that react with water, making hydrogen and an alkaline solution. Rubidium is the next element down group 1. Predict how it behaves.',
            right: 'A soft metal that reacts with water, making hydrogen', wrong: ['An unreactive gas, like the elements in group 18', 'A non-metal that does not conduct electricity', 'A metal that does not react, because its atoms are heavier'],
            explain: 'Elements in the same group have similar properties, so rubidium behaves like the other alkali metals. Data confirms it: it reacts with water even more vigorously.' }),
          rng => C(rng, { prompt: 'Helium, neon and argon (group 18) are colourless gases that hardly react. Krypton is the next element down group 18. Predict its properties.',
            right: 'A colourless gas that hardly reacts', wrong: ['A shiny metal that conducts electricity', 'A reactive solid like sodium', 'A coloured liquid that reacts with water'],
            explain: 'Krypton is a noble gas like the others in group 18: colourless and very unreactive.' }),
          rng => C(rng, { prompt: 'Bromine is in group 17, below chlorine. What would you predict about bromine?',
            right: 'A non-metal that reacts like chlorine', wrong: ['A metal that reacts in the same way as sodium', 'An unreactive gas, like argon next to it', 'A good conductor of electricity, like copper'],
            explain: 'Bromine is a halogen, like fluorine and chlorine above it, so it reacts in similar ways.' }),
          rng => C(rng, { prompt: 'An unknown element is shiny and conducts electricity and thermal energy well. Where in the periodic table is it most likely to be?',
            right: 'On the left or in the centre', wrong: ['In group 18, with the noble gases', 'On the far right, near the halogens', 'Along the top row, in period 1'],
            explain: 'Those are the properties of a metal, and metals are on the left and in the centre.' })
        ] },

      { challenge: 'only', name: 'Full shells', learn: 'pattern',
        items: [
          rng => C(rng, { prompt: 'Why are the noble gases (group 18) so unreactive?',
            right: 'Their valence shell is already full', wrong: ['They have no electrons', 'Their atoms are too small to react', 'They have no protons in the nucleus'],
            explain: 'Atoms react to reach a full valence shell. Noble gases already have one, so they have nothing to gain by reacting.' }),
          rng => C(rng, { prompt: 'Sodium (2, 8, 1) reacts by losing one electron. Why does losing it make the atom more stable?',
            right: 'What is left has a full outer shell: 2, 8', wrong: ['It gains a proton at the same time', 'Losing an electron makes the atom much lighter', 'It then has the same mass as neon'],
            explain: 'Losing the single valence electron leaves the full shells 2, 8, a more stable state.' }),
          rng => C(rng, { prompt: 'Chlorine has the arrangement 2, 8, 7. How is it most likely to react?',
            right: 'By gaining or sharing one electron', wrong: ['By losing all seven outer electrons', 'By losing a proton from its nucleus', 'It does not react: its shell is full'],
            explain: 'One more electron makes the outer shell 8, which is full. Atoms react by transferring or sharing electrons to reach a full shell.' }),
          rng => C(rng, { prompt: 'Which electrons take part when atoms bond together?',
            right: 'The valence (outermost) electrons', wrong: ['The electrons in the innermost shell', 'All of the electrons, equally', 'None: bonds are made by protons'],
            explain: 'Only the outermost (valence) electrons are involved in chemical bonding. The inner shells are full and held more tightly.' }),
          rng => C(rng, { prompt: 'A sodium atom (11 protons, 11 electrons) loses one electron. What is the overall charge of the particle left behind?',
            right: '+1', wrong: ['−1', '0', '+10'], wide: false,
            explain: 'It still has 11 protons but now only 10 electrons: one more positive charge than negative, so +1. A charged particle like this is called an ion.' }),
          rng => C(rng, { prompt: 'A chlorine atom (17 protons, 17 electrons) gains one electron. What is the overall charge of the particle formed?',
            right: '−1', wrong: ['+1', '0', '−7'], wide: false,
            explain: 'It has 17 protons and now 18 electrons: one extra negative charge, so −1. Gaining a negative electron makes it negative, not positive.' })
        ] },

      { challenge: 'only', name: 'Models of the atom', learn: 'history',
        items: [
          rng => C(rng, { prompt: 'Which of these is a <strong>limitation</strong> of a Bohr diagram, not a strength?',
            right: 'It is not to scale: the nucleus is far smaller', wrong: ['It shows how many electrons are in each shell', 'It shows the number of protons and neutrons', 'It shows which electrons are the valence electrons'],
            explain: 'The other three are what Bohr diagrams are good for. The real nucleus is about 100 000 times smaller than the atom, which no diagram on a page can show.' }),
          rng => C(rng, { prompt: 'Rutherford’s team fired tiny positive particles at thin gold foil. Most went straight through, but a very few bounced back. What did this show?',
            right: 'Atoms are mostly empty space, with a tiny positive nucleus', wrong: ['Atoms are solid balls, packed tightly against one another', 'Electrons are arranged in shells at fixed distances', 'Positive charge is spread evenly through each atom'],
            explain: 'Most particles met nothing; the few that bounced back had hit something small, heavy and positive: the nucleus.' }),
          rng => C(rng, { prompt: 'Why do scientists and teachers still use more than one model of the atom?',
            right: 'Each model explains some things well, but not everything', wrong: ['Nobody knows which one is right, so any of them will do', 'The newest model is always too hard for students to draw', 'Each country has chosen to teach its own favourite model'],
            explain: 'A Bohr diagram is good for bonding and the periodic table; other models are better for other questions. Knowing a model’s limits is part of using it.' })
        ] },

      { challenge: 'only', name: 'Predicting elements', learn: 'history',
        items: [
          rng => C(rng, { prompt: 'Mendeleev left a gap below silicon and predicted the properties of the missing element. When germanium was discovered in 1886, its properties matched his predictions closely. Why did this matter?',
            right: 'A correct prediction was strong evidence his table was right', wrong: ['It proved that silicon and germanium are really the same element', 'It showed that every element had now been discovered', 'It meant the table no longer needed to be in any order'],
            explain: 'A scientific idea that predicts something not yet observed, and is then confirmed, gains a lot of support.' }),
          rng => C(rng, { prompt: 'Protons and neutrons have about the same mass; an electron has almost none. Why does the mass number count only protons and neutrons?',
            right: 'The electrons add almost nothing to the mass', wrong: ['Electrons are not part of the atom', 'Electrons have a negative mass that cancels out', 'The mass number is only about the charge'],
            explain: 'Nearly all of an atom’s mass is in its nucleus, so counting the protons and neutrons gives its mass number.' })
        ] },

      { challenge: 'only', name: 'Extension: elements in short supply', learn: 'history',
        items: [
          rng => C(rng, { tag: EXT, prompt: 'Helium cools the magnets in MRI scanners. Helium released into the air rises and escapes into space. Why is wasting helium (for example in party balloons) a problem?',
            right: 'Released helium escapes to space, and supplies are limited', wrong: ['Helium is poisonous, so balloons are dangerous to breathe near', 'Helium damages the ozone layer as it rises through the air', 'Helium turns into a different element once it is in the air'],
            explain: 'Helium is collected from natural gas underground, and once it escapes it is gone. Some uses, such as MRI, have no easy substitute.' }),
          rng => C(rng, { tag: EXT, prompt: 'Phone and electric-car batteries use lithium and cobalt, which are hard to mine. Which practice would most help stop them running short?',
            right: 'Recycling old batteries to recover the metals', wrong: ['Throwing old batteries into landfill bins', 'Making batteries bigger, so each holds more of the metals', 'Mining faster now, before the metals run out'],
            explain: 'Recycling returns the metals to use instead of losing them in landfill, so less has to be mined.' })
        ] }
    ]
  });


  // ═══ 9.3 Electric circuits ════════════════════════════════════════════════
  // Knowledge: Electric charge and energy transfer in circuits (Matter,
  // interactions and energy, Year 9, p. 26).
  // Practices: build and test series and parallel circuits; measure current
  // and voltage; predict how adding or removing components affects current;
  // classify conductors and insulators; how resistance changes current;
  // conventions for reporting; electricity generation in New Zealand.

  const lamp = (label, o) => Object.assign({ type: 'lamp', label }, o || {});
  const ammeter = (label, o) => Object.assign({ type: 'ammeter', label }, o || {});
  const cellOf = (v, o) => Object.assign({ type: v > 2 ? 'battery' : 'cell', label: v + ' V' }, o || {});
  /** A current in amps, as a reading: 0.3 A. */
  const amps = x => num(x) + ' A';
  /** n currents in steps of `step`, between lo and hi. */
  const currents = (rng, n, step, lo, hi) => Array.from({ length: n }, () => +(step * rng.int(Math.round(lo / step), Math.round(hi / step))).toFixed(2));

  /** Devices and how much of each 100 J they turn into the useful form. */
  const DEVICES = [
    { what: 'An LED bulb', useful: 'light', wasted: 'thermal', pct: [30, 50] },
    { what: 'An old filament bulb', useful: 'light', wasted: 'thermal', pct: [5, 10] },
    { what: 'An electric motor', useful: 'kinetic', wasted: 'thermal and sound', pct: [60, 85] },
    { what: 'A phone charger', useful: 'electrical (to the battery)', wasted: 'thermal', pct: [70, 90] },
    { what: 'A loudspeaker', useful: 'sound', wasted: 'thermal', pct: [5, 20] }
  ];

  Sci.topic({
    id: 's9e3', unit: 'electricity-forces',
    title: 'Electric Circuits',
    blurb: 'Charge, current, voltage and resistance; series and parallel circuits; and where the energy goes.',
    hint: 'Current (A) is the rate charge flows; voltage (V) is the difference in electric potential that pushes it; resistance (Ω) limits it. ' +
          'Series: one path, the same current everywhere, and one break stops it all. Parallel: several paths, the same voltage across each, ' +
          'and the branch currents add up to the total.',

    learn: [
      { id: 'charge', title: 'Electric charge',
        text: '<p>Charge can be positive or negative. <strong>Like</strong> charges repel; <strong>unlike</strong> charges attract.</p>' +
              '<p>Charge can build up on a surface (<strong>static</strong> electricity) or move through a material. Around a charged object is an <strong>electric field</strong>: a region where a force acts on other charges.</p>' },
      { id: 'quantities', title: 'Current, voltage, resistance',
        text: Sci.table(['Quantity', 'What it is', 'Unit'], [['current', 'the rate charge moves through a conductor', 'ampere, A'],
                ['voltage', 'the difference in electric potential that makes charge move', 'volt, V'], ['resistance', 'how much a component limits the movement of charge', 'ohm, Ω']]) },
      { id: 'symbols', title: 'Circuit symbols', diagram: { w: 300, h: 130 },
        draw(d) { SciDia.circuit(d, { kind: 'series', loop: [lamp('lamp'), { type: 'resistor', label: 'resistor' }, { type: 'motor', label: 'motor' }],
                                      supply: [{ type: 'switch', label: 'switch' }, cellOf(1.5, { label: 'cell' }), ammeter('ammeter')] }); },
        text: '<p>A circuit needs a <strong>continuous path</strong>. Two or more cells joined make a <strong>battery</strong>.</p>' },
      { id: 'series', title: 'Series circuits', diagram: { w: 280, h: 130 },
        draw(d) { SciDia.circuit(d, { kind: 'series', loop: [lamp('L1'), lamp('L2')], supply: [cellOf(3)] }); },
        text: '<ul><li>One path, so the <strong>current is the same everywhere</strong>.</li><li>Each component added increases the total resistance, so the current falls.</li>' +
              '<li>The components <strong>share</strong> the supply’s voltage.</li><li>A single break stops all the current.</li></ul>' },
      { id: 'parallel', title: 'Parallel circuits', diagram: { w: 280, h: 160 },
        draw(d) { SciDia.circuit(d, { kind: 'parallel', branches: [[lamp('L1')], [lamp('L2')]], supply: [cellOf(3)] }); },
        text: '<ul><li>Several paths. The <strong>voltage is the same</strong> across each branch.</li><li>The branch currents <strong>add up</strong> to the total current.</li>' +
              '<li>A break in one branch does not stop the others.</li></ul>' },
      { id: 'meters', title: 'Measuring',
        text: '<ul><li>An <strong>ammeter</strong> measures current. It goes <strong>in</strong> the path, in series.</li>' +
              '<li>A <strong>voltmeter</strong> measures voltage. It goes <strong>across</strong> a component, in parallel with it.</li></ul>' },
      { id: 'materials', title: 'Conductors and resistance',
        text: '<p><strong>Conductors</strong> (metals, graphite) let charge move; <strong>insulators</strong> (plastic, rubber, glass, dry wood) restrict it.</p>' +
              '<p>A <strong>resistor</strong> has increased resistance. More resistance, such as a longer wire, means less current.</p>' },
      { id: 'energy', title: 'Energy in circuits', diagram: { w: 300, h: 150, caption: 'A filament bulb: most of the energy is wasted as thermal energy.' },
        draw(d) { SciDia.sankey(d, { total: 100, useful: 10, wasted: 90, labels: ['100 J electrical', '10 J light', '90 J thermal'] }); },
        text: '<p>Energy, in <strong>joules (J)</strong>, is transferred to components as charge moves. It is conserved, but transfers are never fully efficient: some always becomes thermal energy, lost from the system.</p>' },
      { id: 'generation', title: 'Generating electricity',
        text: '<p><strong>Turbines</strong> turn generators: driven by falling water (hydro), steam (geothermal) or wind. <strong>Solar panels</strong> transfer light energy straight to electrical energy. ' +
              'In Aotearoa New Zealand, more than half of our electricity comes from hydro.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: currents in a parallel circuit',
        diagram: { w: 280, h: 180 },
        draw(d) { SciDia.circuit(d, { kind: 'parallel', branches: [[lamp('L1'), ammeter('0.2 A')], [lamp('L2'), ammeter('0.3 A')]], supply: [ammeter('?', { unknown: true }), cellOf(3)] }); },
        steps: ['Each branch is a separate path; the charge splits between them.', 'The total current is the sum of the branch currents: 0.2 + 0.3 = 0.5 A.'],
        result: 'The main ammeter reads 0.5 A'
      },
      {
        title: 'Example 2: where the energy goes',
        diagram: { w: 300, h: 150 },
        draw(d) { SciDia.sankey(d, { total: 100, useful: 40, wasted: 60, labels: ['100 J electrical', '40 J light', '? J thermal'], unknown: 2 }); },
        steps: ['An LED bulb is given 100 J of electrical energy and gives out 40 J of light.', 'Energy is conserved, so the rest is transferred as thermal energy: 100 − 40 = 60 J.'],
        result: '60 J is wasted as thermal energy'
      }
    ],

    slots: [
      // 1 · Quantities, units and meters, typed from memory.
      { name: 'Name the quantity', learn: 'quantities',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the unit of electric <strong>current</strong>?', answer: ['ampere', 'amperes', 'amp', 'amps'],
            explain: 'Current is measured in amperes (amps), symbol A. Volts measure voltage and ohms resistance.' }),
          rng => Sci.recall(rng, { prompt: 'What is the unit of <strong>voltage</strong>?', answer: ['volt', 'volts'],
            explain: 'Voltage is measured in volts, symbol V, named after Alessandro Volta. Amperes measure current.' }),
          rng => Sci.recall(rng, { prompt: 'What is the unit of <strong>resistance</strong>?', answer: ['ohm', 'ohms'],
            explain: 'Resistance is measured in ohms, symbol Ω. Volts measure voltage, not resistance.' }),
          rng => Sci.recall(rng, { prompt: 'Which quantity is the rate at which charge moves through a conductor?', answer: ['current', 'electric current'], near: ['voltage', 'resistance'],
            explain: 'Current is the rate of flow of charge. Voltage is what makes the charge move; resistance limits it.' }),
          rng => Sci.recall(rng, { prompt: 'Which quantity is the difference in electric potential between two points, which makes charge move?', answer: ['voltage', 'potential difference'], near: ['current', 'resistance'],
            explain: 'Voltage (potential difference) makes the charge move. The flow it causes is the current.' }),
          rng => Sci.recall(rng, { prompt: 'Which quantity says how much a component limits the movement of charge?', answer: ['resistance'], near: ['resistor', 'current', 'voltage'],
            explain: 'Resistance limits the current. A resistor is a component with increased resistance.' }),
          rng => Sci.recall(rng, { learn: 'meters', prompt: 'Which instrument measures the current in a circuit?', answer: ['ammeter', 'an ammeter'],
            explain: 'An ammeter measures current, in amperes. It goes in series, in the path of the current.' }),
          rng => Sci.recall(rng, { learn: 'meters', prompt: 'Which instrument measures the voltage across a component?', answer: ['voltmeter', 'a voltmeter'],
            explain: 'A voltmeter measures voltage, in volts. It goes across the component, in parallel with it.' })
        ] },

      // 2 · Charge and fields.
      { name: 'Electric charge', learn: 'charge',
        items: [
          rng => C(rng, { prompt: 'Two balloons are both rubbed on a wool jersey, so they have the same charge. When hung side by side, they…',
            right: 'push each other away', wrong: ['pull towards each other', 'stick together', 'have no effect on each other'], wide: false,
            explain: 'Both balloons carry the same kind of charge, and like charges repel. Only unlike charges attract.' }),
          rng => C(rng, { prompt: 'A rubbed plastic comb picks up tiny pieces of paper. Which statement explains this?',
            right: 'The charged comb attracts the uncharged paper', wrong: ['The comb has become magnetic from the rubbing', 'The paper is made of metal, which sticks to plastic', 'Like charges on the comb and paper attract'],
            explain: 'Rubbing leaves charge on the comb’s surface: static electricity. A charged object attracts small uncharged objects such as paper. It is not magnetism: a magnet would not pick up paper.' }),
          rng => C(rng, { prompt: 'What is an electric field?', right: 'The region around a charge where other charges feel a force',
            wrong: ['A place, such as a power station, where electricity is generated', 'The path inside a wire that the current travels along', 'An area around a magnet where only metals feel a pull'],
            explain: 'A charged object has an electric field around it; another charge in that field feels a force.' }),
          rng => C(rng, { prompt: 'A positive charge and a negative charge are brought close together. They…',
            right: 'attract', wrong: ['repel', 'cancel out and disappear', 'do nothing'], wide: false,
            explain: 'Opposite (unlike) charges attract; like charges repel. The charges do not vanish: each is still there, pulling on the other.' })
        ] },

      // 3 · Conductors and insulators.
      { name: 'Conductors and insulators', learn: 'materials',
        items: [rng => Sci.sort(rng, {
          prompt: 'You test each material in a simple circuit with a lamp. Sort them: does the lamp light?',
          bins: ['Conductor (lamp lights)', 'Insulator (lamp stays off)'], pick: 6,
          items: [...['copper wire', 'aluminium foil', 'a steel paperclip', 'a brass key', 'graphite pencil lead', 'a silver ring'].map(text => ({ text, bin: 0 })),
                  ...['a plastic ruler', 'a rubber band', 'a glass marble', 'dry wood', 'a cotton thread', 'paper'].map(text => ({ text, bin: 1 }))],
          explain: 'Metals, and graphite, are conductors: they let charge move. Plastic, rubber, glass, dry wood, cotton and paper are insulators.'
        })] },

      // 4 · Series or parallel?
      { name: 'Series or parallel?', learn: 'parallel',
        items: [Sci.gen(rng => {
          const par = rng.chance(), n = rng.int(2, 3);
          const ls = Array.from({ length: n }, (_, i) => lamp('L' + (i + 1)));
          const spec = par ? { kind: 'parallel', branches: ls.map(l => [l]), supply: [cellOf(rng.pick([1.5, 3, 6]))] }
                           : { kind: 'series', loop: ls, supply: [cellOf(rng.pick([1.5, 3, 6]))] };
          return C(rng, { prompt: `How are the ${n} lamps connected?`, diagram: { w: 280, h: par ? 170 : 120 }, draw: d => SciDia.circuit(d, spec),
            right: par ? 'In parallel' : 'In series', options: ['In series', 'In parallel'], wide: false,
            explain: par ? 'Each lamp is on its own branch: there are several paths for the current. That is parallel.'
                         : 'There is only one path, through every lamp in turn. That is series.' });
        })] },

      // 5 · A break.
      { name: 'When a lamp breaks', learn: 'series',
        items: [Sci.gen(rng => {
          const par = rng.chance(), n = rng.int(2, 3), b = rng.int(1, n);
          const ls = Array.from({ length: n }, (_, i) => lamp('L' + (i + 1)));
          const spec = par ? { kind: 'parallel', branches: ls.map(l => [l]), supply: [cellOf(3)] } : { kind: 'series', loop: ls, supply: [cellOf(3)] };
          return C(rng, { prompt: `The filament in lamp L${b} breaks. What happens to the other lamp${n > 2 ? 's' : ''}?`,
            diagram: { w: 280, h: par ? 170 : 120 }, draw: d => SciDia.circuit(d, spec), learn: par ? 'parallel' : 'series',
            right: n > 2 ? (par ? 'They stay lit' : 'They all go out') : (par ? 'It stays lit' : 'It goes out'),
            wrong: n > 2 ? [par ? 'They all go out' : 'They stay lit', 'They get much brighter', 'Only the lamp next to it goes out']
                         : [par ? 'It goes out' : 'It stays lit', 'It gets much brighter', 'It flickers on and off'],
            explain: par ? `This is a parallel circuit: the other branches are still complete paths, so their lamps stay lit.`
                         : `This is a series circuit: the break stops the current in the only path, so every lamp goes out.` });
        })] },

      // 6 · Current is the same all round a series circuit.
      { name: 'Current in a series circuit', learn: 'series',
        items: [Sci.gen((rng, diff) => {
          const I = currents(rng, 1, diff === 'core' ? 0.1 : 0.05, 0.1, 0.8)[0];
          const spec = { kind: 'series', loop: [lamp('L1'), ammeter('A2: ?', { unknown: true }), rng.chance() ? lamp('L2') : { type: 'resistor', label: 'R' }],
                         supply: [ammeter('A1: ' + amps(I)), cellOf(rng.pick([3, 4.5, 6]))] };
          return { prompt: 'Ammeter A1 reads ' + amps(I) + '. What does A2 read?', diagram: { w: 300, h: 130 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: I, tol: 0.001, decimal: true, suffix: 'A', width: 70 },
                   explain: `A series circuit has one path, so the current is the same everywhere: ${amps(I)}.` };
        })] },

      // 7 · Branch currents add up.
      { name: 'Current in a parallel circuit', learn: 'parallel',
        items: [Sci.gen((rng, diff) => {
          const step = diff === 'core' ? 0.1 : 0.05;
          const [a, b] = currents(rng, 2, step, 0.1, 0.6);
          const tot = +(a + b).toFixed(2);
          const findBranch = diff !== 'core' && rng.chance();
          const spec = { kind: 'parallel',
            branches: [[lamp('L1'), ammeter(amps(a))], [lamp('L2'), ammeter(findBranch ? '?' : amps(b), { unknown: findBranch })]],
            supply: [ammeter(findBranch ? amps(tot) : '?', { unknown: !findBranch }), cellOf(rng.pick([1.5, 3]))] };
          return { prompt: findBranch ? 'What is the current through lamp L2?' : 'What does the ammeter in the main circuit, next to the supply, read?',
                   diagram: { w: 280, h: 180 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: findBranch ? b : tot, tol: 0.001, decimal: true, suffix: 'A', width: 70 },
                   explain: findBranch ? `The branch currents add up to the total, so L2 carries ${num(tot)} − ${num(a)} = ${num(b)} A.`
                                       : `The branch currents add up to the total: ${num(a)} + ${num(b)} = ${num(tot)} A.` };
        }),
        // Identical lamps share the total equally.
        Sci.gen(rng => {
          const each = currents(rng, 1, 0.1, 0.1, 0.5)[0], tot = +(2 * each).toFixed(2);
          const spec = { kind: 'parallel', branches: [[lamp('L1'), ammeter('?', { unknown: true })], [lamp('L2')]],
                         supply: [ammeter(amps(tot)), cellOf(3)] };
          return { prompt: 'L1 and L2 are identical lamps. What is the current through L1?', diagram: { w: 280, h: 180 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: each, tol: 0.001, decimal: true, suffix: 'A', width: 70 },
                   explain: 'The branch currents add up to the total, and identical lamps take equal shares: ' + m(`\\dfrac{${num(tot)}}{2} = ${num(each)}`) + ' A each.' };
        })] },

      // 8 · Voltage: the same across parallel branches, shared in series.
      { name: 'Voltage across lamps', learn: 'parallel',
        items: [Sci.gen(rng => {
          const V = rng.pick([1.5, 3, 4.5, 6, 9]);
          const askCell = rng.chance();
          const spec = { kind: 'parallel', branches: [[lamp('L1', { volt: askCell ? V + ' V' : '?', voltUnknown: !askCell })], [lamp('L2')]],
                         supply: [cellOf(V, askCell ? { label: '? V', unknown: true } : {})] };
          return { prompt: askCell ? 'The voltmeter across L1 reads ' + V + ' V. What is the voltage of the battery?' : 'What does the voltmeter across lamp L1 read?',
                   diagram: { w: 280, h: 190 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: V, tol: 0.001, decimal: true, suffix: 'V', width: 70 },
                   explain: `In a parallel circuit the voltage across each branch is the same as the supply: ${V} V.` };
        }),
        // Two identical lamps in series share the battery's voltage equally.
        Sci.gen(rng => {
          const V = rng.pick([3, 6, 9, 12]);
          const spec = { kind: 'series', loop: [lamp('L1', { volt: '?', voltUnknown: true }), lamp('L2')], supply: [cellOf(V)] };
          return { learn: 'series', prompt: `L1 and L2 are identical lamps in series with a ${V} V battery. What does the voltmeter across L1 read?`,
                   diagram: { w: 300, h: 140 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: V / 2, tol: 0.001, decimal: true, suffix: 'V', width: 70 },
                   explain: `In series the lamps share the battery’s voltage, and identical lamps share it equally: ` + m(`\\dfrac{${V}}{2} = ${num(V / 2)}`) +
                            ` V each. (In parallel, each lamp would get the full ${V} V.)` };
        })] },

      // 9 · Meters.
      { name: 'Ammeters and voltmeters', learn: 'meters',
        items: [
          rng => C(rng, { prompt: 'How is an ammeter connected to measure the current through a lamp?', right: 'In series, in the same path as the lamp',
            wrong: ['In parallel, across the lamp', 'Anywhere outside the circuit', 'Between the two ends of the battery only'],
            explain: 'The current has to flow through an ammeter, so it goes in series.' }),
          rng => C(rng, { prompt: 'How is a voltmeter connected to measure the voltage across a lamp?', right: 'In parallel, across the lamp',
            wrong: ['In series, in the same path as the lamp', 'Instead of the lamp', 'Only next to the battery'],
            explain: 'A voltmeter compares two points, so it is connected across the component, in parallel.' }),
          Sci.gen(rng => {
            const names = { lamp: 'a lamp', resistor: 'a resistor', motor: 'a motor', switch: 'a switch', ammeter: 'an ammeter', voltmeter: 'a voltmeter' };
            const t = rng.pick(Object.keys(names));
            const others = rng.sample(['lamp', 'resistor', 'motor'].filter(x => x !== t), 2).map(type => ({ type }));
            const loop = rng.shuffle([{ type: t, label: 'X' }, ...others]);
            return C(rng, { learn: 'symbols', prompt: 'What is component X?', diagram: { w: 280, h: 120 },
              draw: d => SciDia.circuit(d, { kind: 'series', loop, supply: [cellOf(3)] }),
              right: names[t], wrong: rng.sample(Object.values(names).filter(v => v !== names[t]), 3), wide: false,
              explain: { lamp: 'A circle with a cross is a lamp.', resistor: 'An empty rectangle is a resistor.', motor: 'A circle with M is a motor.',
                         switch: 'A gap with a hinged line is a switch.', ammeter: 'A circle with A is an ammeter, which measures current.',
                         voltmeter: 'A circle with V is a voltmeter, which measures voltage.' }[t] });
          }),
        ] },

      // 10 · Predicting changes.
      { name: 'Adding and removing components', learn: 'series',
        items: [
          rng => C(rng, { prompt: 'A series circuit has a cell and one lamp. A second, identical lamp is added in series. What happens to the current?',
            right: 'It decreases: the total resistance is now larger', wrong: ['It increases, because there are now two lamps to light', 'It stays the same: each lamp takes what it needs', 'It stops, because the lamps block each other'],
            explain: 'Each component added in series increases the total resistance, so less current flows, and both lamps are dimmer than one on its own.' }),
          rng => C(rng, { learn: 'materials', prompt: 'A lamp is joined to a cell with short wires. One wire is swapped for a much longer piece of the same thin wire. What happens to the current?',
            right: 'It decreases', wrong: ['It increases', 'It stays exactly the same', 'It reverses direction'], wide: false,
            explain: 'A longer wire has more resistance, and more resistance means less current.' }),
          rng => C(rng, { learn: 'materials', prompt: 'A resistor is added in series with a lamp. What happens to the lamp?',
            right: 'It gets dimmer: less current flows', wrong: ['It gets brighter: the resistor adds energy', 'It stays the same: the lamp gets its share first', 'It goes out: a resistor blocks all current'],
            explain: 'The resistor limits the current, so less current flows through the lamp and it is dimmer.' }),
          rng => C(rng, { learn: 'parallel', prompt: 'A lamp is lit by a cell. A second, identical lamp is added in parallel. How bright is the first lamp now?',
            right: 'As bright as before', wrong: ['Half as bright as before', 'Dimmer: the two lamps share the voltage', 'Brighter: there are now two paths'],
            explain: 'Each parallel branch has the full voltage of the cell across it, so the first lamp is unchanged. The cell now supplies more current in total.' })
        ] },

      // 11 · Energy transfer diagrams.
      { name: 'Where the energy goes', learn: 'energy',
        items: [Sci.gen(rng => {
          const dv = rng.pick(DEVICES);
          const total = rng.pick([50, 100, 200, 500]);
          const useful = Math.round(total * rng.int(dv.pct[0], dv.pct[1]) / 100 / 5) * 5 || 5;
          const wasted = total - useful;
          const askWaste = rng.chance();
          const labels = [`${total} J electrical`, askWaste ? `${useful} J ${dv.useful.split(' ')[0]}` : `? J ${dv.useful.split(' ')[0]}`,
                          askWaste ? `? J ${dv.wasted}` : `${wasted} J ${dv.wasted}`];
          return { prompt: `${dv.what} is supplied with ${total} J of electrical energy. ` +
                           (askWaste ? `How much is wasted as ${dv.wasted} energy?` : `How much is transferred usefully, as ${dv.useful} energy?`),
                   diagram: { w: 300, h: 150 }, draw: d => SciDia.sankey(d, { total, useful, wasted, labels, unknown: askWaste ? 2 : 1 }),
                   input: { kind: 'number', answer: askWaste ? wasted : useful, suffix: 'J', width: 80 },
                   explain: `Energy is conserved: what goes in all comes out. ${total} − ${askWaste ? useful : wasted} = ${askWaste ? wasted : useful} J.` };
        })] },

      // 12 · Reasoning about circuits with one wrong step.
      { name: 'Spot the mistake', learn: 'meters',
        items: [
          rng => Sci.spot(rng, { prompt: 'Kiri sets up a circuit to measure the current through a lamp. Which step is wrong?',
            lines: ['Join the cell, a switch and the lamp in a single loop.', 'Connect the ammeter across the lamp, one lead on each side of it.', 'Close the switch so the current flows.', 'Read the current from the ammeter, in amperes.'], wrong: 1,
            explain: 'The current has to flow through an ammeter, so it goes in series, in the same path as the lamp. Connected across the lamp, it is in parallel: that is how a voltmeter is used.' }),
          rng => Sci.spot(rng, { learn: 'series', prompt: 'Two lamps are in series. Ammeter A1 is before L1 and ammeter A2 is after it. Which line of Sam’s reasoning is wrong?',
            lines: ['There is only one path, so this is a series circuit.', 'The charge flows through L1 and then on to A2.', 'L1 uses up some of the current to make light.', 'So A2 reads less than A1.'], wrong: 2,
            explain: 'Current is not used up: the current is the same everywhere in a series circuit, so A1 and A2 read the same. What the lamp takes is energy, carried by the charge.' }),
          rng => Sci.spot(rng, { learn: 'parallel', prompt: 'Two lamps are in parallel across a 3 V battery. Which line of Mia’s reasoning is wrong?',
            lines: ['L1 and L2 are on separate branches.', 'Each branch is a complete path back to the battery.', 'The two branches share the 3 V, so each lamp gets 1.5 V.', 'So each lamp is dimmer than it would be on its own.'], wrong: 2,
            explain: 'In parallel, each branch has the full supply voltage across it: 3 V each, so each lamp is as bright as on its own. Sharing the voltage happens in series.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Three branches', learn: 'parallel',
        items: [Sci.gen(rng => {
          const [a, b, c] = currents(rng, 3, 0.05, 0.1, 0.5);
          const tot = +(a + b + c).toFixed(2);
          const spec = { kind: 'parallel', branches: [[lamp('L1'), ammeter(amps(a))], [lamp('L2'), ammeter('?', { unknown: true })], [lamp('L3'), ammeter(amps(c))]],
                         supply: [ammeter(amps(tot)), cellOf(3)] };
          return { prompt: 'What is the current through lamp L2?', diagram: { w: 280, h: 220 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: b, tol: 0.001, decimal: true, suffix: 'A', width: 70 },
                   explain: `The branches add up to the total: ${num(tot)} − ${num(a)} − ${num(c)} = ${num(b)} A.` };
        })] },

      { challenge: 'only', name: 'Voltage in a series circuit', learn: 'energy',
        items: [Sci.gen(rng => {
          const V = rng.pick([3, 4.5, 6, 9, 12]);
          const v1 = +(0.5 * rng.int(1, V * 2 - 1)).toFixed(1), v2 = +(V - v1).toFixed(1);
          const spec = { kind: 'series', loop: [lamp('L1', { volt: v1 + ' V' }), lamp('L2', { volt: '?', voltUnknown: true })], supply: [cellOf(V)] };
          return { prompt: `The battery gives ${V} V. The voltmeter across L1 reads ${v1} V. What does the voltmeter across L2 read?`,
                   diagram: { w: 300, h: 140 }, draw: d => SciDia.circuit(d, spec),
                   input: { kind: 'number', answer: v2, tol: 0.001, decimal: true, suffix: 'V', width: 70 },
                   explain: `In series, the components share the battery’s voltage: the energy each charge carries is shared between them. ${V} − ${v1} = ${num(v2)} V.` };
        })] },

      { challenge: 'only', name: 'Switches', learn: 'parallel',
        items: [Sci.gen(rng => {
          const three = rng.chance();
          const s1Open = rng.chance(0.7), s2Open = rng.chance(0.25);
          const branches = [[lamp('L1')], [{ type: 'switch', label: 'S1', open: s1Open }, lamp('L2')]];
          if (three) branches.push([lamp('L3')]);
          const spec = { kind: 'parallel', branches, supply: [{ type: 'switch', label: 'S2', open: s2Open }, cellOf(3)] };
          const lit = s2Open ? [] : ['L1', ...(s1Open ? [] : ['L2']), ...(three ? ['L3'] : [])];
          const say = l => (l.length === 0 ? 'None of them' : l.length === (three ? 3 : 2) ? 'All of them' : l.join(' and ') + ' only');
          const all = three ? [[], ['L1', 'L3'], ['L1', 'L2', 'L3'], ['L2'], ['L1']] : [[], ['L1'], ['L1', 'L2'], ['L2']];
          const right = say(lit);
          const wrong = [...new Set(all.map(say))].filter(w => w !== right).slice(0, 3);
          return C(rng, { prompt: `S1 is ${s1Open ? 'open' : 'closed'} and S2 is ${s2Open ? 'open' : 'closed'}. Which lamps are lit?`,
            diagram: { w: 280, h: three ? 220 : 180 }, draw: d => SciDia.circuit(d, spec), right, wrong, wide: false,
            explain: s2Open ? 'S2 is in the main circuit, next to the battery: opening it breaks the path for every branch.'
                            : `S2 is closed, so the main circuit is complete. S1 only controls L2’s branch${s1Open ? ', so L2 is off and the other branches stay lit' : ', and it is closed too'}.` });
        })] },

      { challenge: 'only', name: 'Efficiency', learn: 'energy',
        items: [Sci.gen(rng => {
          const dv = rng.pick(DEVICES);
          const total = rng.pick([20, 40, 50, 200, 400]);
          const pct = rng.int(Math.ceil(dv.pct[0] / 5), Math.floor(dv.pct[1] / 5)) * 5;
          const useful = total * pct / 100;
          return { prompt: `${dv.what} transfers ${num(useful)} J of every ${total} J of electrical energy usefully, as ${dv.useful} energy. What is its efficiency?`,
                   diagram: { w: 300, h: 150 }, draw: d => SciDia.sankey(d, { total, useful, wasted: total - useful, labels: [`${total} J electrical`, `${num(useful)} J ${dv.useful.split(' ')[0]}`, `${num(total - useful)} J ${dv.wasted}`] }),
                   input: { kind: 'number', answer: pct, suffix: '%', width: 70 },
                   explain: m(`\\text{efficiency} = \\dfrac{\\text{useful energy out}}{\\text{energy in}} \\times 100 = \\dfrac{${useful}}{${total}} \\times 100 = ${pct}\\%`) + `. The rest is wasted, mostly as thermal energy.` };
        })] },

      { challenge: 'only', name: 'Planning a fair test', learn: 'materials',
        items: [
          rng => C(rng, { prompt: 'Ana investigates how the length of a wire affects the current through it. What is the <strong>independent</strong> variable (the one she changes)?',
            right: 'The length of the wire', wrong: ['The current', 'The voltage of the cell', 'The thickness of the wire'], wide: false,
            explain: 'The independent variable is the one she changes on purpose: the length.' }),
          rng => C(rng, { prompt: 'Ana investigates how the length of a wire affects the current through it. What is the <strong>dependent</strong> variable (the one she measures)?',
            right: 'The current', wrong: ['The length of the wire', 'The type of metal', 'The room temperature'], wide: false,
            explain: 'She measures the current with an ammeter, to see how it depends on the length.' }),
          rng => C(rng, { prompt: 'Ana investigates how the length of a wire affects the current through it. Which of these must she keep the same for a fair test?',
            right: 'The wire’s thickness and metal, and the cell', wrong: ['The length of the wire, for every reading', 'The current shown on the ammeter each time', 'Nothing: changing only the length is enough'],
            explain: 'Only the length should change. Thickness, the metal and the voltage all affect the current too, so they are controlled.' })
        ] },

      { challenge: 'only', name: 'Explaining circuits', learn: 'series',
        items: [
          rng => C(rng, { prompt: 'In an old string of party lights, when one bulb broke, every bulb went out. How were the bulbs connected?',
            right: 'In series', wrong: ['In parallel', 'Each to its own battery', 'It cannot be told'], wide: false,
            explain: 'One break stopped all the current, which happens only when there is a single path: series.' }),
          rng => C(rng, { learn: 'parallel', prompt: 'Why are the lights and sockets in a house wired in parallel?',
            right: 'Each gets the full voltage and has its own switch', wrong: ['It uses less wire than wiring them all in series', 'It makes the current the same through every appliance', 'It makes every lamp dimmer, which saves energy'],
            explain: 'In parallel, every branch has the full supply voltage, and a break or a switch in one branch does not affect the others.' }),
          rng => C(rng, { learn: 'parallel', prompt: 'Two identical lamps in parallel are each as bright as one lamp on its own. What is the cost?',
            right: 'The cell supplies twice the current and goes flat sooner', wrong: ['None: parallel lamps share the current without using more', 'Each lamp gets only half of the cell’s voltage', 'The lamps must be bigger to take the full voltage'],
            explain: 'The branch currents add up, so the cell supplies more current in total and transfers its energy faster.' })
        ] },

      { challenge: 'only', name: 'Generating electricity', learn: 'generation',
        items: [
          rng => C(rng, { prompt: 'Where does most of Aotearoa New Zealand’s electricity come from?',
            right: 'Hydro power stations', wrong: ['Coal power stations', 'Nuclear power stations', 'Solar panels on houses'], wide: false,
            explain: 'More than half comes from hydro, water turning turbines at dams, mostly on the South Island lakes and the Waikato River. Geothermal and wind provide much of the rest; New Zealand has no nuclear power stations.' }),
          rng => C(rng, { prompt: 'How do solar panels differ from hydro, geothermal and wind generation?',
            right: 'They turn light straight into electricity, with no turbine', wrong: ['They burn a fuel to boil water, making steam for a turbine', 'They need a river nearby to spin their generators', 'They store sunlight and work best during the night'],
            explain: 'Hydro, geothermal and wind all spin a turbine that turns a generator; solar panels have no moving parts.' }),
          rng => C(rng, { prompt: 'Which renewable source in New Zealand can generate steadily whatever the weather?',
            right: 'Geothermal', wrong: ['Wind', 'Solar', 'Hydro in a dry year'], wide: false,
            explain: 'Geothermal stations in the central North Island use steam from underground, which does not depend on wind, sun or rainfall.' })
        ] },

      { challenge: 'only', name: 'Static electricity', learn: 'charge',
        items: [
          rng => C(rng, { prompt: 'A balloon is rubbed on hair and gains a negative charge. What has moved?',
            right: 'Electrons, from the hair to the balloon', wrong: ['Protons, from the balloon to the hair', 'Neutrons, from the hair to the balloon', 'Nothing moves; the charge is made by rubbing'],
            explain: 'Only electrons move: protons are held in the nucleus. The balloon gains electrons and becomes negative; the hair is left positive.' }),
          rng => C(rng, { prompt: 'After the rubbing, the balloon is negative and the hair is positive. Why does the hair stand up towards the balloon?',
            right: 'Unlike charges attract', wrong: ['Like charges attract', 'The balloon is magnetic', 'The hair is lighter than the balloon'], wide: false,
            explain: 'The hair (positive) is attracted to the balloon (negative). Each hair also repels the others, all being positive.' })
        ] }
    ]
  });


  // ═══ 9.2 Acids, bases and gas tests ═══════════════════════════════════════
  // Knowledge: Acids and bases; Identification tests for common substances
  // (Chemical change, Year 9, p. 25).
  // Practices: choose how to determine pH; indicators, including natural
  // ones; connect pH with uses; safety with corrosive substances; use
  // standard tests; draw conclusions from properties.

  const PH_ITEMS = [
    ['stomach acid', 1], ['lemon juice', 2], ['cola', 3], ['vinegar', 3], ['orange juice', 4], ['black coffee', 5],
    ['pure water', 7], ['blood', 7], ['baking soda solution', 9], ['soapy water', 10],
    ['ammonia cleaner', 11], ['oven cleaner', 13], ['drain cleaner', 14]
  ];
  /** What universal indicator looks like across the scale, as words. */
  const UI_WORD = pH => (pH <= 2 ? 'red' : pH <= 4 ? 'orange' : pH <= 6 ? 'yellow' : pH === 7 ? 'green' : pH <= 10 ? 'blue' : 'purple');
  const kindOf = pH => (pH < 7 ? 'acidic' : pH === 7 ? 'neutral' : 'alkaline');
  const GAS_TESTS = [
    ['hydrogen', 'A lit splint held at the mouth of the tube goes out with a squeaky pop'],
    ['oxygen', 'A glowing splint relights'],
    ['carbon dioxide', 'Bubbled through limewater, it turns the limewater milky'],
    ['water', 'It turns blue cobalt chloride paper pink']
  ];

  Sci.topic({
    id: 's9e2', unit: 'atoms-reactions',
    title: 'Acids, Bases and Gas Tests',
    blurb: 'Acids and bases, the pH scale and indicators, and the tests that identify hydrogen, oxygen, carbon dioxide and water.',
    hint: 'pH below 7 is acidic, 7 is neutral, above 7 is alkaline; the lower the pH, the more acidic. Litmus turns red in acid and blue in alkali. ' +
          'Gas tests: hydrogen pops, oxygen relights a glowing splint, carbon dioxide turns limewater milky, water turns cobalt chloride paper pink.',

    learn: [
      { id: 'props', title: 'Acids and bases',
        text: Sci.table(['', 'Acids', 'Bases'], [['Taste (never test this!)', 'sour', 'bitter'], ['Feel', '', 'slippery'], ['Safety', 'can be corrosive', 'can be corrosive'],
                ['Examples', 'hydrochloric, sulfuric, nitric acid', 'metal oxides, hydroxides, carbonates, bicarbonates, ammonia']]) +
              '<p>Acids and bases have opposite properties. A base that dissolves in water is an <strong>alkali</strong>.</p>' },
      { id: 'ph', title: 'The pH scale', wide: true, diagram: { w: 330, h: 80 },
        draw(d) { SciDia.phScale(d); },
        text: '<p>pH measures how acidic or alkaline a solution is. Below 7 is acidic, 7 is neutral, above 7 is alkaline. <strong>Lower pH means more acidic.</strong></p>' },
      { id: 'indicators', title: 'Indicators',
        text: '<ul><li><strong>Litmus</strong>: red in acid, blue in alkali. It tells acid from alkali, but not how strong.</li>' +
              '<li><strong>Universal indicator</strong> shows a colour for each pH: red, orange, yellow, green (7), blue, purple.</li>' +
              '<li>Natural indicators work too: red cabbage juice is red in acid, purple near neutral, green to yellow in alkali.</li>' +
              '<li>A <strong>pH meter</strong> gives a number, more precisely than a colour.</li></ul>' },
      { id: 'everyday', title: 'pH in everyday life',
        text: Sci.table(['Substance', 'pH'], [['stomach acid', '1'], ['lemon juice', '2'], ['vinegar', '3'], ['pure water', '7'], ['baking soda solution', '9'], ['soapy water', '10'], ['drain cleaner', '14']]) +
              '<p>Antacids are weak bases that cancel extra stomach acid; gardeners spread lime (a base) on soil that is too acidic.</p>' },
      { id: 'neutral', title: 'Neutralisation',
        text: '<p>An acid and a base react and cancel each other out: <strong>neutralisation</strong>. A salt is always made.</p>' +
              '<ul><li>acid + alkali (or metal oxide) → salt + water</li><li>acid + metal carbonate → salt + water + carbon dioxide</li>' +
              '<li>acid + metal → salt + hydrogen (not a neutralisation, but a common reaction of acids)</li></ul>' },
      { id: 'gases', title: 'Testing for gases and water',
        text: Sci.table(['Substance', 'Test', 'Result'], [['hydrogen', 'lit splint', 'squeaky pop'], ['oxygen', 'glowing splint', 'relights'],
                ['carbon dioxide', 'limewater', 'turns milky'], ['water', 'blue cobalt chloride paper', 'turns pink']]) +
              '<p>Hydrogen, oxygen and carbon dioxide are all colourless and odourless, so they can only be told apart by testing.</p>' },
      { id: 'safety', title: 'Working safely',
        text: '<ul><li>Wear safety glasses; acids and alkalis can both be corrosive.</li><li>Use the most dilute solution that does the job.</li>' +
              '<li>Spilled on skin: wash with plenty of running water and tell the teacher.</li><li>At home, keep cleaners in their labelled bottles, out of children’s reach.</li></ul>' }
    ],

    examples: [
      {
        title: 'Example 1: reading pH',
        diagram: { w: 330, h: 100 }, draw(d) { SciDia.phScale(d, { marks: [{ pH: 3, label: 'vinegar' }, { pH: 10, label: 'soap' }] }); },
        steps: ['Vinegar has pH 3: below 7, so acidic. Universal indicator turns orange.', 'Soapy water has pH 10: above 7, so alkaline. Universal indicator turns blue.'],
        result: 'Vinegar is acidic, soapy water alkaline'
      },
      {
        title: 'Example 2: identifying a gas',
        steps: ['Marble chips fizz in acid. Is the gas hydrogen, oxygen or carbon dioxide? It looks the same as any of them.',
                'Bubble it through limewater: the limewater turns milky.', 'Only carbon dioxide does that.'],
        result: 'The gas is carbon dioxide'
      }
    ],

    slots: [
      { name: 'Acidic or alkaline?', learn: 'everyday',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these into acidic and alkaline.', bins: ['Acidic', 'Alkaline'], pick: 6,
          items: PH_ITEMS.filter(([, p]) => p !== 7).map(([text, p]) => ({ text, bin: p < 7 ? 0 : 1 })),
          explain: 'Stomach acid, lemon juice, cola, vinegar, orange juice and coffee are acidic (pH below 7). Baking soda, soap and the cleaners are alkaline (pH above 7).'
        })] },

      { name: 'Reading pH', learn: 'ph',
        items: [Sci.gen(rng => {
          const pH = rng.int(0, 14);
          return C(rng, { prompt: `A solution has a pH of ${pH}. It is…`, right: kindOf(pH), options: ['acidic', 'neutral', 'alkaline'], wide: false,
            explain: pH === 7 ? 'pH 7 is neutral.' : `pH ${pH} is ${pH < 7 ? 'below' : 'above'} 7, so it is ${kindOf(pH)}.` });
        })] },

      { name: 'Most acidic, most alkaline', learn: 'ph',
        items: [Sci.gen(rng => {
          // Four substances with four different pH values.
          const four = [];
          for (const x of rng.shuffle(PH_ITEMS)) if (four.length < 4 && !four.some(y => y[1] === x[1])) four.push(x);
          const acid = rng.chance();
          const best = four.reduce((b, x) => ((acid ? x[1] < b[1] : x[1] > b[1]) ? x : b));
          return C(rng, { prompt: `Which of these is the most <strong>${acid ? 'acidic' : 'alkaline'}</strong>?` + Sci.table(['Substance', 'pH'], four.map(([n, p]) => [n, String(p)])),
            right: best[0], wrong: four.filter(x => x !== best).map(x => x[0]), wide: false,
            explain: acid ? `The lowest pH is the most acidic: ${best[0]}, pH ${best[1]}.` : `The highest pH is the most alkaline: ${best[0]}, pH ${best[1]}.` });
        })] },

      { name: 'Universal indicator', learn: 'indicators',
        items: [Sci.gen(rng => {
          const pH = rng.pick([1, 3, 5, 7, 9, 12]);
          const col = UI_WORD(pH);
          const opts = ['strongly acidic (pH 0–2)', 'weakly acidic (pH 3–6)', 'neutral (pH 7)', 'alkaline (pH 8 or more)'];
          const right = pH <= 2 ? opts[0] : pH <= 6 ? opts[1] : pH === 7 ? opts[2] : opts[3];
          return C(rng, { prompt: `Universal indicator turns <strong>${col}</strong> in a solution. Use the scale: the solution is…`,
            diagram: { w: 330, h: 80 }, draw: d => SciDia.phScale(d), right, options: opts,
            explain: `${col[0].toUpperCase() + col.slice(1)} is around pH ${pH <= 2 ? '0 to 2' : pH <= 4 ? '3 to 4' : pH <= 6 ? '5 to 6' : pH === 7 ? '7' : pH <= 10 ? '8 to 10' : '11 to 14'}.` });
        })] },

      { name: 'Litmus', learn: 'indicators',
        items: [
          rng => C(rng, { prompt: 'Blue litmus paper is dipped in lemon juice. It…', right: 'turns red', wrong: ['stays blue', 'turns green', 'turns purple'], wide: false,
                          explain: 'Lemon juice is acidic, and litmus is red in acid.' }),
          rng => C(rng, { prompt: 'Red litmus paper is dipped in a solution of drain cleaner. It…', right: 'turns blue', wrong: ['stays red', 'turns yellow', 'turns orange'], wide: false,
                          explain: 'Drain cleaner is alkaline, and litmus is blue in alkali.' }),
          rng => C(rng, { prompt: 'Red litmus and blue litmus are both dipped in pure water. What happens?', right: 'Neither changes colour', wrong: ['Both turn green, showing neutral', 'Both turn blue', 'Red turns blue, and blue turns red'],
                          explain: 'Pure water is neutral, so litmus does not change.' }),
          rng => C(rng, { prompt: 'Two acids both turn blue litmus red. What can litmus <strong>not</strong> tell you?', right: 'Which acid is stronger', wrong: ['That they are acids', 'That they are not alkalis', 'That they are not neutral'],
                          explain: 'Litmus only tells acid from alkali. Universal indicator or a pH meter shows how acidic.' })
        ] },

      { name: 'Properties of acids and bases', learn: 'props',
        items: [
          rng => C(rng, { prompt: 'Which of these is a common <strong>acid</strong>?', right: rng.pick(['hydrochloric acid', 'sulfuric acid', 'nitric acid']), wrong: ['sodium hydroxide', 'ammonia', 'calcium carbonate'], wide: false,
                          explain: 'Hydrochloric, sulfuric and nitric acids are common acids. The others are bases.' }),
          rng => C(rng, { prompt: 'Which of these is a <strong>base</strong>?', right: rng.pick(['sodium hydroxide', 'calcium carbonate', 'magnesium oxide', 'ammonia']), wrong: ['hydrochloric acid', 'vinegar', 'lemon juice'], wide: false,
                          explain: 'Metal oxides, hydroxides, carbonates and bicarbonates, and ammonia, are bases.' }),
          rng => C(rng, { prompt: 'Which property do some acids and some bases share?', right: 'They can be corrosive', wrong: ['They taste sour', 'They feel slippery', 'They turn litmus blue'],
                          explain: 'Both can be corrosive. Sour taste is typical of acids, a bitter taste and slippery feel of bases.' }),
          rng => C(rng, { prompt: 'Soap feels slippery and tastes bitter. It is probably…', right: 'a base', wrong: ['an acid', 'neutral', 'a strong acid'], wide: false,
                          explain: 'A slippery feel and bitter taste are properties of bases.' })
        ] },

      { name: 'Gas tests', learn: 'gases',
        items: [rng => {
          const rows = rng.sample(GAS_TESTS, 3);
          return Sci.match(rng, 'Match each substance to the test that identifies it.', rows.map(([g, t]) => [g, t]),
            'Hydrogen pops; oxygen relights a glowing splint; carbon dioxide turns limewater milky; water turns cobalt chloride paper pink.', { learn: 'gases' });
        }] },

      // Typed recall: the gas from its test, and the key words of the topic.
      { name: 'Name it', learn: 'gases',
        items: [
          rng => Sci.recall(rng, { prompt: 'A colourless gas is collected in a test tube. A lit splint held at its mouth goes out with a squeaky pop. Name the gas.',
            answer: 'hydrogen', explain: 'The squeaky pop is hydrogen burning with the oxygen in the air. Oxygen itself would relight a glowing splint instead.' }),
          rng => Sci.recall(rng, { prompt: 'A colourless gas is collected in a test tube. A glowing splint pushed into it relights. Name the gas.',
            answer: 'oxygen', explain: 'Oxygen is what things burn in, so more of it makes the glowing splint burst back into flame. Hydrogen gives a pop instead.' }),
          rng => Sci.recall(rng, { prompt: 'A colourless gas is bubbled through limewater, and the limewater turns milky. Name the gas.',
            answer: ['carbon dioxide', 'CO2'], near: ['carbon monoxide'],
            explain: 'Only carbon dioxide turns limewater milky. Carbon monoxide, with one less oxygen, does not.' }),
          rng => Sci.recall(rng, { prompt: 'A few drops of clear liquid form on a cold tube held over a candle flame. They turn blue cobalt chloride paper pink. What liquid do the drops contain?',
            answer: 'water', explain: 'Blue cobalt chloride paper turning pink is the test for water. It shows water is present, not that the liquid is pure.' }),
          rng => Sci.recall(rng, { learn: 'props', prompt: 'A base that dissolves in water has its own name. What is it?',
            answer: ['alkali', 'alkalis'], explain: 'A soluble base is an alkali, such as sodium hydroxide. “Alkaline” is the describing word: an alkali makes an alkaline solution.' }),
          rng => Sci.recall(rng, { learn: 'neutral', prompt: 'An acid and a base react and cancel each other out, making a salt. What is this kind of reaction called?',
            answer: ['neutralisation', 'neutralization'], also: ['neutralising', 'neutralizing'],
            explain: 'This is neutralisation: the pH moves towards 7. Antacids and garden lime both work this way.' }),
          rng => Sci.recall(rng, { learn: 'indicators', prompt: 'What is the general name for a substance, such as litmus, that changes colour to show whether a solution is acidic or alkaline?',
            answer: ['indicator', 'indicators', 'an indicator'],
            explain: 'Litmus, universal indicator and red cabbage juice are all indicators. A pH meter gives a number instead of a colour.' })
        ] },

      { name: 'pH at work', learn: 'everyday',
        items: [
          rng => C(rng, { prompt: 'Why does an antacid tablet help with indigestion caused by too much stomach acid?', right: 'It is a weak base that neutralises some acid',
            wrong: ['It is an acid that adds to the stomach acid', 'It is neutral, and simply dilutes the stomach acid', 'It turns the acid into a harmless gas'],
            explain: 'Antacids are mild bases: they react with excess acid and raise the pH.' }),
          rng => C(rng, { prompt: 'A farmer finds the soil is too acidic for the crop. What should they spread on it?', right: 'Lime, a base', wrong: ['Vinegar, an acid', 'Extra water, to dilute the acid', 'Sugar, to feed the crop'],
            explain: 'Lime is a base: it neutralises some of the acid and raises the soil’s pH.' }),
          rng => C(rng, { prompt: 'Why do oven and drain cleaners need warning labels, even though they are not acids?', right: 'Strong alkalis are corrosive too', wrong: ['They contain hidden acids', 'They are neutral, but poisonous to drink', 'They give off oxygen, which can explode'],
            explain: 'Strong bases (pH 13 to 14) are as corrosive as strong acids: corrosion is not only an acid property.' }),
          rng => C(rng, { learn: 'neutral', prompt: 'Complete the word equation for a neutralisation: <strong>acid + alkali →</strong> …', right: 'salt + water',
            wrong: ['salt + hydrogen', 'salt + water + carbon dioxide', 'a stronger acid + water'], wide: false,
            explain: 'An acid and an alkali cancel out to make a salt and water. Carbon dioxide only comes when the base is a carbonate; hydrogen comes from a metal.' }),
          rng => C(rng, { learn: 'neutral', prompt: 'Marble chips (calcium carbonate) fizz in acid. Complete the word equation: <strong>acid + metal carbonate →</strong> …', right: 'salt + water + carbon dioxide',
            wrong: ['salt + water', 'salt + hydrogen + carbon dioxide', 'salt + oxygen + water'], wide: false,
            explain: 'A carbonate gives a salt, water and carbon dioxide: the fizz is carbon dioxide, which turns limewater milky.' }),
          rng => C(rng, { learn: 'neutral', prompt: 'Magnesium ribbon fizzes in acid. Complete the word equation: <strong>acid + metal →</strong> …', right: 'salt + hydrogen',
            wrong: ['salt + water', 'salt + oxygen', 'salt + water + carbon dioxide'], wide: false,
            explain: 'A metal gives a salt and hydrogen: the gas pops with a lit splint. There is no carbon in magnesium, so no carbon dioxide.' })
        ] },

      { name: 'Working safely', learn: 'safety',
        items: [
          rng => C(rng, { prompt: 'Dilute acid splashes onto your hand. What should you do first?', right: 'Rinse it under running water and tell the teacher',
            wrong: ['Wipe it with a dry paper towel, then carry on working', 'Pour some alkali on it, to neutralise the acid', 'Wait to see whether it starts to sting or burn'],
            explain: 'Running water dilutes and removes it quickly. Adding another chemical can make things worse.' }),
          rng => C(rng, { prompt: 'Why should you wear safety glasses when using acids and alkalis?', right: 'Both can be corrosive, and eyes are easily damaged', wrong: ['To protect against heat from the Bunsen burner only', 'Because the solutions are bright colours', 'Only acids are corrosive, so they are for acids'],
            explain: 'Strong acids and strong alkalis can both damage eyes.' }),
          rng => C(rng, { prompt: 'An investigation works just as well with a dilute acid as with a concentrated one. Which should you use?', right: 'The dilute acid', wrong: ['The concentrated acid', 'Whichever reacts faster', 'A mixture of the two'], wide: false,
            explain: 'Use the most dilute solution that does the job: it is less corrosive. A faster reaction is no help if the result is the same.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Choosing a method', learn: 'indicators',
        items: [
          rng => C(rng, { prompt: 'You need to know whether a pool’s water is pH 7.2 or 7.6. What is the best method?', right: 'A pH meter', wrong: ['Litmus paper', 'Universal indicator', 'Red cabbage juice'], wide: false,
            explain: 'Universal indicator and litmus change colour over wide ranges of pH, so they cannot separate 7.2 from 7.6; a pH meter gives a number to a tenth or better. (Pool test kits use a special indicator for this narrow range.)' }),
          rng => C(rng, { prompt: 'You only need to know whether a cleaning product is acidic or alkaline. What is the simplest test that is enough?', right: 'Litmus paper', wrong: ['Limewater', 'Blue cobalt chloride paper', 'A glowing splint'], wide: false,
            explain: 'Litmus tells acid from alkali, which is all you need here. Limewater, cobalt chloride paper and a glowing splint test for carbon dioxide, water and oxygen, not pH.' }),
          rng => C(rng, { prompt: 'A solution is deeply coloured purple, so an indicator colour would be hard to see. What should you use?', right: 'A pH meter', wrong: ['Universal indicator', 'Litmus paper', 'Red cabbage juice'], wide: false,
            explain: 'A coloured solution hides indicator colours; a meter reads pH electrically.' })
        ] },

      { challenge: 'only', name: 'A natural indicator', learn: 'indicators',
        items: [Sci.gen(rng => {
          const table = [['red', 'acidic (pH 1–3)'], ['purple', 'about neutral (pH 6–7)'], ['blue-green', 'alkaline (pH 8–11)'], ['yellow', 'strongly alkaline (pH 12–14)']];
          const k = rng.int(0, 3);
          const sub = [['lemon juice', 'tap water', 'baking soda solution', 'drain cleaner'], ['vinegar', 'milk', 'soapy water', 'oven cleaner']][rng.int(0, 1)];
          return C(rng, { prompt: 'Red cabbage juice was added to some known solutions:' + Sci.table(['pH', 'Colour'], [['2', 'red'], ['7', 'purple'], ['10', 'blue-green'], ['13', 'yellow']]) +
                           `It turns <strong>${table[k][0]}</strong> in an unknown solution. The unknown is most likely…`,
            right: sub[k], wrong: sub.filter((_, i) => i !== k), wide: false,
            explain: `${table[k][0]} matches ${table[k][1]}, which fits ${sub[k]}.` });
        })] },

      { challenge: 'only', name: 'Drawing conclusions', learn: 'gases',
        items: [
          rng => C(rng, { prompt: 'A gas is tested: a glowing splint does <strong>not</strong> relight, a lit splint goes out without a pop, and limewater turns milky. What is it?',
            right: 'carbon dioxide', wrong: ['oxygen', 'hydrogen', 'carbon monoxide'], wide: false,
            explain: 'Only one test is positive: limewater, which identifies carbon dioxide. (It also puts out flames.)' }),
          rng => C(rng, { prompt: 'Magnesium ribbon fizzes in hydrochloric acid. A lit splint at the mouth of the tube gives a squeaky pop. What can you conclude?',
            right: 'The gas is hydrogen', wrong: ['The gas is oxygen', 'The gas is carbon dioxide', 'No gas was made'], wide: false,
            explain: 'The squeaky pop is the test for hydrogen. Metals such as magnesium give hydrogen with acids.' }),
          rng => C(rng, { prompt: 'A clear liquid from a reaction turns blue cobalt chloride paper pink. What does this show?',
            right: 'It contains water', wrong: ['It is pure water', 'It is an acid', 'It is an alkaline solution'], wide: false,
            explain: 'Cobalt chloride shows water is present, not that the liquid is pure water.' })
        ] },

      { challenge: 'only', name: 'Changing the pH', learn: 'ph',
        items: [
          rng => C(rng, { prompt: 'An acid of pH 2 is diluted a lot with water. Its pH…', right: 'rises towards 7, but stays below it', wrong: ['falls below 2, as there is more liquid', 'rises past 7, becoming alkaline', 'stays at 2: the acid is still there'],
            explain: 'Water makes the acid less concentrated, so less acidic: the pH moves up towards 7. Water alone cannot make it alkaline.' }),
          rng => C(rng, { prompt: 'Alkali is slowly added to an acid containing universal indicator, until the solution is just neutral. What colour change do you see?', right: 'Red, then orange and yellow, then green',
            wrong: ['Purple, then blue, then green', 'Green, then yellow and orange, then red', 'Red, then green, then blue and purple'],
            explain: 'The pH rises as the acid is used up, so the colour moves along the scale from red towards green (neutral).' }),
          rng => C(rng, { prompt: 'Which solution is more acidic: pH 3 or pH 5?', right: 'pH 3', wrong: ['pH 5', 'They are equally acidic', 'You cannot tell from pH'], wide: false,
            explain: 'Lower pH means more acidic.' })
        ] },

      { challenge: 'only', name: 'Safety in context', learn: 'safety',
        items: [
          rng => C(rng, { prompt: 'Why should cleaning products never be mixed, or poured into old drink bottles?',
            right: 'They may react dangerously, or be drunk by mistake', wrong: ['Mixing them makes a stronger, better cleaner', 'Drink bottles are too thin to hold cleaners', 'There is no real risk if the lid is on tight'],
            explain: 'Mixing can release harmful gases, and an unlabelled drink bottle invites accidental poisoning.' }),
          rng => C(rng, { prompt: 'In a workplace, what tells workers how to handle a corrosive substance safely?', right: 'Its label and safety data sheet', wrong: ['Its colour and how strong it smells', 'Asking a co-worker who has used it', 'The price printed on the container'],
            explain: 'Hazard labels and safety data sheets give the risks and the protective equipment needed.' })
        ] }
    ]
  });


  // ═══ 9.4 Motion and forces ════════════════════════════════════════════════
  // Knowledge: Motion and forces (Motion and forces, Year 9, pp. 26–27).
  // Practices: variables for a motion experiment; position–time graphs;
  // net force from free-body diagrams; reliability of results.

  /** Points along a curve, for a speeding-up or slowing-down section of an x–t graph. */
  const curve = (t0, t1, x0, x1, speedingUp) => Array.from({ length: 21 }, (_, i) => {
    const f = i / 20;
    return [t0 + (t1 - t0) * f, x0 + (x1 - x0) * (speedingUp ? f * f : 1 - (1 - f) * (1 - f))];
  });
  const XT = { xLabel: 'Time (s)', yLabel: 'Position (m)' };

  Sci.topic({
    id: 's9e4', unit: 'electricity-forces',
    title: 'Motion and Forces',
    blurb: 'Net force, balanced and unbalanced forces, and what position–time graphs say about motion.',
    hint: 'Add forces in the same direction; subtract forces in opposite directions. Zero net force: the object stays still or keeps a constant speed ' +
          'in a straight line. Unbalanced: its motion changes. On a position–time graph: flat is stopped, straight is constant speed, steeper is faster, curved is changing speed.',

    learn: [
      { id: 'newton', title: 'Forces',
        text: '<p>A force is a push or a pull, measured in <strong>newtons (N)</strong>, named for Isaac Newton, who developed the laws of motion.</p>' },
      { id: 'net', title: 'Net force', diagram: { w: 260, h: 110 },
        draw(d) { SciDia.forceDiagram(d, { left: 30, right: 80 }); },
        text: '<p>The <strong>net force</strong> is all the forces combined. Opposite directions subtract: 80 − 30 = <strong>50 N to the right</strong>. Same direction adds.</p>' },
      { id: 'balanced', title: 'Balanced forces',
        text: '<p>When the net force is <strong>zero</strong>, an object at rest stays at rest, and a moving object keeps moving at a <strong>constant speed in a straight line</strong>.</p>' },
      { id: 'unbalanced', title: 'Unbalanced forces',
        text: '<p>When the net force is not zero, the motion changes: the object speeds up, slows down or changes direction. A larger unbalanced force changes it more in the same time: a trolley pushed harder speeds up more quickly.</p>' },
      { id: 'xt', title: 'Position–time graphs', wide: true, diagram: { w: 300, h: 190 },
        draw(d) { SciDia.graph(d, { xMax: 10, yMax: 40, xStep: 2, yStep: 10, ...XT,
          series: [{ points: [[0, 0], [2, 10], [4, 20]] }, { points: [[4, 20], [6, 20]], dots: false }, { points: curve(6, 10, 20, 40, true), dots: false }] }); },
        text: '<ul><li><strong>Straight sloping line</strong>: constant speed. Steeper is faster.</li><li><strong>Flat line</strong>: stationary.</li>' +
              '<li><strong>Curve</strong>: changing speed; getting steeper means speeding up.</li></ul><p>Here: steady 5 m/s, stopped from 4 s to 6 s, then speeding up.</p>' },
      { id: 'variables', title: 'A good motion experiment',
        text: '<ul><li><strong>Independent</strong> variable: what you change (the height of a ramp).</li><li><strong>Dependent</strong>: what you measure (the time to roll down).</li>' +
              '<li><strong>Controlled</strong>: what you keep the same (the trolley, the ramp’s length and surface).</li><li>Repeat and average to make results more reliable.</li></ul>' }
    ],

    examples: [
      {
        title: 'Example 1: net force',
        diagram: { w: 260, h: 150 }, draw(d) { SciDia.forceDiagram(d, { left: 120, right: 200, up: 50, down: 50 }); },
        steps: ['Up and down: 50 N each way, so they balance.', 'Left and right: 200 − 120 = 80 N, towards the larger force.'],
        result: 'Net force: 80 N to the right, so the box speeds up to the right'
      },
      {
        title: 'Example 2: reading a position–time graph',
        diagram: { w: 300, h: 190 },
        draw(d) { SciDia.graph(d, { xMax: 10, yMax: 30, xStep: 2, yStep: 10, ...XT, series: [{ points: [[0, 0], [4, 20], [7, 20], [10, 30]] }] }); },
        steps: ['0 to 4 s: a straight line, rising 20 m in 4 s: a constant 5 m/s.', '4 to 7 s: flat, so stationary.', '7 to 10 s: straight, but less steep: 10 m in 3 s, slower than before.'],
        result: 'Steady, stopped, then steady but slower'
      }
    ],

    slots: [
      { name: 'Calculate the net force', learn: 'net',
        items: [Sci.gen((rng, diff) => {
          const a = rng.int(2, 20) * 10, b = rng.intExcept(2, 20, [a / 10]) * 10;
          const vert = diff !== 'core';
          const v = rng.int(3, 12) * 10;
          const forces = { left: a, right: b, ...(vert ? { up: v, down: v } : {}) };
          return { prompt: 'What is the size of the net force on the box?', diagram: { w: 260, h: vert ? 160 : 110 }, draw: d => SciDia.forceDiagram(d, forces),
                   input: { kind: 'number', answer: Math.abs(a - b), suffix: 'N', width: 70 },
                   explain: (vert ? 'Up and down balance. ' : '') + `Opposite forces subtract: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} N, towards the ${a > b ? 'left' : 'right'}.` };
        })] },

      { name: 'Which way?', learn: 'net',
        items: [Sci.gen(rng => {
          const k = rng.int(0, 2), a = rng.int(2, 15) * 10;
          const b = k === 2 ? a : rng.intExcept(2, 15, [a / 10]) * 10;
          const forces = { left: a, right: b };
          const right = a === b ? 'There is no net force: they balance' : a > b ? 'To the left' : 'To the right';
          return C(rng, { prompt: 'Which way does the net force act?', diagram: { w: 260, h: 110 }, draw: d => SciDia.forceDiagram(d, forces),
            right, wrong: ['To the left', 'To the right', 'There is no net force: they balance', 'Upwards'].filter(x => x !== right).slice(0, 3), wide: false,
            explain: a === b ? `Both are ${a} N, so the net force is zero.` : `The larger force is ${Math.max(a, b)} N to the ${a > b ? 'left' : 'right'}, so the net force is that way.` });
        })] },

      { name: 'Balanced or unbalanced?', learn: 'balanced',
        items: [
          ...[['A car drives along a straight motorway at a steady 100 km/h.', true], ['A book rests on a table.', true], ['A skydiver falls at a constant speed.', true],
              ['A trolley speeds up while it is being pushed.', false], ['A cyclist brakes and slows down.', false], ['A netball speeds up in a player’s hands as it is thrown.', false]]
            .map(([s, bal]) => rng => C(rng, { learn: bal ? 'balanced' : 'unbalanced', prompt: s + ' Are the forces on it balanced or unbalanced?',
              right: bal ? 'Balanced: the net force is zero' : 'Unbalanced: there is a net force', options: ['Balanced: the net force is zero', 'Unbalanced: there is a net force'],
              explain: bal ? 'Staying still, or moving at a constant speed in a straight line, means the net force is zero.' : 'Its speed is changing, so there must be a net force.' }))
        ] },

      { name: 'What happens next?', learn: 'balanced',
        items: [
          rng => C(rng, { prompt: 'A hockey puck slides across smooth ice. Imagine no friction at all: no net force acts on it. What does it do?', right: 'Keeps going at the same speed and direction',
            wrong: ['Slows down and stops, as the push it was given runs out', 'Speeds up, since nothing holds it back', 'Curves gently to one side, then stops'],
            explain: 'Zero net force on a moving object: it keeps a constant speed in a straight line. A moving object does not carry a supply of push that runs out; on real ice, friction is what slows it.' }),
          rng => C(rng, { prompt: 'A parked car has no net force on it. What does it do?', right: 'Stays at rest', wrong: ['Starts rolling slowly', 'Speeds up', 'Moves at a constant speed'], wide: false,
            explain: 'An object at rest with zero net force stays at rest.' }),
          rng => C(rng, { learn: 'unbalanced', prompt: 'A moving cyclist stops pedalling. Friction and air resistance give a net force backwards. What happens?', right: 'The cyclist slows down',
            wrong: ['The cyclist keeps a constant speed', 'The cyclist speeds up', 'The cyclist stops instantly'], explain: 'A net force against the motion slows it down.' }),
          rng => C(rng, { learn: 'unbalanced', prompt: 'A rowing crew pulls harder, so the forward force is bigger than the drag. What happens?', right: 'The boat speeds up',
            wrong: ['The boat keeps a constant speed', 'The boat slows down', 'The boat stops'], wide: false, explain: 'A net force forwards makes it speed up.' })
        ] },

      { name: 'Bigger forces, bigger changes', learn: 'unbalanced',
        items: [
          rng => C(rng, { prompt: 'Two identical trolleys are pushed for the same time. Trolley A gets a 10 N push, trolley B a 20 N push. Which speeds up more quickly?', right: 'Trolley B',
            wrong: ['Trolley A', 'They speed up equally', 'Neither: pushing does not change speed'], wide: false, explain: 'A larger unbalanced force causes a larger change in motion in the same time.' }),
          rng => C(rng, { prompt: 'A footballer kicks a ball softly, then much harder. Why does the hard kick send it off faster?', right: 'A larger force changes its motion more',
            wrong: ['A hard kick gives the ball more force to carry with it', 'A soft kick does not apply a force', 'Air resistance disappears'],
            explain: 'A bigger unbalanced force makes a bigger change in speed over the same short time. Once the ball leaves the boot, it carries no force with it.' })
        ] },

      { name: 'What the graph shows', learn: 'xt',
        items: [Sci.gen(rng => {
          const k = rng.int(0, 3);
          const series = [[{ points: [[0, 15], [10, 15]] }], [{ points: [[0, 0], [10, 30]] }], [{ points: curve(0, 10, 0, 30, true), dots: false }], [{ points: curve(0, 10, 0, 30, false), dots: false }]][k];
          const opts = ['It is stationary', 'It moves at a constant speed', 'It is speeding up', 'It is slowing down'];
          return C(rng, { prompt: 'What is the object doing?', diagram: { w: 280, h: 180 }, draw: d => SciDia.graph(d, { xMax: 10, yMax: 30, xStep: 2, yStep: 10, ...XT, series }),
            right: opts[k], options: opts,
            explain: ['A flat line: its position is not changing.', 'A straight sloping line: the same distance every second.', 'The curve gets steeper: it covers more distance each second.', 'The curve gets flatter: it covers less distance each second.'][k] });
        })] },

      { name: 'Which is faster?', learn: 'xt',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 4) * 10, b = rng.intExcept(1, 4, [a / 10]) * 10;
          return C(rng, { prompt: 'Two runners, A and B. Which is faster?', diagram: { w: 280, h: 180 },
            draw: d => SciDia.graph(d, { xMax: 10, yMax: 40, xStep: 2, yStep: 10, ...XT, series: [{ points: [[0, 0], [10, a]], label: 'A' }, { points: [[0, 0], [10, b]], label: 'B' }] }),
            right: a > b ? 'A' : 'B', wrong: [a > b ? 'B' : 'A', 'Neither: they have the same speed'], wide: false,
            explain: `${a > b ? 'A' : 'B'}’s line is steeper: it goes ${Math.max(a, b)} m in 10 s, against ${Math.min(a, b)} m.` });
        })] },

      { name: 'When was it stopped?', learn: 'xt',
        items: [Sci.gen(rng => {
          const t1 = rng.int(1, 4) * 2, t2 = t1 + rng.pick([2, 4]);
          const x1 = rng.int(1, 3) * 10;
          const pts = [[0, 0], [t1, x1], [t2, x1], [Math.min(t2 + 4, 14), Math.min(x1 + 10 * rng.int(1, 2), 40)]];
          const right = `From ${t1} s to ${t2} s`;
          const wrong = [`From 0 s to ${t1} s`, `From ${t2} s to ${pts[3][0]} s`, `At ${t1} s only`];
          return C(rng, { prompt: 'During which time was the object stationary?', diagram: { w: 300, h: 180 },
            draw: d => SciDia.graph(d, { xMax: 14, yMax: 40, xStep: 2, yStep: 10, ...XT, series: [{ points: pts }] }), right, wrong, wide: false,
            explain: `The line is flat from ${t1} s to ${t2} s: the position stays at ${x1} m.` });
        })] },

      { name: 'Speed, distance and time', learn: 'xt',
        items: [
          // From words.
          Sci.gen(rng => {
            const v = rng.int(2, 12), t = rng.pick([4, 5, 8, 10, 20]), x = v * t;
            const who = rng.pick(['A cyclist', 'A runner', 'A remote-control car', 'A kererū']);
            return { prompt: `${who} travels ${x} m in ${t} s at a steady speed. What is its speed?`,
                     input: { kind: 'number', answer: v, suffix: 'm/s', width: 70 },
                     explain: m(`\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}} = \\dfrac{${x}}{${t}} = ${v}`) + ' m/s.' };
          }),
          // Distance, keeping the balance.
          Sci.gen(rng => {
            const v = rng.int(2, 9), t = rng.pick([5, 10, 15, 20, 30]);
            const who = rng.pick(['A cyclist', 'A runner', 'A skateboarder', 'A tractor']);
            return { prompt: `${who} moves at a steady ${v} m/s for ${t} s. How far does it go?`,
                     input: { kind: 'number', answer: v * t, suffix: 'm', width: 80 },
                     hints: ['Start from speed = distance / time.', 'Multiply both sides by the time.'],
                     explain: 'Start from ' + m('\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}') + '. Multiply both sides by the time: ' +
                              m(`\\text{distance} = \\text{speed} \\times \\text{time} = ${v} \\times ${t} = ${v * t}`) + ' m.' };
          }),
          // From the graph.
          Sci.gen(rng => {
            const v = rng.int(1, 5), t = rng.pick([4, 5, 8, 10]), x = v * t;
            return { prompt: 'What is the object’s speed?', diagram: { w: 280, h: 180 },
                     draw: d => SciDia.graph(d, { xMax: 10, yMax: Math.max(10, Math.ceil(x / 10) * 10), xStep: 2, ...XT, series: [{ points: [[0, 0], [t, x]] }] }),
                     input: { kind: 'number', answer: v, suffix: 'm/s', width: 70 },
                     explain: `It moves ${x} m in ${t} s: ` + m(`\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}} = \\dfrac{${x}}{${t}} = ${v}`) + ' m/s.' };
          })
        ] },

      { name: 'Planning the experiment', learn: 'variables',
        items: [
          rng => C(rng, { prompt: 'Sam rolls a trolley down a ramp at different heights and times how long it takes. What is the <strong>independent</strong> variable?', right: 'The height of the ramp',
            wrong: ['The time taken', 'The mass of the trolley', 'The length of the ramp'], wide: false,
            explain: 'The independent variable is the one Sam changes on purpose: the height. The time is what he measures, and the trolley and ramp length stay the same.' }),
          rng => C(rng, { prompt: 'Sam rolls a trolley down a ramp at different heights and times how long it takes. What is the <strong>dependent</strong> variable?', right: 'The time taken',
            wrong: ['The height of the ramp', 'The mass of the trolley', 'The length of the ramp'], wide: false,
            explain: 'The dependent variable is the one Sam measures: the time, which depends on the height he chose.' }),
          rng => C(rng, { prompt: 'Sam rolls a trolley down a ramp at different heights. Which must stay the same for a fair test?', right: 'The trolley and the ramp’s length and surface',
            wrong: ['The height of the ramp on every run', 'The time the trolley takes each run', 'Nothing: the trolley rolls the same way each time'], explain: 'Everything except the height is controlled, so only the height can cause the difference.' }),
          rng => C(rng, { prompt: 'Why should Sam time each height three times and average?', right: 'To make the results more reliable', wrong: ['To make the trolley faster', 'Because one result is always wrong', 'To change the independent variable'],
            explain: 'Repeats reduce the effect of random errors, such as reaction time with a stopwatch.' })
        ] },

      // Typed recall: forces and motion words.
      { name: 'Name the term', learn: 'newton',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the unit of force?', answer: ['newton', 'newtons'],
            explain: 'Force is measured in newtons (N), named after Isaac Newton. The pascal is the unit of pressure.' }),
          rng => Sci.recall(rng, { prompt: 'What is the pull between masses called, the force that keeps us on the ground and the Moon in orbit?',
            answer: ['gravity', 'gravitation', 'gravitational force'],
            explain: 'Gravity pulls every object towards Earth’s centre. The same pull keeps the Moon in orbit around Earth.' }),
          rng => Sci.recall(rng, { prompt: 'What is the force between two surfaces that opposes one sliding over the other?', answer: ['friction', 'frictional force'],
            explain: 'Friction acts against sliding. It is why a puck on real ice slows down, and why brakes work.' }),
          rng => Sci.recall(rng, { prompt: 'What is the force that opposes an object moving through the air?', answer: ['air resistance', 'drag'],
            explain: 'Air resistance (drag) grows as an object goes faster; it balances a skydiver’s weight at a steady speed.' }),
          rng => Sci.recall(rng, { learn: 'net', prompt: 'What is the single force that has the same effect as all the forces on an object combined?', answer: ['net force', 'resultant force', 'resultant'],
            explain: 'The net force is all the forces combined: subtract opposite forces, add forces in the same direction.' }),
          rng => Sci.recall(rng, { learn: 'balanced', prompt: 'When the net force on an object is zero, its forces are said to be… (one word)', answer: 'balanced', near: ['unbalanced'],
            explain: 'Forces that cancel are balanced: the object stays still or keeps a steady speed in a straight line.' }),
          rng => Sci.recall(rng, { learn: 'xt', prompt: 'On a position–time graph, a flat line shows the object is… (one word)', answer: ['stationary', 'stopped', 'still', 'motionless'],
            also: ['resting'], explain: 'A flat line means the position is not changing: the object is stationary.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Find the missing force', learn: 'balanced',
        items: [Sci.gen(rng => {
          const a = rng.int(3, 15) * 10, b = rng.int(1, 8) * 10;
          return { prompt: `A sled moves at a constant speed in a straight line. It is pulled forward with a force F, against friction of ${a} N and air resistance of ${b} N. What is F?`,
                   input: { kind: 'number', answer: a + b, suffix: 'N', width: 70 },
                   explain: `Constant speed in a straight line means the net force is zero, so the forward pull balances both backward forces: ${a} + ${b} = ${a + b} N.` };
        })] },

      { challenge: 'only', name: 'Several forces', learn: 'net',
        items: [Sci.gen(rng => {
          const drive = rng.int(15, 40) * 100, fr = rng.int(2, 6) * 100, air = rng.int(3, 9) * 100;
          const net = drive - fr - air;
          return { prompt: `A car’s engine gives a driving force of ${drive} N. Friction is ${fr} N and air resistance ${air} N, both backwards. What is the net force?`,
                   input: { kind: 'number', answer: net, suffix: 'N', width: 80 },
                   explain: `The backward forces add: ${fr} + ${air} = ${fr + air} N. Net: ${drive} − ${fr + air} = ${net} N forwards, so the car speeds up.` };
        })] },

      { challenge: 'only', name: 'Telling the story', learn: 'xt',
        items: [
          rng => C(rng, { prompt: 'Mere walks to the dairy at a steady speed, waits inside, then walks home at the same speed. Which position–time graph fits?',
            right: 'Sloping up, flat, then sloping back down to zero', wrong: ['Sloping up, then flat, then sloping up again', 'Curving up, flat, then curving back down', 'Flat, then sloping up, then flat again'],
            explain: 'Moving away: position rises steadily. Waiting: flat. Walking home: position falls steadily back to the start.' }),
          rng => C(rng, { prompt: 'A car pulls away from traffic lights, getting faster and faster. What shape is its position–time graph?',
            right: 'A curve that gets steeper', wrong: ['A straight sloping line', 'A flat line', 'A curve that gets flatter'],
            explain: 'Speeding up means more distance each second, so the slope increases.' }),
          rng => C(rng, { prompt: 'A ball rolls along the floor and gradually comes to rest. What shape is its position–time graph?',
            right: 'A curve that levels off until flat', wrong: ['A curve that gets steeper and steeper', 'A straight line sloping upwards', 'A line sloping back down to zero'],
            explain: 'Slowing down: less distance each second, so the slope decreases until the line is flat.' })
        ] },

      { challenge: 'only', name: 'Reliable results', learn: 'variables',
        items: [
          rng => C(rng, { prompt: 'Timing a 2-second roll with a hand stopwatch gives quite different results each time. Which change would improve accuracy most?',
            right: 'Use light gates connected to a timer', wrong: ['Use a bigger stopwatch', 'Time it only once', 'Round each time to the nearest second'],
            explain: 'Reaction time is a big error compared with 2 s. Light gates remove it.' }),
          rng => C(rng, { prompt: 'Three times for one height are 2.1 s, 2.2 s and 3.9 s. What should Sam do with 3.9 s?',
            right: 'Repeat that run; if 3.9 s was a mistake, leave it out', wrong: ['Include it: every result counts the same in an average', 'Change the other two results so they match it', 'Use 3.9 s as the answer, because it is the largest'],
            explain: 'A result far from the others is an outlier and suggests a mistake. Repeating the run shows whether it is real; if not, leave it out of the average. Changing other data is never allowed.' }),
          rng => C(rng, { prompt: 'Why is a longer ramp easier to time accurately than a very short one?',
            right: 'Reaction-time errors are a smaller part of a longer time', wrong: ['The trolley goes slower on long ramps, so it is easier to see', 'Short ramps can never be made into fair tests', 'Long ramps have less friction on each metre'],
            explain: 'A fixed error of about 0.2 s matters much less in 5 s than in 1 s.' })
        ] },

      { challenge: 'only', name: 'No force needed to keep going', learn: 'balanced',
        items: [
          rng => C(rng, { prompt: 'A space probe far from any planet turns its engines off. What happens to it?', right: 'It keeps moving at a steady speed in a straight line',
            wrong: ['It gradually slows down and stops once its push runs out', 'It slowly falls back to Earth', 'It speeds up, with nothing to slow it down'], explain: 'With no net force, nothing changes its motion. On Earth, friction is what usually slows things.' }),
          rng => C(rng, { prompt: 'Why does a car need its engine running just to keep a constant speed on a flat road?', right: 'To balance friction and air resistance',
            wrong: ['Because moving objects need a net force to keep moving', 'To make the car speed up', 'Because the road is pulling it backwards with gravity'],
            explain: 'The engine’s force balances the resistive forces. Constant speed needs zero net force, not a forward net force.' })
        ] }
    ]
  });


  // ═══ 9.5 Pressure ═════════════════════════════════════════════════════════
  // Knowledge: Pressure (Motion and forces, Year 9, p. 27).
  // Practices: calculate pressure, force and area; justify everyday designs
  // by contact area; accuracy of measurements.

  const P_SHAPES = [
    { what: 'a crate', lo: 200, hi: 1200 }, { what: 'a fridge', lo: 400, hi: 1000 }, { what: 'a statue', lo: 1000, hi: 6000 }, { what: 'a stack of books', lo: 50, hi: 300 }
  ];

  Sci.topic({
    id: 's9e5', unit: 'electricity-forces',
    title: 'Pressure',
    blurb: 'How much force acts on each square metre: why knives are sharp and snowshoes are wide.',
    hint: 'Pressure = force/area, P = F/A. With force in newtons and area in m², pressure is in pascals (Pa), which is N/m². The same force on a smaller area gives a greater pressure. ' +
          'To find force or area, keep the balance: multiply both sides by A to get F = PA, then divide both sides by P to get A = F/P.',

    learn: [
      { id: 'pressure', title: 'Pressure',
        text: '<p>Pressure is the force acting at right angles to a surface, divided by the area it acts on:</p>' +
              '<p style="text-align:center">' + m('\\text{pressure} = \\dfrac{\\text{force}}{\\text{area}}') + ', or ' + m('P = \\dfrac{F}{A}') + '</p>' +
              '<p>Force in newtons (N), area in square metres (m²): pressure in <strong>pascals (Pa)</strong>. 1 Pa = 1 N/m².</p>' },
      { id: 'area', title: 'Small area, big pressure',
        text: '<p>For the same force, a <strong>smaller</strong> area gives a <strong>greater</strong> pressure, and a larger area a lower one.</p>' +
              '<ul><li>High pressure: an axe blade, a knife edge, a drawing pin’s point.</li><li>Low pressure: a hammer face, snowshoes, wide tractor tyres.</li></ul>' },
      { id: 'rearrange', title: 'Finding force or area',
        text: '<p>Start from ' + m('P = \\dfrac{F}{A}') + ' and do the same to both sides, so the equation stays balanced.</p>' +
              '<p>Multiply both sides by ' + m('A') + ': ' + m('PA = F') + ', so ' + m('F = PA') + '.</p>' +
              '<p>Then divide both sides by ' + m('P') + ': ' + m('A = \\dfrac{F}{P}') + '.</p>' },
      { id: 'units', title: 'Other units',
        text: '<p>For small areas, N/cm² is handy: 120 N on 4 cm² is 30 N/cm². Keep the units together: newtons and cm² give N/cm²; newtons and m² give Pa.</p>' },
      { id: 'accuracy', title: 'Measuring well',
        text: '<p>Measure force with a newton meter (spring balance) and lengths with a ruler, then calculate the area. Small lengths need careful measuring: a 1 mm error on a 1 cm edge is 10%.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: calculating pressure',
        steps: ['A crate weighs 600 N and rests on a base of 0.5 m².', m('\\text{pressure} = \\dfrac{600}{0.5} = 1200') + ' Pa.'],
        result: '1200 Pa'
      },
      {
        title: 'Example 2: same force, different area',
        steps: ['A 700 N person stands in boots with 0.05 m² of sole: ' + m('P = \\dfrac{700}{0.05} = 14\\,000') + ' Pa.',
                'On snowshoes with 0.35 m²: ' + m('P = \\dfrac{700}{0.35} = 2000') + ' Pa.', 'Seven times the area, one seventh of the pressure: they sink in less.'],
        result: 'Snowshoes spread the force over a larger area'
      }
    ],

    slots: [
      { name: 'Calculate pressure', learn: 'pressure',
        items: [Sci.gen((rng, diff) => {
          const s = rng.pick(P_SHAPES);
          const A = diff === 'core' ? rng.pick([1, 2, 4, 5]) : rng.pick([0.5, 0.2, 0.25, 2, 4]);
          const P = rng.int(2, 30) * 50;
          const F = +(P * A).toFixed(2);
          return { prompt: `${s.what[0].toUpperCase() + s.what.slice(1)} pushes down with a force of ${Fmt.num(F)} N on an area of ${Fmt.num(A)} m². What pressure does it exert?`,
                   input: { kind: 'number', answer: P, suffix: 'Pa', width: 90 },
                   explain: m(`P = \\dfrac{F}{A} = \\dfrac{${F}}{${A}} = ${P}`) + ' Pa' };
        })] },

      { name: 'Pressure in N/cm²', learn: 'units',
        items: [Sci.gen(rng => {
          const A = rng.int(2, 12), P = rng.int(2, 25);
          return { prompt: `A force of ${A * P} N acts on an area of ${A} cm². What is the pressure?`,
                   input: { kind: 'number', answer: P, suffix: 'N/cm²', width: 70 },
                   explain: m(`P = \\dfrac{${A * P}}{${A}} = ${P}`) + ' N/cm².' };
        })] },

      { name: 'Calculate force', learn: 'rearrange',
        items: [Sci.gen(rng => {
          const A = rng.pick([0.5, 2, 3, 4, 10]), P = rng.int(2, 20) * 100;
          return { prompt: `Air pushes on a window of area ${Fmt.num(A)} m² with a pressure of ${P} Pa. What force does it exert on the window?`,
                   input: { kind: 'number', answer: +(P * A).toFixed(2), suffix: 'N', width: 90 },
                   explain: m(`\\text{force} = \\text{pressure} \\times \\text{area} = ${P} \\times ${A} = ${Fmt.num(+(P * A).toFixed(2))}`) + ' N' };
        })] },

      { name: 'Calculate area', learn: 'rearrange',
        items: [Sci.gen(rng => {
          const A = rng.pick([2, 4, 5, 10]), P = rng.int(2, 9) * 100;
          return { prompt: `A load of ${A * P} N exerts a pressure of ${P} Pa on the ground. Over what area is it spread?`,
                   input: { kind: 'number', answer: A, suffix: 'm²', width: 70 },
                   explain: m(`A = \\dfrac{F}{P} = \\dfrac{${A * P}}{${P}} = ${A}`) + ' m²' };
        })] },

      { name: 'Which gives more pressure?', learn: 'area',
        items: [Sci.gen(rng => {
          const F = rng.int(2, 9) * 100, a = rng.pick([0.1, 0.2, 0.5]), b = rng.pick([1, 2, 4]);
          const first = rng.chance();
          const [A1, A2] = first ? [a, b] : [b, a];
          return C(rng, { prompt: `The same ${F} N box is placed on surface X (contact area ${A1} m²) and on surface Y (contact area ${A2} m²). Where is the pressure greater?`,
            right: A1 < A2 ? 'On X' : 'On Y', wrong: [A1 < A2 ? 'On Y' : 'On X', 'It is the same: the force is the same'], wide: false,
            explain: `Same force, smaller area, greater pressure: ${A1 < A2 ? 'X' : 'Y'} has the smaller area.` });
        }),
        // Halve or double the area: the weight stays the same.
        Sci.gen(rng => {
          const P = rng.int(2, 9) * 100, half = rng.chance();
          const now = half ? 2 * P : P / 2;
          return C(rng, { prompt: `A box exerts a pressure of ${P} Pa on the floor. It is turned onto a face with <strong>${half ? 'half' : 'twice'}</strong> the area. What pressure does it exert now?`,
            right: `${now} Pa`, wrong: [`${half ? P / 2 : 2 * P} Pa`, `${P} Pa`, `${half ? 4 * P : P / 4} Pa`], wide: false,
            explain: `The box’s weight, the force, is the same. In ` + m('P = \\dfrac{F}{A}') + `, ${half ? 'halving the area doubles' : 'doubling the area halves'} the pressure: ${now} Pa.` });
        }),
        rng => C(rng, { prompt: 'A 50 000 N elephant stands on four feet with a total area of 0.5 m². A 500 N person stands with all their weight on one stiletto heel of area 0.0001 m² (1 cm²). Which exerts the greater pressure on the floor?',
          right: 'The stiletto heel', wrong: ['The elephant', 'They are the same'], wide: false,
          explain: 'Elephant: ' + m('P = \\dfrac{50\\,000}{0.5} = 100\\,000') + ' Pa. Heel: ' + m('P = \\dfrac{500}{0.0001} = 5\\,000\\,000') +
                   ' Pa, fifty times more. A small force on a tiny area can beat a huge force on a large one.' })] },

      { name: 'Pressure in everyday life', learn: 'area',
        items: [
          ['Why is a knife sharpened to a thin edge?', 'A thin edge has a tiny area, so the pressure is high',
           ['A thin edge spreads the force out over the food', 'The thin edge makes the knife lighter to lift', 'The thin edge pushes with a bigger force than a blunt one'],
           'Your push is the same force either way; a thin edge puts it on a tiny area, so the pressure is high enough to cut.'],
          ['Why do snowshoes stop you sinking into soft snow?', 'They spread your weight over a larger area',
           ['They make you lighter, so you push down less', 'They increase the pressure, packing the snow firm', 'They melt the snow underneath into hard ice'],
           'Your weight does not change; spread over a larger area, it gives a lower pressure, so the snow holds you up.'],
          ['Why do tractors that work in soft paddocks have very wide tyres?', 'A larger area gives a lower pressure on the soil',
           ['Wide tyres increase the pressure, giving a better grip', 'Wide tyres make the tractor lighter, so it sinks less', 'Wide tyres turn more slowly, so they dig in less'],
           'The tractor weighs the same with any tyres; wider tyres spread that weight, so the pressure on the soft soil is lower.'],
          ['Why does a drawing pin have a sharp point and a wide flat head?', 'High pressure at the point, low pressure on your thumb',
           ['Both ends give the same pressure, as the force is the same', 'The head raises the pressure on your thumb to push harder', 'The point makes the pin lighter, so it goes in easily'],
           'The same force acts at both ends. The point’s tiny area makes a high pressure that pierces the board; the head’s large area keeps the pressure on your thumb low.'],
          ['Why is an axe blade thin while a hammer face is broad?', 'The axe concentrates force to cut; the hammer spreads it',
           ['Axes need low pressure, so the blade spreads the force', 'Hammers are heavier, so they need a wider face to hold', 'The shapes are just tradition; either would work as well'],
           'A thin blade puts the force on a tiny area, a high pressure that splits wood; a broad face spreads it, so a nail is driven without the wood being cut.']
        ].map(([q, r, w, why]) => rng => C(rng, { prompt: q, right: r, wrong: w, explain: m('P = \\dfrac{F}{A}') + '. ' + why })) },

      { name: 'Units', learn: 'pressure',
        items: [
          rng => C(rng, { prompt: '1 pascal is the same as…', right: '1 newton on each square metre', wrong: ['1 newton on each metre', '1 metre for each newton', '1 kilogram on each square metre'],
                          explain: '1 Pa = 1 N/m²: a force in newtons spread over an area in square metres. A kilogram is a mass, not a force.' }),
          rng => C(rng, { prompt: 'Which calculation gives a pressure?', right: m('\\dfrac{\\text{force}}{\\text{area}}'), wrong: [m('\\text{force} \\times \\text{area}'), m('\\dfrac{\\text{area}}{\\text{force}}'), m('\\text{force} + \\text{area}')], wide: false,
                          explain: 'Pressure is force divided by area: the same force on a smaller area gives a bigger pressure, so the area goes underneath.' }),
          rng => C(rng, { learn: 'rearrange', prompt: 'Which calculation gives a <strong>force</strong>, from a pressure and an area?', right: m('\\text{pressure} \\times \\text{area}'),
            wrong: [m('\\dfrac{\\text{pressure}}{\\text{area}}'), m('\\dfrac{\\text{area}}{\\text{pressure}}'), m('\\text{pressure} + \\text{area}')], wide: false,
            explain: 'Start from ' + m('P = \\dfrac{F}{A}') + ' and multiply both sides by ' + m('A') + ': ' + m('F = PA') + '.' })
        ] },

      { name: 'A block on its faces', learn: 'pressure',
        items: [Sci.gen(rng => {
          const dims = rng.pick([[0.1, 0.2, 0.5], [0.2, 0.4, 0.5], [0.1, 0.4, 0.5], [0.2, 0.25, 0.5]]);
          const W = rng.pick([100, 200, 400, 500]);
          const faces = [[dims[0], dims[1]], [dims[0], dims[2]], [dims[1], dims[2]]];
          const k = rng.int(0, 2), A = +(faces[k][0] * faces[k][1]).toFixed(4), P = +(W / A).toFixed(2);
          return { prompt: `A concrete block weighs ${W} N. It measures ${dims.join(' m × ')} m. It rests on its ${faces[k][0]} m × ${faces[k][1]} m face. What pressure does it exert?`,
                   input: { kind: 'number', answer: P, tol: 0.5, suffix: 'Pa', width: 90 },
                   explain: `Area = ${faces[k][0]} × ${faces[k][1]} = ${Fmt.num(A)} m². ` + m(`P = \\dfrac{${W}}{${A}} = ${P}`) + ' Pa.' };
        })] },

      { name: 'Measuring accurately', learn: 'accuracy',
        items: [
          rng => C(rng, { prompt: 'To find the pressure a shoe exerts, which measurements do you need?', right: 'Its weight in newtons and the area of the sole',
            wrong: ['Its weight in newtons and the height of the shoe', 'The shoe’s mass in grams and its length', 'The area of the sole only, as weight does not matter'],
            explain: 'Pressure needs a force (the weight, in newtons) and the area it acts on (the sole touching the ground). A length alone is not an area, and grams measure mass, not force.' }),
          rng => C(rng, { prompt: 'The sole of a shoe is an awkward shape. How could you measure its area more accurately?', right: 'Trace it on 1 cm grid paper and count the squares',
            wrong: ['Measure its length and multiply by its length again', 'Compare it by eye with a friend’s shoe of known size', 'Weigh the shoe and divide its mass by its length'],
            explain: 'Counting grid squares, including part-squares, handles an irregular shape; smaller squares make it more accurate. Length × length would only suit a square.' }),
          rng => C(rng, { prompt: 'Why is it harder to measure the area of a pin’s point accurately than the area of a table top?', right: 'A small error is a big fraction of a tiny length',
            wrong: ['Metal points reflect light, so a ruler cannot be read', 'Table tops are flat, so their area never changes', 'Very small areas have no pressure to measure'], explain: 'A 0.1 mm error hardly matters on a metre, but is huge on a 0.2 mm point.' })
        ] },

      // Typed recall: the words and units of pressure.
      { name: 'Name the term', learn: 'pressure',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the unit of pressure, when force is in newtons and area in square metres?', answer: ['pascal', 'pascals'],
            explain: 'Pressure is measured in pascals (Pa): 1 Pa = 1 N/m². The newton is the unit of force.' }),
          rng => Sci.recall(rng, { prompt: 'What is the unit of force?', answer: ['newton', 'newtons'],
            explain: 'Force is measured in newtons (N). Divide it by an area to get a pressure in pascals.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for the force acting at right angles to a surface, divided by the area it acts on?', answer: 'pressure', near: ['force'],
            explain: 'That is pressure: ' + m('P = \\dfrac{F}{A}') + '. The same force on a smaller area gives a greater pressure.' }),
          rng => Sci.recall(rng, { learn: 'accuracy', prompt: 'Which instrument, with a spring and a scale, measures a force in newtons?', answer: ['newton meter', 'newtonmeter', 'force meter', 'spring balance'],
            explain: 'A newton meter (spring balance) measures force. The spring stretches further for a larger force.' }),
          rng => Sci.recall(rng, { prompt: 'In ' + m('P = \\dfrac{F}{A}') + ', what unit is the area measured in, to give a pressure in pascals?',
            answer: ['square metres', 'square metre', 'm²', 'm2', 'metres squared', 'square meters'],
            explain: 'Area in square metres (m²) and force in newtons give pascals. With cm², the answer is in N/cm² instead.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'One foot or two', learn: 'area',
        items: [Sci.gen(rng => {
          const W = rng.int(4, 9) * 100, a = rng.pick([0.02, 0.025]);
          return { prompt: `A ${W} N person stands on two feet, each with ${a} m² of sole touching the ground. What is the pressure when they stand on <strong>one</strong> foot?`,
                   input: { kind: 'number', answer: +(W / a).toFixed(2), suffix: 'Pa', width: 100 },
                   explain: `On one foot the whole ${W} N acts on ${a} m²: ${m(`P = \\dfrac{${W}}{${a}} = ${+(W / a).toFixed(2)}`)} Pa, twice the pressure on two feet.` };
        })] },

      { challenge: 'only', name: 'cm² to m²', learn: 'units',
        items: [Sci.gen(rng => {
          const cm2 = rng.pick([20, 25, 40, 50, 80, 100, 200]), F = rng.int(1, 9) * 10;
          const A = cm2 / 10000;
          return { prompt: `A force of ${F} N acts on ${cm2} cm². What is the pressure in <strong>pascals</strong>? (1 m² = 10 000 cm².)`,
                   input: { kind: 'number', answer: +(F / A).toFixed(2), suffix: 'Pa', width: 100 },
                   explain: `${cm2} cm² = ` + m(`\\dfrac{${cm2}}{10\\,000} = ${A}`) + ` m². ` + m(`P = \\dfrac{${F}}{${A}} = ${+(F / A).toFixed(2)}`) + ' Pa.' };
        })] },

      { challenge: 'only', name: 'How many times more?', learn: 'area',
        items: [Sci.gen(rng => {
          const big = rng.pick([0.3, 0.4, 0.6]), small = rng.pick([0.02, 0.03, 0.05]);
          const ratio = +(big / small).toFixed(1);
          return { prompt: `A skier’s boots touch the snow over ${small} m²; their two skis over ${big} m². How many times greater is the pressure in boots than on skis? Give your answer to 1 decimal place.`,
                   input: { kind: 'number', answer: ratio, tol: 0.05, decimal: true, width: 70 },
                   explain: 'The force (their weight) is the same, so the pressure goes up by the same factor as the area goes down: ' + m(`\\dfrac{${big}}{${small}} \\approx ${Fmt.num(ratio)}`) + ' times.' };
        })] },

      { challenge: 'only', name: 'Design for a pressure', learn: 'rearrange',
        items: [Sci.gen(rng => {
          const W = rng.int(6, 12) * 100, Pmax = rng.pick([2000, 2500, 4000, 5000]);
          return { prompt: `Soft snow can bear a pressure of ${Pmax} Pa without a person sinking. A ${W} N hiker wears two snowshoes. What is the smallest total area the snowshoes need?`,
                   input: { kind: 'number', answer: +(W / Pmax).toFixed(4), tol: 0.0005, decimal: true, suffix: 'm²', width: 80 },
                   explain: m(`A = \\dfrac{F}{P} = \\dfrac{${W}}{${Pmax}} = ${+(W / Pmax).toFixed(4)}`) + ' m² (in total, across both shoes).' };
        })] },

      { challenge: 'only', name: 'Justify the design', learn: 'area',
        items: [
          rng => C(rng, { prompt: 'Why is it easier to cross soft snow on two skis than on a single narrow ski?', right: 'Two skis give more area, so a lower pressure',
            wrong: ['Two skis share the weight, so you are lighter', 'One narrow ski gives a lower pressure on the snow', 'Snow pushes back harder on two skis than one'], explain: 'The weight is the same; doubling the area halves the pressure.' }),
          rng => C(rng, { prompt: 'A heavy truck has many wheels. Why?', right: 'To spread its weight over more area of road',
            wrong: ['To increase the pressure for grip on the road', 'To make it go faster on the open road', 'So that the truck itself weighs less'], explain: 'More tyres in contact means more area, so less pressure on the road.' }),
          rng => C(rng, { prompt: 'Why can a narrow stiletto heel damage a wooden floor that a heavy elephant could walk on without leaving marks?', right: 'The heel’s tiny area gives an enormous pressure',
            wrong: ['A person weighs more than an elephant does', 'Elephants step more gently than people', 'Elephants have soft padded feet that cannot dent wood'], explain: 'A small force on a tiny area can give a far greater pressure than a large force on a large area.' })
        ] },

      { challenge: 'only', name: 'Spot the mistake', learn: 'pressure',
        items: [Sci.gen(rng => {
          const F = rng.int(2, 9) * 100, A = rng.pick([2, 4, 5]);
          return Sci.spot(rng, {
            prompt: `Tama works out the pressure of a ${F} N crate on ${A} m². Which line is wrong?`,
            lines: ['Pressure = ' + m('\\dfrac{\\text{force}}{\\text{area}}'), `Force = ${F} N, area = ${A} m²`, `Pressure = ${F} × ${A}`, `Pressure = ${F * A} Pa`],
            wrong: 2,
            explain: `Tama multiplied instead of dividing. ` + m(`P = \\dfrac{F}{A} = \\dfrac{${F}}{${A}} = ${F / A}`) + ' Pa.'
          });
        }),
        // Rearranging for the area: dividing by the wrong letter.
        Sci.gen(rng => {
          const A = rng.pick([2, 4, 5]), P = rng.int(2, 9) * 100, F = A * P;
          return Sci.spot(rng, {
            prompt: `A ${F} N crate exerts a pressure of ${P} Pa. Mere rearranges the formula to find the area it rests on. Which line is wrong?`,
            lines: [m('P = \\dfrac{F}{A}'), 'Multiply both sides by ' + m('A') + ': ' + m('PA = F'), 'Divide both sides by ' + m('F') + ': ' + m('A = P \\times F'),
                    m(`A = ${P} \\times ${F} = ${P * F}`) + ' m²'],
            wrong: 2,
            explain: 'To get ' + m('A') + ' alone, divide both sides of ' + m('PA = F') + ' by ' + m('P') + ': ' +
                     m(`A = \\dfrac{F}{P} = \\dfrac{${F}}{${P}} = ${A}`) + ' m². A check helps: pressure times force cannot give an area.'
          });
        })] }
    ]
  });


  // ═══ 9.6 The Solar System ═════════════════════════════════════════════════
  // Knowledge: The Solar System (Earth and space, Year 9, pp. 27–28).
  // Practices: pattern seeking to explain categories; scale models; strengths
  // and limits of models; how technology advanced understanding; units (AU).

  const PLANETS = [
    ['Mercury', 0.39, 4880, 'rocky'], ['Venus', 0.72, 12100, 'rocky'], ['Earth', 1, 12760, 'rocky'], ['Mars', 1.52, 6790, 'rocky'],
    ['Jupiter', 5.2, 142980, 'gas giant'], ['Saturn', 9.5, 120540, 'gas giant'], ['Uranus', 19.2, 51120, 'ice giant'], ['Neptune', 30.1, 49530, 'ice giant']
  ];
  const AU_KM = 150;   // million km
  const SPACE_OBJECTS = [
    ['star', 'A massive ball of hot gas that gives out its own light'],
    ['planet', 'A large, round object that orbits a star and has cleared its orbital path'],
    ['moon', 'A natural object that orbits a planet'],
    ['dwarf planet', 'A roughly spherical object orbiting the Sun that has not cleared its orbital path'],
    ['asteroid', 'A small rocky body, mostly found between Mars and Jupiter'],
    ['comet', 'An icy body orbiting the Sun that can grow a glowing coma and tail near it']
  ];

  Sci.topic({
    id: 's9e6', unit: 'earth-systems',
    title: 'The Solar System',
    blurb: 'The Sun and everything bound to it: planets, moons, dwarf planets, asteroids and comets, and how we found out.',
    hint: 'A star gives out light; planets and moons reflect it. The planets from the Sun: Mercury, Venus, Earth, Mars (rocky), Jupiter, Saturn (gas giants), ' +
          'Uranus, Neptune (ice giants). 1 AU is the average Earth–Sun distance, about 150 million km. Further from the Sun, less solar radiation.',

    learn: [
      { id: 'place', title: 'Our place',
        text: '<p>The Solar System is part of the <strong>Milky Way</strong> galaxy, one of billions of galaxies in the universe.</p>' +
              '<p>It is the Sun and everything held to it by gravity: planets, moons, dwarf planets, asteroids and comets.</p>' },
      { id: 'objects', title: 'Kinds of objects', wide: true,
        text: Sci.table(['Object', 'What it is'], SPACE_OBJECTS.map(([a, b]) => [a, b])) +
              '<p>The Sun is a star; Earth is a planet that orbits it. The Moon is visible because it reflects sunlight, by day as well as by night.</p>' },
      { id: 'planets', title: 'The planets',
        text: Sci.table(['Planet', 'Distance (AU)', 'Type'], PLANETS.map(([n, au, , t]) => [n, String(au), t])) +
              '<p>Four rocky planets, then two gas giants, then two ice giants.</p>' },
      { id: 'au', title: 'The astronomical unit',
        text: '<p>1 <strong>astronomical unit (AU)</strong> is the average distance from Earth to the Sun, about 150 million km. Jupiter is 5.2 AU from the Sun: 5.2 × 150 = 780 million km.</p>' },
      { id: 'radiation', title: 'Distance and sunlight',
        text: '<p>The amount of solar radiation a planet receives depends on its distance from the Sun: the further away, the less. That is a big part of why Mercury is scorching and Neptune frozen.</p>' },
      { id: 'meteors', title: 'Meteors and meteorites',
        text: '<p>A <strong>meteor</strong> is matter from space entering Earth’s atmosphere and heating up: a “shooting star”. If part reaches the ground, it is a <strong>meteorite</strong>, which can be evidence about how the Solar System formed.</p>' },
      { id: 'technology', title: 'How we know',
        text: '<ul><li>Observation by eye, then <strong>telescopes</strong>.</li><li>Analysing the <strong>electromagnetic radiation</strong> objects give out or reflect, to learn their conditions and surfaces.</li>' +
              '<li>Spacecraft, with and without crews; <strong>landers</strong> see surfaces up close and bring back samples.</li></ul><p>Understanding grew with technology and with scientists reaching consensus.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: using AU',
        steps: ['Mars is 1.52 AU from the Sun.', '1 AU ≈ 150 million km, so 1.52 × 150 = 228 million km.'],
        result: 'About 228 million km'
      },
      {
        title: 'Example 2: sorting by pattern',
        steps: ['Ceres is round and orbits the Sun, in the asteroid belt among many other bodies.', 'Round and orbiting the Sun, but it has not cleared its orbital path.'],
        result: 'Ceres is a dwarf planet'
      }
    ],

    slots: [
      // Typed recall: the name from the description in the Learn it table.
      { name: 'What is it called?', learn: 'objects',
        items: SPACE_OBJECTS.map(([name, desc]) => rng => Sci.recall(rng, { prompt: `${desc}. What is it called?`,
          answer: { star: ['star'], planet: ['planet'], moon: ['moon', 'natural satellite'], 'dwarf planet': ['dwarf planet'], asteroid: ['asteroid'], comet: ['comet'] }[name],
          also: name === 'moon' ? ['satellite'] : undefined,
          explain: {
            star: 'A star makes its own light. The Sun is our star; planets and moons only reflect its light.',
            planet: 'Earth is one of eight planets. Clearing its orbital path of other objects is what separates a planet from a dwarf planet.',
            moon: 'A moon orbits a planet, whatever its size or shape: Ganymede is bigger than Mercury, and Mars’s moon Phobos is lumpy.',
            'dwarf planet': 'Pluto and Ceres are dwarf planets: round and orbiting the Sun, but sharing their orbits with many other bodies.',
            asteroid: 'Asteroids are rocky leftovers from when the Solar System formed. A comet is icy instead, and grows a tail near the Sun.',
            comet: 'Comets are icy. Near the Sun some ice turns to gas and dust, making the coma and tail; a rocky asteroid grows no tail.'
          }[name] })) },

      { name: 'Planets in order', learn: 'planets',
        items: [Sci.gen(rng => {
          const start = rng.int(0, 3), seq = PLANETS.slice(start, start + 5).map(p => p[0]);
          return Sci.order(rng, 'Put these planets in order, starting with the one <strong>closest</strong> to the Sun.', seq,
            'From the Sun: ' + PLANETS.map(p => p[0]).join(', ') + '.', { learn: 'planets' });
        })] },

      { name: 'Rocky, gas giant or ice giant?', learn: 'planets',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort the planets by type.', bins: ['Rocky', 'Gas giant', 'Ice giant'], pick: 6,
          items: PLANETS.map(([n, , , t]) => ({ text: n, bin: ['rocky', 'gas giant', 'ice giant'].indexOf(t) })),
          explain: 'Mercury, Venus, Earth and Mars are rocky; Jupiter and Saturn are gas giants; Uranus and Neptune are ice giants.'
        })] },

      { name: 'Light from the Sun', learn: 'objects',
        items: [
          rng => C(rng, { prompt: 'Why can we see the Moon?', right: 'It reflects light from the Sun', wrong: ['It gives out its own light', 'It reflects light from the Earth only', 'It glows because it is hot'],
                          explain: 'The Moon is not a light source: it reflects sunlight.' }),
          rng => C(rng, { prompt: 'Which of these gives out its own light?', right: 'The Sun', wrong: ['The Moon', 'Venus', 'A comet’s nucleus'], wide: false,
                          explain: 'The Sun is a star. Planets and moons reflect its light.' }),
          rng => C(rng, { prompt: 'Can the Moon be seen during the day?', right: 'Yes, whenever it is above the horizon', wrong: ['No: it only gives off light at night time', 'Only during a solar eclipse', 'Only in winter, when days are short'],
                          explain: 'The Moon reflects sunlight all the time, day and night. You can see it by day whenever it is above the horizon and not too close to the Sun in the sky.' }),
          rng => C(rng, { prompt: 'Mia wrote four facts about the sky. Which one is <strong>wrong</strong>?', right: 'The Moon shines because it is a light source',
            wrong: ['Venus shines by reflecting sunlight', 'The Sun is a star that makes its own light', 'Stars other than the Sun make their own light'],
            explain: 'The Moon is not a light source: it shines only by reflecting sunlight, like Venus and the other planets.' })
        ] },

      { name: 'Distances in AU', learn: 'au',
        items: [Sci.gen(rng => {
          const [n, au] = rng.pick(PLANETS.filter(p => p[0] !== 'Earth'));
          return { prompt: `${n} is ${au} AU from the Sun. About how far is that in millions of kilometres? (1 AU ≈ 150 million km.)`,
                   input: { kind: 'number', answer: +(au * AU_KM).toFixed(1), tol: 0.5, decimal: true, suffix: 'million km', width: 80 },
                   explain: `${au} × 150 = ${num(au * AU_KM)} million km.` };
        }),
        // The other way: million km to AU, by dividing.
        Sci.gen(rng => {
          const [n, au] = rng.pick(PLANETS.filter(p => p[0] !== 'Earth'));
          const km = Math.round(au * AU_KM);
          return { prompt: `${n} is about ${km} million km from the Sun. About how far is that in AU? (1 AU ≈ 150 million km.)`,
                   input: { kind: 'number', answer: au, tol: 0.05, decimal: true, suffix: 'AU', width: 80 },
                   explain: 'Each AU is 150 million km, so divide by 150: ' + m(`\\dfrac{${km}}{150} \\approx ${au}`) + ' AU.' };
        })] },

      { name: 'Further away, less sunlight', learn: 'radiation',
        items: [Sci.gen(rng => {
          const [a, b] = rng.sample(PLANETS, 2);
          const near = a[1] < b[1] ? a : b;
          return C(rng, { prompt: `Which receives more solar radiation per square metre: ${a[0]} or ${b[0]}?`, right: near[0], wrong: [near === a ? b[0] : a[0], 'They receive the same'], wide: false,
            explain: `${near[0]} is closer to the Sun (${near[1]} AU), and the closer a planet, the more solar radiation it receives.` });
        })] },

      { name: 'Asteroids, comets and meteors', learn: 'meteors',
        items: [
          rng => C(rng, { prompt: 'Where are most asteroids found?', right: 'Between Mars and Jupiter', wrong: ['Between Earth and Venus', 'Out beyond the orbit of Neptune', 'In orbit around Earth’s Moon'],
                          explain: 'Most asteroids, small rocky bodies, orbit between Mars and Jupiter.' }),
          rng => C(rng, { prompt: 'Why does a comet grow a glowing coma and tail as it nears the Sun?', right: 'Sunlight turns some of its ice to gas and dust',
            wrong: ['It catches fire as it speeds up close to the Sun', 'It crashes into planets and throws up dust', 'It reflects light from Earth back towards us'],
            explain: 'Comets are icy bodies. Near the Sun its energy turns some ice to gas and dust, which glow in sunlight; there is no burning, as space has no air.' }),
          rng => C(rng, { prompt: 'What is the difference between a meteor and a meteorite?', right: 'A meteor is the streak in the sky; a meteorite is a piece that lands',
            wrong: ['A meteorite is the streak in the sky; a meteor is a piece that lands', 'A meteor is a large rock in space; a meteorite is a small one', 'A meteor comes from a comet; a meteorite comes from the Moon'],
            explain: 'A meteor is the glowing streak as matter from space heats up in the atmosphere. Most burn up; any piece that survives and reaches the ground is a meteorite.' })
        ] },

      { name: 'Galaxies and the universe', learn: 'place',
        items: [
          rng => C(rng, { prompt: 'Put these in order from smallest to largest.', right: 'Earth, Solar System, Milky Way, universe', wrong: ['Solar System, Earth, Milky Way, universe', 'Earth, Milky Way, Solar System, universe', 'Milky Way, Solar System, Earth, universe'],
                          explain: 'Earth is one planet of the Solar System, which is part of the Milky Way galaxy, one of billions in the universe.' }),
          rng => C(rng, { prompt: 'What is the Milky Way?', right: 'The galaxy our Solar System is part of', wrong: ['Another name for the Solar System', 'The only galaxy there is in the universe', 'A cloud of gas between the Sun and Earth'],
                          explain: 'The Milky Way is our galaxy: billions of stars, of which the Sun is one. It is one of billions of galaxies.' }),
          rng => C(rng, { prompt: 'What keeps the planets moving in orbit around the Sun?', right: 'The Sun’s gravity',
            wrong: ['The Sun’s magnetic field', 'Nothing: they coast in circles', 'The solar wind pushing them round'],
            explain: 'Gravity pulls each planet towards the Sun. Without that pull a planet would not circle: it would carry on in a straight line out into space.' })
        ] },

      { name: 'How we found out', learn: 'technology',
        items: [
          rng => C(rng, { prompt: 'How can scientists find out what a distant planet’s atmosphere contains without going there?', right: 'By analysing the radiation it gives out or reflects',
            wrong: ['By listening for sound waves travelling from it', 'By measuring its weight with a telescope', 'By judging its colour by eye in a single photo'], explain: 'The radiation coming from an object carries information about its conditions and surface.' }),
          rng => C(rng, { prompt: 'What can a lander do that a telescope cannot?', right: 'Study the surface up close and collect samples', wrong: ['See further into space than any telescope', 'Observe it from Earth, without the cost of a launch', 'Measure the planet’s distance from the Sun'],
                          explain: 'Landing allows close-up study and samples brought back for testing.' }),
          rng => C(rng, { prompt: 'Which came first in humans learning about the Solar System?', right: 'Observing the sky by eye', wrong: ['Space probes', 'Radio telescopes', 'Landers bringing back samples'], wide: false,
                          explain: 'Observation by eye came first, then telescopes, then spacecraft.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Is it a planet?', learn: 'objects',
        items: [
          rng => C(rng, { prompt: 'Pluto is round and orbits the Sun, but shares its region with many other icy bodies. How is it classified, and why?', right: 'A dwarf planet: its orbit is not cleared',
            wrong: ['A planet: it is round and orbits the Sun', 'A moon: it is smaller than our Moon', 'An asteroid: it is among many rocky bodies'], explain: 'Round and orbiting the Sun are not enough: a planet has cleared its path of other objects.' }),
          rng => C(rng, { prompt: 'Ganymede is larger than Mercury, but it is not a planet. Why?', right: 'It orbits Jupiter, so it is a moon', wrong: ['It is too cold and far from the Sun', 'It has not cleared its orbital path', 'It gives out its own light'],
                          explain: 'An object orbiting a planet is a moon, whatever its size.' })
        ] },

      { challenge: 'only', name: 'A scale model', learn: 'au',
        items: [Sci.gen(rng => {
          const scale = rng.pick([2, 5, 10]), [n, au] = rng.pick(PLANETS.filter(p => p[1] >= 1.5));
          return { prompt: `In a school-field model of the Solar System, 1 AU is ${scale} m. How far from the “Sun” should ${n} (${au} AU) be placed?`,
                   input: { kind: 'number', answer: +(au * scale).toFixed(2), tol: 0.01, decimal: true, suffix: 'm', width: 80 },
                   explain: `${au} × ${scale} = ${num(au * scale)} m.` };
        })] },

      { challenge: 'only', name: 'Patterns in data', learn: 'planets',
        items: [
          rng => C(rng, { prompt: 'Looking at the table of planets, what pattern separates the rocky planets from the others?' + Sci.table(['Planet', 'AU', 'Diameter (km)'], PLANETS.map(([n, au, dkm]) => [n, String(au), dkm.toLocaleString('en-NZ')])),
            right: 'The four closest to the Sun are small and rocky', wrong: ['The rocky planets are the furthest from the Sun', 'Planets get bigger steadily the further they are', 'There is no pattern: size and distance are unrelated'],
            explain: 'All four within about 1.5 AU are small and rocky; the four beyond are giants.' })
        ] },

      { challenge: 'only', name: 'Models of the Solar System', learn: 'au',
        items: [
          rng => C(rng, { prompt: 'A classroom poster shows all eight planets in a row, close together and similar in size. What is its main limitation?', right: 'Neither the sizes nor the distances are to scale',
            wrong: ['It shows the planets in the wrong order from the Sun', 'It shows too many planets in our Solar System', 'It has no limitations, as long as it is labelled'], explain: 'If the sizes were to scale, the distances would not fit on any poster, and the other way round.' }),
          rng => C(rng, { prompt: 'Why is it hard to make one model that shows both the sizes and the distances in the Solar System to the same scale?', right: 'Distances are huge compared with sizes',
            wrong: ['Nobody knows the distances between the planets', 'The planets keep changing size as they orbit', 'The Sun is smaller than some of the planets'], explain: 'At a scale where Earth is a peppercorn, it is about 25 m from a 20 cm Sun.' })
        ] },

      { challenge: 'only', name: 'Light travel time', learn: 'au',
        items: [Sci.gen(rng => {
          const [n, au] = rng.pick(PLANETS.filter(p => p[1] > 1));
          return { prompt: `Sunlight takes about 8 minutes to travel 1 AU. About how many minutes does it take to reach ${n} (${au} AU)?`,
                   input: { kind: 'number', answer: +(au * 8).toFixed(1), tol: 1, decimal: true, suffix: 'minutes', width: 80 },
                   explain: `${au} × 8 ≈ ${num(au * 8)} minutes.` };
        })] }
    ]
  });


  // ═══ 9.7 Cell structure and function ══════════════════════════════════════
  // Knowledge: Cell structure and function (Organism diversity, Year 9, p. 29).
  // Practices: compare the size, scale and structures of cells from images;
  // how technology contributed to understanding cells.

  const ORGANELLES = [
    ['nucleus', 'Holds the genetic material (DNA), the instructions for how the cell is built and works'],
    ['cell membrane', 'Controls what enters and leaves the cell'],
    ['cytoplasm', 'Where many of the cell’s chemical reactions happen'],
    ['mitochondria', 'Release energy from glucose in cellular respiration'],
    ['cell wall', 'Gives a plant cell strength and shape'],
    ['chloroplasts', 'Use sunlight to make glucose by photosynthesis'],
    ['vacuole', 'A fluid-filled space that stores water and nutrients']
  ];

  Sci.topic({
    id: 's9e7', unit: 'living-body',
    title: 'Cell Structure and Function',
    blurb: 'Prokaryotic and eukaryotic cells, what each organelle does, and how small cells really are.',
    hint: 'Prokaryotes (bacteria) have no nucleus: their genetic material is loose in the cytoplasm. Eukaryotes (animals, plants, fungi) have a nucleus and other organelles, ' +
          'including mitochondria for respiration. Plant cells also have a cell wall, chloroplasts and a large vacuole. 1 mm = 1000 µm.',

    learn: [
      { id: 'organelles', title: 'Organelles', wide: true,
        text: '<p>Organelles are structures inside cells with specialised jobs.</p>' + Sci.table(['Organelle', 'Job'], ORGANELLES) },
      { id: 'pro', title: 'Prokaryotes', diagram: { w: 300, h: 130, caption: 'A bacterium: no nucleus.' },
        draw(d) { SciDia.bacterium(d, Object.fromEntries(SciDia.BACTERIUM_PARTS.map(p => [p, p]))); },
        text: '<p><strong>Prokaryotic</strong> cells have genetic material that is <strong>not</strong> inside a nucleus. Prokaryotes, such as bacteria, are single-celled, with genetic material, a cell membrane and cytoplasm.</p>' },
      { id: 'eu', title: 'Eukaryotes',
        text: '<p><strong>Eukaryotic</strong> cells have their genetic material inside a nucleus, and other organelles too: cell membrane, cytoplasm, mitochondria. Animals, plants and fungi are eukaryotes, single-celled or multicellular.</p>' },
      { id: 'plant', title: 'Plant cells', diagram: { w: 300, h: 200 },
        draw(d) { SciDia.cell(d, 'plant', Object.fromEntries(SciDia.PLANT_PARTS.map((p, i) => [p, String(i + 1)]))); },
        text: '<p>Plant cells are eukaryotic and also have a <strong>cell wall</strong>, <strong>chloroplasts</strong> and a <strong>large vacuole</strong> (animal cells have small ones, or none).</p>' +
              '<p>' + SciDia.PLANT_PARTS.map((p, i) => `${i + 1} ${p}`).join(' · ') + '</p>' },
      { id: 'scale', title: 'How small?',
        text: '<p>Cells are measured in <strong>micrometres</strong> (µm): 1 mm = 1000 µm.</p>' +
              Sci.table(['Thing', 'Typical size'], [['a bacterium', '1–5 µm'], ['a human cheek cell', 'about 60 µm'], ['a plant leaf cell', 'about 100 µm'], ['a full stop', 'about 500 µm']]) },
      { id: 'technology', title: 'Seeing cells',
        text: '<p>Light microscopes first showed cells in the 1600s. Electron microscopes, from the 1930s, magnify far more and revealed the detail of organelles such as mitochondria.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: prokaryote or eukaryote?',
        steps: ['A cell from pond water has a nucleus, chloroplasts and a cell wall.', 'A nucleus means eukaryotic; chloroplasts and a cell wall suggest a plant-like cell.'],
        result: 'Eukaryotic, plant-like (an alga)'
      },
      {
        title: 'Example 2: comparing sizes',
        steps: ['A cheek cell is about 60 µm across; a bacterium about 2 µm.', m('\\dfrac{60}{2} = 30') + '.'],
        result: 'The cheek cell is about 30 times wider'
      }
    ],

    slots: [
      { name: 'Label a plant cell', learn: 'plant',
        items: [Sci.gen(rng => {
          const order = rng.sample(SciDia.PLANT_PARTS, 4);
          return Sci.label(rng, { prompt: 'Name each numbered part of this plant cell.', diagram: { w: 300, h: 200 },
            draw: d => SciDia.cell(d, 'plant', Object.fromEntries(order.map((p, i) => [p, String(i + 1)]))), markers: order, options: SciDia.PLANT_PARTS,
            explain: 'Cell wall outside, membrane just inside it; the large vacuole in the middle; chloroplasts are the small green bodies; the nucleus sits in the cytoplasm.' });
        })] },

      { name: 'Label a bacterium', learn: 'pro',
        items: [Sci.gen(rng => {
          const order = rng.shuffle(SciDia.BACTERIUM_PARTS);
          return Sci.label(rng, { prompt: 'Name each numbered part of this bacterium.', diagram: { w: 300, h: 130 },
            draw: d => SciDia.bacterium(d, Object.fromEntries(order.map((p, i) => [p, String(i + 1)]))), markers: order, options: [...SciDia.BACTERIUM_PARTS, 'nucleus'],
            explain: 'The membrane is the outer boundary; the cytoplasm fills the cell; the tangled loop is its genetic material. There is no nucleus.' });
        })] },

      // Typed recall: the organelle from its job.
      { name: 'Name the part', learn: 'organelles',
        items: [
          ['The part of a cell that holds the genetic material (DNA): the instructions for building and running the cell.', ['nucleus'], [],
           'The nucleus holds the DNA. Bacteria have DNA too, but loose in the cytoplasm, with no nucleus.'],
          ['The part of a cell that controls what enters and leaves it.', ['cell membrane', 'membrane', 'plasma membrane'], ['cell wall'],
           'The cell membrane controls entry and exit. A plant’s cell wall, outside it, gives strength but lets most things through.'],
          ['The jelly-like part of a cell where many of its chemical reactions happen.', ['cytoplasm'], [],
           'The cytoplasm fills the cell around the organelles, and many reactions happen in it.'],
          ['The organelles that release energy from glucose in cellular respiration.', ['mitochondria', 'mitochondrion'], ['chloroplasts', 'chloroplast'],
           'Mitochondria carry out respiration. Chloroplasts do almost the opposite job: they make glucose.'],
          ['The tough outer layer that gives a plant cell its strength and shape.', ['cell wall'], ['cell membrane', 'membrane'],
           'The cell wall, made of cellulose, holds a plant cell’s shape. The membrane is just inside it.'],
          ['The organelles that capture light to make glucose by photosynthesis.', ['chloroplasts', 'chloroplast'], ['chlorophyll', 'mitochondria'],
           'Chloroplasts contain the green pigment chlorophyll, which captures the light.'],
          ['A fluid-filled space that stores water and helps keep a plant cell firm.', ['vacuole', 'vacuoles'], [],
           'Plant cells have one large vacuole; animal cells have small ones or none.']
        ].map(([clue, answer, near, why]) => rng => Sci.recall(rng, { prompt: `${clue} What is it called?`, answer, near, explain: why })) },

      { name: 'Sorting cells and parts', learn: 'pro',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these cells.', bins: ['Prokaryotic', 'Eukaryotic'], pick: 6,
          items: [...['a bacterium that causes strep throat', 'a bacterium in yoghurt', 'a soil bacterium', 'a cyanobacterium in a pond'].map(text => ({ text, bin: 0 })),
                  ...['a human muscle cell', 'a yeast cell', 'a cell from a pōhutukawa leaf', 'a mushroom cell', 'a red alga cell', 'a tuatara skin cell'].map(text => ({ text, bin: 1 }))],
          explain: 'Bacteria are prokaryotes: no nucleus. Animals, plants, fungi (yeast, mushrooms) and algae are eukaryotes.'
        }),
        rng => Sci.sort(rng, {
          learn: 'plant', prompt: 'Sort these cell parts: found only in plant cells, or in both plant and animal cells?', bins: ['Plant cells only', 'Both plant and animal cells'], pick: 6,
          items: [...['cell wall', 'chloroplasts', 'one large vacuole'].map(text => ({ text, bin: 0 })),
                  ...['nucleus', 'cell membrane', 'cytoplasm', 'mitochondria'].map(text => ({ text, bin: 1 }))],
          explain: 'Animal and plant cells are both eukaryotic, so both have a nucleus, membrane, cytoplasm and mitochondria. Only plant cells add a cell wall, chloroplasts and a large vacuole.'
        })] },

      { name: 'The difference', learn: 'eu',
        items: [
          rng => C(rng, { prompt: 'What is the key difference between prokaryotic and eukaryotic cells?', right: 'Only eukaryotic cells have a nucleus',
            wrong: ['Only prokaryotic cells have genetic material', 'Only eukaryotic cells have a cell membrane', 'Prokaryotic cells are always much bigger'], explain: 'Both have genetic material, a membrane and cytoplasm; only eukaryotes have a nucleus.' }),
          rng => C(rng, { prompt: 'Which of these is found in <strong>both</strong> prokaryotic and eukaryotic cells?', right: 'cell membrane', wrong: ['nucleus', 'mitochondria', 'a large vacuole'], wide: false,
                          explain: 'Every cell has a membrane, cytoplasm and genetic material.' }),
          rng => C(rng, { prompt: 'A single-celled organism has no nucleus. What is it most likely to be?', right: 'a bacterium', wrong: ['a yeast', 'an amoeba', 'a plant cell'], wide: false,
                          explain: 'No nucleus means prokaryotic: a bacterium.' })
        ] },

      { name: 'Plant or animal?', learn: 'plant',
        items: [
          rng => C(rng, { prompt: 'Which organelle would you find in a leaf cell but <strong>not</strong> in a human cell?', right: 'chloroplast', wrong: ['nucleus', 'mitochondria', 'cell membrane'], wide: false,
                          explain: 'Chloroplasts (and a cell wall) are found in plant cells, not animal cells.' }),
          rng => C(rng, { prompt: 'Why do plant root cells have mitochondria but no chloroplasts?', right: 'No light reaches them, but they still respire', wrong: ['Roots make their glucose from the soil instead', 'Mitochondria and chloroplasts do the same job', 'Root cells are prokaryotic, like bacteria'],
                          explain: 'Every living cell respires; only cells that get light need chloroplasts.' }),
          rng => C(rng, { prompt: 'How do vacuoles in plant and animal cells compare?', right: 'Large in plant cells, small in animal cells', wrong: ['Large in animal cells, small in plant cells', 'Only animal cells have them', 'They are the same size'],
                          explain: 'The large plant vacuole stores water and helps keep the cell firm.' }),
          rng => C(rng, { prompt: 'Ana wrote four facts about cells. Which one is <strong>wrong</strong>?', right: 'Animal cells have a cell wall around the membrane',
            wrong: ['Plant cells have a cell wall outside their membrane', 'Both plant and animal cells have mitochondria', 'Plant cells usually have one large vacuole'],
            explain: 'Animal cells have no cell wall: the membrane is their outer boundary. That is why animal cells come in so many shapes.' })
        ] },

      { name: 'Mitochondria', learn: 'organelles',
        items: [
          rng => C(rng, { prompt: 'What happens in mitochondria?', right: 'Glucose is broken down, releasing energy', wrong: ['Glucose is made using energy from sunlight', 'The cell’s DNA is stored and copied', 'Water and nutrients are stored'],
                          explain: 'Mitochondria carry out cellular respiration, releasing energy from glucose. Chloroplasts make glucose; the nucleus holds the DNA; the vacuole stores water.' }),
          rng => C(rng, { prompt: 'Muscle cells have many more mitochondria than most cells. Why?', right: 'Muscles need lots of energy from respiration', wrong: ['Muscle cells store extra DNA in mitochondria', 'Mitochondria make muscles physically stronger', 'Muscles have no nucleus, so need a substitute'],
                          explain: 'More mitochondria means more respiration, so more energy for contraction.' })
        ] },

      { name: 'Units of size', learn: 'scale',
        items: [Sci.gen(rng => {
          const k = rng.int(0, 1);
          if (k === 0) { const mm = rng.pick([0.1, 0.05, 0.2, 0.5, 0.02]); return { prompt: `A cell is ${mm} mm wide. How wide is it in micrometres (µm)?`,
            input: { kind: 'number', answer: +(mm * 1000).toFixed(2), suffix: 'µm', width: 80 }, explain: `1 mm = 1000 µm, so ${mm} × 1000 = ${num(mm * 1000)} µm.` }; }
          const um = rng.pick([20, 50, 100, 250, 400]);
          return { prompt: `A cell is ${um} µm wide. How wide is it in millimetres?`, input: { kind: 'number', answer: um / 1000, tol: 0.0001, decimal: true, suffix: 'mm', width: 80 },
                   explain: 'There are 1000 µm in each mm, so divide by 1000: ' + m(`\\dfrac{${um}}{1000} = ${num(um / 1000)}`) + ' mm.' };
        })] },

      { name: 'Which is bigger?', learn: 'scale',
        items: [Sci.gen(rng => {
          const a = rng.int(2, 10) * 10, b = rng.pick([1, 2, 5]);
          return { prompt: `A human cell is ${a} µm across and a bacterium ${b} µm. How many times wider is the human cell?`, input: { kind: 'number', answer: a / b, tol: 0.01, decimal: true, width: 70 },
                   explain: m(`\\dfrac{${a}}{${b}} = ${num(a / b)}`) + ' times as wide.' };
        })] },

      // ── Challenge set.
      { challenge: 'only', name: 'Magnification', learn: 'scale',
        items: [Sci.gen(rng => {
          const real = rng.pick([20, 25, 40, 50, 80]), mag = rng.pick([100, 200, 400, 500]);
          const img = real * mag / 1000;
          if (rng.chance()) return { prompt: `A cell ${real} µm wide is photographed through a microscope at ×${mag}. How wide is it in the photo, in mm?`,
                   input: { kind: 'number', answer: img, tol: 0.01, decimal: true, suffix: 'mm', width: 70 },
                   explain: m(`\\text{image size} = \\text{real size} \\times \\text{magnification} = ${real} \\times ${mag} = ${real * mag}`) + ` µm, which is ${num(img)} mm (1 mm = 1000 µm).` };
          return { prompt: `A photo taken through a microscope at ×${mag} shows a cell ${num(img)} mm wide. How wide is the real cell, in µm?`,
                   input: { kind: 'number', answer: real, tol: 0.5, suffix: 'µm', width: 70 },
                   explain: m(`\\text{real size} = \\dfrac{\\text{image size}}{\\text{magnification}} = \\dfrac{${img}}{${mag}} = ${img / mag}`) + ` mm = ${real} µm.` };
        })] },

      { challenge: 'only', name: 'Technology and cells', learn: 'technology',
        items: [
          rng => C(rng, { prompt: 'Mitochondria were seen with light microscopes, but their inner folded structure was only seen in the 1950s. What made the difference?', right: 'The electron microscope, which shows much finer detail',
            wrong: ['Better stains on the same light microscopes', 'Larger mitochondria being found in muscle cells', 'Bigger magnifying lenses on light microscopes'],
            explain: 'Light cannot show detail much smaller than about 0.2 µm, so magnifying a light image more just gives a bigger blur. Electron microscopes resolve details far smaller.' }),
          rng => C(rng, { prompt: 'Before microscopes, why did nobody know that living things are made of cells?', right: 'Most cells are far too small to see by eye', wrong: ['Cells only appeared in living things after 1600', 'Cells are too fragile to survive being looked at', 'Everyone already knew, so nobody looked closely'],
                          explain: 'A typical cell is around 50 µm, a twentieth of a millimetre.' })
        ] },

      { challenge: 'only', name: 'Identify the cell', learn: 'eu',
        items: [
          rng => C(rng, { prompt: 'A cell has a nucleus, a cell wall and a large vacuole, but no chloroplasts. Where might it come from?', right: 'A plant root', wrong: ['A leaf', 'A human muscle', 'A bacterium'], wide: false,
                          explain: 'Plant features without chloroplasts: a plant cell kept from light, such as in a root.' }),
          rng => C(rng, { prompt: 'A cell has a cell wall but no nucleus. What is it?', right: 'A bacterium', wrong: ['A plant cell', 'A fungus cell', 'An animal cell'], wide: false,
                          explain: 'Many bacteria have a cell wall too, but no nucleus marks them as prokaryotic.' })
        ] },

      { challenge: 'only', name: 'Specialised cells', learn: 'organelles',
        items: [
          rng => C(rng, { prompt: 'Palisade cells near the top of a leaf are packed with chloroplasts. Why there?', right: 'Most light reaches the top of the leaf', wrong: ['To store water near the top of the leaf', 'To protect the leaf from hungry insects', 'To make the top of the leaf heavier'],
                          explain: 'Structure matches function: chloroplasts are where the light is.' }),
          rng => C(rng, { prompt: 'Red blood cells have no nucleus, leaving more room for carrying oxygen. Are they prokaryotic?', right: 'No: they come from a eukaryotic organism', wrong: ['Yes: without a nucleus, any cell is prokaryotic', 'Yes: they are a kind of bacterium', 'No: they have a cell wall instead'],
                          explain: 'Prokaryote describes single-celled organisms such as bacteria. A red blood cell loses its nucleus as it matures.' })
        ] }
    ]
  });


  // ═══ 9.8 Disease and immunity ═════════════════════════════════════════════
  // Knowledge: Disease and immunity (Organism diversity, Year 9, p. 29).
  // Practices: patterns in the spread of disease; compare prevention
  // strategies using evidence; judge public information about disease.

  const PATHOGENS = [['influenza (flu)', 'virus'], ['measles', 'virus'], ['COVID-19', 'virus'], ['strep throat', 'bacterium'], ['tuberculosis', 'bacterium'],
                     ['malaria', 'protist'], ['myrtle rust (in plants)', 'fungus'], ['athlete’s foot', 'fungus']];

  Sci.topic({
    id: 's9e8', unit: 'living-body',
    title: 'Disease and Immunity',
    blurb: 'Pathogens and how they spread, the body’s defences, and how vaccines and hygiene protect us.',
    hint: 'Infectious diseases are caused by pathogens (bacteria, viruses, protists, fungi) and spread; non-infectious ones are not. Non-specific defences: skin, hair, cilia, tears, saliva, ' +
          'stomach acid, the microbiome. The immune system’s white blood cells recognise pathogens, some making antibodies. Vaccines train it without causing illness.',

    learn: [
      { id: 'pathogens', title: 'Pathogens',
        text: '<p>Infectious diseases are caused by <strong>pathogens</strong>:</p>' + Sci.table(['Pathogen', 'Example disease'], [['bacteria', 'strep throat, tuberculosis'], ['viruses', 'influenza, measles'], ['protists', 'malaria'], ['fungi', 'myrtle rust, athlete’s foot']]) },
      { id: 'spread', title: 'How they spread',
        text: '<ul><li>Bodily fluids (blood, saliva).</li><li>Contaminated items: door handles, food, water.</li><li>Airborne particles: influenza from coughs; myrtle rust spores on the wind.</li></ul>' +
              '<p>Managed by <strong>hygiene</strong> (hand washing), <strong>quarantine</strong> (keeping the infected or exposed apart) and other preventive measures.</p>' },
      { id: 'noninf', title: 'Non-infectious disease',
        text: '<p>Non-infectious diseases are not caused by pathogens and do not spread between people: type 2 diabetes, heart disease, most cancers.</p>' },
      { id: 'defences', title: 'First lines of defence',
        text: '<ul><li><strong>Physical barriers</strong>: skin, nose hair, cilia (tiny hairs sweeping mucus out of the airways).</li><li><strong>Chemical defences</strong>: tears, saliva, stomach acid.</li>' +
              '<li>The <strong>microbiome</strong>: helpful microbes that crowd out harmful ones.</li></ul><p>These are non-specific: they act against any pathogen.</p>' },
      { id: 'immune', title: 'The immune system',
        text: '<p><strong>White blood cells</strong> recognise and respond to pathogens. Some specialised white blood cells make <strong>antibodies</strong>, which target one particular pathogen.</p>' },
      { id: 'vaccines', title: 'Vaccines',
        text: '<p>A vaccine stimulates the immune system to build a protective response without causing the illness, so a later infection is fought off quickly.</p>' },
      { id: 'germ', title: 'Germ theory',
        text: '<p>Louis Pasteur and Robert Koch, working separately, established <strong>germ theory</strong>: micro-organisms cause disease. Pasteur later extended vaccination to other diseases.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: infectious or not?',
        steps: ['Measles spreads from person to person through the air.', 'It is caused by a virus, a pathogen.'],
        result: 'Infectious: a viral disease'
      },
      {
        title: 'Example 2: reading spread data',
        steps: ['Cases each week: 4, 8, 16, 32.', 'Each week the number doubles.'],
        result: 'Without action, about 64 next week'
      }
    ],

    slots: [
      { name: 'Which pathogen?', learn: 'pathogens',
        items: [Sci.gen(rng => {
          const [dis, kind] = rng.pick(PATHOGENS);
          const about = { virus: 'Viruses are not cells: they can only reproduce inside a host’s cells, and antibiotics do not affect them.',
                          bacterium: 'Bacteria are single cells with no nucleus; many bacterial diseases can be treated with antibiotics.',
                          protist: 'Protists are single cells with a nucleus. The malaria protist is carried from person to person by mosquitoes.',
                          fungus: 'Fungi spread by spores, which travel on the wind and on contaminated items.' }[kind];
          return C(rng, { prompt: `What kind of pathogen causes ${dis}?`, right: kind, options: ['bacterium', 'virus', 'protist', 'fungus'], wide: false,
            explain: `${dis[0].toUpperCase() + dis.slice(1)} is caused by a ${kind}. ${about}` });
        }),
        rng => C(rng, { prompt: 'Many bacteria can be grown on a dish of nutrient jelly. Why can a virus not be grown that way?', right: 'It can only reproduce inside living cells',
          wrong: ['It needs sunlight to make its own food', 'It is too small to reach the food on the dish', 'It only grows in the dark, inside a body'],
          explain: 'A virus is not a cell. It has to get inside a host’s living cells and use them to make copies of itself.' }),
        rng => C(rng, { prompt: 'Hemi has the flu and asks his doctor for antibiotics. Why will they not help?', right: 'Flu is caused by a virus',
          wrong: ['Flu is caused by a fungus', 'Antibiotics only work after a vaccine', 'Flu bacteria resist every antibiotic'], wide: false,
          explain: 'Antibiotics act on bacteria. Flu is caused by a virus, so they do nothing to it, and taking them needlessly helps bacteria become resistant.' })] },

      { name: 'Infectious or not?', learn: 'noninf',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these diseases.', bins: ['Infectious', 'Non-infectious'], pick: 6,
          items: [...['influenza', 'measles', 'strep throat', 'tuberculosis', 'malaria', 'COVID-19'].map(text => ({ text, bin: 0 })),
                  ...['type 2 diabetes', 'heart disease', 'asthma', 'skin cancer', 'scurvy (lack of vitamin C)'].map(text => ({ text, bin: 1 }))],
          explain: 'Infectious diseases are caused by pathogens and spread. Non-infectious diseases are not caused by pathogens and do not spread between people.'
        })] },

      { name: 'How it spreads', learn: 'spread',
        items: [
          rng => C(rng, { prompt: 'How does influenza mainly spread?', right: 'In droplets from coughs and sneezes', wrong: ['Through the bites of mosquitoes', 'Only through blood, from cuts and needles', 'In the genes passed on from parents'], wide: false,
                          explain: 'Flu is an airborne viral disease: coughs and sneezes spray droplets carrying the virus. Mosquitoes carry malaria, not flu.' }),
          rng => C(rng, { prompt: 'Malaria is caused by a protist. How does it pass from person to person?', right: 'Through the bites of infected mosquitoes',
            wrong: ['Through droplets from coughs and sneezes', 'By touching a door handle someone used', 'By eating food with too much sugar'],
            explain: 'A mosquito that bites an infected person picks up the protist, then passes it on with its next bite. Malaria does not spread through the air.' }),
          rng => C(rng, { prompt: 'Myrtle rust is spreading through pōhutukawa and other myrtle plants in Aotearoa. How do its spores mostly travel?', right: 'On the wind, and on clothes and tools',
            wrong: ['Only through the roots of touching plants', 'Only in rainwater running down the trunk', 'They cannot move from one plant to another'], explain: 'It is a fungus whose tiny spores are airborne and also carried on contaminated items.' }),
          rng => C(rng, { prompt: 'Why should you wash your hands after touching a door handle in a hospital?', right: 'Pathogens on the handle can pass to your hands', wrong: ['Door handles are made of poisonous metals', 'Viruses only live on skin, so need washing off', 'Hand washing only matters before eating food'],
                          explain: 'Contaminated items are one of the main ways infectious disease spreads.' })
        ] },

      { name: 'Hygiene and quarantine', learn: 'spread',
        items: [
          rng => C(rng, { prompt: 'Travellers arriving from an outbreak area are sometimes quarantined even though they feel well. Why?', right: 'They may be infected but not yet show symptoms',
            wrong: ['Quarantine gives their body time to make a vaccine', 'People who feel well spread disease the most', 'It stops them catching the disease from locals'],
            explain: 'Symptoms can take days to appear. Keeping people who may be infected apart until that time has passed stops the pathogen reaching new hosts.' }),
          rng => C(rng, { prompt: 'Why does Aotearoa New Zealand check arriving travellers’ shoes and bags for soil and plant material?', right: 'To stop pests and pathogens reaching our ecosystems',
            wrong: ['To check visitors for allergies to dust and pollen', 'To collect soil samples for scientists to study', 'To weigh luggage before it leaves the airport'], explain: 'Biosecurity is a form of quarantine at the border.' }),
          rng => C(rng, { prompt: 'Which habit best reduces the spread of colds?', right: 'Washing hands and coughing into your elbow', wrong: ['Taking antibiotics at the first sneeze', 'Wearing warm clothes so you do not get cold', 'Sharing drink bottles only with friends'],
                          explain: 'Hygiene cuts transmission. (Antibiotics do not work on viruses.)' })
        ] },

      { name: 'Body defences', learn: 'defences',
        items: [
          rng => Sci.sort(rng, {
            prompt: 'Sort these defences.', bins: ['Physical barrier', 'Chemical defence'], pick: 6,
            items: [...['unbroken skin', 'hairs in the nose', 'cilia in the airways', 'mucus trapping dust'].map(text => ({ text, bin: 0 })), ...['tears', 'saliva', 'stomach acid'].map(text => ({ text, bin: 1 }))],
            explain: 'Physical barriers block or trap pathogens; tears, saliva and stomach acid contain chemicals that kill them.'
          })
        ] },

      { name: 'What does it do?', learn: 'defences',
        items: [
          rng => C(rng, { prompt: 'What do cilia in your airways do?', right: 'Sweep mucus and trapped microbes out', wrong: ['Make antibodies that target microbes', 'Kill microbes with acid as they pass', 'Filter microbes out of the blood'],
            explain: 'Cilia are tiny hairs lining the airways. They beat to move mucus, with the dust and microbes stuck in it, up and out: a physical barrier, not a chemical one.' }),
          rng => C(rng, { prompt: 'How does stomach acid help protect you?', right: 'It kills many swallowed pathogens', wrong: ['It makes antibodies against germs', 'It traps dust and microbes in mucus', 'It stops you from coughing up food'],
            explain: 'Stomach acid is a chemical defence: its low pH kills many microbes in food and drink. Antibodies come from white blood cells.' }),
          rng => C(rng, { prompt: 'How does your gut microbiome help you?', right: 'Helpful microbes crowd out harmful ones', wrong: ['It is a group of white blood cells in the gut', 'It makes your stomach acid stronger', 'It removes every microbe from the gut'],
                          explain: 'The microbiome is the helpful microbes living in and on you. They take up space and food that harmful ones would need: a non-specific defence.' })
        ] },

      { name: 'The immune system', learn: 'immune',
        items: [
          rng => C(rng, { prompt: 'What do white blood cells do?', right: 'Recognise and respond to pathogens', wrong: ['Carry oxygen around the body', 'Clot the blood when you are cut', 'Make the stomach acid that kills germs'],
            explain: 'White blood cells are the immune system: they recognise pathogens and attack them. Red blood cells carry oxygen; platelets help clotting.' }),
          rng => C(rng, { prompt: 'Why does a measles vaccine not protect you against the flu?', right: 'Antibodies target one particular pathogen',
            wrong: ['The flu virus is too small for antibodies', 'Vaccines only work on bacteria, not viruses', 'The vaccine wears off before flu season'],
            explain: 'The measles vaccine trains white blood cells to make antibodies that fit the measles virus. Those antibodies do not fit the flu virus, which needs its own vaccine.' }),
          rng => C(rng, { prompt: 'Why is the immune system called a <strong>specific</strong> defence, unlike skin?', right: 'It targets particular pathogens', wrong: ['It only works in the skin', 'It works the same on every pathogen', 'It is only found in children'],
                          explain: 'Skin blocks everything; antibodies are made for one pathogen.' })
        ] },

      { name: 'Vaccines', learn: 'vaccines',
        items: [
          rng => C(rng, { prompt: 'How does a vaccine protect you?', right: 'It trains the immune system without causing the illness', wrong: ['It kills every pathogen in your body for a year', 'It is an antibiotic that kills the virus', 'It gives you a mild case of the disease to recover from'],
                          explain: 'A vaccine lets the immune system learn to recognise a pathogen without you getting sick. If the real pathogen arrives later, it responds fast.' }),
          rng => C(rng, { prompt: 'Robert Koch was one of the two scientists who established germ theory. Who was the other, who also extended vaccination to more diseases?', right: 'Louis Pasteur', wrong: ['Edward Jenner', 'Alexander Fleming', 'Joseph Lister'], wide: false, learn: 'germ',
                          explain: 'Pasteur, working separately from Koch, showed that micro-organisms cause disease. Jenner made the first vaccine (smallpox), Fleming discovered penicillin, and Lister used antiseptics in surgery.' }),
          rng => C(rng, { learn: 'germ', prompt: 'What is germ theory?', right: 'Micro-organisms cause disease', wrong: ['Bad air, or miasma, causes disease', 'All germs are helpful to the body', 'Disease is passed down from parents'],
                          explain: 'It replaced older ideas such as “bad air”.' })
        ] },

      { name: 'Spread in numbers', learn: 'spread',
        items: [Sci.gen(rng => {
          const start = rng.int(2, 6), f = rng.pick([2, 3]);
          const seq = [start, start * f, start * f * f, start * f ** 3];
          return { prompt: `New cases of an infectious disease each week: ${seq.join(', ')}. If the pattern continues, how many new cases next week?`,
                   input: { kind: 'number', answer: start * f ** 4, width: 80 }, explain: `Each week is ${f} times the last: ${seq[3]} × ${f} = ${start * f ** 4}.` };
        })] },

      // Typed recall: the key words of disease and immunity.
      { name: 'Name the term', learn: 'pathogens',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the general name for a micro-organism, such as a bacterium or virus, that causes disease?', answer: ['pathogen', 'pathogens'],
            also: ['germ', 'germs'], explain: 'Pathogens cause infectious disease: bacteria, viruses, protists and fungi.' }),
          rng => Sci.recall(rng, { learn: 'spread', prompt: 'What is it called when people, animals or plants that may be infected are kept apart from others, so a disease cannot spread?',
            answer: 'quarantine', near: ['isolation'],
            explain: 'Quarantine separates those who <em>may</em> be infected until it is clear they are not; isolation is for those already known to be sick. At the border, quarantine is part of biosecurity.' }),
          rng => Sci.recall(rng, { learn: 'immune', prompt: 'Some white blood cells make proteins that each target one particular pathogen. What are these proteins called?',
            answer: ['antibodies', 'antibody'], near: ['antibiotics', 'antibiotic'],
            explain: 'Antibodies are made by your own white blood cells. Antibiotics are medicines that kill bacteria: a different thing with a similar name.' }),
          rng => Sci.recall(rng, { learn: 'vaccines', prompt: 'What is given to train the immune system to recognise a pathogen, without causing the illness?',
            answer: ['vaccine', 'vaccines', 'vaccination', 'immunisation', 'immunization'],
            explain: 'A vaccine prepares the immune system, so a later infection is fought off quickly.' }),
          rng => Sci.recall(rng, { learn: 'defences', prompt: 'What are the tiny hairs that line the airways and sweep mucus up and out?', answer: 'cilia', also: ['cilium'],
            explain: 'Cilia beat to carry mucus, with trapped dust and microbes, out of the airways: a physical barrier.' }),
          rng => Sci.recall(rng, { learn: 'defences', prompt: 'What is the name for all the helpful microbes living in and on your body, which crowd out harmful ones?', answer: ['microbiome', 'the microbiome', 'microbiota'],
            explain: 'The microbiome takes up space and food that harmful microbes would use: a non-specific defence.' }),
          rng => Sci.recall(rng, { learn: 'immune', prompt: 'Which blood cells recognise and respond to pathogens?', answer: ['white blood cells', 'white blood cell', 'white cells', 'leucocytes', 'leukocytes'],
            near: ['red blood cells'],
            explain: 'White blood cells are the immune system. Red blood cells carry oxygen.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Comparing prevention', learn: 'vaccines',
        items: [
          rng => C(rng, { prompt: 'In one region, measles cases fell from about 300 a year to fewer than 5 after most children were vaccinated. What does this evidence suggest?', right: 'The vaccine was very effective',
            wrong: ['Measles became non-infectious', 'Hand washing alone stopped measles', 'The data proves nothing about vaccines'], explain: 'A large, lasting fall that follows high vaccine coverage is strong evidence, especially when repeated in many places.' }),
          rng => C(rng, { prompt: 'Why is quarantine used early in an outbreak of a new disease, before a vaccine exists?', right: 'It slows the spread until a vaccine exists',
            wrong: ['It is always more effective than any vaccine could be', 'It cures people who already have it', 'It trains everyone’s immune system'], explain: 'Different strategies suit different stages: quarantine and hygiene buy time.' })
        ] },

      { challenge: 'only', name: 'Judging health claims', learn: 'germ',
        items: [
          rng => C(rng, { prompt: 'A social media post says a herbal tea “cures all viral infections”. Which is the best way to judge it?', right: 'Look for evidence from controlled studies',
            wrong: ['Count how many likes and shares it has', 'Try it yourself once and see if it works', 'Trust it, because natural things are safe'], explain: 'Check the source, look for bias (is someone selling it?) and for evidence from proper studies.' }),
          rng => C(rng, { prompt: 'Why do antibiotics not help with a cold?', right: 'Colds are caused by viruses, not bacteria', wrong: ['Colds are non-infectious, so nothing can cure them', 'Antibiotics only work against fungi and protists', 'Colds are caused by bacteria that hide in cells'],
                          explain: 'Using antibiotics wrongly also helps bacteria become resistant.' })
        ] },

      { challenge: 'only', name: 'Why the second time is easier', learn: 'immune',
        items: [rng => C(rng, { prompt: 'Someone who had chickenpox as a child usually does not catch it again. Why?', right: 'Their immune system remembers it and responds fast',
          wrong: ['The virus no longer exists anywhere in the world', 'Their skin got thicker after the first time', 'Antibiotics from the first time stay in the blood'], explain: 'The first infection, or a vaccine, leaves the immune system ready for a fast response.' })] },

      { challenge: 'only', name: 'Patterns in outbreaks', learn: 'spread',
        items: [
          rng => C(rng, { prompt: 'Cases in a school rise sharply on Monday, a week after a weekend camp most cases attended. What is the most likely explanation?', right: 'It spread at the camp and took days to show',
            wrong: ['The disease must be non-infectious', 'The cases are unrelated to each other', 'It spread at school on Monday morning'], explain: 'Symptoms take a few days to appear after infection, so Monday’s cases were caught earlier, at the camp most of them attended. Patterns in time and place point to where transmission happened.' }),
          rng => C(rng, { prompt: 'In 1854, John Snow mapped cholera deaths in London and found they clustered round one water pump. What did this suggest?', right: 'The disease spread through the water',
            wrong: ['The disease was spread by bad air', 'People near the pump were older', 'The pump was just a coincidence'], explain: 'Mapping cases is how patterns in the spread of disease are found.' })
        ] }
    ]
  });


  // ═══ 9.9 Diffusion, photosynthesis and respiration ════════════════════════
  // Knowledge: Diffusion; Photosynthesis; Cellular respiration (Life
  // processes, Year 9, p. 30).
  // Practices: testable questions; observe and record (starch tests, light
  // and dark); model with diagrams; interpret findings.

  Sci.topic({
    id: 's9e9', unit: 'living-body',
    title: 'Diffusion, Photosynthesis and Respiration',
    blurb: 'How particles spread, how plants make glucose, and how every cell releases energy from it.',
    hint: 'Diffusion: particles move from higher to lower concentration. Photosynthesis: carbon dioxide + water → glucose + oxygen, using light, in chloroplasts. ' +
          'Respiration: glucose + oxygen → carbon dioxide + water, releasing energy, in every living cell. Iodine turns blue-black where there is starch.',

    learn: [
      { id: 'diffusion', title: 'Diffusion', diagram: { w: 260, h: 110, caption: 'Particles diffuse from A, where they are more concentrated, to B.' },
        draw(d) { SciDia.diffusion(d, { left: 18, right: 4 }); },
        text: '<p><strong>Diffusion</strong> is the movement of particles from an area of higher concentration to an area of lower concentration. Oxygen and carbon dioxide move into and out of cells this way.</p>' },
      { id: 'photo', title: 'Photosynthesis',
        text: '<p>Plants, algae and some bacteria use light to make glucose:</p><p style="text-align:center"><strong>carbon dioxide + water → glucose + oxygen</strong><br><small>(light, in chloroplasts)</small></p>' },
      { id: 'glucose', title: 'What glucose is used for',
        text: '<ul><li>Respiration, to release energy.</li><li>Stored as <strong>starch</strong>.</li><li>Built into <strong>cellulose</strong> for cell walls.</li></ul>' },
      { id: 'leaves', title: 'Leaves',
        text: '<p>Leaves are adapted for photosynthesis: thin, so gases diffuse in and out quickly, and full of chloroplasts that capture light.</p>' },
      { id: 'resp', title: 'Respiration',
        text: '<p>In every living cell, mostly in mitochondria:</p><p style="text-align:center"><strong>glucose + oxygen → carbon dioxide + water</strong><br><small>(releases chemical energy)</small></p><p>The energy is used for life processes. Carbon dioxide and water are waste.</p>' },
      { id: 'starch', title: 'Testing a leaf for starch',
        text: '<p>Boil the leaf to kill it, soak it in hot ethanol to remove the green, rinse, then add iodine. <strong>Blue-black</strong> means starch: photosynthesis happened there. Orange-brown means no starch.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: light or dark',
        steps: ['One plant is kept in the dark for two days; another in the light.', 'Iodine turns the light-grown leaf blue-black and leaves the dark one orange-brown.'],
        result: 'Light is needed for photosynthesis, which made the starch'
      },
      {
        title: 'Example 2: two processes, reversed',
        steps: ['Photosynthesis takes in carbon dioxide and water and gives out glucose and oxygen.', 'Respiration takes in glucose and oxygen and gives out carbon dioxide and water.'],
        result: 'The products of one are the reactants of the other'
      }
    ],

    slots: [
      { name: 'Which way?', learn: 'diffusion',
        items: [Sci.gen(rng => {
          const hi = rng.int(14, 22), lo = rng.int(2, 6), leftHigh = rng.chance();
          const [l, r] = leftHigh ? [hi, lo] : [lo, hi];
          return C(rng, { prompt: 'The membrane lets these particles through. Which way will most of them diffuse?', diagram: { w: 260, h: 110 }, draw: d => SciDia.diffusion(d, { left: l, right: r }),
            right: leftHigh ? 'From A to B' : 'From B to A', options: ['From A to B', 'From B to A', 'They will not move'], wide: false,
            explain: `Particles diffuse from higher concentration (${leftHigh ? 'A' : 'B'}, ${hi} particles) to lower (${leftHigh ? 'B' : 'A'}, ${lo}).` });
        })] },

      { name: 'Diffusion around us', learn: 'diffusion',
        items: [
          rng => C(rng, { prompt: 'In the lungs, oxygen moves from the air sacs into the blood. Why?', right: 'There is more oxygen in the air sacs than the blood', wrong: ['The heart pumps the oxygen in from the lungs', 'Oxygen is lighter than blood, so it floats in', 'There is more oxygen in the blood than the air sacs'],
                          explain: 'Oxygen diffuses down its concentration gradient into the blood.' }),
          rng => C(rng, { prompt: 'Why does carbon dioxide leave your cells?', right: 'Respiration makes it, so there is more in the cells', wrong: ['Cells push it out by squeezing, like muscles', 'It is lighter than oxygen, so it floats out of cells', 'The lungs suck it out of every cell in the body'],
                          explain: 'It diffuses from higher (cells) to lower (blood) concentration.' }),
          rng => C(rng, { prompt: 'A bottle of perfume is opened in the corner of a room. Soon it can be smelled everywhere. Why?', right: 'Its particles spread from high to low concentration',
            wrong: ['Light pushes the perfume particles around', 'The air carries the smell in one direction only', 'Your nose sucks the particles towards you from the bottle'],
            explain: 'The particles move about randomly, so they spread from where they are concentrated (the bottle) to where they are not, until evenly mixed. No push or pull is needed: that is diffusion.' })
        ] },

      { name: 'The photosynthesis equation', learn: 'photo',
        items: [
          rng => C(rng, { prompt: 'Which word equation shows photosynthesis?', right: 'carbon dioxide + water → glucose + oxygen', wrong: ['glucose + oxygen → carbon dioxide + water', 'oxygen + water → glucose + carbon dioxide', 'glucose + water → oxygen + starch'],
                          explain: 'Photosynthesis uses carbon dioxide and water, with light, to make glucose and oxygen.' }),
          rng => C(rng, { prompt: 'Where in a plant cell does photosynthesis happen?', right: 'In the chloroplasts', wrong: ['In the mitochondria', 'In the nucleus', 'In the cell wall'], wide: false,
            explain: 'Chloroplasts contain chlorophyll, which captures the light. Mitochondria carry out respiration, the reverse process.' }),
          rng => C(rng, { prompt: 'A tree gains hundreds of kilograms as it grows, yet the soil around it hardly loses any mass. Where does most of the new mass come from?', right: 'Carbon dioxide from the air',
            wrong: ['Minerals from the soil', 'Soil, taken in through the roots', 'Sunlight turned into matter'], wide: false,
            explain: 'Glucose, and the cellulose and starch built from it, are made from carbon dioxide and water. The carbon comes from the air; light gives the energy, not the matter.' })
        ] },

      { name: 'The respiration equation', learn: 'resp',
        items: [
          rng => C(rng, { prompt: 'Which word equation shows aerobic respiration?', right: 'glucose + oxygen → carbon dioxide + water', wrong: ['carbon dioxide + water → glucose + oxygen', 'glucose → oxygen + water', 'oxygen + water → glucose'],
                          explain: 'Respiration breaks glucose down using oxygen, releasing energy.' }),
          rng => C(rng, { prompt: 'Which living things respire?', right: 'All living things', wrong: ['Only animals, since plants photosynthesise instead', 'Only things that breathe with lungs', 'Only plants, at night'], wide: false,
                          explain: 'Every living cell needs energy, so every living cell respires. Plants respire day and night.' }),
          rng => C(rng, { prompt: 'Why do we breathe out more carbon dioxide than we breathe in?', right: 'Our cells make it as waste in respiration', wrong: ['Our lungs make it from the oxygen we breathe', 'Air contains no carbon dioxide', 'We swallow it with food'],
                          explain: 'Carbon dioxide and water are the waste products of respiration.' })
        ] },

      { name: 'Using glucose', learn: 'glucose',
        items: [
          rng => C(rng, { prompt: 'A potato is full of starch. Where did it come from?', right: 'Glucose made in the leaves, stored as starch', wrong: ['Starch absorbed from the soil by the roots', 'Made by the potato’s own respiration', 'Minerals from the rainwater, turned to starch'],
                          explain: 'The leaves make glucose by photosynthesis; it travels to the tuber and is stored there as starch. Respiration uses glucose up rather than making it.' }),
          rng => C(rng, { prompt: 'Which of these is <strong>not</strong> a use of the glucose a plant makes?', right: 'Making minerals for the soil',
            wrong: ['Releasing energy in respiration', 'Storing energy as starch', 'Building cellulose for cell walls'],
            explain: 'Glucose is used for respiration, stored as starch and built into cellulose. Minerals come from the soil into the plant, not the other way.' })
        ] },

      { name: 'Leaves for the job', learn: 'leaves',
        items: [
          rng => C(rng, { prompt: 'Why are most leaves thin?', right: 'So gases can diffuse in and out quickly', wrong: ['So they fall off easily in autumn', 'So light passes straight through them', 'So wind can bend them without them snapping'],
            explain: 'In a thin leaf, carbon dioxide and oxygen have only a short way to diffuse. Light should be absorbed by the chloroplasts, not pass through.' }),
          rng => C(rng, { prompt: 'Why are leaves broad and flat?', right: 'To capture as much light as possible', wrong: ['To catch rain and funnel it to the roots', 'To store starch in a larger space', 'To keep the roots and soil cool'],
            explain: 'A large surface catches more light for the chloroplasts, and light is what photosynthesis needs.' })
        ] },

      { name: 'The starch test', learn: 'starch',
        items: [
          rng => C(rng, { prompt: 'Iodine is added to a leaf that has been in bright light. It turns blue-black. What does this show?', right: 'It contains starch, so it photosynthesised',
            wrong: ['It has no starch, so it did not photosynthesise', 'It contains oxygen made in photosynthesis', 'It contains glucose, not starch'],
            explain: 'Iodine turns blue-black with starch (orange-brown means none). The starch was stored from glucose made by photosynthesis.' }),
          rng => C(rng, { prompt: 'A variegated leaf is green in the middle and white at the edges. After the starch test, where is it blue-black?', right: 'Only the green part', wrong: ['Only the white part', 'All over', 'Nowhere'], wide: false,
                          explain: 'Only the green parts have chlorophyll in chloroplasts, so only they photosynthesise.' }),
          rng => C(rng, { prompt: 'Why is the leaf soaked in hot ethanol before iodine is added?', right: 'To remove the green colour so the result shows', wrong: ['To add starch, so iodine has something to react with', 'To keep the leaf alive during the test', 'To make the iodine react more strongly'],
                          explain: 'The chlorophyll would hide the blue-black colour.' })
        ] },

      { name: 'Testable questions', learn: 'photo',
        items: [
          rng => C(rng, { prompt: 'Which is a testable question about photosynthesis?', right: 'Does more light mean more bubbles per minute from pondweed?',
            wrong: ['Why do people like having green plants in their homes?', 'Is photosynthesis the most important process on Earth?', 'Do pondweed plants enjoy being in brighter light?'],
            explain: 'A testable question names something to change (the light) and something to measure (bubbles per minute). Liking, importance and enjoyment cannot be measured.' }),
          rng => C(rng, { prompt: 'Pondweed gives off bubbles of oxygen in light. Leo moves a lamp closer and counts bubbles each minute. What is he changing?', right: 'The amount of light (lamp distance)',
            wrong: ['The number of bubbles each minute', 'The type of pondweed he uses', 'The temperature of the water'], explain: 'Distance from the lamp is the independent variable; bubbles per minute the dependent.' }),
          Sci.gen(rng => {
            const per = rng.int(4, 15), t = rng.pick([2, 3, 4, 5]), n = per * t;
            return C(rng, { prompt: `Leo counts ${n} oxygen bubbles from his pondweed in ${t} minutes. What is the rate, in bubbles per minute?`,
              right: String(per), wrong: [String(n), String(n * t), String(n + t)], wide: false,
              explain: 'A rate per minute is the count divided by the minutes: ' + m(`\\dfrac{${n}}{${t}} = ${per}`) + ' bubbles per minute. Rates let runs of different lengths be compared fairly.' });
          })
        ] },

      // Typed recall: the key words of the three processes.
      { name: 'Name the term', learn: 'photo',
        items: [
          rng => Sci.recall(rng, { learn: 'diffusion', prompt: 'What is the movement of particles from an area of higher concentration to an area of lower concentration called?',
            answer: 'diffusion', explain: 'That is diffusion. It is how oxygen and carbon dioxide move into and out of cells.' }),
          rng => Sci.recall(rng, { prompt: 'Complete the word equation for photosynthesis: carbon dioxide + water → glucose + …', answer: 'oxygen',
            explain: 'Photosynthesis gives out oxygen: the bubbles from pondweed. It takes in carbon dioxide.' }),
          rng => Sci.recall(rng, { learn: 'resp', prompt: 'Complete the word equation for respiration: glucose + oxygen → carbon dioxide + …', answer: ['water', 'water vapour'],
            explain: 'Respiration gives carbon dioxide and water, releasing energy: the reverse of photosynthesis.' }),
          rng => Sci.recall(rng, { prompt: 'What supplies the energy that plants use for photosynthesis?', answer: ['light', 'sunlight', 'light energy'], also: ['the sun', 'sun'],
            explain: 'Light energy, captured by chlorophyll in the chloroplasts, drives photosynthesis. That is why no starch is made in the dark.' }),
          rng => Sci.recall(rng, { learn: 'glucose', prompt: 'Plants turn glucose into a tough substance to build their cell walls. What is it called?', answer: 'cellulose', near: ['starch', 'cellular'],
            explain: 'Cellulose is built from glucose and makes cell walls strong. Starch, also built from glucose, is a store of energy.' }),
          rng => Sci.recall(rng, { learn: 'glucose', prompt: 'Plants store spare glucose as a substance that turns iodine blue-black. What is it?', answer: 'starch', near: ['glucose', 'cellulose'],
            explain: 'Starch is the plant’s energy store, in leaves, seeds and tubers such as potatoes. Iodine turns blue-black where it is.' }),
          rng => Sci.recall(rng, { learn: 'resp', prompt: 'What is the process, in every living cell, that releases energy from glucose?', answer: ['respiration', 'cellular respiration', 'aerobic respiration'],
            explain: 'Respiration happens in every living cell, mostly in the mitochondria. It is not the same as breathing.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Light and dark', learn: 'starch',
        items: [
          rng => C(rng, { prompt: 'A plant is kept in the dark for 48 hours, then one leaf is tested with iodine. It stays orange-brown. Why?', right: 'It made no glucose, and respiration used up its starch',
            wrong: ['Iodine does not work on leaves kept in the dark', 'The leaf had too much oxygen to store starch', 'It stopped respiring in the dark, so the starch broke down'], explain: 'This is why plants are de-starched before an experiment: any starch found later must be new.' }),
          rng => C(rng, { prompt: 'Part of a leaf is covered with foil, and the plant is left in sunlight. After the starch test, the covered part is orange-brown. What does this show?', right: 'Light is needed for photosynthesis',
            wrong: ['Foil makes starch', 'Carbon dioxide is not needed for photosynthesis', 'The leaf is dead under the foil'], explain: 'The rest of the leaf is a control: same leaf, same day, only the light differs.' })
        ] },

      { challenge: 'only', name: 'Day and night', learn: 'resp',
        items: [
          rng => C(rng, { prompt: 'At night, a plant takes in oxygen and gives out carbon dioxide. Why?', right: 'It respires always; it photosynthesises only in light', wrong: ['It runs photosynthesis backwards when it is dark', 'Plants only respire at night, when they rest from growing', 'Leaves absorb oxygen at night to stay warm'],
                          explain: 'In daylight photosynthesis usually outweighs respiration; at night only respiration happens.' }),
          rng => C(rng, { prompt: 'Why is it said that photosynthesis and respiration are a cycle?', right: 'Each one’s products are the other’s reactants', wrong: ['They both happen only in the mitochondria', 'They both need light, so both stop at night', 'They both make glucose, which the plant needs'],
                          explain: 'Photosynthesis turns carbon dioxide and water into glucose and oxygen; respiration turns glucose and oxygen back into carbon dioxide and water.' }),
          rng => C(rng, { prompt: 'Which statement about plants is <strong>wrong</strong>?', right: 'Plants respire only at night, when it is dark',
            wrong: ['Plants photosynthesise only when there is light', 'In bright light, photosynthesis outpaces respiration', 'At night, plants give out carbon dioxide'],
            explain: 'Plants respire all the time, day and night, like every living thing. In daylight, photosynthesis usually outpaces it, so respiration is hidden.' })
        ] },

      { challenge: 'only', name: 'Faster diffusion', learn: 'diffusion',
        items: [
          rng => C(rng, { prompt: 'A drop of food colouring spreads faster in hot water than in cold. Why?', right: 'The particles move faster at a higher temperature', wrong: ['Hot water has fewer particles', 'Colouring dissolves only in hot water', 'Cold water is so dense that it stops all particle movement'],
                          explain: 'The particle model: more thermal energy, faster particles, faster diffusion.' }),
          rng => C(rng, { prompt: 'Two cubes of jelly, one small and one large, are put in coloured water. Why does colour reach the centre of the small one first?', right: 'The distance to the centre is shorter',
            wrong: ['The small cube is a different jelly', 'Large cubes are too thick for diffusion to work', 'Colour moves only into small objects'], explain: 'Diffusion over short distances is quick, which is why cells are small and leaves thin.' })
        ] },

      { challenge: 'only', name: 'Interpreting results', learn: 'photo',
        items: [Sci.gen(rng => {
          const base = rng.int(2, 4);
          const rows = [[6, base * 8], [12, base * 4], [25, base * 2], [50, base]].map(([cm, n]) => [String(cm), String(n)]);
          return C(rng, { prompt: 'Pondweed bubbles per minute with a lamp at different distances:' + Sci.table(['Lamp distance (cm)', 'Bubbles per minute'], rows) + 'What do the results show?',
            right: 'More light (a closer lamp) speeds up photosynthesis', wrong: ['Further from the lamp, faster photosynthesis', 'Light makes no difference; the counts are random', 'The bubbles are carbon dioxide made by respiration'],
            explain: 'More light gives more oxygen bubbles: light is a requirement for photosynthesis, and more of it speeds it up.' });
        })] }
    ]
  });


  // ═══ 9.10 Ecosystem conditions ════════════════════════════════════════════
  // Knowledge: Ecosystem conditions (Ecosystems, Year 9, p. 31).
  // Practices: sample with quadrats and transects; measure abiotic factors;
  // recognise patterns in distribution and abundance.

  Sci.topic({
    id: 's9e10', unit: 'earth-systems',
    title: 'Ecosystem Conditions',
    blurb: 'Living and non-living factors, why different places hold different life, and how to sample it.',
    hint: 'Biotic factors are living or recently living; abiotic factors are air, water, temperature, light and minerals. Similar conditions support similar organisms. ' +
          'Quadrats count organisms in squares; a transect samples along a line, to see how life changes with conditions. Mean = total ÷ number of quadrats.',

    learn: [
      { id: 'factors', title: 'Biotic and abiotic',
        text: '<p><strong>Biotic</strong> factors: living or recently living things (plants, animals, fungi, leaf litter).</p><p><strong>Abiotic</strong> factors: air, water, temperature, light, minerals in the soil.</p>' },
      { id: 'conditions', title: 'Conditions decide who lives there',
        text: '<p>Places with different rainfall, temperature or plant cover support different organisms. Similar conditions hold similar organisms:</p>' +
              '<ul><li>mosses in damp, shaded places</li><li>cacti in hot, dry places</li><li>grasses in open, bright places</li><li>worms in moist soil rich in organic matter</li></ul>' },
      { id: 'sampling', title: 'Sampling',
        text: '<ul><li>A <strong>quadrat</strong> is a square frame: count or estimate cover of organisms inside it, in several places chosen at random.</li>' +
              '<li>A <strong>transect</strong> is a line across a changing area (shore to dunes): sample at regular points along it.</li>' +
              '<li>Measure abiotic factors at the same points: light meter, thermometer, soil moisture.</li></ul>' },
      { id: 'tohu', title: 'Mātauranga Māori and ngā tohu o te taiao',
        text: '<p>Indigenous knowledge systems, including mātauranga Māori, rest on long-term observation of patterns in the environment. <strong>Ngā tohu o te taiao</strong>, signs of the natural world, mark seasonal change and ecosystem health: when the kōwhai flowers, the kina are fat and ready to gather.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: estimating a population',
        steps: ['Five 1 m² quadrats on a 200 m² lawn hold 4, 6, 3, 5 and 7 daisies.', 'Mean = ' + m('\\dfrac{4 + 6 + 3 + 5 + 7}{5} = 5') + ' per m².', '5 × 200 = 1000.'],
        result: 'About 1000 daisies'
      },
      {
        title: 'Example 2: a transect up a sand dune',
        steps: ['Near the sea: sandhoppers in the damp wrack line; almost no plants.', 'Further up: marram grass, in dry, bright, wind-blown sand.', 'Conditions change along the line, and so do the organisms.'],
        result: 'Distribution follows the abiotic factors'
      }
    ],

    slots: [
      { name: 'Biotic or abiotic?', learn: 'factors',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these factors in a forest ecosystem.', bins: ['Biotic', 'Abiotic'], pick: 6,
          items: [...['tūī', 'fallen leaves', 'fungi on a log', 'kauri trees', 'earthworms', 'possums'].map(text => ({ text, bin: 0 })),
                  ...['rainfall', 'temperature', 'light reaching the ground', 'minerals in the soil', 'wind', 'soil water'].map(text => ({ text, bin: 1 }))],
          explain: 'Living or recently living (including leaf litter) is biotic; physical conditions are abiotic.'
        })] },

      { name: 'Where would it live?', learn: 'conditions',
        items: [
          ['moss', 'A damp, shaded bank under trees', ['An open, sunny sand dune', 'A hot, dry rock face in full sun', 'A bare car park'],
           'Mosses have no true roots to reach deep water and dry out quickly, so they need damp, shaded places.'],
          ['a cactus', 'A hot, dry desert', ['A wet, shaded forest floor', 'A pond', 'A cold, wet bog'],
           'A cactus stores water in its thick stem and has spines instead of leaves, which suits hot, dry places.'],
          ['earthworms', 'Moist soil with rotting leaves', ['Dry, loose sand on a sunny beach', 'Bare rock on a windy hilltop', 'Salty sand below the high-tide line'],
           'Earthworms breathe through moist skin and feed on rotting plant matter, so they need damp soil rich in it.'],
          ['grasses', 'An open, bright paddock', ['Deep shade under a dense forest canopy', 'Inside a cave', 'Under a log'],
           'Grasses need plenty of light for photosynthesis, so they grow in open, bright places.']
        ].map(([o, r, w, why]) => rng => C(rng, { prompt: `Where would you most expect to find ${o}?`, right: r, wrong: w, explain: `Organisms are found where the conditions suit them. ${why}` })) },

      { name: 'Similar conditions, similar life', learn: 'conditions',
        items: [
          rng => C(rng, { prompt: 'Ferns and mosses grow in damp, shady gullies in both Fiordland and the Waitākere Ranges. What explains this?', right: 'Similar physical conditions support similar organisms',
            wrong: ['People planted the same ferns and mosses in both places', 'Ferns and mosses can grow in any conditions at all', 'The gullies are close together, so the plants spread'], explain: 'Damp shade suits them wherever it is found.' }),
          rng => C(rng, { prompt: 'A south-facing (shady) slope has different plants from a north-facing (sunny) slope on the same hill. Which factor most likely explains it?', right: 'Light and temperature', wrong: ['The age of the hill', 'Which way the wind blows the birds', 'Nothing: it is chance'],
                          explain: 'In the Southern Hemisphere, north-facing slopes get more sun.' })
        ] },

      { name: 'Mean per quadrat', learn: 'sampling',
        items: [Sci.gen(rng => {
          const n = rng.pick([4, 5]), counts = Array.from({ length: n }, () => rng.int(0, 12));
          const tot = counts.reduce((s, v) => s + v, 0);
          return { prompt: `Counts of a snail in ${n} quadrats: ${counts.join(', ')}. What is the mean number per quadrat?`, input: { kind: 'number', answer: +(tot / n).toFixed(2), tol: 0.01, decimal: true, width: 70 },
                   explain: `Add the counts and divide by the number of quadrats: ` + m(`\\dfrac{${tot}}{${n}} = ${num(tot / n)}`) + '.' };
        })] },

      { name: 'Estimating a population', learn: 'sampling',
        items: [Sci.gen(rng => {
          const mean = rng.int(2, 9), area = rng.pick([50, 100, 200, 400, 1000]);
          return { prompt: `A survey of 1 m² quadrats finds a mean of ${mean} clover plants per m². The field is ${area} m². Estimate the clover population.`,
                   input: { kind: 'number', answer: mean * area, width: 90 }, explain: `${mean} per m² × ${area} m² = ${mean * area}.` };
        }),
        // Quadrats smaller than a square metre.
        Sci.gen(rng => {
          const per = rng.int(1, 6), area = rng.pick([50, 100, 200]);
          return { prompt: `Quadrats measuring 0.5 m × 0.5 m (0.25 m²) find a mean of ${per} daisies per quadrat. Estimate the number of daisies on a ${area} m² lawn.`,
                   input: { kind: 'number', answer: per * 4 * area, width: 90 },
                   hints: ['How many of these quadrats fit in one square metre?'],
                   explain: `Four 0.25 m² quadrats make 1 m², so there are ${per} × 4 = ${per * 4} daisies per m². Then ${per * 4} × ${area} = ${per * 4 * area}.` };
        })] },

      { name: 'Choosing a method', learn: 'sampling',
        items: [
          rng => C(rng, { prompt: 'You want to see how plants change from the high-tide line to the top of a sand dune. Which method suits best?', right: 'A transect, with quadrats at regular distances along it',
            wrong: ['One quadrat in the middle', 'Counting every plant on the dune', 'Quadrats placed only where plants look interesting'], explain: 'A transect follows the change in conditions.' }),
          rng => C(rng, { prompt: 'Why should quadrats on a lawn be placed at random?', right: 'To avoid bias from choosing spots that look interesting', wrong: ['To make it quicker', 'Because random is always more accurate than counting all', 'So the quadrats do not overlap'],
                          explain: 'Choosing places by eye tends to over- or under-count.' }),
          Sci.gen(rng => {
            const tools = [['the light reaching the forest floor', 'A light meter'], ['the temperature of the leaf litter', 'A thermometer'],
                           ['how wet the soil is', 'A soil moisture probe'], ['how acidic the soil is', 'A pH meter']];
            const k = rng.int(0, 3);
            const wrong = [...rng.sample(tools.filter((_, i) => i !== k).map(t => t[1]), 2), 'A quadrat'];
            return C(rng, { prompt: `Which instrument would you use to measure ${tools[k][0]}?`, right: tools[k][1], wrong, wide: false,
              explain: `${tools[k][1]} measures ${tools[k][0]}, an abiotic factor. A quadrat does not measure anything: it marks out an area for counting organisms.` });
          })
        ] },

      { name: 'Ngā tohu o te taiao', learn: 'tohu',
        items: [
          rng => C(rng, { prompt: 'What are ngā tohu o te taiao?', right: 'Signs in nature that mark the seasons and ecosystem health', wrong: ['Rules, set by iwi, about when and where fish may be caught', 'Traditional place names for rivers and mountains', 'Names given to the stars and planets'],
                          explain: 'They come from long-term observation, part of mātauranga Māori.' }),
          rng => C(rng, { prompt: 'In one well-known tohu, when the kōwhai flowers, what does that signal?', right: 'The kina are fat and ready to gather', wrong: ['Winter is about to start, and frosts will come', 'It will rain heavily within the next day', 'The tūī are leaving the forest for the coast'],
                          explain: 'One seasonal event in the ecosystem signals another.' }),
          rng => C(rng, { prompt: 'Why can long-term observation, as in mātauranga Māori, reveal patterns a single field trip cannot?', right: 'Many patterns only show up over years and seasons', wrong: ['One field trip always gives the full picture', 'Patterns never change', 'Observation is less reliable than one measurement'],
                          explain: 'Repeated observation over a long time picks up seasonal and long-term change.' })
        ] },

      // Estimating a population, with one wrong step.
      { name: 'Spot the mistake', learn: 'sampling',
        items: [
          Sci.gen(rng => {
            const counts = Array.from({ length: 5 }, () => rng.int(1, 9)), tot = counts.reduce((s, v) => s + v, 0);
            const area = rng.pick([50, 100, 200]);
            return Sci.spot(rng, { prompt: `Tama estimates the daisies on a ${area} m² lawn from five 1 m² quadrats. Which line is wrong?`,
              lines: [`Counts in the quadrats: ${counts.join(', ')}.`, `Total counted: ${tot} daisies in 5 m².`, `Population = total counted × area = ${tot} × ${area}.`, `So there are about ${tot * area} daisies.`], wrong: 2,
              explain: `Multiply the mean per square metre, not the total from all five quadrats: ` + m(`\\dfrac{${tot}}{5} = ${num(tot / 5)}`) + ` per m², so about ${num(tot / 5 * area)} daisies.` });
          }),
          Sci.gen(rng => {
            const per = rng.int(2, 6), area = rng.pick([50, 100, 200]);
            return Sci.spot(rng, { prompt: `Kiri estimates the clover on a ${area} m² field using 0.5 m × 0.5 m quadrats. Which line is wrong?`,
              lines: ['Each quadrat measures 0.5 m by 0.5 m.', `The mean is ${per} clover plants per quadrat.`, `So there are ${per} clover plants per m².`, `Population = ${per} × ${area} = ${per * area}.`], wrong: 2,
              explain: `A 0.5 m by 0.5 m quadrat is 0.25 m², a quarter of a square metre. So ${per} per quadrat is ${per * 4} per m², and the population is about ${per * 4 * area}.` });
          })
        ] },

      // Typed recall: the words of sampling.
      { name: 'Name the term', learn: 'sampling',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the name for a line across a changing area, such as from the shore to the dunes, sampled at regular points along it?',
            answer: ['transect', 'line transect', 'belt transect'], near: ['quadrat'],
            explain: 'A transect shows how organisms change as conditions change along a line. Quadrats can be placed at points along it.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for a square frame used to count or estimate the organisms inside it?', answer: ['quadrat', 'quadrats'], near: ['transect', 'quadrant'],
            explain: 'A quadrat (not quadrant) is a square frame, often 1 m by 1 m, placed at random to sample organisms.' }),
          rng => Sci.recall(rng, { learn: 'factors', prompt: 'Non-living factors in an ecosystem, such as temperature, light and water, are called … factors.', answer: 'abiotic',
            explain: 'Abiotic means non-living: air, water, temperature, light and minerals.' }),
          rng => Sci.recall(rng, { learn: 'factors', prompt: 'Living or recently living factors in an ecosystem, such as plants, animals and leaf litter, are called … factors.', answer: 'biotic',
            explain: 'Biotic means living or recently living, so fallen leaves count as biotic.' }),
          rng => Sci.recall(rng, { prompt: 'Add up the counts from all the quadrats and divide by the number of quadrats. What is the result called? (one word)', answer: ['mean', 'average'],
            near: ['median', 'mode'],
            explain: 'That is the mean number per quadrat. Multiply the mean per square metre by the area to estimate the population.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Patterns along a transect', learn: 'sampling',
        items: [Sci.gen(rng => {
          const pts = [[0, 2], [5, 9], [10, 25], [15, 40], [20, 55]];
          return C(rng, { prompt: 'Along a transect from the beach into the dunes, marram grass cover was measured:', diagram: { w: 280, h: 180 },
            draw: d => SciDia.graph(d, { xMax: 20, yMax: 60, xStep: 5, yStep: 20, xLabel: 'Distance from the sea (m)', yLabel: 'Marram cover (%)', series: [{ points: pts }] }),
            right: 'Marram cover increases further from the sea', wrong: ['Marram cover decreases further from the sea', 'There is no pattern', 'Marram grows best in the wave zone'],
            explain: 'Near the sea, salt spray and waves make it hard for plants to grow; further up, marram thrives in dry, bright sand.' });
        })] },

      { challenge: 'only', name: 'Leaf litter and open ground', learn: 'conditions',
        items: [rng => C(rng, { prompt: 'Students find many more slaters and beetles under leaf litter than on bare, open ground nearby. Which explanation fits best?',
          right: 'It is damper, cooler and darker, with more food', wrong: ['Leaf litter is abiotic, so it shelters them', 'The open ground was counted at the wrong time', 'Slaters and beetles cannot walk on bare soil'],
          explain: 'Abiotic conditions (moisture, temperature, light) and food decide where invertebrates live.' })] },

      { challenge: 'only', name: 'Better sampling', learn: 'sampling',
        items: [
          rng => C(rng, { prompt: 'Two groups sample the same field. One uses 3 quadrats, the other 20. Whose estimate is likely to be more reliable, and why?', right: 'The 20-quadrat group: odd patches matter less',
            wrong: ['The 3-quadrat group: fewer chances to make mistakes', 'They are equally reliable, as it is the same field', 'Neither: quadrats cannot estimate a population'], explain: 'Larger samples give a mean closer to the true value.' }),
          rng => C(rng, { prompt: 'Light meter readings vary a lot as clouds pass. How can students make their light data more reliable?', right: 'Read all sites at about the same time, and repeat',
            wrong: ['Take one reading at each site, at noon only', 'Ignore the clouds, since they average out', 'Measure temperature instead, as it is steadier'], explain: 'Control timing and repeat measurements.' })
        ] }
    ]
  });
})();
