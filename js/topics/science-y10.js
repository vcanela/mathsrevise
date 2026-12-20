'use strict';
// ── Revision · Year 10 science ──────────────────────────────────────────────
// Phase 4 (Years 9–10) of the Science Years 0–10 learning area, August 2026.
// Each exercise follows one Year 10 knowledge heading and its practices.
// Questions stay inside the knowledge statements: no wave equation (v = fλ)
// and no moles, since the curriculum does not ask for them at this level.
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const m = Fmt.tex;
  const C = Sci.choice;
  const EXT = 'Extension';
  const num = x => Fmt.num(+(+x).toFixed(4));

  // ── Chemistry helpers ─────────────────────────────────────────────────────
  /** A formula with its numbers as subscripts: H2SO4 → H₂SO₄, Ca(NO3)2 → Ca(NO₃)₂. A leading coefficient stays full size. */
  const chem = f => f.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
  /** Atoms of each element in a formula, brackets included. */
  function atoms(f) {
    const stack = [{}];
    const re = /([A-Z][a-z]?|\(|\))(\d*)/g;
    let t;
    while ((t = re.exec(f))) {
      const [, tok, n] = t, k = n ? Number(n) : 1;
      if (tok === '(') stack.push({});
      else if (tok === ')') { const inner = stack.pop(), top = stack[stack.length - 1]; for (const e in inner) top[e] = (top[e] || 0) + inner[e] * k; }
      else { const top = stack[stack.length - 1]; top[tok] = (top[tok] || 0) + k; }
    }
    return stack[0];
  }
  const NAMES = { H: 'hydrogen', C: 'carbon', N: 'nitrogen', O: 'oxygen', Na: 'sodium', Mg: 'magnesium', Al: 'aluminium', S: 'sulfur', Cl: 'chlorine', K: 'potassium', Ca: 'calcium', Fe: 'iron', Cu: 'copper', Zn: 'zinc', Li: 'lithium', F: 'fluorine' };

  // Ions: simple ones from the periodic table, and the polyatomic ones the curriculum names.
  const CATIONS = [['Li', 'lithium', 1], ['Na', 'sodium', 1], ['K', 'potassium', 1], ['Mg', 'magnesium', 2], ['Ca', 'calcium', 2], ['Al', 'aluminium', 3]];
  const ANIONS = [['F', 'fluoride', 1], ['Cl', 'chloride', 1], ['O', 'oxide', 2], ['S', 'sulfide', 2], ['N', 'nitride', 3]];
  const POLY = [['OH', 'hydroxide', 1], ['NO3', 'nitrate', 1], ['CO3', 'carbonate', 2], ['SO4', 'sulfate', 2]];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  /** The neutral formula of an ionic compound: charges cancel. */
  function ionic(cat, an, poly) {
    const l = cat[2] * an[2] / gcd(cat[2], an[2]);
    const nc = l / cat[2], na = l / an[2];
    const part = (sym, n, multi) => (n === 1 ? sym : multi ? `(${sym})${n}` : sym + n);
    return part(cat[0], nc, false) + part(an[0], na, poly);
  }
  const ionText = (sym, q, sign) => chem(sym) + '<sup>' + (q > 1 ? q : '') + sign + '</sup>';

  /** A balancing question: boxes for every coefficient, formulas between them. */
  function balance(eq, prompt, explainNote) {
    const parts = [];
    const add = (list, coefs) => list.forEach((f, i) => {
      if (i) parts.push({ text: '+' });
      parts.push({ input: { answer: coefs[i], width: 44 } });
      parts.push({ text: chem(f) });
    });
    add(eq.r, eq.c.slice(0, eq.r.length));
    parts.push({ text: '→' });
    add(eq.p, eq.c.slice(eq.r.length));
    const show = list => list.map((f, i) => (eq.c[list === eq.r ? i : eq.r.length + i] > 1 ? eq.c[list === eq.r ? i : eq.r.length + i] : '') + chem(f)).join(' + ');
    return { prompt: (prompt || 'Balance the equation.') + ' Write 1 where only one is needed.',
             input: { kind: 'fill', parts },
             explain: `${show(eq.r)} → ${show(eq.p)}. ` + (explainNote || 'Count each element on both sides: they now match, so no atoms are gained or lost.') };
  }
  const EQ = s => {   // '2H2 + O2 -> 2H2O'
    const [l, r] = s.split('->').map(x => x.trim().split(' + '));
    const split = t => { const mt = /^(\d*)(.+)$/.exec(t); return [mt[1] ? Number(mt[1]) : 1, mt[2]]; };
    const L = l.map(split), R = r.map(split);
    return { r: L.map(x => x[1]), p: R.map(x => x[1]), c: [...L, ...R].map(x => x[0]) };
  };


  // ═══ 10.1 Bonding, formulas and equations ═════════════════════════════════
  // Knowledge: Chemical bonding (Matter, Year 10, p. 24).
  // Practices: write word and symbol equations; represent substances and
  // reactions with accepted conventions; test whether mass is conserved.

  const FORMULAS = ['H2O', 'CO2', 'NH3', 'CH4', 'H2SO4', 'C6H12O6', 'CaCO3', 'Al2O3', 'NaNO3', 'C2H5OH', 'HNO3', 'Na2CO3', 'MgCl2', 'SO2'];
  const BRACKETED = ['Ca(NO3)2', 'Mg(OH)2', 'Al2(SO4)3', '(NH4)2SO4', 'Ca(OH)2', 'Fe2(SO4)3'];
  const EASY_EQ = ['2H2 + O2 -> 2H2O', '2Mg + O2 -> 2MgO', 'N2 + 3H2 -> 2NH3', '2Na + Cl2 -> 2NaCl', '2Ca + O2 -> 2CaO', 'H2 + Cl2 -> 2HCl', '4Li + O2 -> 2Li2O', 'Zn + 2HCl -> ZnCl2 + H2', 'CH4 + 2O2 -> CO2 + 2H2O'].map(EQ);
  // Covalent compounds: [formula, first element, how many, second element as -ide, how many].
  const COVALENT = [['CO', 'carbon', 1, 'oxide', 1], ['CO2', 'carbon', 1, 'oxide', 2], ['SO2', 'sulfur', 1, 'oxide', 2], ['SO3', 'sulfur', 1, 'oxide', 3],
                    ['CCl4', 'carbon', 1, 'chloride', 4], ['NO2', 'nitrogen', 1, 'oxide', 2], ['N2O', 'nitrogen', 2, 'oxide', 1], ['PCl3', 'phosphorus', 1, 'chloride', 3]];
  /** The name with a atoms of the first element and b of the second: mono + oxide → monoxide, tetra + oxide → tetroxide. */
  function covName(c, a, b) {
    const pre = ['', 'mono', 'di', 'tri', 'tetra'][b], ide = c[3];
    const second = ide[0] === 'o' && /[oa]$/.test(pre) ? pre.slice(0, -1) + ide : pre + ide;
    return (a > 1 ? ['', '', 'di', 'tri'][a] : '') + c[1] + ' ' + second;
  }
  const HARD_EQ = ['4Al + 3O2 -> 2Al2O3', '4Fe + 3O2 -> 2Fe2O3', '2Al + 3Cl2 -> 2AlCl3', '2Na + 2H2O -> 2NaOH + H2', 'C3H8 + 5O2 -> 3CO2 + 4H2O', '2C2H6 + 7O2 -> 4CO2 + 6H2O'].map(EQ);

  Sci.topic({
    id: 's10e1', unit: 'atoms-reactions',
    title: 'Bonding, Formulas and Equations',
    blurb: 'How atoms join: ions and ionic bonds, shared electrons and covalent bonds, formulas and names, and balanced equations.',
    hint: 'Metals lose electrons to form positive ions; non-metals gain them to form negative ions. An ionic formula balances the charges: Al³⁺ and O²⁻ give Al₂O₃. ' +
          'Non-metals share electrons in covalent bonds. In a formula, a small number counts the atom before it (or the bracket). A balanced equation has the same atoms on both sides.',

    learn: [
      { id: 'molecules', title: 'Molecules and formulas',
        text: '<p>A <strong>molecule</strong> is two or more atoms bonded together: an element (' + chem('H2') + ', ' + chem('N2') + ') or a compound (' + chem('H2O') + ', ' + chem('SO2') + ', ' + chem('H2SO4') + ').</p>' +
              '<p>A formula shows which atoms and how many: ' + chem('H2SO4') + ' has 2 hydrogen, 1 sulfur and 4 oxygen atoms. A number after a bracket multiplies everything inside: ' + chem('Ca(NO3)2') + ' has 2 nitrogen and 6 oxygen.</p>' },
      { id: 'ions', title: 'Ions',
        text: '<p>When electrons are transferred, <strong>metals</strong> lose them and form positive ions (<strong>cations</strong>); <strong>non-metals</strong> gain them and form negative ions (<strong>anions</strong>).</p>' +
              Sci.table(['Group', '1', '2', '13', '15', '16', '17'], [['Ion charge', '1+', '2+', '3+', '3−', '2−', '1−']]) +
              '<p>Na (2, 8, 1) loses 1 electron: ' + ionText('Na', 1, '+') + '. O (2, 6) gains 2: ' + ionText('O', 2, '−') + '. Both now have full outer shells.</p>' },
      { id: 'ionic', title: 'Ionic compounds',
        text: '<p>Opposite ions attract: an <strong>ionic bond</strong>. The ions combine so the charges cancel:</p>' +
              '<ul><li>' + ionText('Na', 1, '+') + ' and ' + ionText('Cl', 1, '−') + ': ' + chem('NaCl') + '</li><li>' + ionText('Mg', 2, '+') + ' and ' + ionText('Cl', 1, '−') + ': ' + chem('MgCl2') + '</li>' +
              '<li>' + ionText('Al', 3, '+') + ' and ' + ionText('O', 2, '−') + ': ' + chem('Al2O3') + ' (6+ and 6−)</li></ul>' +
              '<p>Named metal first, then the non-metal ending in <em>-ide</em>: sodium chloride, magnesium oxide.</p>' },
      { id: 'poly', title: 'Polyatomic ions',
        text: '<p>Some ions are groups of atoms with one charge:</p>' +
              Sci.table(['Ion', 'Formula'], POLY.map(([f, n, q]) => [n, ionText(f, q, '−')])) +
              '<p>Brackets keep the group together: calcium nitrate is ' + chem('Ca(NO3)2') + '.</p>' },
      { id: 'covalent', title: 'Covalent bonds',
        text: '<p>Non-metal atoms can reach a full outer shell by <strong>sharing</strong> electrons: a <strong>covalent bond</strong>. Covalent compounds are molecules, not ions; the molecular formula gives the actual atoms (' + chem('H2O') + ', ' + chem('CO2') + ').</p>' +
              '<p>Prefixes show the numbers: carbon <strong>mon</strong>oxide (CO), carbon <strong>di</strong>oxide (' + chem('CO2') + '), sulfur <strong>tri</strong>oxide (' + chem('SO3') + ').</p>' },
      { id: 'equations', title: 'Equations',
        text: '<p>Word equation: sodium hydroxide + hydrochloric acid → sodium chloride + water.</p>' +
              '<p>Symbol equation: ' + chem('NaOH') + ' + HCl → NaCl + ' + chem('H2O') + '.</p>' +
              '<p>To <strong>balance</strong> one, put numbers in front of formulas (never change the formulas) until each element has the same number of atoms on both sides.</p>' },
      { id: 'mass', title: 'Conservation of mass',
        text: '<p>No atoms are gained or lost in a reaction, so the total mass of the products equals the total mass of the reactants. If mass seems to change, a gas has escaped or been taken in.</p>' },
      { id: 'macdiarmid', title: 'Alan MacDiarmid',
        text: '<p>New Zealand chemist Alan MacDiarmid shared the 2000 Nobel Prize in Chemistry for showing that some plastics can be made to conduct electricity, applying his knowledge of chemical bonding. Conducting plastics are now used in electronics.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: an ionic formula',
        steps: ['Aluminium is in group 13: ' + ionText('Al', 3, '+') + '. Oxygen is in group 16: ' + ionText('O', 2, '−') + '.',
                'The smallest total both charges divide into is 6: two Al³⁺ (6+) and three O²⁻ (6−).', 'Named metal first, then -ide.'],
        result: 'Aluminium oxide, ' + chem('Al2O3')
      },
      {
        title: 'Example 2: balancing an equation',
        steps: [chem('H2') + ' + ' + chem('O2') + ' → ' + chem('H2O') + ': 2 O on the left, only 1 on the right.',
                'Put 2 in front of the water: 2' + chem('H2O') + '. Now 2 O each side, but 4 H on the right.',
                'Put 2 in front of the hydrogen: 2' + chem('H2') + '. Now 4 H and 2 O on each side.'],
        result: '2' + chem('H2') + ' + ' + chem('O2') + ' → 2' + chem('H2O')
      }
    ],

    slots: [
      { name: 'Counting atoms', learn: 'molecules',
        items: [Sci.gen((rng, diff) => {
          const f = rng.pick(diff === 'expert' ? [...FORMULAS, ...BRACKETED] : FORMULAS);
          const a = atoms(f), els = Object.keys(a);
          const total = rng.chance(0.4);
          const e = rng.pick(els);
          const ans = total ? Object.values(a).reduce((s, v) => s + v, 0) : a[e];
          return { prompt: total ? `How many atoms altogether are in one ${chem(f)}?` : `How many <strong>${NAMES[e] || e}</strong> atoms are in one ${chem(f)}?`,
                   input: { kind: 'number', answer: ans, width: 70 },
                   explain: els.map(x => `${a[x]} ${NAMES[x] || x}`).join(', ') + (total ? `: ${ans} atoms in all.` : '.') };
        })] },

      { name: 'Element or compound?', learn: 'molecules',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these substances.', bins: ['Element', 'Compound'], pick: 6,
          items: [...['H2', 'O2', 'N2', 'Cl2', 'Ar', 'Fe', 'O3'].map(f => ({ text: chem(f), bin: 0 })),
                  ...['H2O', 'CO2', 'NaCl', 'CH4', 'NH3', 'MgO', 'SO2'].map(f => ({ text: chem(f), bin: 1 }))],
          explain: 'An element has only one kind of atom, even when its atoms are bonded in a molecule (H₂, O₃). A compound has atoms of different elements bonded together.'
        })] },

      { name: 'Ion charges', learn: 'ions',
        items: [Sci.gen(rng => {
          const pool = [...CATIONS.map(c => [...c, '+']), ...ANIONS.map(a => [...a, '−'])];
          const [sym, , q, sign] = rng.pick(pool);
          const elName = NAMES[sym];
          const right = ionText(sym, q, sign);
          const other = sign === '+' ? '−' : '+';
          const wrong = [ionText(sym, q, other), ...[1, 2, 3].filter(x => x !== q).map(x => ionText(sym, x, sign))];
          return C(rng, { prompt: `What ion does ${elName} form?`, right, wrong, wide: false,
            explain: sign === '+' ? `${elName[0].toUpperCase() + elName.slice(1)} is a metal and loses ${q} electron${q > 1 ? 's' : ''} to leave a full outer shell: ${right}.`
                                  : `${elName[0].toUpperCase() + elName.slice(1)} is a non-metal and gains ${q} electron${q > 1 ? 's' : ''} to fill its outer shell: ${right}.` });
        }),
        // The charge read straight from an electron arrangement, with no name to look up.
        Sci.gen(rng => {
          const arr = rng.pick(['2, 1', '2, 8, 1', '2, 8, 2', '2, 8, 3', '2, 8, 8, 1', '2, 8, 8, 2', '2, 5', '2, 6', '2, 7', '2, 8, 6', '2, 8, 7']);
          const o = Number(arr.split(', ').pop()), metal = o <= 3, q = metal ? o : 8 - o;
          const right = metal ? `${q}+` : `${q}−`;
          const wrong = metal ? [`${q}−`, `${8 - o}−`, `${8 - o}+`] : [`${q}+`, `${o}+`, `${o}−`];
          return C(rng, { prompt: `An atom has the electron arrangement ${arr}. What charge does its ion have?`, right, wrong, wide: false,
            explain: metal ? `It has ${o} outer electron${o > 1 ? 's' : ''}. Losing ${o} is far easier than gaining ${8 - o}, and leaves a full shell underneath: ${right}.`
                           : `It has ${o} outer electrons. Gaining ${q} fills the shell to 8, far easier than losing ${o}: ${right}.` });
        })] },

      { name: 'Cations and anions', learn: 'ions',
        items: [
          rng => C(rng, { prompt: 'When a metal atom forms an ion, it…', right: 'loses electrons and becomes positive', wrong: ['gains electrons and becomes negative', 'loses protons and becomes negative', 'gains protons and becomes positive'],
                          explain: 'Metals lose their few outer electrons, leaving more protons than electrons: a positive ion (cation).' }),
          rng => C(rng, { prompt: 'What is an anion?', right: 'A negative ion', wrong: ['A positive ion', 'A neutral atom', 'A molecule of two atoms'], wide: false,
                          explain: 'Anions are negative ions, formed when non-metals gain electrons.' }),
          rng => C(rng, { prompt: 'What holds the ions together in sodium chloride?', right: 'Attraction between Na⁺ and Cl⁻ ions', wrong: ['A pair of electrons that Na and Cl share', 'Magnetic attraction between the atoms', 'Neutral atoms packed tightly together'],
                          explain: 'Sodium has given an electron to chlorine, so the ions have opposite charges and attract: an ionic bond. Sharing electrons is covalent bonding, between non-metals.' }),
          rng => C(rng, { prompt: 'Why does an ionic compound such as MgO have no overall charge?', right: 'The 2+ and 2− charges cancel', wrong: ['Its ions lose their charge when they bond', 'The electrons are shared equally between them', 'Oxygen takes the charge away from magnesium'],
                          explain: 'Mg²⁺ and O²⁻ keep their charges in the compound; 2+ and 2− simply add to zero. Ionic compounds always combine in a ratio that makes them neutral.' })
        ] },

      { name: 'Ionic formulas', learn: 'ionic',
        items: [Sci.gen(rng => {
          const cat = rng.pick(CATIONS), an = rng.pick(ANIONS);
          const right = ionic(cat, an);
          const cands = [cat[0] + an[0], cat[0] + (cat[2] > 1 ? cat[2] : '') + an[0] + (an[2] > 1 ? an[2] : ''), cat[0] + (an[2] > 1 ? an[2] : '') + an[0] + (cat[2] > 1 ? cat[2] : ''),
                         cat[0] + '2' + an[0], cat[0] + an[0] + '2', cat[0] + an[0] + '3', cat[0] + '2' + an[0] + '3', cat[0] + '3' + an[0] + '2', cat[0] + '4' + an[0]];
          // 'NaN' would read as a glitch, not a formula, so it is never offered.
          const wrong = [...new Set(cands)].filter(f => f !== right && !/^NaN/.test(f)).slice(0, 3).map(chem);
          return C(rng, { prompt: `What is the formula of ${cat[1]} ${an[1]}? (Ions: ${ionText(cat[0], cat[2], '+')} and ${ionText(an[0], an[2], '−')}.)`,
            right: chem(right), wrong, wide: false,
            explain: `The charges must cancel: ${right === cat[0] + an[0] ? 'one of each' : `the formula ${chem(right)} has ${atoms(right)[cat[0]] * cat[2]}+ and ${atoms(right)[an[0]] * an[2]}−`}.` });
        }),
        // Building the formula from the ions: how many of each make it neutral.
        Sci.gen(rng => {
          const pairs = [];
          CATIONS.forEach(c => ANIONS.forEach(a => { if (c[2] !== a[2]) pairs.push([c, a]); }));
          const [cat, an] = rng.pick(pairs);
          const f = ionic(cat, an), n = atoms(f), nc = n[cat[0]], na = n[an[0]];
          const ci = ionText(cat[0], cat[2], '+'), ai = ionText(an[0], an[2], '−');
          const say = (x, y) => `${x} ${ci} and ${y} ${ai}`;
          const wrong = [...new Set([say(na, nc), say(1, 1), say(nc, na + 1), say(nc + 1, na)].map(String))].filter(w => w !== say(nc, na)).slice(0, 3);
          return C(rng, { prompt: `To build neutral ${cat[1]} ${an[1]}, what is the smallest number of each ion needed?`, right: say(nc, na), wrong, wide: false,
            explain: `${nc} × ${cat[2]}+ = ${nc * cat[2]}+ and ${na} × ${an[2]}− = ${na * an[2]}−: the charges cancel, giving ${chem(f)}.` });
        })] },

      { name: 'Naming compounds', learn: 'ionic',
        items: [Sci.gen(rng => {
          const cat = rng.pick(CATIONS), an = rng.pick(ANIONS);
          const f = ionic(cat, an);
          const right = `${cat[1]} ${an[1]}`;
          const elementName = NAMES[an[0]];
          const wrong = [`${cat[1]} ${elementName}`, `${an[1]} ${cat[1]}`, `${cat[1]} ${rng.pick(ANIONS.filter(x => x !== an))[1]}`];
          return C(rng, { prompt: `What is the name of ${chem(f)}?`, right, wrong, wide: false,
            explain: `The metal is named first; the non-metal’s name ends in -ide: ${elementName} becomes ${an[1]}.` });
        })] },

      { name: 'Ionic or covalent?', learn: 'covalent',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these compounds by the kind of bonding.', bins: ['Ionic (metal and non-metal)', 'Covalent (non-metals only)'], pick: 6,
          items: [...['NaCl', 'MgO', 'CaCl2', 'K2O', 'LiF', 'Al2O3'].map(f => ({ text: chem(f), bin: 0 })), ...['H2O', 'CO2', 'CH4', 'NH3', 'SO2', 'HCl'].map(f => ({ text: chem(f), bin: 1 }))],
          explain: 'A metal with a non-metal usually forms ionic bonds; non-metals together share electrons in covalent bonds.'
        })] },

      { name: 'Covalent names', learn: 'covalent',
        // The wrong names keep the same elements and change only the prefixes, so the counting is what is tested.
        items: COVALENT.map(c => rng => {
          const [f, , a, , b] = c;
          const others = [1, 2, 3, 4].filter(x => x !== b).map(x => covName(c, a, x));
          const wrong = a === 2 ? [covName(c, 1, b), ...rng.sample(others, 2)] : rng.sample(others, 3);
          return C(rng, { prompt: `What is the name of ${chem(f)}?`, right: covName(c, a, b), wrong, wide: false,
            explain: `${chem(f)} has ${a} ${c[1]} and ${b} ${c[3] === 'oxide' ? 'oxygen' : 'chlorine'} atom${b > 1 ? 's' : ''}: ${covName(c, a, b)}. The prefix counts the atoms (mono 1, di 2, tri 3, tetra 4); a single atom of the first element takes no prefix.` });
        }) },

      { name: 'Balance the equation', learn: 'equations',
        items: [Sci.gen((rng, diff) => balance(rng.pick(diff === 'core' ? EASY_EQ.slice(0, 7) : EASY_EQ)))] },

      { name: 'Conservation of mass', learn: 'mass',
        items: [Sci.gen(rng => {
          const k = rng.int(0, 1);
          const a = +(rng.int(12, 60) / 10).toFixed(1), b = +(rng.int(8, 40) / 10).toFixed(1), tot = +(a + b).toFixed(1);
          // Magnesium and oxygen combine in the ratio 24 : 16 by mass, so the numbers are real ones.
          const kg = rng.int(2, 10), mg = +(0.6 * kg).toFixed(1), ox = +(0.4 * kg).toFixed(1);
          if (k === 0) return { prompt: `${mg} g of magnesium reacts completely with ${ox} g of oxygen. What mass of magnesium oxide is made?`,
            input: { kind: 'number', answer: kg, tol: 0.001, decimal: true, suffix: 'g', width: 70 }, explain: `No atoms are lost: ${mg} + ${ox} = ${kg} g.` };
          return { prompt: `In a sealed flask, ${tot} g of reactants react. One product has a mass of ${a} g; there is one other product. What is its mass?`,
            input: { kind: 'number', answer: b, tol: 0.001, decimal: true, suffix: 'g', width: 70 }, explain: `The total mass stays ${tot} g: ${tot} − ${a} = ${b} g.` };
        })] },

      { name: 'Name it', learn: 'ions',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is a <strong>negative</strong> ion called?', answer: ['anion', 'anions'], near: ['cations'],
            explain: 'An anion is negative: a non-metal atom that has gained electrons, such as Cl⁻. A positive ion is a cation.' }),
          rng => Sci.recall(rng, { prompt: 'What is a <strong>positive</strong> ion called?', answer: ['cation', 'cations'], near: ['anions'],
            explain: 'A cation is positive: a metal atom that has lost electrons, such as Na⁺. A negative ion is an anion.' }),
          rng => Sci.recall(rng, { prompt: 'Two non-metal atoms share a pair of electrons. What kind of bond is this?', answer: ['covalent bond', 'covalent', 'a covalent bond', 'covalent bonding'], near: ['ionic bond'], learn: 'covalent',
            explain: 'Sharing electrons is a covalent bond. In an ionic bond, electrons are transferred and the ions attract.' }),
          rng => Sci.recall(rng, { prompt: 'Electrons move from a metal atom to a non-metal atom, and the ions formed attract. What kind of bond is this?', answer: ['ionic bond', 'ionic', 'an ionic bond', 'ionic bonding'], near: ['covalent bond'], learn: 'ionic',
            explain: 'Transferred electrons make oppositely charged ions, which attract: an ionic bond. Shared electrons would be covalent.' }),
          Sci.gen(rng => {
            const c = rng.pick(COVALENT), right = covName(c, c[2], c[4]);
            const near = [];
            [1, 2].forEach(a => [1, 2, 3, 4].forEach(b => { const n = covName(c, a, b); if (n !== right) near.push(n); }));
            return Sci.recall(rng, { prompt: `Type the name of ${chem(c[0])}.`, answer: [right, right.replace('sulfur', 'sulphur')].filter((x, i, l) => l.indexOf(x) === i), near, learn: 'covalent', placeholder: 'type the name',
              explain: `${c[2]} ${c[1]} and ${c[4]} ${c[3] === 'oxide' ? 'oxygen' : 'chlorine'} atom${c[4] > 1 ? 's' : ''}: ${right}. Covalent names use prefixes to count the atoms (mono 1, di 2, tri 3, tetra 4).` });
          }),
          Sci.gen(rng => {
            const cat = rng.pick(CATIONS), an = rng.pick(ANIONS), right = `${cat[1]} ${an[1]}`;
            const ate = { chloride: 'chlorate', fluoride: 'fluorate', sulfide: 'sulfate', nitride: 'nitrate', oxide: 'oxygen' }[an[1]];
            return Sci.recall(rng, { prompt: `Type the name of ${chem(ionic(cat, an))}.`, answer: [right, right.replace('sulfide', 'sulphide')].filter((x, i, l) => l.indexOf(x) === i),
              near: [`${cat[1]} ${NAMES[an[0]]}`, `${cat[1]} ${ate}`], learn: 'ionic', placeholder: 'type the name',
              explain: `Metal first, then the non-metal with its ending changed to -ide: ${NAMES[an[0]]} becomes ${an[1]}. Ionic names need no prefixes, because the charges fix the numbers.` });
          })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Polyatomic formulas', learn: 'poly',
        items: [Sci.gen(rng => {
          const cat = rng.pick(CATIONS.filter(c => c[0] !== 'Li')), an = rng.pick(POLY);
          const right = ionic(cat, an, true);
          const bare = right.replace(/[()]/g, '');
          const cands = [bare, cat[0] + an[0], cat[0] + `(${an[0]})${cat[2] + 1}`, cat[0] + '2' + an[0], cat[0] + `(${an[0]})2`, cat[0] + `(${an[0]})3`];
          const wrong = [...new Set(cands)].filter(f => f !== right && f.replace(/[()]/g, '') !== bare).slice(0, 3).map(chem);
          while (wrong.length < 3) wrong.push(chem(cat[0] + `(${an[0]})${wrong.length + 4}`));
          return C(rng, { prompt: `What is the formula of ${cat[1]} ${an[1]}? (Ions: ${ionText(cat[0], cat[2], '+')} and ${ionText(an[0], an[2], '−')}.)`, right: chem(right), wrong, wide: false,
            explain: `The charges must cancel; brackets keep the ${an[1]} ion together when more than one is needed: ${chem(right)}.` });
        })] },

      { challenge: 'only', name: 'Counting with brackets', learn: 'molecules',
        items: [Sci.gen(rng => {
          const f = rng.pick(BRACKETED), a = atoms(f), e = rng.pick(Object.keys(a));
          return { prompt: `How many <strong>${NAMES[e] || e}</strong> atoms are in one ${chem(f)}?`, input: { kind: 'number', answer: a[e], width: 70 },
                   explain: 'The number after a bracket multiplies everything inside it. ' + Object.keys(a).map(x => `${a[x]} ${NAMES[x] || x}`).join(', ') + '.' };
        })] },

      { challenge: 'only', name: 'Word to symbol', learn: 'equations',
        items: [
          ['sodium hydroxide + hydrochloric acid → sodium chloride + water', 'NaOH + HCl → NaCl + H2O', ['NaOH + HCl → NaCl2 + H2O', 'NaH + HCl → NaCl + H2O', 'NaOH + Cl → NaCl + H2O']],
          ['carbon + oxygen → carbon dioxide', 'C + O2 → CO2', ['C + O → CO2', 'C + O2 → CO', 'Ca + O2 → CaO2']],
          ['magnesium + hydrochloric acid → magnesium chloride + hydrogen', 'Mg + 2HCl → MgCl2 + H2', ['Mg + HCl → MgCl + H', 'Mg + 2HCl → MgCl + H2', 'Mn + 2HCl → MnCl2 + H2']],
          ['calcium carbonate → calcium oxide + carbon dioxide', 'CaCO3 → CaO + CO2', ['CaCO3 → CaO2 + CO', 'CaCO3 → Ca + CO3', 'CCO3 → CO + CO2']]
        ].map(([w, r, ws]) => rng => C(rng, { prompt: `Which symbol equation matches?<br><em>${w}</em>`, right: chem(r), wrong: ws.map(chem), wide: false,
          explain: `${chem(r)}: each name becomes its formula, and the equation is balanced.` })) },

      { challenge: 'only', name: 'Balance the harder ones', learn: 'equations',
        items: [Sci.gen(rng => balance(rng.pick(HARD_EQ)))] },

      { challenge: 'only', name: 'Where did the mass go?', learn: 'mass',
        items: [
          rng => C(rng, { prompt: 'A log burns in a fireplace and leaves a small pile of ash. Mass seems to disappear. Why?', right: 'The products are mostly gases that escape',
            wrong: ['Burning destroys some of the atoms in the wood', 'The energy given out as heat carries mass away', 'Ash is denser, so the same mass takes less room'],
            explain: 'Atoms are not lost: most leave as carbon dioxide and water vapour. In a sealed container the mass would not change.' }),
          rng => C(rng, { prompt: 'Steel wool is heated in air and its mass <strong>increases</strong>. Why?', right: 'It combines with oxygen from the air',
            wrong: ['The heat it absorbs adds to its mass', 'The iron atoms expand and get heavier', 'Soot from the flame settles on the wool'], explain: 'The iron oxide formed includes oxygen atoms taken from the air, so the solid gets heavier. Heat is energy, not matter, and has no mass to add.' }),
          rng => C(rng, { prompt: 'How could you test the claim that mass is constant in a reaction that gives off a gas?', right: 'Weigh it sealed, before and after',
            wrong: ['Weigh an open beaker before and after', 'Weigh the products once it has finished', 'Measure the temperature before and after'], explain: 'Sealing it keeps the gas in, so everything is weighed. In an open beaker the gas escapes and the mass seems to fall.' })
        ] },

      { challenge: 'only', name: 'Electrons in bonds', learn: 'ions',
        items: [
          rng => C(rng, { prompt: 'Magnesium (2, 8, 2) reacts with oxygen (2, 6). What happens to the electrons?', right: 'Magnesium gives 2 electrons to oxygen',
            wrong: ['Oxygen gives 2 electrons to magnesium', 'They share 2 electrons', 'Magnesium gives 6 electrons to oxygen'],
            explain: 'Magnesium loses 2 (leaving 2, 8) and oxygen gains 2 (making 2, 8): Mg²⁺ and O²⁻.' }),
          rng => C(rng, { prompt: 'Two chlorine atoms (2, 8, 7) bond to make ' + chem('Cl2') + '. How?', right: 'They share one pair of electrons',
            wrong: ['One atom gives an electron to the other', 'Each atom loses its 7 outer electrons', 'They share all 7 of their outer electrons'],
            explain: 'Both are non-metals needing one more electron. Sharing one pair gives each 8 in its outer shell: a covalent bond.' }),
          rng => C(rng, { prompt: 'Why do noble gases almost never form compounds?', right: 'Their outer shells are already full', wrong: ['They have no electrons in their outer shell', 'They are gases, and gases cannot bond', 'Their atoms are too large to bond'], wide: false,
            explain: 'Bonding is about reaching a full outer shell, and noble gases already have one. Being a gas is no bar: oxygen and chlorine bond readily.' })
        ] },

      { challenge: 'only', name: 'Alan MacDiarmid', learn: 'macdiarmid',
        items: [rng => C(rng, { prompt: 'What did New Zealand chemist Alan MacDiarmid share a Nobel Prize for?', right: 'Plastics that conduct electricity',
          wrong: ['Discovering the atomic nucleus', 'Splitting the atom for the first time', 'Inventing the modern periodic table'],
          explain: 'His work on conducting polymers applied bonding chemistry to make plastics that conduct. Rutherford, another New Zealander, discovered the nucleus.' })] },

      { challenge: 'only', name: 'Spot the mistake', learn: 'ionic',
        items: [Sci.gen(rng => {
          const cat = rng.pick(CATIONS.filter(c => c[2] === 2)), an = rng.pick(ANIONS.filter(a => a[2] === 2));
          return Sci.spot(rng, {
            prompt: `Kiri works out the formula of ${cat[1]} ${an[1]}. Which line is wrong?`,
            lines: [`${NAMES[cat[0]][0].toUpperCase() + NAMES[cat[0]].slice(1)} is in group 2, so it forms ${ionText(cat[0], 2, '+')}.`, `${NAMES[an[0]][0].toUpperCase() + NAMES[an[0]].slice(1)} is in group 16, so it forms ${ionText(an[0], 2, '−')}.`,
                    `The 2+ charge needs two ${ionText(an[0], 2, '−')} ions to cancel it.`, `So the formula is ${chem(cat[0] + an[0] + '2')}.`],
            wrong: 2,
            explain: `One 2+ ion and one 2− ion already cancel, so the formula is ${chem(cat[0] + an[0])}. Balance the charges, not the number written in the charge.`
          });
        })] }
    ]
  });


  // ═══ 10.2 Types of reaction ═══════════════════════════════════════════════
  // Knowledge: Combination, combustion, decomposition, neutralisation
  // (Chemical change, Year 10, p. 25).
  // Practices: predict products and classify reactions; everyday examples;
  // balanced equations; identify products with tests; controlled testing.

  const ACIDS = [['hydrochloric acid', 'chloride', 'HCl'], ['sulfuric acid', 'sulfate', 'H2SO4'], ['nitric acid', 'nitrate', 'HNO3']];
  const BASE_METALS = ['sodium', 'potassium', 'magnesium', 'calcium', 'copper', 'zinc'];
  const RXN_EQ = ['CH4 + 2O2 -> CO2 + 2H2O', '2Mg + O2 -> 2MgO', '2H2O2 -> 2H2O + O2', '2NaOH + H2SO4 -> Na2SO4 + 2H2O', 'CaCO3 + 2HCl -> CaCl2 + H2O + CO2',
                  'Mg(OH)2 + 2HCl -> MgCl2 + 2H2O', '2KOH + H2SO4 -> K2SO4 + 2H2O'].map(EQ);
  const RXN_HARD = ['C3H8 + 5O2 -> 3CO2 + 4H2O', '4Al + 3O2 -> 2Al2O3', 'Ca(OH)2 + 2HCl -> CaCl2 + 2H2O', 'CaCO3 + 2HNO3 -> Ca(NO3)2 + H2O + CO2', '2C2H6 + 7O2 -> 4CO2 + 6H2O'].map(EQ);
  const TYPES = ['combination', 'combustion', 'decomposition', 'neutralisation'];
  /** Clear examples of each type, as word equations. */
  const CLASSIFY = [
    ['iron + sulfur → iron sulfide', 0], ['hydrogen + chlorine → hydrogen chloride', 0], ['sodium + chlorine → sodium chloride', 0],
    ['methane + oxygen → carbon dioxide + water', 1], ['propane + oxygen → carbon dioxide + water', 1], ['ethanol + oxygen → carbon dioxide + water', 1],
    ['calcium carbonate → calcium oxide + carbon dioxide', 2], ['copper carbonate → copper oxide + carbon dioxide', 2], ['hydrogen peroxide → water + oxygen', 2],
    ['hydrochloric acid + sodium hydroxide → sodium chloride + water', 3], ['sulfuric acid + magnesium oxide → magnesium sulfate + water', 3], ['nitric acid + potassium hydroxide → potassium nitrate + water', 3]
  ];

  Sci.topic({
    id: 's10e2', unit: 'atoms-reactions',
    title: 'Types of Reaction',
    blurb: 'Combination, combustion, decomposition and neutralisation: recognising them, predicting their products and writing their equations.',
    hint: 'Combination: two or more substances make one. Combustion: a fuel reacts with oxygen (complete: carbon dioxide and water). Decomposition: one compound breaks into simpler ones ' +
          '(metal carbonate → metal oxide + carbon dioxide). Neutralisation: acid + base → salt + water (+ carbon dioxide with a carbonate). Hydrochloric acid makes chlorides, sulfuric sulfates, nitric nitrates.',

    learn: [
      { id: 'combination', title: 'Combination',
        text: '<p>Two or more substances react to form a <strong>single</strong> product: iron + sulfur → iron sulfide.</p>' +
              '<p>A metal and a non-metal typically form an ionic compound; non-metals together typically form a covalent one.</p>' },
      { id: 'combustion', title: 'Combustion',
        text: '<p>A fuel such as a hydrocarbon reacts with oxygen, transferring energy to the surroundings as thermal energy and often light.</p>' +
              '<ul><li><strong>Complete</strong> (plenty of oxygen): carbon dioxide and water.</li><li><strong>Incomplete</strong> (not enough oxygen): water, with soot (carbon), carbon monoxide and carbon dioxide.</li>' +
              '<li>Metals can burn too: magnesium + oxygen → magnesium oxide, with a brilliant white flame.</li></ul>' },
      { id: 'decomposition', title: 'Decomposition',
        text: '<p>A compound breaks down into two or more simpler substances. <strong>Thermal</strong> decomposition is caused by heating:</p>' +
              '<p>metal carbonate → metal oxide + carbon dioxide<br>calcium carbonate → calcium oxide + carbon dioxide</p>' },
      { id: 'neutralisation', title: 'Neutralisation',
        text: '<ul><li>acid + metal hydroxide → salt + water</li><li>acid + metal oxide → salt + water</li><li>acid + metal carbonate → salt + water + carbon dioxide</li></ul>' +
              Sci.table(['Acid', 'Its salts'], ACIDS.map(([a, s]) => [a, s + 's'])) +
              '<p>hydrochloric acid + sodium hydroxide → sodium chloride + water</p>' +
              '<p>Acids also react with many metals, though this is not neutralisation: acid + metal → salt + hydrogen.</p>' },
      { id: 'tests', title: 'Identifying products',
        text: '<p>Use the tests from Year 9: limewater turns milky (carbon dioxide), a glowing splint relights (oxygen), a squeaky pop (hydrogen), cobalt chloride paper turns pink (water). Universal indicator shows when an acid has been neutralised.</p>' },
      { id: 'everyday', title: 'Reactions around us',
        text: '<ul><li>Gas cooking, car engines: combustion.</li><li>Baking soda making a cake rise when heated: decomposition.</li><li>Antacids, lime on acidic soil: neutralisation.</li>' +
              '<li>Iron slowly combining with oxygen to form iron oxide (rust): combination.</li></ul>' }
    ],

    examples: [
      {
        title: 'Example 1: naming the salt',
        steps: ['sulfuric acid + magnesium oxide → ?', 'An acid with a metal oxide: neutralisation, giving a salt and water.', 'The salt takes the metal’s name and the acid’s ending: sulfuric → sulfate.'],
        result: 'magnesium sulfate + water'
      },
      {
        title: 'Example 2: balancing a combustion equation',
        steps: [chem('CH4') + ' + ' + chem('O2') + ' → ' + chem('CO2') + ' + ' + chem('H2O'), 'Carbon: 1 each side. Hydrogen: 4 on the left, so 2' + chem('H2O') + '.',
                'Oxygen on the right: 2 + 2 = 4, so 2' + chem('O2') + '.'],
        result: chem('CH4') + ' + 2' + chem('O2') + ' → ' + chem('CO2') + ' + 2' + chem('H2O')
      }
    ],

    slots: [
      { name: 'Classify the reaction', learn: 'combination',
        items: [Sci.gen(rng => {
          const [eq, t] = rng.pick(CLASSIFY);
          return C(rng, { prompt: `What type of reaction is this?<br><em>${eq}</em>`, right: TYPES[t], options: TYPES, wide: false, learn: TYPES[t],
            explain: ['Two substances make a single product: combination.', 'A fuel reacting with oxygen, making carbon dioxide and water: combustion.',
                      'One compound breaks into simpler substances: decomposition.', 'An acid and a base make a salt and water: neutralisation.'][t] });
        })] },

      { name: 'Complete combustion', learn: 'combustion',
        items: [Sci.gen(rng => {
          const fuel = rng.pick(['methane (natural gas)', 'propane (barbecue gas)', 'petrol', 'candle wax', 'ethanol']);
          return C(rng, { prompt: `${fuel[0].toUpperCase() + fuel.slice(1)} burns completely in plenty of oxygen. What are the products?`,
            right: 'carbon dioxide and water', wrong: ['carbon monoxide and soot', 'hydrogen and oxygen', 'carbon dioxide only'], wide: false,
            explain: 'Complete combustion of a fuel containing carbon and hydrogen gives carbon dioxide and water.' });
        })] },

      { name: 'Complete or incomplete?', learn: 'combustion',
        items: [
          rng => C(rng, { prompt: 'A Bunsen burner with its air hole closed burns with a yellow, sooty flame. Why?', right: 'Too little oxygen, so carbon is left as soot',
            wrong: ['Too much oxygen, so the gas burns too fast', 'The gas is running low, so it burns cooler', 'A hotter flame glows yellow instead of blue'],
            explain: 'With too little oxygen, combustion is incomplete and some carbon is left as soot, which glows yellow. The yellow flame is actually cooler than the blue one.' }),
          rng => C(rng, { prompt: 'Why must gas heaters be used in a well-ventilated room?', right: 'With too little oxygen they make carbon monoxide',
            wrong: ['Carbon dioxide from them is poisonous in small amounts', 'Without a draught the heater overheats and melts', 'Fresh air stops the flame burning too hot'],
            explain: 'Without enough oxygen, combustion is incomplete and makes carbon monoxide, which is poisonous, colourless and odourless. Carbon dioxide is only harmful in much larger amounts.' }),
          rng => C(rng, { prompt: 'Which products show that combustion was <strong>incomplete</strong>?', right: 'Soot and carbon monoxide', wrong: ['Carbon dioxide and water only', 'Oxygen and hydrogen', 'Only water'], wide: false,
            explain: 'Complete combustion gives only carbon dioxide and water.' })
        ] },

      { name: 'Thermal decomposition', learn: 'decomposition',
        items: [Sci.gen(rng => {
          const metal = rng.pick(['calcium', 'copper', 'magnesium', 'zinc']);
          return C(rng, { prompt: `${metal[0].toUpperCase() + metal.slice(1)} carbonate is heated strongly. What does it decompose into?`,
            right: `${metal} oxide + carbon dioxide`, wrong: [`${metal} + carbon dioxide`, `${metal} oxide + oxygen`, `${metal} hydroxide + water`], wide: false,
            explain: 'Metal carbonates generally decompose into a metal oxide and carbon dioxide.' });
        })] },

      { name: 'Name the salt', learn: 'neutralisation',
        items: [Sci.gen(rng => {
          const [acid, ending] = rng.pick(ACIDS), metal = rng.pick(BASE_METALS), base = rng.pick(['hydroxide', 'oxide']);
          const right = `${metal} ${ending}`;
          return C(rng, { prompt: `${acid[0].toUpperCase() + acid.slice(1)} reacts with ${metal} ${base}. What salt is made?`,
            right, wrong: ACIDS.map(a => `${metal} ${a[1]}`).filter(x => x !== right).concat([`${metal} ${base}`]), wide: false,
            explain: `The salt takes the metal’s name and the acid’s ending: ${acid.split(' ')[0]} → ${ending}. Water is made too.` });
        })] },

      { name: 'Complete the word equation', learn: 'neutralisation',
        items: [Sci.gen(rng => {
          const [acid, ending] = rng.pick(ACIDS), metal = rng.pick(BASE_METALS), base = rng.pick(['hydroxide', 'oxide', 'carbonate']);
          const carb = base === 'carbonate';
          const right = `${metal} ${ending} + water` + (carb ? ' + carbon dioxide' : '');
          const wrong = carb ? [`${metal} ${ending} + water`, `${metal} ${ending} + hydrogen`, `${metal} oxide + water + carbon dioxide`]
                             : [`${metal} ${ending} + water + carbon dioxide`, `${metal} ${ending} + hydrogen`, `${metal} + water`];
          return C(rng, { prompt: `${acid} + ${metal} ${base} → ?`, right, wrong, wide: false,
            explain: carb ? 'An acid and a metal carbonate give a salt, water and carbon dioxide.' : `An acid and a metal ${base} give a salt and water.` });
        }),
        // An acid with a metal itself: hydrogen, not water.
        Sci.gen(rng => {
          const [acid, ending] = rng.pick(ACIDS), metal = rng.pick(['magnesium', 'zinc']);
          return C(rng, { prompt: `${acid} + ${metal} → ?`, right: `${metal} ${ending} + hydrogen`, learn: 'neutralisation',
            wrong: [`${metal} ${ending} + water`, `${metal} oxide + hydrogen`, `${metal} ${ending} + carbon dioxide`], wide: false,
            explain: `An acid and a metal give a salt and hydrogen; there is no oxygen in the reactants to make water. The salt is ${metal} ${ending}, from ${acid}. The hydrogen burns with a squeaky pop.` });
        })] },

      { name: 'Which gas?', learn: 'tests',
        items: [
          rng => C(rng, { prompt: 'Marble chips (calcium carbonate) fizz in acid. The gas turns limewater milky. What is it?', right: 'carbon dioxide', wrong: ['oxygen', 'hydrogen', 'carbon monoxide'], wide: false,
                          explain: 'An acid with a carbonate gives carbon dioxide, which turns limewater milky.' }),
          rng => C(rng, { prompt: 'Hydrogen peroxide decomposes and the gas relights a glowing splint. What is it?', right: 'oxygen', wrong: ['hydrogen', 'carbon dioxide', 'water vapour'], wide: false,
                          explain: 'hydrogen peroxide → water + oxygen; oxygen relights a glowing splint.' }),
          rng => C(rng, { prompt: 'A cold beaker held over a burning candle mists up, and the liquid turns cobalt chloride paper pink. What has been made?', right: 'water', wrong: ['carbon dioxide', 'oxygen', 'wax vapour'], wide: false,
                          explain: 'Combustion of the wax makes water, which condenses on the cold beaker.' }),
          rng => C(rng, { prompt: 'Magnesium ribbon fizzes in hydrochloric acid. A lit splint held at the mouth of the tube gives a squeaky pop. What is the gas?', right: 'hydrogen', wrong: ['oxygen', 'carbon dioxide', 'chlorine'], wide: false,
                          explain: 'acid + metal → salt + hydrogen. Hydrogen burns with a squeaky pop; oxygen would relight a glowing splint instead.' })
        ] },

      { name: 'Reactions around us', learn: 'everyday',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these everyday reactions by type.', bins: ['Combustion', 'Decomposition', 'Neutralisation'], pick: 6,
          items: [{ text: 'cooking on a gas hob', bin: 0 }, { text: 'a car engine burning petrol', bin: 0 }, { text: 'a candle burning', bin: 0 },
                  { text: 'baking soda giving off gas in a hot oven', bin: 1 }, { text: 'limestone heated in a kiln to make lime', bin: 1 }, { text: 'hydrogen peroxide bleach slowly releasing oxygen', bin: 1 },
                  { text: 'taking an antacid for indigestion', bin: 2 }, { text: 'spreading lime on acidic soil', bin: 2 }, { text: 'treating acidic lake water with limestone', bin: 2 }],
          explain: 'Burning fuels is combustion; heating carbonates or breaking down peroxide is decomposition; a base cancelling an acid is neutralisation.'
        })] },

      { name: 'Balance the equation', learn: 'combustion',
        items: [Sci.gen(rng => balance(rng.pick(RXN_EQ)))] },

      { name: 'Predict the products', learn: 'combination',
        items: [
          rng => C(rng, { prompt: 'Magnesium burns in oxygen. What is the product?', right: 'magnesium oxide', wrong: ['magnesium carbonate', 'magnesium hydroxide', 'magnesium and water'], wide: false,
                          explain: 'Two substances combine to make one: magnesium oxide. (Burning a metal is also a combustion reaction.)' }),
          rng => C(rng, { prompt: 'Sodium reacts with chlorine. What is the product?', right: 'sodium chloride', wrong: ['sodium chlorate', 'sodium and chlorine gas', 'sodium hydroxide'], wide: false,
                          explain: 'A metal and a non-metal combine into an ionic compound: sodium chloride.' }),
          rng => C(rng, { prompt: 'Copper carbonate (green) is heated and turns black. What is the black solid?', right: 'copper oxide', wrong: ['copper', 'carbon', 'copper hydroxide'], wide: false,
                          explain: 'Thermal decomposition: copper carbonate → copper oxide (black) + carbon dioxide.' })
        ] },

      { name: 'Name it', learn: 'neutralisation',
        items: [
          ...[['Two or more substances react to make a single product.', 'combination', 'combination', 'One product from several reactants is combination. Decomposition is the reverse: one compound breaks into several.'],
              ['A fuel reacts with oxygen, transferring energy as heat and light.', 'combustion', 'combustion', 'Burning in oxygen is combustion. Complete combustion of a fuel such as methane gives carbon dioxide and water.'],
              ['One compound breaks down into two or more simpler substances.', 'decomposition', 'decomposition', 'Breaking down is decomposition; when heating causes it, it is thermal decomposition.'],
              ['An acid and a base react to make a salt and water.', 'neutralisation', 'neutralisation', 'Acid + base → salt + water is neutralisation: the pH moves towards 7.']]
            .map(([s, a, card, why]) => rng => Sci.recall(rng, { prompt: `${s} What type of reaction is this?`, answer: a === 'neutralisation' ? [a, 'neutralization'] : a === 'decomposition' ? [a, 'thermal decomposition'] : a,
              also: a === 'combustion' ? ['burning'] : undefined, near: TYPES.filter(t => t !== a), learn: card, explain: why })),
          Sci.gen(rng => {
            const [acid, ending] = rng.pick(ACIDS), metal = rng.pick(BASE_METALS), base = rng.pick(['hydroxide', 'oxide', 'carbonate']);
            return Sci.recall(rng, { prompt: `${acid[0].toUpperCase() + acid.slice(1)} reacts with ${metal} ${base}. Type the name of the salt made.`, answer: [`${metal} ${ending}`, `${metal} ${ending.replace('sulf', 'sulph')}`].filter((x, i, l) => l.indexOf(x) === i),
              near: ACIDS.map(a => `${metal} ${a[1]}`).filter(x => x !== `${metal} ${ending}`).concat([`${metal} ${base}`, `${metal} ${ending.replace('ate', 'ide')}`, `${metal} ${ending.replace('ide', 'ate')}`]).filter(x => x !== `${metal} ${ending}`), placeholder: 'type the name',
              explain: `The salt takes the metal’s name and the acid’s ending: ${acid.split(' ')[0]} acid gives ${ending}s, so ${metal} ${ending}.` });
          }),
          rng => Sci.recall(rng, { prompt: 'Which gas turns limewater milky?', answer: ['carbon dioxide', 'CO2'], near: ['carbon monoxide'], learn: 'tests',
            explain: 'Carbon dioxide turns limewater milky. It comes from combustion, from heating carbonates, and from acids reacting with carbonates.' }),
          rng => Sci.recall(rng, { prompt: 'Which gas relights a glowing splint?', answer: ['oxygen', 'O2'], learn: 'tests',
            explain: 'Oxygen relights a glowing splint, because it lets the splint burn faster. Hydrogen gives a squeaky pop with a lit splint instead.' }),
          rng => Sci.recall(rng, { prompt: 'Which gas burns with a squeaky pop when a lit splint is held to it?', answer: ['hydrogen', 'H2'], learn: 'tests',
            explain: 'Hydrogen burns with a squeaky pop. It is made when an acid reacts with a metal such as magnesium.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Balance the harder ones', learn: 'combustion',
        items: [Sci.gen(rng => balance(rng.pick(RXN_HARD)))] },

      { challenge: 'only', name: 'Evidence to type', learn: 'tests',
        items: [
          rng => C(rng, { prompt: 'A green powder is heated. It turns black, its mass decreases, and the gas given off turns limewater milky. What has most likely happened?',
            right: 'Decomposition of a carbonate', wrong: ['Combustion, as the powder burns away', 'Combination of the powder with oxygen', 'Neutralisation, since a gas is given off'],
            explain: 'A carbonate breaks down on heating into a metal oxide (here black copper oxide) and carbon dioxide, which escapes, so the mass falls. Combining with oxygen would make it heavier.' }),
          rng => C(rng, { prompt: 'A grey metal is heated in air. It glows, and its mass increases. What has happened?', right: 'The metal burns, combining with oxygen',
            wrong: ['Decomposition, as heat breaks the metal down', 'No reaction: the heat energy has added mass', 'The metal melts and soaks up air'],
            explain: 'The extra mass is oxygen from the air, now part of the metal oxide. Breaking down would lose mass, and heat is energy, not matter.' }),
          rng => C(rng, { prompt: 'Alkali is added to an acid until universal indicator turns green, and the beaker warms slightly. What has happened?', right: 'Neutralisation: a salt and water formed',
            wrong: ['Combustion: the warmth shows burning', 'Decomposition: the acid broke down', 'Dilution: the alkali watered the acid down'],
            explain: 'Green means pH 7: the acid has been neutralised. Adding water alone can never bring an acid all the way to pH 7.' })
        ] },

      { challenge: 'only', name: 'Mass in decomposition', learn: 'decomposition',
        items: [Sci.gen(rng => {
          const x = rng.pick([5, 10, 20, 25, 50]), oxide = +(x * 0.56).toFixed(1), co2 = +(x * 0.44).toFixed(1);
          return { prompt: `${x} g of calcium carbonate is heated until it has all decomposed. ${oxide} g of calcium oxide is left. What mass of carbon dioxide was given off?`,
                   input: { kind: 'number', answer: co2, tol: 0.001, decimal: true, suffix: 'g', width: 70 },
                   explain: `Mass is conserved: ${x} − ${oxide} = ${co2} g of carbon dioxide escaped as a gas.` };
        })] },

      { challenge: 'only', name: 'Planning a test', learn: 'tests',
        items: [
          rng => C(rng, { prompt: 'How could you show that a reaction between an acid and a base is neutralisation?', right: 'Check that the pH moves to 7',
            wrong: ['Check that the mixture gets warmer', 'Check for bubbles of gas', 'Check that the total mass stays the same'],
            explain: 'A neutralised solution reaches pH 7, which an indicator or pH meter shows. Many reactions warm up, so warmth alone proves nothing.' }),
          rng => C(rng, { prompt: 'To compare which of three fuels gives most energy, which must be kept the same?', right: 'Mass of fuel and volume of water',
            wrong: ['The type of fuel being burned', 'The rise in the water’s temperature', 'The colour of each flame'], explain: 'The fuel is the independent variable; the temperature rise is measured; the mass burned and the water heated are controlled.' }),
          rng => C(rng, { prompt: 'In a decomposition investigation, why heat each carbonate for the same time with the same flame?', right: 'So only the type of carbonate changes',
            wrong: ['To make it go faster', 'To change the dependent variable', 'Because limewater needs it'], explain: 'Controlling the heating keeps the test fair.' })
        ] },

      { challenge: 'only', name: 'Combustion and safety', learn: 'combustion',
        items: [
          rng => C(rng, { prompt: 'Why is carbon monoxide especially dangerous?', right: 'It is poisonous but has no smell', wrong: ['It makes flames burn yellow and sooty', 'It uses up the oxygen in the room', 'It burns the lungs like an acid'],
                          explain: 'It stops the blood carrying oxygen, and you cannot see or smell it, which is why carbon monoxide alarms are used.' }),
          rng => C(rng, { prompt: 'A gas appliance’s flame turns from blue to yellow. What should be done?', right: 'Have it checked: it may be making carbon monoxide',
            wrong: ['Nothing: a yellow flame is hotter and more efficient', 'Close the windows so it gets less draught', 'Turn the gas up so it burns blue again'],
            explain: 'A yellow flame means too little air and incomplete combustion, which makes carbon monoxide. It is cooler than a blue flame, not hotter.' })
        ] },

      { challenge: 'only', name: 'Spot the mistake', learn: 'decomposition',
        items: [Sci.gen(rng => {
          const metal = rng.pick(['copper', 'calcium', 'zinc', 'magnesium']), slip = rng.int(0, 1);
          return Sci.spot(rng, {
            prompt: `Sione writes up heating ${metal} carbonate. Which line is wrong?`,
            lines: [`${metal[0].toUpperCase() + metal.slice(1)} carbonate is heated strongly.`, 'One compound breaks into simpler ones: thermal decomposition.',
                    slip ? `${metal} carbonate → ${metal} + carbon dioxide` : `${metal} carbonate → ${metal} oxide + oxygen`, 'Mass is lost because a gas escapes.'],
            wrong: 2,
            explain: `A metal carbonate decomposes into the metal <em>oxide</em> and carbon dioxide: ${metal} carbonate → ${metal} oxide + carbon dioxide. ` +
                     (slip ? 'The carbonate has three oxygen atoms; carbon dioxide takes only two, so one stays with the metal.' : 'The gas that turns limewater milky is carbon dioxide; no oxygen is released.')
          });
        })] }
    ]
  });


  // ═══ 10.3 Waves, sound and light ══════════════════════════════════════════
  // Knowledge: Waves and energy transfer through waves (Matter, interactions
  // and energy, Year 10, p. 26).
  // Practices: investigate waves and matter; compare models of waves; organise
  // the electromagnetic spectrum by use; judge claims about waves.

  const EM = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'];
  const EM_USE = [['radio waves', 'broadcasting radio and TV'], ['microwaves', 'heating food and carrying mobile phone signals'], ['infrared', 'TV remote controls and thermal cameras'],
                  ['visible light', 'seeing, and signals in optical fibres'], ['ultraviolet', 'sterilising water and detecting forged banknotes'], ['X-rays', 'images of broken bones'],
                  ['gamma rays', 'killing cancer cells']];

  Sci.topic({
    id: 's10e3', unit: 'electricity-forces',
    title: 'Waves, Sound and Light',
    blurb: 'How waves carry energy without carrying matter: sound, the electromagnetic spectrum, light and colour.',
    hint: 'Frequency is oscillations per second (Hz); wavelength is the distance between repeating points; amplitude is the size of the oscillation. ' +
          'Transverse waves oscillate across the direction of travel, longitudinal along it. Sound is a longitudinal mechanical wave and needs a medium; ' +
          'electromagnetic waves need none and all travel at the same speed in a vacuum. Pitch comes from frequency, loudness from amplitude.',

    learn: [
      { id: 'waves', title: 'What a wave is',
        text: '<p>An <strong>oscillation</strong> is a repeated back-and-forth motion about a fixed position. A <strong>wave</strong> is oscillations that transfer energy through matter or a field, without carrying the matter along overall.</p>' +
              '<p>When a material absorbs a wave, its particles move more: its thermal energy rises.</p>' },
      { id: 'measure', title: 'Describing a wave', diagram: { w: 300, h: 130 },
        draw(d) { SciDia.wave(d, { cycles: 2, markers: ['wavelength', 'amplitude'] }); },
        text: '<ul><li>1: <strong>wavelength</strong>, the distance between repeating points (crest to crest).</li><li>2: <strong>amplitude</strong>, the size of the oscillation from the middle.</li>' +
              '<li><strong>Frequency</strong>: how many oscillations each second, in hertz (Hz).</li></ul>' },
      { id: 'types', title: 'Transverse and longitudinal', diagram: { w: 300, h: 80, caption: 'A longitudinal wave: compressions and rarefactions.' },
        draw(d) { SciDia.longitudinal(d, { cycles: 3 }); },
        text: '<p><strong>Transverse</strong>: oscillations at right angles to the direction of travel (a rope shaken side to side; light).</p>' +
              '<p><strong>Longitudinal</strong>: oscillations along the direction of travel, making compressions and rarefactions (a slinky pushed and pulled; sound).</p>' },
      { id: 'sound', title: 'Sound',
        text: '<ul><li>A longitudinal <strong>mechanical</strong> wave, made by vibrations; it needs a medium.</li><li>Higher frequency, higher <strong>pitch</strong>. Bigger amplitude, louder: volume is measured in <strong>decibels (dB)</strong>.</li>' +
              '<li>Fastest in stiff materials: generally solids, then liquids, slowest in gases. It cannot travel through a vacuum.</li></ul>' },
      { id: 'em', title: 'The electromagnetic spectrum', wide: true,
        text: '<p>Electromagnetic waves are oscillations of electric and magnetic fields. They need no medium, and all travel at the same speed in a vacuum.</p>' +
              '<p>Longest wavelength, lowest frequency → shortest wavelength, highest frequency:</p><p><strong>' + EM.join(' → ') + '</strong></p>' },
      { id: 'light', title: 'Light',
        text: '<p>Light is a transverse electromagnetic wave. Meeting a material, it can be <strong>absorbed</strong>, <strong>reflected</strong>, <strong>transmitted</strong> or <strong>scattered</strong>, and it <strong>refracts</strong> (changes direction) passing from one medium into another.</p>' +
              '<p>From a mirror, the angle of reflection equals the angle of incidence, both measured from the <strong>normal</strong>, a line at right angles to the surface.</p>' },
      { id: 'colour', title: 'Colour',
        text: '<p>Wavelength (and frequency) decides colour. White light contains all visible wavelengths. An object’s colour is the light it reflects or transmits: a red apple reflects red and absorbs the rest; white reflects all; black absorbs all.</p>' },
      { id: 'callaghan', title: 'Sir Paul Callaghan',
        text: '<p>New Zealand physicist Sir Paul Callaghan used electromagnetic radiation and magnetic fields to study materials, work that advanced techniques used in medicine, such as MRI.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: frequency',
        steps: ['A buoy bobs up and down 12 times in 4 seconds as waves pass.', 'Frequency is oscillations per second: ' + m('\\dfrac{12}{4} = 3') + '.'],
        result: '3 Hz'
      },
      {
        title: 'Example 2: pitch and loudness',
        diagram: { w: 300, h: 150 }, draw(d) { SciDia.twoWaves(d, { a: { cycles: 2, amp: 20 }, b: { cycles: 5, amp: 20 } }); },
        steps: ['Same amplitude, so the same loudness.', 'B has more waves in the same time: a higher frequency, so a higher pitch.'],
        result: 'B sounds higher; they are equally loud'
      }
    ],

    slots: [
      { name: 'Label a wave', learn: 'measure',
        items: [Sci.gen(rng => {
          const markers = rng.shuffle(['wavelength', 'amplitude', 'crest', 'trough']);
          return Sci.label(rng, { prompt: 'Name each numbered feature of the wave.', diagram: { w: 300, h: 140 }, draw: d => SciDia.wave(d, { cycles: 2, markers }),
            markers, options: ['wavelength', 'amplitude', 'crest', 'trough', 'frequency'],
            explain: 'Wavelength: crest to crest. Amplitude: from the middle to a crest. The crest is the top, the trough the bottom. Frequency cannot be seen in a single picture.' });
        })] },

      { name: 'Frequency, wavelength, amplitude', learn: 'measure',
        items: [
          rng => C(rng, { prompt: 'What does a frequency of 50 Hz mean?', right: '50 oscillations every second', wrong: ['The wave is 50 m long', 'The wave travels 50 m every second', 'The wave lasts 50 seconds'],
                          explain: 'Hertz means oscillations per second. How far the wave travels each second is its speed, not its frequency.' }),
          rng => C(rng, { prompt: 'What is the wavelength of a wave?', right: 'The distance from one crest to the next', wrong: ['The height from a crest down to a trough', 'The number of waves passing each second', 'The distance the wave travels each second'],
                          explain: 'Wavelength is a length along the wave: crest to crest, or any point to the next matching point. Crest to trough is a height, twice the amplitude.' }),
          rng => C(rng, { prompt: 'What is the amplitude of a wave?', right: 'The height from the middle to a crest', wrong: ['The height from a crest down to a trough', 'The distance from one crest to the next', 'The number of crests passing each second'],
                          explain: 'Amplitude is measured from the rest position, so crest to trough is twice the amplitude.' }),
          rng => C(rng, { prompt: 'What is the unit of frequency?', right: 'hertz (Hz)', wrong: ['metre (m)', 'decibel (dB)', 'newton (N)'], wide: false, explain: 'One hertz is one oscillation per second. Decibels measure loudness, and metres measure wavelength.' })
        ] },

      { name: 'Calculating frequency', learn: 'measure',
        items: [Sci.gen(rng => {
          const f = rng.int(2, 8), t = rng.int(2, 6);
          const what = rng.pick([['A buoy bobs up and down', 'times'], ['A guitar string is filmed and vibrates', 'times'], ['Crests pass a pier post', 'times']]);
          return { prompt: `${what[0]} ${f * t} ${what[1]} in ${t} seconds. What is the frequency?`, input: { kind: 'number', answer: f, suffix: 'Hz', width: 70 },
                   explain: m(`\\text{frequency} = \\dfrac{\\text{oscillations}}{\\text{time}} = \\dfrac{${f * t}}{${t}} = ${f}`) + ' Hz.' };
        }),
        // The other way round: how many waves pass in a given time.
        Sci.gen(rng => {
          const f = rng.int(2, 9), t = rng.pick([10, 20, 30, 60]);
          return { prompt: `The dipper in a ripple tank makes waves with a frequency of ${f} Hz. How many waves does it make in ${t} seconds?`, input: { kind: 'number', answer: f * t, width: 70 },
                   explain: `${f} Hz means ${f} waves every second, so in ${t} s: ${f} × ${t} = ${f * t} waves.` };
        })] },

      { name: 'Transverse or longitudinal?', learn: 'types',
        items: [
          ...[['Sound travelling through air', 'longitudinal'], ['Light from the Sun', 'transverse'], ['A slinky pushed and pulled along its length', 'longitudinal'],
              ['A rope shaken from side to side', 'transverse'], ['Radio waves', 'transverse']].map(([s, t]) => rng => C(rng, { prompt: `${s}: what kind of wave is this?`,
                right: t === 'transverse' ? 'Transverse' : 'Longitudinal', options: ['Transverse', 'Longitudinal'],
                explain: t === 'transverse' ? 'The oscillation is at right angles to the direction the wave travels.' : 'The oscillation is along the direction the wave travels, in compressions and rarefactions.' })),
          rng => C(rng, { prompt: 'What kind of wave is drawn here?', diagram: { w: 300, h: 80 }, draw: d => SciDia.longitudinal(d, { cycles: 3 }),
            right: 'Longitudinal', options: ['Transverse', 'Longitudinal'], explain: 'Bunched-up compressions and spread-out rarefactions: the oscillation is along the direction of travel.' })
        ] },

      { name: 'Needs a medium?', learn: 'em',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these waves.', bins: ['Mechanical (needs a medium)', 'Electromagnetic (no medium needed)'], pick: 6,
          items: [...['sound', 'ripples on a pond', 'an earthquake wave through rock', 'a wave along a rope', 'ultrasound in a scan'].map(text => ({ text, bin: 0 })),
                  ...['light', 'radio waves', 'X-rays', 'microwaves', 'infrared from a heater'].map(text => ({ text, bin: 1 }))],
          explain: 'Mechanical waves are oscillations of particles, so they need matter. Electromagnetic waves are oscillating fields and cross empty space.'
        })] },

      { name: 'Pitch and loudness', learn: 'sound',
        items: [Sci.gen(rng => {
          const askPitch = rng.chance();
          const lo = rng.pick([2, 3]), small = rng.pick([10, 12]);
          let a = askPitch ? { cycles: lo, amp: 20 } : { cycles: 3, amp: small };
          let b = askPitch ? { cycles: lo * 2, amp: 20 } : { cycles: 3, amp: 30 };
          if (rng.chance()) [a, b] = [b, a];
          const higher = askPitch ? (a.cycles > b.cycles ? 'A' : 'B') : (a.amp > b.amp ? 'A' : 'B');
          return C(rng, { prompt: `These sound waves are drawn over the same time. Which sounds ${askPitch ? 'higher pitched' : 'louder'}?`,
            diagram: { w: 300, h: 150 }, draw: d => SciDia.twoWaves(d, { a, b }), right: higher, wrong: [higher === 'A' ? 'B' : 'A', 'They are the same'], wide: false,
            explain: askPitch ? `${higher} has more oscillations in the same time: a higher frequency, so a higher pitch.` : `${higher} has the bigger amplitude, so it is louder.` });
        }),
        // Both properties change at once, so each must be read separately.
        Sci.gen(rng => {
          const ca = rng.pick([2, 3]), cb = rng.chance() ? ca * 2 : Math.max(1, ca - 1), aa = rng.pick([14, 28]), ab = aa === 14 ? 28 : 14;
          const pitch = cb > ca ? 'Higher' : 'Lower', loud = ab > aa ? 'louder' : 'quieter';
          return C(rng, { prompt: 'These sound waves are drawn over the same time. Compared with A, how does B sound?', diagram: { w: 300, h: 150 },
            draw: d => SciDia.twoWaves(d, { a: { cycles: ca, amp: aa }, b: { cycles: cb, amp: ab } }),
            right: `${pitch} and ${loud}`, options: ['Higher and louder', 'Higher and quieter', 'Lower and louder', 'Lower and quieter'], wide: false,
            explain: `Pitch comes from frequency: B has ${cb > ca ? 'more' : 'fewer'} oscillations in the same time, so it is ${pitch.toLowerCase()}. Loudness comes from amplitude: B’s is ${ab > aa ? 'bigger' : 'smaller'}, so it is ${loud}.` });
        })] },

      { name: 'Sound in different materials', learn: 'sound',
        items: [
          rng => C(rng, { prompt: 'Through which does sound generally travel fastest?', right: 'steel', wrong: ['water', 'air', 'a vacuum'], wide: false,
                          explain: 'Sound is fastest in stiff materials: solids, then liquids, then gases. It cannot cross a vacuum.' }),
          rng => C(rng, { prompt: 'Why can astronauts on a spacewalk not hear each other directly, even close together?', right: 'There are no particles to carry sound',
            wrong: ['Sound travels too slowly to cross the gap', 'Their helmets reflect the sound back in', 'It is too cold in space for sound to travel'], explain: 'Space is a vacuum. Sound is a mechanical wave: with no particles to oscillate, it cannot travel. They use radio, an electromagnetic wave.' }),
          rng => C(rng, { prompt: 'With your ear to a long metal fence, you hear a tap at the far end before the sound arrives through the air. Why?', right: 'Sound travels faster in metal',
            wrong: ['The metal makes the sound louder', 'The fence focuses the sound into your ear', 'Sound in air has to go round the posts'], explain: 'Sound is fastest in stiff materials: the tap reaches you first through the steel, then again through the air.' }),
          rng => C(rng, { prompt: 'Which sound is the loudest?', right: '110 dB', wrong: ['60 dB', '30 dB', '85 dB'], wide: false, explain: 'Volume is measured in decibels: more decibels, louder.' })
        ] },

      { name: 'The electromagnetic spectrum', learn: 'em',
        items: [Sci.gen(rng => {
          const start = rng.int(0, 2), seq = EM.slice(start, start + 5);
          return Sci.order(rng, 'Put these in order, from the <strong>longest</strong> wavelength to the shortest.', seq,
            'Radio waves have the longest wavelength and lowest frequency; gamma rays the shortest wavelength and highest frequency: ' + EM.join(', ') + '.', { learn: 'em' });
        })] },

      { name: 'Uses of electromagnetic waves', learn: 'em',
        items: [Sci.gen(rng => {
          const rows = rng.sample(EM_USE, 4);
          return Sci.match(rng, 'Match each electromagnetic wave to a use.', rows, 'Each part of the spectrum is used for what its wavelength suits.', { learn: 'em' });
        })] },

      { name: 'Light and colour', learn: 'colour',
        items: [
          rng => C(rng, { prompt: 'Why does a red apple look red in white light?', right: 'It reflects red and absorbs the rest', wrong: ['It absorbs red and reflects the rest', 'It gives out red light of its own', 'It turns white light into red light'],
                          explain: 'We see the wavelengths an object reflects. The apple absorbs the other colours, and the red bounces into your eye.' }),
          rng => C(rng, { prompt: 'A white T-shirt and a black T-shirt hang in the sun. Which warms up more, and why?', right: 'The black one: it absorbs all wavelengths of light',
            wrong: ['The white one: it reflects all wavelengths', 'They warm equally', 'The black one: it reflects heat'], explain: 'Absorbed light energy raises the thermal energy of the material.' }),
          rng => C(rng, { prompt: 'A prism splits white light into a spectrum of colours. What does this show?', right: 'White light is a mix of colours',
            wrong: ['The prism adds colours to the light', 'Glass absorbs white light and gives out colour', 'Each colour travels at a different speed in air'],
            explain: 'The colours were in the white light all along. Each wavelength refracts by a slightly different amount in the glass, so the colours separate.' }),
          rng => C(rng, { prompt: 'A green leaf is lit only by red light. What colour does it look?', right: 'Dark, almost black', wrong: ['Green, as in daylight', 'Red, like the light', 'Brown, a mix of the two'], wide: false,
                          explain: 'It reflects green, but there is no green light to reflect; the red is absorbed.' }),
          Sci.gen(rng => {
            const a = rng.pick([20, 25, 35, 40, 50, 55, 65, 70]);
            return C(rng, { prompt: `A ray of light hits a flat mirror at ${a}° to the normal. At what angle to the normal is it reflected?`, right: `${a}°`, wrong: [`${90 - a}°`, `${2 * a}°`, `${180 - a}°`], wide: false, learn: 'light',
              explain: `The angle of reflection equals the angle of incidence, both measured from the normal: ${a}°. ${90 - a}° is the angle to the mirror’s surface, not to the normal.` });
          })
        ] },

      { name: 'What happens to light', learn: 'light',
        // Typed: each stem describes one behaviour, so it points to one word.
        items: [
          ['Light passes straight through a clear window without changing direction.', ['transmitted', 'transmission'], ['passes through', 'goes through'], ['refracted'],
           'Transmitted: it passes through the material. If it changed direction on the way in, it would also be refracted.'],
          ['A flat mirror sends light back in one direction, so you see your face.', ['reflected', 'reflection'], ['bounced', 'bounced back', 'bounces back'], ['refracted', 'scattered'],
           'Reflected: it bounces back off the surface, at the same angle it arrived.'],
          ['A black road surface takes in sunlight and gets hot.', ['absorbed', 'absorption'], ['taken in'], [],
           'Absorbed: its energy goes into the material, whose thermal energy rises.'],
          ['A straw looks bent in a glass of water, because the light changes direction as it passes from the water into the air.', ['refracted', 'refraction'], ['bent', 'bends'], ['reflected'],
           'Refracted: light changes direction when it crosses from one medium into another. Reflection sends it back; refraction lets it through on a new path.'],
          ['Tiny particles in the air send sunlight off in every direction, making the sky blue.', ['scattered', 'scattering'], [], ['reflected'],
           'Scattered: sent off in all directions by small particles. A mirror reflects light one way; scattering sprays it everywhere.']
        ].map(([s, answer, also, near, explain]) => rng => Sci.recall(rng, { prompt: `${s} What happens to the light? Type one word.`, answer, also: also.length ? also : undefined, near, explain })) },

      // ── Challenge set.
      { challenge: 'only', name: 'Wavelength from a diagram', learn: 'measure',
        items: [Sci.gen(rng => {
          const n = rng.int(2, 4), L = n * rng.pick([0.5, 1, 1.5, 2, 3]);
          return { prompt: `A rope wave is photographed. Along ${num(L)} m of rope there are exactly ${n} complete waves. What is the wavelength?`,
                   diagram: { w: 300, h: 110 }, draw: d => SciDia.wave(d, { cycles: n }),
                   input: { kind: 'number', answer: +(L / n).toFixed(4), tol: 0.001, decimal: true, suffix: 'm', width: 70 },
                   explain: `${n} wavelengths fit in ${num(L)} m, so one is ` + m(`\\dfrac{${num(L)}}{${n}} = ${num(L / n)}`) + ' m.' };
        })] },

      { challenge: 'only', name: 'Same speed, different waves', learn: 'em',
        items: [
          rng => C(rng, { prompt: 'All electromagnetic waves travel at the same speed in a vacuum. Gamma rays have a much higher frequency than radio waves. What follows?', right: 'Gamma rays have a much shorter wavelength',
            wrong: ['Gamma rays travel faster than radio waves', 'Gamma rays have a much longer wavelength', 'Radio waves carry no energy at all'], explain: 'At the same speed, more waves per second means each wave is shorter.' }),
          rng => C(rng, { prompt: 'A distant spacecraft sends a radio signal and a flash of light towards Earth at the same moment. Which arrives first?', right: 'They arrive together',
            wrong: ['The light', 'The radio signal', 'Neither: they cannot cross space'], wide: false, explain: 'All electromagnetic waves travel at the same speed in a vacuum, whatever their wavelength.' })
        ] },

      { challenge: 'only', name: 'Judging a claim', learn: 'em',
        items: [
          rng => C(rng, { prompt: 'A website claims: “Microwave ovens make food radioactive.” What is the best response?', right: 'False: microwaves heat the food but make nothing radioactive',
            wrong: ['True, because microwaves are a type of electromagnetic radiation', 'True, but only if the food is heated for too long', 'It must be true, since it is written on a website'],
            explain: 'Microwaves transfer energy that raises the food’s thermal energy. Checking claims against how the waves actually interact with matter, and against reliable sources, exposes the error.' }),
          rng => C(rng, { prompt: 'Which source would give the most reliable information about the safety of mobile phone signals?', right: 'A health agency’s review of many studies',
            wrong: ['A video by someone selling “radiation shields”', 'A comment from someone who says they get headaches', 'A phone company’s advert saying its phones are safe'], explain: 'Look for evidence from many studies and sources without something to sell.' }),
          rng => C(rng, { prompt: 'Why is sunscreen advice about ultraviolet well supported?', right: 'UV damages skin cells; studies link it to cancer',
            wrong: ['All electromagnetic waves are equally harmful', 'Sunscreen companies say so in their adverts', 'UV is the hottest part of sunlight, so it burns'],
            explain: 'The claim fits both the science of the wave (UV carries enough energy to damage cells) and the evidence from many studies. The warmth of sunlight is mostly infrared, not UV.' })
        ] },

      { challenge: 'only', name: 'Models of waves', learn: 'waves',
        items: [
          rng => C(rng, { prompt: 'A row of falling dominoes is used as a model of a wave. What does it show well?', right: 'Energy moves along; each domino stays put',
            wrong: ['A wave repeating its oscillation many times', 'How a wave reflects off a barrier', 'Matter being carried along by the wave'], explain: 'Each domino only tips over: energy travels, matter does not. But dominoes do not spring back, so it shows only one pulse.' }),
          rng => C(rng, { prompt: 'Why is a slinky a better model for sound than a rope?', right: 'It makes compressions, as sound does',
            wrong: ['It is metal, and sound travels best in metal', 'It makes transverse waves, as sound does', 'It is longer, so the waves are easier to see'], explain: 'Sound is longitudinal; a slinky pushed along its length models compressions and rarefactions.' }),
          rng => C(rng, { prompt: 'A seagull sits on the sea as waves pass. What does it do?', right: 'Bobs up and down in about the same place',
            wrong: ['Is carried along towards the shore', 'Stays perfectly still as the waves pass', 'Is pushed backwards against the waves'], explain: 'Waves transfer energy, not matter: the water (and the gull) oscillates in place.' })
        ] },

      { challenge: 'only', name: 'Colour filters', learn: 'colour',
        items: [
          rng => C(rng, { prompt: 'White light shines through a red filter. What comes out?', right: 'Only red light', wrong: ['White light', 'All colours except red', 'No light'], wide: false,
                          explain: 'The filter transmits red and absorbs the other wavelengths.' }),
          rng => C(rng, { prompt: 'Red light from a filter falls on a blue book. How does the book look?', right: 'Black', wrong: ['Blue', 'Red', 'Purple'], wide: false,
                          explain: 'The blue book absorbs red and there is no blue light to reflect.' })
        ] },

      { challenge: 'only', name: 'Sir Paul Callaghan', learn: 'callaghan',
        items: [rng => C(rng, { prompt: 'New Zealand physicist Sir Paul Callaghan used radio waves to study the inside of materials. Which medical imaging technique did this kind of work help advance?',
          right: 'MRI scanning', wrong: ['X-ray imaging', 'Ultrasound scanning', 'CT scanning'], wide: false,
          explain: 'MRI uses a strong magnetic field and radio waves to image soft tissue; Callaghan’s work on these techniques helped advance it. X-ray and CT images use X-rays, and ultrasound uses sound.' })] }
    ]
  });


  // ═══ 10.4 Force, mass and acceleration ════════════════════════════════════
  // Knowledge: Forces and acceleration (Motion and forces, Year 10, pp. 26–27).
  // Practices: calculate force, mass and acceleration; Newton’s laws to
  // predict motion; fair tests (air resistance); accuracy of equipment.

  Sci.topic({
    id: 's10e4', unit: 'electricity-forces',
    title: 'Force, Mass and Acceleration',
    blurb: 'F = ma: how net force and mass decide acceleration, inertia, and why forces come in pairs.',
    hint: 'Acceleration is the rate of change of velocity (speed or direction), in m/s². F = ma: net force (N) = mass (kg) × acceleration (m/s²); to find a or m, divide both sides of F = ma by the other one: a = F/m and m = F/a. ' +
          'Use the NET force. More mass, less acceleration for the same force. Every force has an equal and opposite partner acting on the other object.',

    learn: [
      { id: 'accel', title: 'Acceleration',
        text: '<p><strong>Acceleration</strong> is the rate at which velocity changes: speeding up, slowing down, or changing direction. Measured in <strong>m/s²</strong>.</p>' +
              '<p>' + m('a = \\dfrac{\\text{change in speed}}{\\text{time}}') + ': from 0 to 12 m/s in 4 s is 3 m/s², gaining 3 m/s every second.</p>' },
      { id: 'fma', title: 'F = ma',
        text: '<p style="text-align:center">' + m('F = m \\times a') + '</p>' +
              '<p>Net force in newtons, mass in kilograms, acceleration in m/s². </p>' +
              '<p>To find a, keep the balance: divide both sides by ' + m('m') + ', giving ' + m('a = \\dfrac{F}{m}') + '. To find m, divide both sides by ' + m('a') + ' instead: ' + m('m = \\dfrac{F}{a}') + '.</p>' },
      { id: 'mass', title: 'More mass, less acceleration',
        text: '<p>For the same mass, a larger net force gives a larger acceleration. For the same net force, a larger mass accelerates less: an empty trolley speeds up more easily than a full one.</p>' },
      { id: 'inertia', title: 'Inertia',
        text: '<p>Objects resist changes in their motion. This is <strong>inertia</strong>, and it depends on mass: a loaded truck is harder to start and to stop than a car.</p>' +
              '<p>When a bus brakes, passengers keep moving forwards: seatbelts supply the force to stop them.</p>' },
      { id: 'pairs', title: 'Action–reaction pairs',
        text: '<p>In every interaction, each object pushes or pulls on the other with a force <strong>equal in size and opposite in direction</strong>. The two forces act on <strong>different objects</strong>, so they never cancel each other.</p>' +
              '<p>A swimmer pushes the water backwards; the water pushes the swimmer forwards.</p>' },
      { id: 'fbd', title: 'Free-body diagrams', diagram: { w: 260, h: 150 },
        draw(d) { SciDia.forceDiagram(d, { left: 200, right: 800, up: 600, down: 600 }, { label: '60 kg' }); },
        text: '<p>Find the net force first: 800 − 200 = 600 N. Then ' + m('a = \\dfrac{600}{60} = 10') + ' m/s².</p>' +
              '<p>If the forces balance, the net force is zero: the object stays still, or keeps moving at a steady speed in a straight line.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: acceleration from F = ma',
        steps: ['A 1200 kg car has a net force of 3600 N forwards.', m('a = \\dfrac{F}{m} = \\dfrac{3600}{1200} = 3') + ' m/s².'],
        result: '3 m/s² forwards'
      },
      {
        title: 'Example 2: net force first',
        diagram: { w: 260, h: 160 }, draw(d) { SciDia.forceDiagram(d, { up: 15000, down: 10000 }, { label: '1000 kg' }); },
        steps: ['A 1000 kg rocket: thrust 15 000 N up, weight 10 000 N down.', 'Net force: 15 000 − 10 000 = 5000 N up.', m('a = \\dfrac{5000}{1000} = 5') + ' m/s².'],
        result: '5 m/s² upwards'
      }
    ],

    slots: [
      { name: 'Calculate force', learn: 'fma',
        items: [Sci.gen((rng, diff) => {
          const mass = diff === 'core' ? rng.int(2, 20) : rng.pick([0.5, 1.5, 60, 75, 800, 1200]), a = diff === 'core' ? rng.int(1, 6) : rng.pick([0.5, 1.5, 2, 3, 4]);
          const F = +(mass * a).toFixed(2);
          return { prompt: `What net force gives an object of mass ${num(mass)} kg an acceleration of ${num(a)} m/s²?`, input: { kind: 'number', answer: F, tol: 0.001, decimal: true, suffix: 'N', width: 80 },
                   explain: m(`F = ma = ${mass} \\times ${a} = ${num(F)}`) + ' N' };
        })] },

      { name: 'Calculate acceleration', learn: 'fma',
        items: [Sci.gen(rng => {
          const mass = rng.pick([2, 4, 5, 10, 20, 50, 800, 1000]), a = rng.int(1, 8);
          return { prompt: `A net force of ${mass * a} N acts on a ${mass} kg object. What is its acceleration?`, input: { kind: 'number', answer: a, suffix: 'm/s²', width: 70 },
                   explain: m(`a = \\dfrac{F}{m} = \\dfrac{${mass * a}}{${mass}} = ${a}`) + ' m/s²' };
        })] },

      { name: 'Calculate mass', learn: 'fma',
        items: [Sci.gen(rng => {
          const mass = rng.pick([3, 5, 8, 12, 40, 60, 250]), a = rng.int(2, 6);
          return { prompt: `A net force of ${mass * a} N gives a trolley an acceleration of ${a} m/s². What is its mass?`, input: { kind: 'number', answer: mass, suffix: 'kg', width: 70 },
                   explain: m(`m = \\dfrac{F}{a} = \\dfrac{${mass * a}}{${a}} = ${mass}`) + ' kg' };
        })] },

      { name: 'Net force, then acceleration', learn: 'fbd',
        items: [Sci.gen(rng => {
          const mass = rng.pick([2, 4, 5, 10, 20, 50]), a = rng.int(1, 5), back = rng.int(1, 6) * 10;
          const fwd = mass * a + back;
          return { prompt: `The box has a mass of ${mass} kg. What is its acceleration?`, diagram: { w: 260, h: 110 },
                   draw: d => SciDia.forceDiagram(d, { left: back, right: fwd }, { label: mass + ' kg' }),
                   input: { kind: 'number', answer: a, suffix: 'm/s²', width: 70 },
                   explain: `Net force = ${fwd} − ${back} = ${fwd - back} N. Then ` + m(`a = \\dfrac{${fwd - back}}{${mass}} = ${a}`) + ' m/s².' };
        }),
        // Working backwards: the acceleration gives the net force, and the friction is what is left over.
        Sci.gen(rng => {
          const mass = rng.pick([2, 4, 5, 10, 20]), a = rng.int(1, 5), fr = rng.int(1, 6) * 5, F = mass * a + fr;
          return { prompt: `A ${mass} kg crate is pushed with a force of ${F} N and accelerates at ${a} m/s². What is the friction force on it?`,
                   input: { kind: 'number', answer: fr, suffix: 'N', width: 70 },
                   explain: `The net force is ` + m(`F = ma = ${mass} \\times ${a} = ${mass * a}`) + ` N. The push is ${F} N, so friction takes the rest: ${F} − ${mass * a} = ${fr} N.` };
        })] },

      { name: 'Acceleration from a change in speed', learn: 'accel',
        items: [Sci.gen(rng => {
          const a = rng.int(1, 6), t = rng.int(2, 8), v0 = rng.pick([0, 0, 2, 4, 5]);
          const v1 = v0 + a * t;
          return { prompt: `A cyclist speeds up from ${v0} m/s to ${v1} m/s in ${t} s. What is the acceleration?`, input: { kind: 'number', answer: a, suffix: 'm/s²', width: 70 },
                   explain: `Change in speed = ${v1} − ${v0} = ${v1 - v0} m/s, over ${t} s: ` + m(`a = \\dfrac{${v1 - v0}}{${t}} = ${a}`) + ' m/s².' };
        })] },

      { name: 'What acceleration means', learn: 'accel',
        items: [
          rng => C(rng, { prompt: 'A car accelerates at 2 m/s². What does that mean?', right: 'Its speed rises by 2 m/s each second', wrong: ['It moves 2 metres in every second of travel', 'Its speed stays at a steady 2 m/s', 'It reaches 2 m/s, then stops speeding up'],
                          explain: 'm/s² means metres per second, every second: after 3 s from rest it is doing 6 m/s. 2 metres every second would be a speed, not an acceleration.' }),
          rng => C(rng, { prompt: 'A car drives round a roundabout at a steady 30 km/h. Is it accelerating?', right: 'Yes: its direction is changing', wrong: ['No: its speed is constant', 'Only if it speeds up', 'No: cars cannot accelerate on bends'],
                          explain: 'Acceleration is any change in velocity, which includes direction.' }),
          rng => C(rng, { prompt: 'What is the unit of acceleration?', right: 'm/s²', wrong: ['m/s', 'N', 'kg'], wide: false, explain: 'Acceleration is in metres per second squared: the speed (m/s) gained each second. m/s alone is a speed.' }),
          rng => C(rng, { prompt: 'A car travels at a steady 60 km/h along a straight road. What is the net force on it?', right: 'Zero: the forces are balanced', learn: 'fbd',
            wrong: ['Forwards, to keep it moving', 'Backwards, from friction and drag', 'Downwards, equal to its weight'],
            explain: 'No acceleration means no net force: the engine’s driving force exactly balances friction and air resistance. A moving object needs no net force to keep going.' })
        ] },

      { name: 'Same force, different mass', learn: 'mass',
        items: [
          rng => C(rng, { prompt: 'The same push is given to an empty shopping trolley and a full one. Which accelerates more?', right: 'The empty one', wrong: ['The full one', 'They accelerate equally', 'Neither moves'], wide: false,
                          explain: 'Same force, smaller mass: larger acceleration.' }),
          rng => C(rng, { prompt: 'A truck and a small car have engines giving the same net force. Which accelerates faster from the lights?', right: 'The small car', wrong: ['The truck', 'They are equal', 'It depends only on the driver'], wide: false,
                          explain: 'The truck’s greater mass means less acceleration for the same force.' }),
          rng => C(rng, { prompt: 'A 2 kg and a 4 kg trolley are pushed with the same net force. How do their accelerations compare?', right: 'The 2 kg trolley’s is twice as big', wrong: ['The 4 kg trolley’s is twice as big', 'They are equal', 'The 2 kg trolley’s is half as big'],
                          explain: m('a = \\dfrac{F}{m}') + ': half the mass, double the acceleration.' })
        ] },

      { name: 'Inertia', learn: 'inertia',
        items: [
          rng => C(rng, { prompt: 'A bus brakes suddenly. Why do standing passengers lurch forward?', right: 'They keep moving forward as the bus slows', wrong: ['A forward force from the braking acts on them', 'The bus throws them forward as it stops', 'Their weight tips forward when it brakes'],
                          explain: 'No forward force acts on them: nothing has yet acted to slow the passengers, so their inertia keeps them moving while the bus slows beneath them.' }),
          rng => C(rng, { prompt: 'Why is a loaded truck harder to stop than an empty one at the same speed?', right: 'It has more mass, so more inertia', wrong: ['It has more mass, so less inertia', 'The load pushes it forward as it brakes', 'Gravity pulls harder, so its tyres slide'],
                          explain: 'Inertia depends on mass: the more mass, the more it resists changes in motion, so the same brakes slow it less.' }),
          rng => C(rng, { prompt: 'Why do cars have headrests?', right: 'In a rear-end crash, they carry the head forward with the body',
            wrong: ['In a head-on crash, they stop the head flying forward', 'Inertia is a force that throws the head back; they block it', 'They hold the head still so the neck muscles can rest'],
            explain: 'Hit from behind, the seat pushes the body forward, but the head’s inertia keeps it where it was, so the neck would bend back. The headrest pushes the head forward with the body. Inertia is not a force, just resistance to a change in motion.' })
        ] },

      { name: 'Force pairs', learn: 'pairs',
        items: [
          rng => C(rng, { prompt: 'A swimmer pushes water backwards with their hands. What is the reaction force?', right: 'The water pushes the swimmer forwards', wrong: ['The water pushes the swimmer backwards', 'Gravity pulls the swimmer down', 'There is none'],
                          explain: 'Equal and opposite, acting on the other object.' }),
          rng => C(rng, { prompt: 'You push on a wall with a force of 80 N. How hard does the wall push on you?', right: '80 N, away from the wall', wrong: ['0 N: walls do not push', '160 N', '40 N'], wide: false,
                          explain: 'Action and reaction are equal in size and opposite in direction.' }),
          rng => C(rng, { prompt: 'How does a rocket accelerate in space, with nothing to push against?', right: 'It pushes gas back; the gas pushes it forward', wrong: ['Its exhaust pushes against the air behind it', 'It cannot: with nothing to push on, it drifts', 'The Sun’s gravity pulls it forward'],
                          explain: 'The force pair is between the rocket and its own exhaust gas, so it needs no air to push against.' })
        ] },

      { name: 'Bigger force, bigger acceleration', learn: 'fma',
        items: [Sci.gen(rng => {
          const mass = rng.pick([2, 5, 10]), f1 = rng.int(1, 4) * 10, k = rng.pick([2, 3]);
          return C(rng, { prompt: `A ${mass} kg trolley is pushed with ${f1} N, then with ${f1 * k} N (no friction). How does the second acceleration compare with the first?`,
            right: `${k} times as big`, wrong: ['The same', `${k === 2 ? 3 : 2} times as big`, `${k} times smaller`], wide: false,
            explain: `For the same mass, acceleration is proportional to net force: ${k} times the force, ${k} times the acceleration (${f1 / mass} and ${f1 * k / mass} m/s²).` });
        })] },

      // ── Challenge set.
      { challenge: 'only', name: 'Vertical forces', learn: 'fbd',
        items: [Sci.gen(rng => {
          const mass = rng.pick([500, 1000, 2000]), a = rng.int(2, 8), W = mass * 10, T = W + mass * a;
          return { prompt: `A ${mass} kg rocket has a weight of ${W} N and an engine thrust of ${T} N. What is its acceleration?`, diagram: { w: 260, h: 160 },
                   draw: d => SciDia.forceDiagram(d, { up: T, down: W }, { label: mass + ' kg' }), input: { kind: 'number', answer: a, suffix: 'm/s²', width: 70 },
                   explain: `Net force = ${T} − ${W} = ${T - W} N up. ` + m(`a = \\dfrac{${T - W}}{${mass}} = ${a}`) + ' m/s².' };
        })] },

      { challenge: 'only', name: 'Find the driving force', learn: 'fma',
        items: [Sci.gen(rng => {
          const mass = rng.pick([800, 1000, 1200, 1500]), a = rng.pick([1, 1.5, 2, 2.5]), fr = rng.int(3, 9) * 100;
          const D = mass * a + fr;
          return { prompt: `A ${mass} kg car accelerates at ${a} m/s². Friction and air resistance total ${fr} N. What driving force does the engine provide?`,
                   input: { kind: 'number', answer: D, suffix: 'N', width: 90 },
                   explain: `The net force needed is ma = ${mass} × ${a} = ${mass * a} N. The engine must also overcome ${fr} N: ${mass * a} + ${fr} = ${D} N.` };
        })] },

      { challenge: 'only', name: 'Pairs or not?', learn: 'pairs',
        items: [
          rng => C(rng, { prompt: 'A book rests on a table. Its weight (Earth pulling it down) and the table pushing it up are equal and opposite. Are they an action–reaction pair?',
            right: 'No: both forces act on the book', wrong: ['Yes: they are equal in size and opposite', 'Yes: one is the table, the other the Earth', 'No: the table’s push is a little smaller'],
            explain: 'They balance, but a pair acts on two different objects. The partner of the book’s weight is the book pulling the Earth up.' }),
          rng => C(rng, { prompt: 'If action and reaction are always equal and opposite, why can a horse pull a cart forward?', right: 'The pair acts on different objects, so cannot cancel',
            wrong: ['The horse pulls a bit harder than the cart pulls back', 'The pairs cancel, but the cart moves on its inertia', 'Action–reaction pairs only apply when nothing moves'],
            explain: 'The cart pulls back on the horse, not on itself. Whether the cart accelerates depends only on the forces on the cart: the horse’s pull forward and friction back.' })
        ] },

      { challenge: 'only', name: 'Force and acceleration data', learn: 'mass',
        items: [Sci.gen(rng => {
          const mass = rng.pick([0.5, 1, 2]);
          const pts = [1, 2, 3, 4, 5].map(F => [F, F / mass]);
          return C(rng, { prompt: `A trolley’s acceleration was measured for different net forces. What does the graph show?`, diagram: { w: 280, h: 180 },
            draw: d => SciDia.graph(d, { xMax: 5, yMax: 5 / mass, xStep: 1, xLabel: 'Net force (N)', yLabel: 'Acceleration (m/s²)', series: [{ points: [[0, 0], ...pts] }] }),
            right: 'Doubling the force doubles the acceleration', wrong: ['Acceleration does not depend on the net force', 'More force gives a smaller acceleration', 'Acceleration doubles with each extra newton'],
            explain: `A straight line through the origin means proportional. Here ` + m(`a = \\dfrac{F}{${mass}}`) + `, so the trolley’s mass is ${mass} kg.` });
        })] },

      { challenge: 'only', name: 'A fair test of air resistance', learn: 'mass',
        items: [
          rng => C(rng, { prompt: 'Aroha drops paper parachutes of different areas and times their fall. What should she keep the same?', right: 'The mass carried and the drop height',
            wrong: ['The area of each parachute she drops', 'The time each parachute takes to fall', 'The material, but not the drop height'], explain: 'Area is the independent variable, fall time the dependent; mass and height are controlled.' }),
          rng => C(rng, { prompt: 'Larger parachutes take longer to fall. What can Aroha conclude?', right: 'More area, more air resistance, so less acceleration',
            wrong: ['Larger parachutes weigh more, so they fall more slowly', 'Gravity pulls less on larger objects, so they fall slowly', 'Air resistance does not depend on the area at all'],
            explain: 'Air resistance opposes the weight, so the net downward force is smaller. The masses were kept the same, so weight cannot explain it.' }),
          rng => C(rng, { prompt: 'Each drop takes about 1.5 s. Which would most improve the accuracy of the timing?', right: 'Film each drop next to a timer, then replay it',
            wrong: ['Time each drop once with a stopwatch', 'Drop from lower so the fall is quicker', 'Round each time to the nearest second'], explain: 'Reaction time is a big part of 1.5 s; video removes it. Repeats help too.' })
        ] },

      { challenge: 'only', name: 'Spot the mistake', learn: 'fma',
        items: [Sci.gen(rng => {
          const g = rng.pick([500, 800, 1000]), a = rng.int(2, 5);
          return Sci.spot(rng, {
            prompt: `Leo works out the force needed to give a ball of mass ${g} g an acceleration of ${a} m/s². Which line is wrong?`,
            lines: ['F = m × a', `m = ${g} kg`, `F = ${g} × ${a}`, `F = ${g * a} N`], wrong: 1,
            explain: `The mass must be in kilograms: ${g} g = ${g / 1000} kg. F = ${g / 1000} × ${a} = ${num(g / 1000 * a)} N.`
          });
        }),
        Sci.gen(rng => {
          const mass = rng.pick([2, 4, 5, 10]), a = rng.int(2, 6), F = mass * a;
          return Sci.spot(rng, {
            prompt: `Mere works out the acceleration of a ${mass} kg trolley pushed with a net force of ${F} N. Which line is wrong?`,
            lines: ['F = m × a', `F = ${F} N, m = ${mass} kg`, 'a = F × m', `a = ${F} × ${mass} = ${F * mass} m/s²`], wrong: 2,
            explain: 'To get a on its own, divide both sides of F = ma by m: ' + m(`a = \\dfrac{F}{m} = \\dfrac{${F}}{${mass}} = ${a}`) + ' m/s². A bigger mass should give a smaller acceleration, not a bigger one.'
          });
        })] }
    ]
  });


  // ═══ 10.5 Fluids and buoyancy ═════════════════════════════════════════════
  // Knowledge: Pressure in fluids; Buoyancy (Motion and forces, Year 10, p. 27).
  // Practices: fair tests (buoyancy); conclusions; accuracy and reliability.

  Sci.topic({
    id: 's10e5', unit: 'electricity-forces',
    title: 'Fluids and Buoyancy',
    blurb: 'Pressure in liquids and gases, hydraulics, and why things float or sink.',
    hint: 'Pressure in a fluid acts in all directions and increases with depth. Air pressure comes from the weight of the atmosphere. Enclosed fluids pass pressure on, ' +
          'so a small force on a small piston gives a large force on a large piston. A fluid pushes up on an immersed object: it floats when that buoyant force equals its weight and sinks when it is less.',

    learn: [
      { id: 'fluid', title: 'Pressure in fluids',
        text: '<p>In solids, liquids and gases, pressure acts on surfaces and within the material. <strong>Atmospheric pressure</strong> comes from the weight of the air above us.</p>' +
              '<p>In liquids and gases, pressure acts <strong>in all directions</strong>: water pushes outwards on the sides of a glass, not just down on the bottom.</p>' +
              '<p>Pressure is force per unit area: ' + m('P = \\dfrac{F}{A}') + ', in pascals (1 Pa = 1 N/m²).</p>' },
      { id: 'depth', title: 'Deeper, more pressure', diagram: { w: 240, h: 150 },
        draw(d) { SciDia.tank(d, [{ x: 0.2, depth: 0.1, label: 'A' }, { x: 0.6, depth: 0.5, label: 'B' }, { x: 0.3, depth: 0.95, label: 'C' }]); },
        text: '<p>Pressure in a liquid increases with depth: more liquid above is pushing down. C has the greatest pressure, A the least.</p>' },
      { id: 'hydraulics', title: 'Hydraulics',
        text: '<p>An enclosed liquid passes pressure on to everywhere in it. Push a small piston, and the same pressure acts on a large piston, giving a larger force:</p>' +
              '<p style="text-align:center">' + m('\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}') + '</p><p>Hydraulic brakes and car jacks work this way.</p>' },
      { id: 'advantage', title: 'Mechanical advantage',
        text: '<p>' + m('\\text{mechanical advantage} = \\dfrac{\\text{output force}}{\\text{input force}}') + '</p><p>A jack turning 100 N into 2000 N has a mechanical advantage of 20: a small force can move a large load.</p>' },
      { id: 'buoyancy', title: 'Buoyancy', diagram: { w: 200, h: 150 },
        draw(d) { SciDia.forceDiagram(d, { up: 30, down: 30 }, { label: 'boat' }); },
        text: '<p>A fluid exerts an upward <strong>buoyant force</strong> on an object partly or fully immersed in it.</p>' +
              '<ul><li>Buoyant force = weight: it <strong>floats</strong>.</li><li>Buoyant force less than weight: it <strong>sinks</strong>.</li></ul>' },
      { id: 'dense', title: 'Denser fluids push harder',
        text: '<p>For the same volume of fluid pushed aside, a denser fluid gives a bigger buoyant force. A ship floats a little higher in salty sea water than in a fresh-water river.</p>' +
              '<p>A solid object floats if it is less dense than the fluid, and sinks if it is denser, whatever its size.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: measuring a buoyant force',
        steps: ['A stone hangs from a spring balance: it reads 12 N in air.', 'Lowered into water, it reads 7 N: the water is pushing up.', 'Buoyant force = 12 − 7 = 5 N.'],
        result: '5 N upwards'
      },
      {
        title: 'Example 2: a hydraulic jack',
        steps: ['100 N pushes on a 2 cm² piston: ' + m('P = \\dfrac{F}{A} = \\dfrac{100}{2} = 50') + ' N/cm².', 'The same pressure acts on a 40 cm² piston: ' + m('F = PA = 50 \\times 40 = 2000') + ' N.', 'Mechanical advantage: ' + m('\\dfrac{2000}{100} = 20') + '.'],
        result: '2000 N on the large piston'
      }
    ],

    slots: [
      { name: 'Pressure and depth', learn: 'depth',
        items: [Sci.gen(rng => {
          const ds = rng.shuffle([0.1, 0.45, 0.9]), xs = rng.shuffle([0.15, 0.5, 0.8]);
          const L = ['P', 'Q', 'R'];
          const marks = L.map((l, i) => ({ x: xs[i], depth: ds[i], label: l }));
          const most = rng.chance();
          const pick = marks.reduce((b, mk) => ((most ? mk.depth > b.depth : mk.depth < b.depth) ? mk : b));
          return C(rng, { prompt: `At which point is the water pressure ${most ? 'greatest' : 'least'}?`, diagram: { w: 240, h: 150 }, draw: d => SciDia.tank(d, marks),
            right: pick.label, wrong: L.filter(l => l !== pick.label).concat(['It is the same everywhere']), wide: false,
            explain: `Pressure increases with depth, so it is ${most ? 'greatest at the deepest point' : 'least at the shallowest point'}, ${pick.label}. Sideways position makes no difference.` });
        })] },

      { name: 'All directions', learn: 'fluid',
        items: [
          rng => C(rng, { prompt: 'Holes are made at the same depth on the front, side and back of a bottle of water. What happens?', right: 'Water spurts out of every hole equally',
            wrong: ['Water comes only out of the front', 'Water comes only out of the bottom', 'No water comes out of the sides'], explain: 'Pressure in a liquid acts in all directions.' }),
          rng => C(rng, { prompt: 'Holes are made at three heights down the side of a bottle of water. Which jet comes out fastest?', right: 'The lowest one', wrong: ['The highest one', 'They are all the same', 'The middle one'], wide: false,
                          explain: 'The lowest hole has the most water above it, so the pressure there is greatest and pushes the water out fastest. (It does not always land furthest, because it has less height to fall.)' }),
          rng => C(rng, { prompt: 'Why is a dam built much thicker at the bottom than the top?', right: 'The pressure is greatest at the bottom',
            wrong: ['The top holds back more of the water', 'A wide base stops the wind tipping it', 'The heavy top needs a strong base'], explain: 'Pressure increases with depth, so the bottom must resist the most. The water pushes sideways on the dam, hardest at the deepest point.' })
        ] },

      { name: 'Air pressure', learn: 'fluid',
        items: [
          rng => C(rng, { prompt: 'What causes atmospheric pressure?', right: 'The weight of the air above us', wrong: ['The Sun heating and expanding the air', 'Wind blowing against the ground', 'Earth’s spin pressing the air down'],
                          explain: 'The air above has weight, which presses down and in all directions. Wind is caused by pressure differences, not the other way round.' }),
          rng => C(rng, { prompt: 'Why is air pressure lower at the top of Aoraki / Mount Cook than at sea level?', right: 'There is less air above pushing down', wrong: ['It is colder, and cold air has no pressure', 'Gravity is much weaker up a mountain', 'Wind blows the air off the summit'],
                          explain: 'Less atmosphere above, less weight, lower pressure. Gravity at the summit is almost exactly the same as at sea level.' }),
          rng => C(rng, { prompt: 'A sealed bag of chips puffs up when taken up a mountain. Why?', right: 'The air outside pushes less on the bag',
            wrong: ['The chips give off gas as they warm up', 'Cold mountain air leaks into the bag', 'The air inside gains pressure as it rises'], explain: 'The pressure inside stays the same while the pressure outside falls, so the inside air pushes the bag outwards.' })
        ] },

      { name: 'Float or sink?', learn: 'buoyancy',
        items: [Sci.gen(rng => {
          const W = rng.int(2, 9) * 10, B = rng.chance() ? W : W - rng.int(1, 3) * 5;
          const floats = B >= W;
          return C(rng, { prompt: `An object in water has a weight of ${W} N and the water exerts a buoyant force of ${B} N${floats ? ', with the object resting at the surface' : ''}. What happens?`,
            diagram: { w: 200, h: 150 }, draw: d => SciDia.forceDiagram(d, { up: B, down: W }),
            right: floats ? 'It floats' : 'It sinks', wrong: [floats ? 'It sinks' : 'It floats', 'It rises out of the water'], wide: false,
            explain: floats ? 'The buoyant force equals the weight, so it floats.' : `The buoyant force (${B} N) is less than the weight (${W} N), so it sinks.` });
        }),
        // From density: compare the object with the water, and size does not matter.
        Sci.gen(rng => {
          const [what, d] = rng.pick([['pine wood', 0.5], ['cork', 0.24], ['candle wax', 0.9], ['ice', 0.92], ['aluminium', 2.7], ['granite', 2.7], ['glass', 2.5], ['steel', 7.8]]);
          // A large floating block or a small sinking one, so the size misconception points the wrong way.
          const floats = d < 1, big = floats;
          return C(rng, { prompt: `A ${big ? 'large' : 'small'} solid block of ${what} has a density of ${num(d)} g/cm³. Water’s density is 1.0 g/cm³. What does the block do in water?`, learn: 'dense',
            right: floats ? 'It floats' : 'It sinks', wrong: [floats ? 'It sinks' : 'It floats', big ? 'It sinks, because it is large' : 'It floats, because it is small'], wide: false,
            explain: floats ? `${num(d)} g/cm³ is less than 1.0 g/cm³, so the block floats, whatever its size.` : `${num(d)} g/cm³ is more than 1.0 g/cm³, so the block sinks, whatever its size.` });
        })] },

      { name: 'Buoyant force on a floating object', learn: 'buoyancy',
        items: [Sci.gen(rng => {
          const W = rng.pick([50, 120, 800, 5000, 20000]);
          const what = rng.pick(['A kayak with its paddler', 'A floating log', 'A moored boat', 'A plastic duck']);
          return { prompt: `${what} weighs ${W} N and floats. What is the buoyant force on it?`, input: { kind: 'number', answer: W, suffix: 'N', width: 90 },
                   explain: 'A floating object has a buoyant force equal to its weight.' };
        })] },

      { name: 'Measuring buoyancy', learn: 'buoyancy',
        items: [Sci.gen(rng => {
          const air = rng.int(6, 20), b = rng.int(1, air - 2);
          return { prompt: `A rock weighs ${air} N on a spring balance. Fully under water, the balance reads ${air - b} N. What is the buoyant force?`, input: { kind: 'number', answer: b, suffix: 'N', width: 70 },
                   explain: `The water supports part of the weight: ${air} − ${air - b} = ${b} N upwards.` };
        })] },

      { name: 'Denser fluids', learn: 'dense',
        items: [
          rng => C(rng, { prompt: 'A ship sails from a river into the sea. What happens to how it floats?', right: 'It floats a little higher', wrong: ['It sits a little lower', 'It floats at the same level', 'It sinks lower, as salt water is heavier'],
                          explain: 'Sea water is denser, so it gives more buoyant force for the same volume pushed aside, and less of the ship needs to be under water.' }),
          rng => C(rng, { prompt: 'An egg sinks in tap water but floats when plenty of salt is dissolved in it. Why?', right: 'Salt water is denser, so pushes up harder',
            wrong: ['The salt soaks into the egg and makes it lighter', 'The salt makes the egg denser, so it rises', 'Salt water has less pressure on the egg'], explain: 'The egg’s weight is unchanged; the denser water gives a bigger buoyant force.' }),
          rng => C(rng, { prompt: 'The same sealed bottle is pushed fully under water, then fully under cooking oil (less dense). Where is the buoyant force bigger?', right: 'In the water', wrong: ['In the oil', 'The same in both', 'There is none in oil'], wide: false,
                          explain: 'It pushes aside the same volume each time; the denser fluid pushes up harder.' })
        ] },

      { name: 'Hydraulics', learn: 'hydraulics',
        items: [
          rng => C(rng, { prompt: 'How do a car’s hydraulic brakes work?', right: 'Sealed liquid passes the pressure to the wheels',
            wrong: ['The pedal pulls steel cables that squeeze the wheels', 'Air in the pipes is squashed and pushes the pads', 'The fluid flows out onto the discs to slow them'], explain: 'An enclosed fluid transfers pressure, and larger pistons at the wheels multiply the force.' }),
          rng => C(rng, { prompt: 'In a hydraulic system, the input piston is small and the output piston large. How does the output force compare?', right: 'It is larger', wrong: ['It is smaller', 'It is the same', 'There is no output force'], wide: false,
                          explain: 'Same pressure on a larger area gives a larger force.' }),
          rng => C(rng, { prompt: 'Why are liquids, not gases, used in hydraulic brakes?', right: 'Liquids barely compress, unlike gases', wrong: ['Liquids are lighter than gases', 'Gases cannot exert any pressure', 'Liquids are thicker, so they push harder'],
                          explain: 'A gas would squash, so the pedal would sink without the force reaching the wheels.' })
        ] },

      { name: 'Mechanical advantage', learn: 'advantage',
        items: [Sci.gen(rng => {
          const inF = rng.int(1, 6) * 50, ma = rng.pick([4, 5, 8, 10, 20]);
          const k = rng.int(0, 1);
          if (k === 0) return { prompt: `A hydraulic jack turns an input force of ${inF} N into an output force of ${inF * ma} N. What is its mechanical advantage?`,
            input: { kind: 'number', answer: ma, width: 70 }, explain: m(`\\text{mechanical advantage} = \\dfrac{\\text{output force}}{\\text{input force}} = \\dfrac{${inF * ma}}{${inF}} = ${ma}`) + '.' };
          return { prompt: `A hydraulic lift has a mechanical advantage of ${ma}. What output force does an input of ${inF} N give?`,
            input: { kind: 'number', answer: inF * ma, suffix: 'N', width: 90 }, explain: `Output = ${ma} × ${inF} = ${inF * ma} N.` };
        })] },

      { name: 'Pistons', learn: 'hydraulics',
        items: [Sci.gen(rng => {
          const a1 = rng.pick([1, 2, 4, 5]), k = rng.pick([5, 10, 20]), a2 = a1 * k, F1 = rng.int(2, 10) * 10;
          return { prompt: `A force of ${F1} N pushes on a ${a1} cm² piston. The output piston has an area of ${a2} cm². What force does it exert?`,
                   input: { kind: 'number', answer: F1 * k, suffix: 'N', width: 90 },
                   explain: m(`P = \\dfrac{${F1}}{${a1}} = ${F1 / a1}`) + ` N/cm², the same on both pistons. Output force = ${num(F1 / a1)} × ${a2} = ${F1 * k} N.` };
        }),
        // Pressure itself, in pascals.
        Sci.gen(rng => {
          const A = rng.pick([2, 4, 5]), P = rng.int(2, 9) * 1000, F = P * A;
          const what = rng.pick(['The water in a tank pushes', 'The water in a rain tank pushes', 'The oil in a storage tank pushes']);
          return { prompt: `${what} with a force of ${F} N on the ${A} m² base. What is the pressure on the base?`, learn: 'fluid',
                   input: { kind: 'number', answer: P, suffix: 'Pa', width: 90 },
                   explain: m(`P = \\dfrac{F}{A} = \\dfrac{${F}}{${A}} = ${P}`) + ' Pa. One pascal is one newton on each square metre.' };
        })] },

      // ── Challenge set.
      { challenge: 'only', name: 'Input force needed', learn: 'hydraulics',
        items: [Sci.gen(rng => {
          const a1 = rng.pick([2, 4, 5]), k = rng.pick([10, 20, 25, 50]), F2 = rng.int(4, 20) * 1000;
          const F1 = F2 / k;
          return { prompt: `A hydraulic car lift must exert ${F2} N on its ${a1 * k} cm² output piston. The input piston is ${a1} cm². What input force is needed?`,
                   input: { kind: 'number', answer: F1, tol: 0.01, decimal: true, suffix: 'N', width: 90 },
                   explain: `The areas are in the ratio ${a1 * k} : ${a1} = ${k} : 1, so the input force is ` + m(`\\dfrac{${F2}}{${k}} = ${num(F1)}`) + ' N.' };
        })] },

      { challenge: 'only', name: 'Pressure under water', learn: 'depth',
        items: [Sci.gen(rng => {
          const d = rng.int(3, 30), atm = 100;
          return { prompt: `At the surface of the sea, the pressure is about ${atm} kPa. Each metre deeper adds about 10 kPa. What is the pressure on a diver ${d} m down?`,
                   input: { kind: 'number', answer: atm + 10 * d, suffix: 'kPa', width: 80 },
                   explain: `${d} m adds ${10 * d} kPa: ${atm} + ${10 * d} = ${atm + 10 * d} kPa. The water above adds to the air above.` };
        })] },

      { challenge: 'only', name: 'Submarines and life jackets', learn: 'buoyancy',
        items: [
          rng => C(rng, { prompt: 'A submarine floods its tanks with sea water to dive. Why does this work?', right: 'Its weight becomes greater than the buoyant force',
            wrong: ['Sea water inside makes its buoyant force bigger', 'The water squashes it, so its volume shrinks', 'Water inside makes it less dense than the sea'], explain: 'Its outside volume, and so the buoyant force, stays the same; adding water increases its weight.' }),
          rng => C(rng, { prompt: 'How does a submarine rise again?', right: 'It blows water out of its tanks', wrong: ['It lets more water into its tanks', 'It turns its engines off and drifts up', 'It squeezes itself smaller to rise'],
                          explain: 'Compressed air pushes the water out, reducing its weight. With less weight, the buoyant force is bigger than the weight, and it rises.' }),
          rng => C(rng, { prompt: 'Why does a life jacket help a person float?', right: 'It adds volume with little weight',
            wrong: ['It makes the water around you denser', 'It soaks up water to make you lighter', 'It holds air, which pulls you upwards'], explain: 'More volume pushes aside more water, so the buoyant force grows, while the weight barely changes. Air does not pull; the water pushes up.' })
        ] },

      { challenge: 'only', name: 'A fair test of buoyancy', learn: 'dense',
        items: [
          rng => C(rng, { prompt: 'Mia investigates how the amount of salt dissolved in water affects the buoyant force on a sealed tube. What is the independent variable?', right: 'The mass of salt dissolved',
            wrong: ['The buoyant force', 'The size of the tube', 'The temperature'], wide: false, explain: 'She changes the amount of salt on purpose.' }),
          rng => C(rng, { prompt: 'Mia measures the buoyant force with a spring balance. What must stay the same between tests?', right: 'The tube and how deep it is pushed',
            wrong: ['The mass of salt dissolved each time', 'The buoyant force on the tube', 'Only the spring balance she uses'], explain: 'The volume of water pushed aside must be the same, or it will change the buoyant force too. The salt is what she changes, and the force is what she measures.' }),
          rng => C(rng, { prompt: 'Her spring balance reads to the nearest 1 N, but the buoyant forces are only 1.2 N to 1.6 N. What should she do?', right: 'Use a balance that reads to 0.1 N',
            wrong: ['Round every result to the nearest 1 N', 'Use a bigger balance that reads to 10 N', 'Test each salt amount only once'], explain: 'The differences are smaller than the scale can show, so the equipment needs to be more precise.' })
        ] },

      { challenge: 'only', name: 'Explaining with pressure', learn: 'fluid',
        items: [
          rng => C(rng, { prompt: 'Why do your ears sometimes “pop” when a plane descends?', right: 'Pressure outside rises; your middle ear adjusts',
            wrong: ['The cabin gets colder, so the eardrum shrinks', 'Engine noise gets louder as the plane descends', 'Gravity gets stronger nearer the ground'], explain: 'A pressure difference across the eardrum pushes it; the pop is air moving to even it out.' }),
          rng => C(rng, { prompt: 'How does drinking through a straw work?', right: 'Air pressure on the drink pushes it up',
            wrong: ['Suction from your mouth pulls the drink up', 'The straw attracts the liquid upward', 'The drink is lighter than the air in the straw'],
            explain: 'You lower the pressure inside the straw, and the atmosphere’s pressure on the drink’s surface pushes it up. “Suction” is not a pulling force.' })
        ] },

      { challenge: 'only', name: 'Spot the mistake', learn: 'hydraulics',
        items: [Sci.gen(rng => {
          const a1 = rng.pick([2, 4, 5]), k = rng.pick([10, 20]), a2 = a1 * k, F1 = rng.int(2, 9) * 50;
          return Sci.spot(rng, {
            prompt: `Tane works out the output force of a hydraulic jack. Which line is wrong?`,
            lines: [`Input: ${F1} N on a ${a1} cm² piston. Output piston: ${a2} cm².`, `The output piston has ${k} times the area.`, 'The pressure is the same on both pistons.',
                    'So the output force is ' + m(`\\dfrac{${F1}}{${k}} = ${num(F1 / k)}`) + ' N.'],
            wrong: 3,
            explain: `The same pressure on ${k} times the area gives ${k} times the force: ${F1} × ${k} = ${F1 * k} N. A hydraulic jack multiplies the force; that is the point of it.`
          });
        })] }
    ]
  });


  // ═══ 10.6 The water cycle ═════════════════════════════════════════════════
  // Knowledge: The water cycle (Earth and space, Year 10, pp. 27–28).
  // Practices: data on water storage; model the water cycle.

  const SPHERES = [['atmosphere', 'the layer of gases around Earth'], ['hydrosphere', 'all the water: oceans, rivers, lakes, ice, groundwater'],
                   ['geosphere', 'the rocks and soil of the solid Earth'], ['biosphere', 'all living things']];

  Sci.topic({
    id: 's10e6', unit: 'earth-systems',
    title: 'The Water Cycle',
    blurb: 'How a fixed amount of water moves through the air, land, sea and living things, and how that shapes weather.',
    hint: 'The Sun’s energy evaporates water from oceans, lakes, soil and living things (transpiration from plants). Cooling water vapour condenses into droplets: clouds. ' +
          'Droplets or ice too heavy to stay up fall as precipitation. Water also freezes and melts. The total amount of water on Earth is fixed.',

    learn: [
      { id: 'spheres', title: 'Earth’s spheres',
        text: Sci.table(['Sphere', 'What it is'], SPHERES) + '<p>Water moves through all four.</p>' },
      { id: 'cycle', title: 'The water cycle', wide: true, diagram: { w: 340, h: 200 },
        draw(d) { SciDia.waterCycle(d, SciDia.WATER_PARTS); },
        text: '<p>' + SciDia.WATER_PARTS.map((p, i) => `${i + 1} ${p}`).join(' · ') + '. Water also <strong>freezes</strong> into ice and snow, and <strong>melts</strong> again.</p>' },
      { id: 'sun', title: 'The Sun drives it',
        text: '<p>The Sun transfers thermal energy to Earth’s surface, warming air, land and water. Its effect is greatest at the equator (latitude 0°) and decreases towards the poles.</p>' +
              '<p>That energy evaporates water from rivers, lakes, oceans, soil and organisms. <strong>Gravity</strong> then brings it back down as precipitation and pulls it downhill to the sea.</p>' },
      { id: 'weather', title: 'Clouds and precipitation',
        text: '<ul><li>When water vapour in the air cools, it <strong>condenses</strong> into droplets: visible clouds.</li><li><strong>Humidity</strong> is how much water vapour the air holds.</li>' +
              '<li>Rain, snow, sleet and hail fall when water or ice becomes too heavy to stay in the air.</li></ul>' },
      { id: 'air', title: 'The atmosphere',
        text: '<p>A layer of gases, mainly <strong>nitrogen</strong> (about 78%) and <strong>oxygen</strong> (about 21%), with argon, carbon dioxide and a varying amount of water vapour.</p>' },
      { id: 'finite', title: 'A fixed amount of water',
        text: '<p>The amount of water on Earth is finite. It cycles through short loops (transpiration, in days) and long ones (glaciers and deep groundwater, for thousands of years). About 97% is salty ocean; most fresh water is ice or groundwater.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: a raindrop’s journey',
        steps: ['Sun warms the sea: water evaporates.', 'The vapour rises, cools and condenses into a cloud.', 'Droplets join until too heavy: rain falls on a hill and runs off into a river, back to the sea.'],
        result: 'Evaporation → condensation → precipitation → runoff'
      },
      {
        title: 'Example 2: why the west coast is wet',
        steps: ['Moist air from the Tasman Sea is pushed up over the Southern Alps.', 'Rising air cools, so its water vapour condenses into clouds.', 'Heavy precipitation falls on the west; the air is drier by the time it reaches Canterbury.'],
        result: 'Cooling makes vapour condense'
      }
    ],

    slots: [
      { name: 'Label the water cycle', learn: 'cycle',
        items: [Sci.gen(rng => {
          const order = rng.sample(SciDia.WATER_PARTS, 4);
          return Sci.label(rng, { prompt: 'Name each numbered process.', diagram: { w: 340, h: 200 }, draw: d => SciDia.waterCycle(d, order), markers: order, options: SciDia.WATER_PARTS,
            explain: 'Evaporation rises from the sea; transpiration from the tree; condensation forms the cloud; precipitation falls; runoff flows back to the sea.' });
        })] },

      // Typed: each scene names one process. `also` takes a near-enough answer and names the proper term.
      { name: 'Name the process', learn: 'cycle',
        items: [
          ['Puddles dry up on a sunny afternoon.', ['evaporation', 'evaporating'], [], 'Liquid water turns to invisible vapour, using energy from the Sun: evaporation.'],
          ['A cold bathroom mirror mists up.', ['condensation', 'condensing'], [], 'Water vapour in the warm air cools on the cold glass and turns back to liquid droplets: condensation.'],
          ['Clouds form as moist air rises over a mountain range.', ['condensation', 'condensing'], [], 'Rising air cools, and its water vapour turns into tiny droplets: condensation. Clouds are liquid droplets, not vapour.'],
          ['Hail falls during a thunderstorm.', ['precipitation'], [],'Any water or ice falling from clouds (rain, snow, sleet, hail) is precipitation.'],
          ['Water vapour leaves a kauri tree’s leaves.', ['transpiration', 'transpiring'], [], 'Water evaporating from a plant’s leaves has its own name: transpiration.'],
          ['A glacier slowly turns to meltwater in summer.', ['melting', 'thawing'], [], 'Solid ice becoming liquid water is melting; the glacier stores water for a long time before it does.'],
          ['A lake’s surface turns to ice on a frosty night.', ['freezing', 'solidification', 'solidifying'], [], 'Liquid water losing energy and becoming solid ice is freezing.']
        ].map(([s, answer, also, explain]) => rng => Sci.recall(rng, { prompt: `${s} Which process is this?`, answer, also: also.length ? also : undefined,
          near: ['evaporation', 'condensation', 'precipitation', 'transpiration', 'melting', 'freezing', 'respiration'].filter(x => !answer.includes(x) && !also.includes(x)), explain })) },

      { name: 'Earth’s spheres', learn: 'spheres',
        items: [['atmosphere', 'Atmos is Greek for vapour: the atmosphere is the air, the layer of gases around Earth.'],
                ['hydrosphere', 'Hydro means water: the hydrosphere is all of Earth’s water, liquid, ice and vapour.'],
                ['geosphere', 'Geo means Earth: the geosphere is the solid rock and soil.'],
                ['biosphere', 'Bio means life: the biosphere is every living thing, wherever it lives.']]
          .map(([s, why]) => rng => Sci.recall(rng, { prompt: `Which of Earth’s spheres is ${SPHERES.find(x => x[0] === s)[1]}?`, answer: [s, 'the ' + s],
            also: s === 'geosphere' ? ['lithosphere'] : undefined, near: SPHERES.map(x => x[0]).filter(x => x !== s), explain: why })) },

      { name: 'Clouds and rain', learn: 'weather',
        items: [
          rng => C(rng, { prompt: 'How do clouds form?', right: 'Rising water vapour cools and condenses', wrong: ['Water vapour gathers until there is enough to see', 'Smoke and dust rise and gather in the sky', 'The Sun heats the air until it turns white'],
                          explain: 'Clouds are condensed droplets, not vapour: vapour is invisible, however much of it there is.' }),
          rng => C(rng, { prompt: 'Why does rain fall from a cloud?', right: 'Droplets join until they are too heavy', wrong: ['The cloud fills up with water and bursts', 'Wind blows the droplets down to the ground', 'The cloud warms up and its ice melts'],
                          explain: 'Tiny droplets are held up by rising air; once they join into drops too heavy to stay up, they fall as precipitation.' }),
          rng => C(rng, { prompt: 'What does high humidity mean?', right: 'The air holds a lot of water vapour', wrong: ['It is raining or about to rain', 'The air is warm and very still', 'There are many clouds in the sky'], wide: false,
                          explain: 'Humidity measures invisible water vapour in the air. Humid air can be clear and dry of rain.' })
        ] },

      { name: 'Sunlight and latitude', learn: 'sun',
        items: [
          rng => C(rng, { prompt: 'Where on Earth does the Sun warm the surface most?', right: 'Near the equator', wrong: ['Near the poles', 'Everywhere equally', 'At the International Date Line'], wide: false,
                          explain: 'Near the equator the Sun is high overhead, so its energy falls on a small area; near the poles the same energy is spread at a low angle over much more ground.' }),
          rng => C(rng, { prompt: 'Why is more water evaporated from tropical oceans than from the Southern Ocean?', right: 'They receive more energy from the Sun', wrong: ['Tropical water is saltier, which speeds evaporation', 'There is more ocean in the tropics', 'Cold water evaporates faster than warm water'],
                          explain: 'Evaporation needs energy, and the Sun delivers most near the equator. Salt actually slows evaporation slightly.' }),
          rng => C(rng, { prompt: 'What two things drive the water cycle?', right: 'The Sun’s energy and gravity', wrong: ['Wind and ocean currents', 'The Moon’s pull and the tides', 'Earth’s spin and the wind'], wide: false,
                          explain: 'The Sun’s energy lifts water up as vapour; gravity brings it back down as precipitation and pulls it downhill as runoff.' })
        ] },

      { name: 'The atmosphere', learn: 'air',
        items: [
          rng => C(rng, { prompt: 'Which gas makes up most of the atmosphere?', right: 'nitrogen', wrong: ['oxygen', 'carbon dioxide', 'water vapour'], wide: false, explain: 'About 78% nitrogen, 21% oxygen.' }),
          rng => C(rng, { prompt: 'Which part of the atmosphere changes most from day to day and place to place?', right: 'water vapour', wrong: ['nitrogen', 'oxygen', 'carbon dioxide'], wide: false,
                          explain: 'Its amount depends on evaporation and condensation, which is why it drives weather.' })
        ] },

      { name: 'Where the water is', learn: 'finite',
        items: [
          rng => C(rng, { prompt: 'About how much of Earth’s water is salty ocean water?', right: 'about 97%', wrong: ['about 50%', 'about 70%', 'about 10%'], wide: false, explain: 'Only about 3% is fresh, and most of that is ice or groundwater.' }),
          rng => C(rng, { prompt: 'Does rain bring new water to Earth?', right: 'No: it is water that evaporated earlier', wrong: ['Yes: clouds make new water from air', 'Yes: rain adds water that rivers then lose', 'Only in winter, when snow forms'],
                          explain: 'The water cycle moves water around rather than making it: the total on Earth stays almost exactly the same, so the rain you see has fallen and evaporated many times before.' }),
          rng => C(rng, { prompt: 'About how much of all Earth’s water is fresh water in lakes and rivers?', right: 'less than 1%', wrong: ['about 3%', 'about 10%', 'about 25%'], wide: false,
                          explain: 'About 3% of the water is fresh, but most of that is ice or groundwater, so lakes and rivers hold well under 1% of the total.' }),
          rng => C(rng, { prompt: 'Which store holds water for the longest time?', right: 'A glacier', wrong: ['A cloud', 'A leaf', 'A puddle'], wide: false, explain: 'Glaciers and deep groundwater are long-term loops; transpiration is short.' })
        ] },

      { name: 'Spot the mistake', learn: 'weather',
        items: [
          rng => Sci.spot(rng, {
            prompt: 'Hemi describes how a cloud forms. Which line is wrong?',
            lines: ['The Sun warms the sea, and water evaporates.', 'The water vapour rises with the warm air.', 'Higher up, the air cools.', 'The cloud we see is this cooled water vapour.', 'When droplets grow heavy enough, they fall as rain.'],
            wrong: 3,
            explain: 'Water vapour is an invisible gas. The cloud is tiny liquid droplets (or ice crystals) formed when the cooled vapour condenses.'
          }),
          rng => Sci.spot(rng, {
            prompt: 'Grace follows one drop of water. Which line is wrong?', learn: 'finite',
            lines: ['Rain falls on a hill and runs off into a stream.', 'The stream carries the water to the sea.', 'The Sun warms the sea, and some water evaporates.', 'Each storm adds new water to Earth’s total.'],
            wrong: 3,
            explain: 'The water cycle moves water around without making more: rain is water that evaporated earlier, and Earth’s total stays almost exactly the same.'
          })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Stores that slow the cycle', learn: 'finite',
        items: [
          rng => C(rng, { prompt: 'In a long cold period, more water is stored as ice on land. What happens to sea level?', right: 'It falls: water is locked up on land', wrong: ['It rises: ice takes up more space', 'It falls: the sea itself freezes over', 'It stays the same: no water is lost'],
                          explain: 'Water locked in ice sheets on land is taken out of the faster loops and does not return to the sea. Sea ice already floating in the sea does not change the level.' }),
          rng => C(rng, { prompt: 'Pumping groundwater faster than rain can refill it is a problem in some dry regions. Why?', right: 'Rain refills it far more slowly', wrong: ['Pumped groundwater evaporates at once', 'Pumping stops the rain from falling', 'Groundwater is all salty, so it is wasted'],
                          explain: 'Groundwater is a long-term store: water can take hundreds of years to soak down and refill it, so pumping it faster runs the store down.' })
        ] },

      { challenge: 'only', name: 'Explaining weather', learn: 'weather',
        items: [
          rng => C(rng, { prompt: 'The west coast of the South Island is much wetter than Canterbury. Why?', right: 'Westerly air rises over the Alps and rains out',
            wrong: ['Canterbury is too warm for clouds to form', 'The Alps block the sunshine, so the west stays wet', 'More water evaporates from west coast rivers'], explain: 'Moist air from the Tasman rises over the Alps, cools, and its vapour condenses and falls as rain on the west; the air is drier on the far side.' }),
          rng => C(rng, { prompt: 'Dew forms on grass on clear, still nights. Why?', right: 'The grass cools and vapour condenses on it', wrong: ['A light drizzle falls without any clouds', 'Mist from the sea drifts in and settles', 'Cold air squeezes water out of the soil'],
                          explain: 'On clear nights the grass loses heat quickly and becomes colder than the air, so water vapour condenses on it, as on a cold mirror.' })
        ] },

      { challenge: 'only', name: 'Data on water', learn: 'finite',
        items: [Sci.gen(rng => {
          const fresh = rng.pick([2.5, 3]), ice = rng.pick([68, 69]), ground = 100 - ice - 1;
          return C(rng, { prompt: `About ${fresh}% of Earth’s water is fresh. Of that fresh water, about ${ice}% is ice and ${ground}% groundwater. What does this mean for people?`,
            right: 'Very little is easy-to-reach fresh water', wrong: ['Most fresh water is easy to drink', 'Ice is the main source of drinking water', 'Groundwater is all too salty to use'],
            explain: `Rivers and lakes are only about 1% of the fresh water, which is itself only ${fresh}% of the total.` });
        })] }
    ]
  });


  // ═══ 10.7 Plate tectonics ═════════════════════════════════════════════════
  // Knowledge: Plate tectonics (Earth and space, Year 10, p. 28).
  // Practices: patterns in earthquake and volcano data; model boundaries;
  // how plate tectonic theory developed.

  const BOUNDARY = { convergent: 'collide', divergent: 'move apart', transform: 'slide past each other' };

  Sci.topic({
    id: 's10e7', unit: 'earth-systems',
    title: 'Plate Tectonics',
    blurb: 'The moving plates that make mountains, earthquakes and volcanoes, and how the idea was accepted.',
    hint: 'The lithosphere (crust and rigid upper mantle) is broken into plates, moved by convection currents in the mantle, a few centimetres a year. Plates collide at convergent ' +
          'boundaries, move apart at divergent ones and slide past at transform ones. Earthquakes happen at all boundaries; volcanoes at convergent and divergent ones and at hotspots.',

    learn: [
      { id: 'plates', title: 'Tectonic plates',
        text: '<p>Earth’s <strong>lithosphere</strong>, the crust and the rigid upper mantle, is divided into tectonic plates.</p><p>Thermal energy from Earth’s interior drives <strong>convection currents</strong> in the mantle, which move the plates.</p>' },
      { id: 'speed', title: 'Slow but huge',
        text: '<p>Plates move only a few centimetres a year, about as fast as fingernails grow. Over millions of years that builds mountain ranges and opens oceans.</p>' },
      { id: 'boundaries', title: 'Plate boundaries', wide: true, diagram: { w: 300, h: 100, caption: 'A convergent boundary: plates collide.' },
        draw(d) { SciDia.plates(d, 'convergent'); },
        text: Sci.table(['Boundary', 'Plates…', 'For example'], [['convergent', 'collide', 'the North Island’s volcanoes, where the Pacific Plate dives under the Australian Plate'],
                ['divergent', 'move apart', 'mid-ocean ridges'], ['transform', 'slide past each other', 'the Alpine Fault']]) },
      { id: 'quakes', title: 'Earthquakes and volcanoes',
        text: '<ul><li><strong>Earthquakes</strong> happen along all plate boundaries, when built-up stress is suddenly released.</li>' +
              '<li><strong>Volcanoes</strong> form at convergent and divergent boundaries, and at hotspots in the middle of plates.</li></ul><p>Most cluster in bands such as the Pacific Ring of Fire.</p>' },
      { id: 'history', title: 'From drift to plates',
        text: '<p>Alfred Wegener proposed <strong>continental drift</strong> in 1912: the continents fit like a jigsaw and share fossils and rock types. Many scientists rejected it, because he could not explain what moved them. ' +
              'Evidence from the sea floor in the 1950s and 60s led to the theory of <strong>plate tectonics</strong>, with mantle convection as the driver.</p>' },
      { id: 'change', title: 'Slow and sudden',
        text: '<p>Earth’s surface changes over very long timescales, through gradual processes (mountains rising, plates drifting) and sudden events (earthquakes, eruptions).</p>' }
    ],

    examples: [
      {
        title: 'Example 1: how far in a lifetime',
        steps: ['The Pacific Plate moves about 4 cm a year relative to the Australian Plate.', 'In 80 years: 80 × 4 = 320 cm = 3.2 m.'],
        result: 'About 3 m in a human lifetime'
      },
      {
        title: 'Example 2: Aotearoa on a boundary',
        steps: ['The Pacific and Australian Plates meet under New Zealand.', 'In the North Island they converge: volcanoes of the Taupō Volcanic Zone. Through the South Island, the Alpine Fault is a transform boundary, and the Southern Alps rise along it.'],
        result: 'Earthquakes everywhere; volcanoes in the north'
      }
    ],

    slots: [
      { name: 'Which boundary?', learn: 'boundaries',
        items: [Sci.gen(rng => {
          const t = rng.pick(Object.keys(BOUNDARY));
          return C(rng, { prompt: 'Two plates seen from above. What kind of boundary is this?', diagram: { w: 300, h: 100 }, draw: d => SciDia.plates(d, t),
            right: t, options: ['convergent', 'divergent', 'transform'], wide: false, explain: `The plates ${BOUNDARY[t]}: a ${t} boundary.` });
        })] },

      { name: 'Name it', learn: 'boundaries',
        items: [
          ...[['convergent', 'collide (move towards each other)', 'Con- means together: at a convergent boundary plates collide, building mountains or volcanoes.'],
              ['divergent', 'move apart', 'Di- means apart: at a divergent boundary plates separate and new crust forms, as at mid-ocean ridges.'],
              ['transform', 'slide past each other', 'At a transform boundary plates slide sideways past each other, as along the Alpine Fault.']]
            .map(([t, v, why]) => rng => Sci.recall(rng, { prompt: `At which kind of plate boundary do plates ${v}?`, answer: [t, t + ' boundary'], near: Object.keys(BOUNDARY).filter(x => x !== t), explain: why })),
          rng => Sci.recall(rng, { prompt: 'Under the North Island, the Pacific Plate dives beneath which plate?', answer: ['Australian Plate', 'Australian', 'the Australian Plate', 'Indo-Australian Plate', 'Indo-Australian'],
            near: ['Pacific Plate', 'Pacific'], explain: 'The Pacific Plate is pushed under the Australian Plate, which feeds the volcanoes of the Taupō Volcanic Zone.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for the crust and rigid upper mantle together, the layer broken into plates?', answer: ['lithosphere', 'the lithosphere'], near: ['atmosphere', 'hydrosphere', 'asthenosphere'], learn: 'plates',
            explain: 'Lithos is Greek for stone: the lithosphere is the rigid outer layer that is broken into tectonic plates.' }),
          rng => Sci.recall(rng, { prompt: 'Heat from Earth’s interior drives slow currents in the mantle that move the plates. What kind of currents?', answer: ['convection', 'convection currents', 'convection current'], learn: 'plates',
            explain: 'Hot mantle rock rises, cools and sinks again in slow convection currents, dragging the plates along.' }),
          rng => Sci.recall(rng, { prompt: 'Hawaiʻi’s volcanoes sit in the middle of a plate, over a fixed spot of rising hot mantle. What is this called?', answer: ['hotspot', 'hot spot', 'a hotspot', 'mantle plume'], learn: 'quakes',
            explain: 'A hotspot is a column of hot mantle rising under a plate; as the plate moves over it, a chain of volcanoes forms.' }),
          rng => Sci.recall(rng, { prompt: 'What did Alfred Wegener call his 1912 idea that the continents have moved?', answer: ['continental drift', 'drift'], near: ['plate tectonics'], learn: 'history',
            explain: 'Continental drift: the continents were once joined and have moved apart. Plate tectonics, decades later, explained what moves them.' })
        ] },

      { name: 'What moves the plates?', learn: 'plates',
        items: [
          rng => C(rng, { prompt: 'What drives the movement of tectonic plates?', right: 'Convection currents in the mantle', wrong: ['The Moon’s gravity tugging on the crust', 'Earthquakes pushing the plates apart', 'Ocean currents dragging the plates along'],
                          explain: 'Thermal energy from the interior keeps the mantle slowly circulating. Earthquakes are a result of plate movement, not its cause.' }),
          rng => C(rng, { prompt: 'What is the lithosphere?', right: 'The crust and rigid upper mantle', wrong: ['The liquid outer core of the Earth', 'The crust only, above the mantle', 'The molten rock under the crust'],
                          explain: 'It is broken into the plates. Below it the mantle is solid rock that flows very slowly; only the outer core is liquid.' })
        ] },

      { name: 'How fast?', learn: 'speed',
        items: [Sci.gen(rng => {
          const v = rng.int(2, 8), k = rng.int(0, 1);
          if (k === 0) { const yrs = rng.pick([50, 100, 250, 1000]); return { prompt: `A plate moves ${v} cm a year. How far does it move in ${yrs} years, in metres?`,
            input: { kind: 'number', answer: v * yrs / 100, tol: 0.001, decimal: true, suffix: 'm', width: 80 }, explain: `${v} × ${yrs} = ${v * yrs} cm = ${num(v * yrs / 100)} m.` }; }
          return { prompt: `A plate moves ${v} cm a year. How far does it move in one million years, in kilometres? (100 000 cm = 1 km.)`,
                   input: { kind: 'number', answer: v * 10, suffix: 'km', width: 80 }, explain: `${v} × 1 000 000 = ${v * 1000000} cm = ${v * 10} km.` };
        }),
        // The Alpine Fault stores its movement and releases it in big earthquakes, roughly every 300 years.
        Sci.gen(rng => {
          const v = rng.pick([2.5, 3]), yrs = rng.pick([200, 300, 400]);
          return { prompt: `The two sides of the Alpine Fault move past each other about ${num(v)} cm a year, but the fault stays locked between big earthquakes. If ${yrs} years pass without one, how many metres of movement are stored up?`,
                   input: { kind: 'number', answer: v * yrs / 100, tol: 0.001, decimal: true, suffix: 'm', width: 80 },
                   explain: `${num(v)} × ${yrs} = ${num(v * yrs)} cm = ${num(v * yrs / 100)} m. Released at once, that much slip makes a major earthquake.` };
        })] },

      { name: 'Earthquakes and volcanoes', learn: 'quakes',
        items: [
          rng => C(rng, { prompt: 'At which kinds of boundary do earthquakes happen?', right: 'All of them', wrong: ['Only convergent', 'Only divergent', 'Only transform'], wide: false,
                          explain: 'Stress builds and is released wherever plates meet.' }),
          rng => C(rng, { prompt: 'Why are there active volcanoes in the North Island but not along the Alpine Fault?', right: 'The north has a convergent boundary; the south a transform one',
            wrong: ['The South Island’s crust is too cold and thick for magma to rise', 'The Alpine Fault is not a plate boundary, so nothing happens there', 'Volcanoes only form near the equator, and the north is closer'],
            explain: 'Where one plate dives under another, it melts and feeds volcanoes. Plates sliding past each other at a transform boundary make earthquakes but little magma.' }),
          rng => C(rng, { prompt: 'Hawaiʻi has volcanoes in the middle of the Pacific Plate, far from any boundary. Why?', right: 'It sits over a hotspot', wrong: ['It is on a transform boundary', 'The plate is moving apart there', 'It was built by people'], wide: false,
                          explain: 'Volcanoes also form at hotspots within plates.' }),
          rng => C(rng, { prompt: 'What causes an earthquake?', right: 'Built-up stress suddenly released', wrong: ['A volcano always erupts nearby first', 'The Moon pulling on the ground', 'Plates crashing together at speed'],
                          explain: 'Plates move slowly and steadily, but rock along a fault sticks; stress builds for years until it slips suddenly, releasing energy as waves.' })
        ] },

      { name: 'Aotearoa’s plates', learn: 'boundaries',
        items: [
          rng => C(rng, { prompt: 'Which two plates meet under New Zealand?', right: 'The Pacific and Australian Plates', wrong: ['The Eurasian and African Plates', 'The Nazca and Antarctic Plates', 'The Pacific and North American Plates'],
                          explain: 'New Zealand sits across their boundary.' }),
          rng => C(rng, { prompt: 'The Alpine Fault runs along the Southern Alps, with the two sides sliding past each other. What kind of boundary is it?', right: 'transform', options: ['convergent', 'divergent', 'transform'], wide: false,
                          explain: 'Sliding past is transform. Some squeezing together there also pushes the Alps up.' })
        ] },

      { name: 'Gradual or sudden?', learn: 'change',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these changes to Earth’s surface.', bins: ['Gradual', 'Sudden'], pick: 6,
          items: [...['the Southern Alps rising', 'a plate drifting', 'a river carving a valley', 'a glacier grinding rock'].map(text => ({ text, bin: 0 })),
                  ...['the 2016 Kaikōura earthquake', 'the 1886 Tarawera eruption', 'a landslide', 'a tsunami'].map(text => ({ text, bin: 1 }))],
          explain: 'Most change is slow and steady, punctuated by sudden events.'
        })] },

      { name: 'Places and boundaries', learn: 'boundaries',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these places by the kind of plate boundary they sit on.', bins: ['Convergent', 'Divergent', 'Transform'], pick: 6,
          items: [...['the Taupō Volcanic Zone', 'the Himalayas', 'the Andes', 'Japan’s volcanoes'].map(text => ({ text, bin: 0 })),
                  ...['the Mid-Atlantic Ridge', 'Iceland', 'the East African Rift'].map(text => ({ text, bin: 1 })),
                  ...['the Alpine Fault', 'the San Andreas Fault'].map(text => ({ text, bin: 2 }))],
          explain: 'Volcanic arcs and young fold mountains mark plates colliding; ridges and rift valleys mark plates moving apart; long straight faults with earthquakes but no volcanoes mark plates sliding past.'
        })] },

      { name: 'Spot the mistake', learn: 'quakes',
        items: [
          rng => Sci.spot(rng, {
            prompt: 'Sione explains why plates move. Which line is wrong?',
            lines: ['Earth’s lithosphere is broken into plates.', 'Earthquakes are what push the plates along.', 'Where plates meet, stress builds up over many years.', 'When it is suddenly released, the ground shakes.'],
            wrong: 1,
            explain: 'Convection currents in the mantle move the plates. Earthquakes are a result of that movement, not its cause: stress builds where plates meet and is suddenly released.'
          }),
          rng => Sci.spot(rng, {
            prompt: 'Ana describes the Alpine Fault. Which line is wrong?',
            lines: ['The Alpine Fault is where the Pacific and Australian Plates meet.', 'The two plates slide past each other there: a transform boundary.', 'Transform boundaries usually have many volcanoes.', 'Earthquakes happen along it when built-up stress is released.'],
            wrong: 2,
            explain: 'Volcanoes form where plates collide or move apart. Plates sliding past each other make earthquakes, but little magma, which is why the Alpine Fault has no volcanoes.'
          })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Evidence for drift', learn: 'history',
        items: [
          rng => C(rng, { prompt: 'Fossils of the same freshwater reptile, Mesosaurus, are found in both South America and southern Africa. Why did Wegener see this as evidence?', right: 'It could not cross oceans, so the land was joined',
            wrong: ['It shows the reptile could fly between continents', 'It shows the oceans were once fresh water', 'It shows the reptile evolved twice, in two places'], explain: 'Matching fossils and rocks across oceans support the continents having been together.' }),
          rng => C(rng, { prompt: 'Why did many scientists reject continental drift at first?', right: 'He could not explain what moved them', wrong: ['The coastlines did not fit together at all', 'He had no fossil or rock evidence', 'Continents are too heavy to move, so it was disproved'],
                          explain: 'A theory needs a mechanism. Mantle convection and sea-floor evidence later supplied it.' }),
          rng => C(rng, { prompt: 'What does the story of plate tectonics show about how science works?', right: 'Ideas can be doubted, then accepted with new evidence', wrong: ['The first idea put forward is usually right', 'Scientists never change their minds once decided', 'Ideas are accepted once enough scientists vote for them'],
                          explain: 'Discovery, contestation and consolidation of evidence led to consensus.' })
        ] },

      { challenge: 'only', name: 'The Ring of Fire', learn: 'quakes',
        items: [rng => C(rng, { prompt: 'Maps show most earthquakes and volcanoes in a ring around the Pacific Ocean. What pattern explains this?', right: 'They follow the Pacific Plate’s edges',
          wrong: ['They follow the equator, where it is hottest', 'The Pacific is the deepest ocean, so its crust is thin', 'They are spread randomly; it only looks like a ring'],
          explain: 'Plotting earthquake and volcano data reveals the plate boundaries: the Ring of Fire traces the edges of the Pacific Plate and its neighbours, mostly convergent ones.' })] },

      { challenge: 'only', name: 'Modelling a boundary', learn: 'boundaries',
        items: [
          rng => C(rng, { prompt: 'Two blocks of foam are pushed together, and their edges crumple upward. Which boundary and landform does this model?', right: 'A convergent boundary building mountains', wrong: ['A divergent boundary forming an ocean', 'A transform boundary causing earthquakes', 'A hotspot volcano in the middle of a plate'],
                          explain: 'Collision crumples and lifts the crust.' }),
          rng => C(rng, { prompt: 'What is a limitation of using two blocks of foam to model plates?', right: 'Real plates take millions of years; foam is instant', wrong: ['Real plates never touch, so they cannot crumple', 'Foam is soft, but real rock can never bend', 'The model shows plates moving far too slowly'],
                          explain: 'Models compress time and simplify the materials.' })
        ] }
    ]
  });


  // ═══ 10.8 DNA, genes and traits ═══════════════════════════════════════════
  // Knowledge: Determining organism traits (Organism diversity, Year 10, p. 29).
  // Practices: discrete and continuous variation; diagrams relating DNA,
  // genes and chromosomes; models of DNA; how understanding developed.

  Sci.topic({
    id: 's10e8', unit: 'living-body',
    title: 'DNA, Genes and Traits',
    blurb: 'How DNA, genes and proteins shape an organism, and how the environment and variation fit in.',
    hint: 'Nucleus → chromosomes → DNA → genes. A gene is a section of DNA with instructions for a protein; proteins build structures and do jobs, and so determine traits. ' +
          'Phenotype = what you can observe, from genes and environment together. Discrete traits fall into categories; continuous traits take any value in a range.',

    learn: [
      { id: 'dna', title: 'DNA',
        text: '<p><strong>DNA</strong> is a molecule shaped as a <strong>double helix</strong>. It holds the genetic information that controls an organism’s development and functioning.</p>' +
              '<p>Its two strands are joined by pairs of <strong>bases</strong>: A always pairs with T, and C with G. The order of bases is the code. A change in that order is a <strong>mutation</strong>, which can change the protein a gene makes.</p>' },
      { id: 'structure', title: 'From cell to gene',
        text: '<p>In the nucleus, DNA is organised into <strong>chromosomes</strong>. A <strong>gene</strong> is a section of DNA with the instructions for making a protein, or part of one (for example, insulin).</p>' +
              '<p style="text-align:center"><strong>cell → nucleus → chromosome → DNA → gene</strong></p>' },
      { id: 'proteins', title: 'Proteins',
        text: '<p>Proteins are large molecules made by cells. They build body structures and do jobs: carrying substances, speeding up reactions (<strong>enzymes</strong>), signalling (<strong>hormones</strong>), fighting disease (<strong>antibodies</strong>).</p>' +
              '<p>Proteins determine traits: keratin makes hair, nails and feathers. When a gene is active its protein is made; when inactive, it is not.</p>' },
      { id: 'phenotype', title: 'Genes and environment',
        text: '<p>An organism’s <strong>phenotype</strong>, its observable characteristics, comes from its genome interacting with its environment.</p>' +
              '<ul><li>Human height depends on genes and nutrition.</li><li>A tuatara’s sex is decided by the temperature of its nest.</li></ul><p>Some traits depend on one gene; most depend on many.</p>' },
      { id: 'variation', title: 'Variation',
        text: '<p><strong>Variation</strong> is the differences in a trait among individuals. <strong>Discrete</strong> traits fall into categories (blood group, flower colour). <strong>Continuous</strong> traits can take any value in a range (height, mass).</p>' },
      { id: 'history', title: 'Discovering the double helix',
        text: '<p>Rosalind Franklin’s X-ray images showed that DNA is a helix. Her colleague Maurice Wilkins, who also studied DNA with X-rays, showed one of her images to James Watson and Francis Crick, who used it to build their double-helix model in 1953.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: from gene to trait',
        steps: ['A gene in a bird’s skin cells holds the instructions for keratin.', 'When the gene is active, keratin is made and built into feathers.'],
        result: 'Gene → protein → trait'
      },
      {
        title: 'Example 2: discrete or continuous',
        steps: ['Blood group: A, B, AB or O, nothing in between.', 'Height: any value in a range, such as 158.3 cm.'],
        result: 'Blood group is discrete; height is continuous'
      }
    ],

    slots: [
      { name: 'Largest to smallest', learn: 'structure',
        items: [rng => Sci.order(rng, 'Put these in order from the largest to the smallest.', ['cell', 'nucleus', 'chromosome', 'gene'],
          'A cell contains a nucleus, which contains chromosomes made of DNA; a gene is one section of that DNA.', { learn: 'structure' })] },

      { name: 'Key words', learn: 'structure',
        items: [
          ['A molecule shaped as a double helix, carrying genetic information', ['DNA', 'deoxyribonucleic acid'], ['gene', 'chromosome'], 'dna',
           'DNA is the molecule itself. Genes are sections of it, and chromosomes are long DNA molecules coiled up.'],
          ['A section of DNA with instructions for making a protein', ['gene', 'genes', 'a gene'], ['chromosome', 'genome'], 'structure',
           'A gene is one section of DNA; a chromosome carries many genes, and the genome is all of them.'],
          ['A structure in the nucleus that DNA is organised into', ['chromosome', 'chromosomes'], ['gene', 'nucleus'], 'structure',
           'Each chromosome is one long DNA molecule, tightly coiled, carrying many genes.'],
          ['The observable characteristics of an organism, from genes and environment together', ['phenotype'], ['genotype', 'genome'], 'phenotype',
           'Phenotype is what you can see or measure. Genotype is the set of genes behind it.'],
          ['The differences in a trait among individuals', ['variation'], ['mutation'], 'variation',
           'Variation is the differences between individuals, such as the range of heights in a class.'],
          ['A protein that speeds up a chemical reaction in a cell', ['enzyme', 'enzymes', 'an enzyme'], ['hormone'], 'proteins',
           'Enzymes are proteins that speed up reactions such as digestion. Hormones such as insulin can be proteins too, but they carry signals.'],
          ['A change in the order of bases in DNA', ['mutation', 'mutations', 'a mutation'], ['variation'], 'dna',
           'A mutation changes the DNA code, which can change the protein a gene makes, and so a trait.']
        ].map(([def, answer, near, card, why]) => rng => Sci.recall(rng, { prompt: `${def}. What is this called?`, answer, near, learn: card, explain: why })) },

      { name: 'What proteins do', learn: 'proteins',
        items: [
          rng => C(rng, { prompt: 'Which of these is a protein that speeds up chemical reactions in cells?', right: 'an enzyme', wrong: ['a chromosome', 'glucose', 'a gene'], wide: false,
                          explain: 'Enzymes are proteins that speed up reactions such as digestion. Glucose is a sugar, and genes and chromosomes carry instructions rather than doing the work.' }),
          rng => C(rng, { prompt: 'Insulin controls blood sugar. What is it, and where do its instructions come from?', right: 'A protein, coded for by a gene', wrong: ['A sugar, absorbed from the food you eat', 'A gene, found on one chromosome', 'A vitamin, taken in with food'],
                          explain: 'Insulin is a protein hormone. A gene carries the instructions, and cells in the pancreas use them to make it.' }),
          rng => C(rng, { prompt: 'Hair, nails and feathers are all mostly made of which protein?', right: 'keratin', wrong: ['insulin', 'cellulose', 'starch'], wide: false,
                          explain: 'Keratin is a tough structural protein. Cellulose and starch are carbohydrates made by plants, and insulin is a hormone.' }),
          rng => C(rng, { prompt: 'How do genes affect traits?', right: 'Genes code for proteins, which shape traits', wrong: ['Genes are the traits, such as eye colour, themselves', 'Genes change each day to suit the body’s needs', 'Genes only matter before birth, then stop'],
                          explain: 'Gene → protein → trait: a gene is an instruction, and the protein it codes for builds a structure or does a job that we see as a trait.' }),
          rng => C(rng, { prompt: 'A mutation stops the gene for a skin-pigment enzyme from working. What would you predict?', learn: 'dna',
            right: 'Little pigment, so pale skin and hair', wrong: ['Darker skin, to make up for the loss', 'No change, since genes do not affect colour', 'Only the person’s children are affected'],
            explain: 'The gene codes for an enzyme that makes the pigment. If the enzyme does not work, little pigment is made: this is what happens in albinism.' })
        ] },

      { name: 'Discrete or continuous?', learn: 'variation',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these traits.', bins: ['Discrete (categories)', 'Continuous (a range)'], pick: 6,
          items: [...['blood group', 'flower colour in peas', 'whether earlobes are attached', 'round or wrinkled peas'].map(text => ({ text, bin: 0 })),
                  ...['height', 'mass', 'hand span', 'length of a kiwi’s beak'].map(text => ({ text, bin: 1 }))],
          explain: 'Discrete traits have a few distinct options; continuous traits can take any value in a range.'
        })] },

      { name: 'Genes or environment?', learn: 'phenotype',
        items: [
          rng => C(rng, { prompt: 'Two identical twins are raised apart; one is much better fed and grows taller. What does this show?', right: 'Diet affects height as well as genes',
            wrong: ['Height is decided only by genes', 'Identical twins have different genes', 'Better food changed the twin’s DNA'], explain: 'Same genes, different environment, different phenotype. Food changes how the body grows, not the DNA.' }),
          rng => C(rng, { prompt: 'What decides whether a tuatara hatchling is male or female?', right: 'The temperature of the nest', wrong: ['Only its genes', 'The mother’s size', 'The time of year it hatches'], wide: false,
                          explain: 'In tuatara, nest temperature determines sex, an environmental influence on a trait.' }),
          rng => C(rng, { prompt: 'What is a phenotype?', right: 'The traits you can observe', wrong: ['The set of genes an organism has', 'A single gene that controls a trait', 'A protein that controls a trait'],
                          explain: 'Phenotype is what you can see or measure, such as height or flower colour, and it comes from genes and environment together. The set of genes is the genotype.' })
        ] },

      { name: 'One gene or many?', learn: 'phenotype',
        items: [
          rng => C(rng, { prompt: 'Why does human height vary smoothly across a huge range, rather than falling into a few groups?', right: 'Many genes, plus the environment, affect it', wrong: ['One gene controls it, with many versions', 'It depends only on how much food you eat', 'Each parent’s height blends evenly in the child'],
                          explain: 'Many genes each adding a little give continuous variation.' }),
          rng => C(rng, { prompt: 'A gene is present in a cell, but its protein is not being made. Why might that be?', right: 'The gene is inactive in that cell', wrong: ['The gene has been destroyed', 'Proteins are not made from genes', 'The cell has no DNA'],
                          explain: 'When a gene is active its protein is made; when inactive, it is not.' })
        ] },

      { name: 'The double helix', learn: 'history',
        items: [
          rng => C(rng, { prompt: 'Whose X-ray images of DNA were key evidence for its double-helix shape?', right: 'Rosalind Franklin', wrong: ['Gregor Mendel', 'Charles Darwin', 'Marie Curie'], wide: false,
            explain: 'Franklin’s X-ray images showed DNA is a helix. Her colleague Maurice Wilkins showed one to Watson and Crick, who used it to build their model. Mendel studied inheritance in peas, Darwin evolution, and Curie radioactivity.' }),
          rng => C(rng, { prompt: 'In DNA, the base A always pairs with which base?', right: 'T', options: ['A', 'C', 'G', 'T'], wide: false, learn: 'dna',
            explain: 'A pairs with T, and C pairs with G. Each pair is one rung of the twisted ladder.' }),
          Sci.gen(rng => {
            const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
            const s = Array.from({ length: 6 }, () => rng.pick(['A', 'T', 'C', 'G']));
            const comp = s.map(b => PAIR[b]).join(' ');
            // The same strand, and the two wrong pairings: every base differs between them, so all three are distinct.
            const wrong = [s.join(' '), s.map(b => ({ A: 'G', G: 'A', C: 'T', T: 'C' })[b]).join(' '), s.map(b => ({ A: 'C', C: 'A', G: 'T', T: 'G' })[b]).join(' ')];
            return C(rng, { prompt: `One strand of DNA reads <strong>${s.join(' ')}</strong>. What does the matching strand read, base by base?`, right: comp, wrong, wide: false, learn: 'dna',
              explain: `Each base pairs with its partner, A with T and C with G: ${s.join(' ')} pairs with ${comp}.` });
          })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Analysing variation', learn: 'variation',
        items: [Sci.gen(rng => {
          const cont = rng.chance();
          return C(rng, { prompt: cont ? 'A class records everyone’s hand span to the nearest millimetre. Which graph suits the data best?' : 'A class records everyone’s blood group. Which graph suits the data best?',
            right: cont ? 'A histogram of grouped ranges' : 'A bar chart, one bar per group',
            wrong: [cont ? 'A bar chart, one bar per person' : 'A histogram of grouped ranges', 'A line graph against time', 'A pie chart of every single value'],
            explain: cont ? 'Hand span is continuous: it can take any value, so it is grouped into ranges with touching bars.' : 'Blood group is discrete: A, B, AB or O, so each category gets its own separate bar.' });
        })] },

      { challenge: 'only', name: 'Models of DNA', learn: 'dna',
        items: [
          rng => C(rng, { prompt: 'A twisted-ladder model shows DNA’s double helix. What is one limitation?', right: 'Real DNA is far smaller and tightly packed', wrong: ['DNA is really a straight ladder, not a helix', 'Real DNA has only one strand, not two', 'The model’s colours match the real bases'],
                          explain: 'Every model simplifies: real DNA is billions of times smaller and coiled tightly into chromosomes. The helix and the two strands are what the model gets right.' }),
          rng => C(rng, { prompt: 'Why is a diagram of nested shapes (cell, nucleus, chromosome, gene) useful?', right: 'It shows how each structure sits inside the next', wrong: ['It shows the real sizes of each structure', 'It shows how proteins are made from genes', 'It shows the double helix in close detail'],
                          explain: 'Different models show different relationships.' })
        ] },

      { challenge: 'only', name: 'How science built the picture', learn: 'history',
        items: [rng => C(rng, { prompt: 'The double helix model combined Franklin’s X-ray images, Wilkins’s work and Watson and Crick’s model-building. What does this show?', right: 'Discoveries build on others’ evidence',
          wrong: ['One person usually discovers everything alone', 'Models are not useful in real science', 'X-ray images are not real evidence'], explain: 'Understanding of DNA developed through exploration, discovery and building on others’ evidence.' })] },

      { challenge: 'only', name: 'Same genes, different cells', learn: 'proteins',
        items: [rng => C(rng, { prompt: 'Nearly every cell in your body has the same genes, yet a muscle cell and a skin cell are very different. How?', right: 'Different genes are switched on in each',
          wrong: ['Each cell type has different DNA in it', 'Skin cells have no nucleus, so no genes', 'Muscle cells have extra genes for strength'], explain: 'Which genes are switched on decides which proteins a cell makes.' })] }
    ]
  });


  // ═══ 10.9 Nerves and thermoregulation ═════════════════════════════════════
  // Knowledge: Nervous control; Thermoregulation (Life processes, Year 10, p. 30).
  // Practices: safe experiments on reaction time or thermoregulation;
  // reliability of data from people; the feedback loop.

  Sci.topic({
    id: 's10e9', unit: 'living-body',
    title: 'Nerves and Thermoregulation',
    blurb: 'How the brain, spinal cord and nerves detect and respond, and how the body keeps its temperature steady.',
    hint: 'Stimulus → receptor → sensory neuron → brain or spinal cord → motor neuron → effector → response. Cerebrum: thought and voluntary actions; cerebellum: movement and balance; ' +
          'brainstem: automatic functions. Too hot: sweating and vasodilation. Too cold: shivering and vasoconstriction. Keeping it steady is homeostasis.',

    learn: [
      { id: 'cns', title: 'The nervous system',
        text: '<ul><li><strong>Central nervous system</strong>: brain and spinal cord.</li><li><strong>Peripheral nervous system</strong>: nerves outside them.</li></ul>' +
              '<p>The brain has billions of connected neurons that receive, process and send information.</p>' },
      { id: 'brain', title: 'Parts of the brain',
        text: Sci.table(['Region', 'Role'], [['cerebrum', 'conscious thought and voluntary actions'], ['cerebellum', 'coordinating movement and balance'], ['brainstem', 'automatic functions: breathing, heart rate']]) },
      { id: 'pathway', title: 'Stimulus to response', wide: true,
        text: '<p style="text-align:center"><strong>stimulus → receptor → sensory neuron → brain or spinal cord → motor neuron → effector → response</strong></p>' +
              '<p><strong>Receptors</strong> (eyes, skin) detect changes. <strong>Effectors</strong> (muscles, glands) respond. Some actions are voluntary; others, like heartbeat and reflexes, are automatic.</p>' },
      { id: 'thermo', title: 'Thermoregulation', diagram: { w: 300, h: 190 },
        draw(d) { SciDia.cycle(d, ['temperature changes', 'receptors detect it', 'brain coordinates', 'effectors respond', 'temperature returns to normal'], { size: 10 }); },
        text: '<p>Temperature receptors in the skin and brain detect changes; the brain coordinates a response through the nervous system. This keeps body temperature in a narrow range: an example of <strong>homeostasis</strong>.</p>' },
      { id: 'hotcold', title: 'Too hot, too cold',
        text: Sci.table(['', 'Response', 'Effect'], [['Too hot', 'sweating; vasodilation (skin blood vessels widen)', 'more thermal energy lost'],
                ['Too cold', 'shivering; vasoconstriction (skin blood vessels narrow)', 'less energy lost, and more generated']]) },
      { id: 'testing', title: 'Testing on people',
        text: '<p>A ruler-drop test measures reaction time: the further the ruler falls before it is caught, the slower the reaction. Results from people vary with tiredness, practice and distraction, so repeat, use several people, and keep conditions the same. Experiments must be safe and ethical: people agree to take part and can stop.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: touching a hot pan',
        steps: ['Stimulus: heat. Receptors in the skin detect it.', 'Sensory neurons carry the signal to the spinal cord, which sends one straight back along motor neurons.', 'Effector: arm muscles pull the hand away, before you even feel the pain.'],
        result: 'A reflex: fast and automatic'
      },
      {
        title: 'Example 2: after a run',
        steps: ['Body temperature rises; receptors detect it; the brain responds.', 'Sweat glands release sweat, which evaporates and carries thermal energy away.', 'Skin blood vessels widen, so the skin flushes and loses more heat.'],
        result: 'Temperature is brought back down'
      }
    ],

    slots: [
      { name: 'Stimulus to response', learn: 'pathway',
        items: [rng => Sci.order(rng, 'Put the steps in order, from the stimulus to the response.', ['receptor', 'sensory neuron', 'brain or spinal cord', 'motor neuron', 'effector'],
          'Receptor detects; sensory neuron carries it in; brain or spinal cord processes; motor neuron carries it out; effector responds.', { learn: 'pathway' })] },

      { name: 'Parts of the brain', learn: 'brain',
        items: [
          ['Keeping your heart beating while you sleep', 'brainstem'], ['Solving a maths problem', 'cerebrum'], ['Keeping your balance on a skateboard', 'cerebellum'],
          ['Breathing without thinking about it', 'brainstem'], ['Deciding to raise your hand', 'cerebrum'], ['Coordinating a smooth throw', 'cerebellum']
        ].map(([s, r]) => rng => Sci.recall(rng, { prompt: `${s}: which part of the brain mainly controls this?`, answer: r === 'brainstem' ? ['brainstem', 'brain stem'] : r,
          near: ['cerebrum', 'cerebellum', 'brainstem'].filter(x => x !== r), placeholder: 'type the part',
          explain: { cerebrum: 'The cerebrum, the large wrinkled top of the brain, handles conscious thought and voluntary actions.', cerebellum: 'The cerebellum, “little brain” at the back, coordinates movement and balance.',
                     brainstem: 'The brainstem, joining the brain to the spinal cord, runs automatic functions such as breathing and heartbeat.' }[r] })) },

      { name: 'Central or peripheral?', learn: 'cns',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these into the two parts of the nervous system.', bins: ['Central nervous system', 'Peripheral nervous system'], pick: 5,
          items: [...['the brain', 'the spinal cord'].map(text => ({ text, bin: 0 })), ...['nerves in the arm', 'nerves in the fingertips', 'nerves to the leg muscles', 'nerves from the skin of the face'].map(text => ({ text, bin: 1 }))],
          explain: 'The central nervous system is the brain and spinal cord; all other nerves are peripheral.'
        })] },

      { name: 'Receptors and effectors', learn: 'pathway',
        items: [
          rng => C(rng, { prompt: 'Which of these is a receptor?', right: 'the eye', wrong: ['a leg muscle', 'a sweat gland', 'the spinal cord'], wide: false, explain: 'Receptors detect stimuli; eyes detect light.' }),
          rng => C(rng, { prompt: 'Which of these is an effector?', right: 'a muscle', wrong: ['the ear', 'skin temperature receptors', 'a sensory neuron'], wide: false, explain: 'Effectors, muscles or glands, produce the response.' }),
          rng => C(rng, { prompt: 'What does a motor neuron do?', right: 'Carries signals out to a muscle or gland', wrong: ['Carries signals from a receptor to the brain', 'Detects a stimulus such as heat or light', 'Decides how the body should respond'],
                          explain: 'Sensory neurons carry signals in to the brain or spinal cord, which decides the response; motor neurons carry it out to the effector.' })
        ] },

      { name: 'Voluntary or automatic?', learn: 'pathway',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these responses.', bins: ['Voluntary', 'Automatic'], pick: 6,
          items: [...['kicking a ball', 'writing your name', 'choosing to stand up', 'waving to a friend'].map(text => ({ text, bin: 0 })),
                  ...['your heartbeat', 'blinking when something flies at your eye', 'pulling your hand from a hot pan', 'your pupils narrowing in bright light'].map(text => ({ text, bin: 1 }))],
          explain: 'Voluntary actions are chosen; automatic responses, including reflexes, happen without thinking.'
        })] },

      // A sort replaces four two-option items: every response has to be placed, so guessing pays less.
      { name: 'Too hot or too cold?', learn: 'hotcold',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these responses by what they do to body temperature.', bins: ['Help cool the body', 'Help warm the body'], pick: 6,
          items: [...['sweating', 'vasodilation: skin blood vessels widen', 'moving into the shade', 'taking off a jacket'].map(text => ({ text, bin: 0 })),
                  ...['shivering', 'vasoconstriction: skin blood vessels narrow', 'curling up tightly', 'putting on a jumper'].map(text => ({ text, bin: 1 }))],
          explain: 'Cooling: sweat evaporates and carries thermal energy away, and widened skin vessels bring warm blood to the surface, where it loses heat. Warming: shivering muscles generate heat, and narrowed vessels keep warm blood deep. Behaviour helps too: shade and fewer clothes cool you; curling up and a jumper cut heat loss.'
        })] },

      { name: 'Homeostasis', learn: 'thermo',
        items: [
          rng => C(rng, { prompt: 'What is homeostasis?', right: 'Keeping conditions inside the body stable', wrong: ['Growing and repairing the body’s cells', 'Fighting off infection by microbes', 'Keeping body temperature as high as possible'], wide: false,
                          explain: 'Homeostasis keeps conditions such as temperature and water level in a narrow range, neither too high nor too low. Thermoregulation is one example.' }),
          rng => C(rng, { prompt: 'Where are the temperature receptors that detect changes in body temperature?', right: 'In the skin and the brain', wrong: ['Only in the stomach', 'Only in the muscles', 'In the hair'], explain: 'They feed information to the brain, which coordinates the response.' }),
          rng => C(rng, { prompt: 'Why is it called a feedback loop?', right: 'The result is detected and the response adjusts', wrong: ['The response runs once, then switches off for good', 'Food energy is fed back round to the cells', 'The skin sends signals back without the brain'],
                          explain: 'The response changes the temperature, receptors detect the new temperature, and the brain adjusts the response: detect, respond, detect again.' }),
          rng => C(rng, { prompt: 'Aroha sits in a cold room for 30 minutes.' + Sci.table(['Time (min)', '0', '15', '30'], [['Finger skin (°C)', '33', '29', '26'], ['Core (°C)', '37.0', '36.9', '36.9']]) + 'What best explains the data?', learn: 'hotcold',
            right: 'Skin vessels narrow, keeping warm blood deep', wrong: ['Her whole body is cooling at the same rate', 'Sweating is cooling her fingers', 'Her fingers are shivering and losing heat'],
            explain: 'The core barely changes while the fingers cool: vasoconstriction narrows skin blood vessels, so less warm blood reaches the skin and less heat is lost. The core is protected.' })
        ] },

      { name: 'Name the term', learn: 'pathway',
        items: [
          rng => Sci.recall(rng, { prompt: 'What is the name for keeping conditions inside the body stable, such as its temperature?', answer: ['homeostasis'], learn: 'thermo',
            explain: 'Homeo- means same, -stasis means standing still: homeostasis keeps conditions steady. Thermoregulation is one example.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for a cell or organ that detects a stimulus, such as the eye or a temperature sensor in the skin?', answer: ['receptor', 'receptors', 'a receptor'], also: ['sense organ', 'sensor'], near: ['effector'],
            explain: 'A receptor receives the stimulus. The effector, a muscle or gland, carries out the response.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for a muscle or gland that carries out a response?', answer: ['effector', 'effectors', 'an effector'], near: ['receptor', 'affector'],
            explain: 'An effector brings about the effect. Receptors detect; effectors respond.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for a fast, automatic response that happens without conscious thought, such as pulling your hand off a hot pan?', answer: ['reflex', 'reflexes', 'a reflex', 'reflex action'],
            explain: 'A reflex often goes only through the spinal cord, which makes it fast enough to protect you before you feel the pain.' }),
          rng => Sci.recall(rng, { prompt: 'When you are too hot, the blood vessels in your skin widen. What is this called?', answer: ['vasodilation', 'vasodilatation'], near: ['vasoconstriction'], learn: 'hotcold',
            explain: 'Vaso- means vessel; dilation means widening. More warm blood flows near the skin, so more thermal energy is lost.' }),
          rng => Sci.recall(rng, { prompt: 'When you are too cold, the blood vessels in your skin narrow. What is this called?', answer: ['vasoconstriction'], near: ['vasodilation'], learn: 'hotcold',
            explain: 'Vaso- means vessel; constriction means narrowing. Warm blood stays deep in the body, so less thermal energy is lost through the skin.' }),
          rng => Sci.recall(rng, { prompt: 'Which kind of neuron carries signals from a receptor to the brain or spinal cord?', answer: ['sensory neuron', 'sensory', 'sensory neurone', 'sensory nerve'], near: ['motor neuron', 'motor'],
            explain: 'Sensory neurons carry signals in from the senses; motor neurons carry signals out to effectors.' })
        ] },

      { name: 'Spot the mistake', learn: 'pathway',
        items: [
          rng => Sci.spot(rng, {
            prompt: 'Liam explains why his hand jumps off a hot pan. Which line is wrong?',
            lines: ['Stimulus: the heat of the pan.', 'Receptors in the skin detect the heat.', 'Motor neurons carry the signal to the spinal cord.', 'Sensory neurons carry a signal out to the arm muscles.', 'The muscles contract and pull the hand away.'],
            wrong: 2,
            explain: 'The two kinds of neuron are swapped. Sensory neurons carry signals in from receptors; motor neurons carry them out to effectors.'
          }),
          rng => Sci.spot(rng, {
            prompt: 'Mia explains why she pulls her foot off a sharp pin. Which line is wrong?',
            lines: ['Pain receptors in the foot detect the pin.', 'Sensory neurons carry the signal to the spinal cord.', 'The signal must reach the brain before the leg can move.', 'Motor neurons carry a signal to the leg muscles.', 'The muscles contract and lift the foot.'],
            wrong: 2,
            explain: 'In a reflex like this, the spinal cord sends the signal straight back out; the brain finds out about the pain afterwards. That shorter path is what makes reflexes fast.'
          })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Why reflexes are fast', learn: 'pathway',
        items: [rng => C(rng, { prompt: 'In a reflex, the signal often goes only to the spinal cord and straight back out. Why is this useful?', right: 'It is faster, so less harm is done',
          wrong: ['It saves the brain’s energy for thinking', 'The brain cannot feel pain, so is skipped', 'Reflexes do not need any neurons at all'], explain: 'A shorter path means a quicker response, pulling you away from danger before the brain has time to think.' })] },

      { challenge: 'only', name: 'Reaction-time data', learn: 'testing',
        items: [Sci.gen(rng => {
          const vals = Array.from({ length: 5 }, () => rng.int(14, 22));
          vals[rng.int(0, 4)] = rng.int(35, 42);
          const clean = vals.filter(v => v < 30);
          const mean = +(clean.reduce((s, v) => s + v, 0) / clean.length).toFixed(1);
          return { prompt: `Ruler-drop distances (cm) for one person: ${vals.join(', ')}. One result was a mistake (they were distracted). Leave it out and find the mean.`,
                   input: { kind: 'number', answer: mean, tol: 0.06, decimal: true, suffix: 'cm', width: 70 },
                   explain: `The outlier is ${vals.find(v => v >= 30)}. The mean of the rest: ` + m(`\\dfrac{${clean.join(' + ')}}{${clean.length}} = \\dfrac{${clean.reduce((s, v) => s + v, 0)}}{${clean.length}} = ${mean}`) + ' cm.' };
        })] },

      { challenge: 'only', name: 'Reliable data from people', learn: 'testing',
        items: [
          rng => C(rng, { prompt: 'Reaction times get faster over ten tries. Why might that make results unreliable?', right: 'People improve with practice',
            wrong: ['The ruler gets easier to see each time', 'Early tries are always mistakes to ignore', 'Faster results are always more reliable'], explain: 'Practice, not the thing being tested, changes the later results, so they cannot be compared fairly with the first. Give practice tries first, or compare people at the same stage.' }),
          rng => C(rng, { prompt: 'Which would make a study of exercise and skin temperature more reliable?', right: 'Many people, same exercise, same thermometer', wrong: ['One fit person, tested very carefully once', 'Each person picks the exercise they like', 'A new thermometer for each person tested'],
                          explain: 'More participants and controlled conditions reduce the effect of individual differences.' }),
          rng => C(rng, { prompt: 'What makes an experiment on people ethical?', right: 'It is safe, and people agree and can stop', wrong: ['It is quick, so nobody gets bored', 'People are not told what is being tested', 'People must finish once they have started'],
                          explain: 'Safety and informed consent come first.' })
        ] },

      { challenge: 'only', name: 'Explaining thermoregulation', learn: 'hotcold',
        items: [
          rng => C(rng, { prompt: 'Why do you look pale when very cold?', right: 'Less blood flows near the skin', wrong: ['Cold blood is paler than warm blood', 'Skin loses its colour cells in the cold', 'Shivering squeezes blood out of the skin'],
                          explain: 'Vasoconstriction narrows skin blood vessels, keeping warm blood deeper in the body. Less blood near the surface means less colour, and less heat lost.' }),
          rng => C(rng, { prompt: 'Why is sweating less effective at cooling you on a very humid day?', right: 'Sweat evaporates more slowly in moist air', wrong: ['You stop sweating when the air is humid', 'Humid air is too warm for sweat to work', 'The sweat soaks back into your skin'],
                          explain: 'Cooling comes from evaporation, which humid air slows down.' })
        ] }
    ]
  });


  // ═══ 10.10 Ecosystems and water ═══════════════════════════════════════════
  // Knowledge: Ecosystems and water (Ecosystems, Year 10, p. 31).
  // Practices: water availability and habitats; data on water movement;
  // human impacts; kaitiakitanga.

  Sci.topic({
    id: 's10e10', unit: 'earth-systems',
    title: 'Ecosystems and Water',
    blurb: 'How water and nutrients cycle through living things and soil, and how people harm or restore ecosystems.',
    hint: 'Ecosystems depend on water and nutrients cycling between organisms and their surroundings. Plants take in water through roots and lose it by transpiration. ' +
          'Decomposers recycle nutrients. Forests, wetlands and soils slow runoff and reduce erosion. Drought, drainage and pollution reduce stability and biodiversity.',

    learn: [
      { id: 'cycles', title: 'Materials cycle',
        text: '<p>Ecosystems depend on water and nutrients moving continuously between organisms and the physical environment. The availability of fresh water shapes where organisms live, how they behave and whether they survive.</p>' },
      { id: 'plants', title: 'Water in plants',
        text: '<p>Plants take in water through their roots and use it for photosynthesis, growth and transporting materials. <strong>Transpiration</strong> releases water vapour from leaves, affecting local humidity and weather.</p>' +
              '<p><strong>Soil</strong> stores water and dissolved nutrients, supporting plant growth.</p>' },
      { id: 'decomposers', title: 'Decomposers',
        text: '<p>Micro-organisms in soil and water break down dead organisms and waste. <strong>Decomposition</strong> returns nutrients to the environment for plants to reuse.</p>' },
      { id: 'regulate', title: 'Forests, wetlands and soil',
        text: '<p>They regulate water: slowing runoff, letting more water soak in (infiltration), and reducing erosion. Wetlands, forests and grasslands each have different patterns of water, and so different organisms.</p>' },
      { id: 'harm', title: 'Disruption',
        text: '<p>Drought, drainage and pollution disrupt water and can reduce an ecosystem’s stability and biodiversity. Aotearoa has drained about 90% of its original wetlands.</p>' },
      { id: 'restore', title: 'Restoration and kaitiakitanga',
        text: '<p>People can help ecosystems regenerate through conservation, restoration and long-term management, guided by <strong>kaitiakitanga</strong>, guardianship of the environment. Predator-free sanctuaries, wetland replanting and marine reserves are examples.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: a kina barren',
        steps: ['Snapper and crayfish eat kina. Heavy fishing removes many of them.', 'Kina numbers explode and graze the kelp forest down to bare rock.', 'In marine reserves, predators recover, kina fall, and kelp grows back.'],
        result: 'Removing one part of an ecosystem can change all of it'
      },
      {
        title: 'Example 2: a cleared hillside',
        steps: ['Forest is cleared from a steep hillside.', 'Rain runs off faster instead of soaking in; soil washes into the stream.'],
        result: 'More runoff, erosion and muddy water downstream'
      }
    ],

    slots: [
      { name: 'Water in plants', learn: 'plants',
        items: [
          rng => C(rng, { prompt: 'How do most plants take in water?', right: 'Through their roots', wrong: ['Through their leaves only', 'Through their flowers', 'From the air at night'], wide: false, explain: 'Roots absorb water from the soil.' }),
          rng => C(rng, { prompt: 'What do plants use water for?', right: 'Photosynthesis and carrying materials', wrong: ['Only for cooling the leaves on hot days', 'Food: water is what plants eat to grow', 'Nothing: they store it in their roots'],
                          explain: 'Water is a reactant in photosynthesis and carries dissolved substances through the plant. Plants make their own food (glucose); water is not food.' }),
          rng => C(rng, { prompt: 'How does a large forest affect local humidity?', right: 'It raises it, by transpiration', wrong: ['It lowers it, by soaking up vapour', 'It has no effect on the air at all', 'It raises it, by making rain fall'],
                          explain: 'Water taken up by the roots leaves the leaves as vapour (transpiration), adding to the water vapour in the air.' })
        ] },

      { name: 'Decomposers', learn: 'decomposers',
        items: [
          rng => C(rng, { prompt: 'What do decomposers such as bacteria and fungi do?', right: 'Break down dead matter, freeing nutrients', wrong: ['Make glucose for the soil by photosynthesis', 'Feed on living plants and weaken them', 'Kill living things so new ones can grow'],
                          explain: 'Decomposers feed on dead organisms and waste, releasing the nutrients in them back into the soil for plants to reuse.' }),
          rng => C(rng, { prompt: 'What would happen in a forest with no decomposers?', right: 'Dead matter would pile up; soil would lack nutrients', wrong: ['Plants would grow faster, with nothing rotting them', 'Nothing would change; dead things just vanish', 'Animals would eat all the dead matter instead'],
                          explain: 'Without decomposition, nutrients stay locked in dead matter, and new plants run short of them.' })
        ] },

      { name: 'Soil and water', learn: 'regulate',
        items: [
          rng => C(rng, { prompt: 'Why does a forested catchment flood less than a cleared one after the same storm?', right: 'Trees and soil let more water soak in', wrong: ['Trees make less rain fall on the catchment', 'Cleared land soaks up water faster', 'Tree roots drink all the rain at once'],
                          explain: 'Leaves and litter slow the rain, and roots keep the soil open, so more water soaks in (infiltration) and less runs straight off into the river.' }),
          rng => C(rng, { prompt: 'How do wetlands protect rivers downstream?', right: 'They soak up and slowly release water', wrong: ['They speed floodwater on to the sea faster', 'They add salt that settles the mud out', 'They have no effect on the river'],
                          explain: 'Like a sponge, a wetland stores floodwater and lets it out slowly, and its plants trap sediment before it reaches the river.' }),
          rng => C(rng, { prompt: 'What does soil store that plants need?', right: 'Water and dissolved nutrients', wrong: ['Sunlight', 'Oxygen made by plants', 'Glucose'], wide: false,
                          explain: 'Soil holds water in the spaces between its particles, with dissolved nutrients that roots take up. Plants make their own glucose and get light from the Sun.' }),
          Sci.gen(rng => {
            const R = rng.pick([20, 40, 50, 80]), f = rng.pick([10, 20, 30]), c = rng.pick([50, 60, 70]);
            const right = (c - f) * R / 100;
            const wrong = [c - f, c * R / 100, f * R / 100, (c + f) * R / 100].filter((w, i, l) => w !== right && l.indexOf(w) === i).slice(0, 3);
            return C(rng, { prompt: `${R} mm of rain falls on two catchments. ${f}% runs off the forested one and ${c}% off the cleared one. How many more millimetres run off the cleared catchment?`, learn: 'regulate',
              right: `${right} mm`, wrong: wrong.map(w => `${w} mm`), wide: false,
              explain: `The difference is ${c} − ${f} = ${c - f} percentage points, and ${c - f}% of ${R} mm is ${right} mm. That extra water reaches the stream quickly, raising flood risk.` });
          })
        ] },

      { name: 'Water and where organisms live', learn: 'cycles',
        items: [rng => Sci.sort(rng, {
          prompt: 'Sort these by the habitat they suit best.', bins: ['Wet (wetland)', 'Dry (open grassland)'], pick: 6,
          items: [...['raupō (bulrush)', 'tuna (eels)', 'mātātā (fernbird)', 'kōura (freshwater crayfish)'].map(text => ({ text, bin: 0 })),
                  ...['silver tussock', 'matagouri', 'grasshoppers', 'common skinks'].map(text => ({ text, bin: 1 }))],
          explain: 'Raupō roots in waterlogged mud, tuna and kōura live in the water, and mātātā nest in dense wetland plants. Tussock and matagouri cope with dry, open ground, where grasshoppers and skinks bask in the sun. Water availability is one of the strongest influences on which organisms live where.'
        })] },

      { name: 'Disruption', learn: 'harm',
        items: [
          rng => C(rng, { prompt: 'A wetland is drained for farmland. What is the likely effect on biodiversity?', right: 'It falls as wetland species lose habitat', wrong: ['It rises, as farm animals and crops move in', 'It stays the same, as species just move away', 'It rises once the mosquitoes are gone'],
                          explain: 'Drainage removes the water those organisms depend on, and a few farm species replace many wild ones. Most have nowhere nearby to go.' }),
          rng => C(rng, { prompt: 'Fertiliser runs off farms into a lake, and algae bloom. Why is this harmful?', right: 'Dead algae rot, and the rotting uses up oxygen', wrong: ['Algae are poisonous to every plant in the lake', 'Fertiliser makes the water too salty for fish', 'The algae eat the food the fish need'],
                          explain: 'Fertiliser feeds an algal bloom. When the algae die, decomposers break them down and use up the dissolved oxygen, so fish and invertebrates suffocate.' }),
          rng => C(rng, { prompt: 'How might a long drought affect a stream ecosystem?', right: 'Warm, low-oxygen pools; fewer survive', wrong: ['More fish, crowded into less water', 'No effect: stream animals wait it out', 'Faster flow that washes animals away'],
                          explain: 'Shrinking pools warm up, and warm water holds less oxygen, so sensitive animals die first and biodiversity falls.' })
        ] },

      { name: 'Restoration', learn: 'restore',
        items: [
          rng => C(rng, { prompt: 'Which action supports ecosystem regeneration?', right: 'Fencing and planting stream banks', wrong: ['Straightening the stream so it drains faster', 'Clearing bank plants so the water gets more sun', 'Letting stock graze the banks to keep grass short'],
                          explain: 'Riparian planting shades the water, filters runoff and reduces erosion; fencing keeps stock out of the stream.' }),
          rng => C(rng, { prompt: 'What is kaitiakitanga?', right: 'Guardianship and care of the environment', wrong: ['The Māori name for a type of fishing net', 'A law that controls farming near rivers', 'The Māori lunar calendar for planting'], wide: false,
                          explain: 'A kaitiaki is a guardian: kaitiakitanga is the responsibility to care for the environment for future generations. The lunar calendar is the maramataka.' }),
          rng => C(rng, { prompt: 'Why do predator-free sanctuaries such as Zealandia help native birds?', right: 'Introduced predators are kept out', wrong: ['The birds are fed by staff every day', 'Birds are kept in large cages to breed', 'People are kept out so birds feel safe'],
                          explain: 'Stoats, rats and possums eat eggs, chicks and adults. Removing that pressure lets populations recover.' }),
          rng => C(rng, { prompt: 'Stoats are trapped around a wetland for five years. What would you predict for the mātātā (fernbirds) that nest there?', learn: 'restore',
            right: 'More eggs and chicks survive; numbers rise', wrong: ['Numbers fall, with nothing to keep them in check', 'No change, since stoats only eat rabbits', 'Numbers rise at first, then all the birds leave'],
            explain: 'Stoats are a major predator of the eggs and chicks of birds that nest low down, as mātātā do. With that pressure removed, more young survive to breed, and the population grows.' })
        ] },

      { name: 'Name the term', learn: 'decomposers',
        items: [
          rng => Sci.recall(rng, { prompt: 'What are the organisms called, such as bacteria and fungi, that break down dead matter and return nutrients to the soil?', answer: ['decomposers', 'decomposer'], near: ['consumers', 'producers'],
            explain: 'Decomposers break down dead organisms and waste, so the nutrients locked in them can be used again by plants.' }),
          rng => Sci.recall(rng, { prompt: 'Plants lose water vapour from their leaves. What is this process called?', answer: ['transpiration'], near: ['evaporation', 'respiration', 'perspiration'], learn: 'plants',
            explain: 'Transpiration is evaporation from leaves. It pulls water up from the roots and adds water vapour to the air.' }),
          rng => Sci.recall(rng, { prompt: 'Planting native trees and shrubs along the banks of a stream is called ___ planting. What is the missing word?', answer: ['riparian'], learn: 'restore',
            explain: 'Riparian means of a riverbank. Riparian planting shades the water, filters runoff and holds the banks together.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for rain soaking down into the soil, rather than running off?', answer: ['infiltration'], also: ['soaking in', 'absorption'], learn: 'regulate',
            explain: 'Infiltration: water filters into the ground. Forests and wetlands increase it, so less water runs straight into rivers.' }),
          rng => Sci.recall(rng, { prompt: 'What is the name for rain flowing over the surface of the land into streams, rather than soaking in?', answer: ['runoff', 'run-off', 'run off', 'surface runoff'], learn: 'regulate',
            explain: 'Runoff flows over the surface. On cleared land there is more of it, carrying soil with it.' }),
          rng => Sci.recall(rng, { prompt: 'What is the te reo Māori word for guardianship and care of the environment?', answer: ['kaitiakitanga'], near: ['kaitiaki'], learn: 'restore',
            explain: 'Kaitiakitanga is guardianship; a kaitiaki is a guardian. It guides long-term care of the land, water and living things.' }),
          rng => Sci.recall(rng, { prompt: 'Soil being worn away and carried off by water or wind is called what?', answer: ['erosion', 'soil erosion'], near: ['weathering'], learn: 'regulate',
            explain: 'Erosion carries soil away. Roots hold soil together, which is why cleared slopes erode faster.' })
        ] },

      // ── Challenge set.
      { challenge: 'only', name: 'Kina barrens', learn: 'harm',
        items: [rng => C(rng, { prompt: 'In some reefs around Aotearoa, kelp forests have become bare “kina barrens”. Which chain of events explains this?', right: 'Fishing removed kina predators, so kina ate the kelp',
          wrong: ['Warm water killed the kina, and the kelp died with them', 'Kina numbers fell, so nothing kept the kelp healthy', 'Kelp was overfished, so the kina had nothing to eat'],
          explain: 'Snapper and crayfish eat kina. With them fished out, kina numbers rose and grazed the kelp to bare rock. Changing one population can cascade through an ecosystem; marine reserves show the reverse.' })] },

      { challenge: 'only', name: 'Reading water data', learn: 'regulate',
        items: [Sci.gen(rng => {
          const f = rng.int(15, 30), c = rng.int(55, 80);
          return C(rng, { prompt: `After the same storm, ${f}% of the rain ran straight off a forested catchment, and ${c}% off a cleared one. What can you conclude?`,
            right: 'More rain soaked in under the forest', wrong: ['Clearing land makes flooding less likely', 'Forests make more rain fall on them', 'The difference is too small to matter'],
            explain: `${c - f} percentage points more runoff from the cleared catchment: forests slow runoff and increase infiltration.` });
        })] },

      { challenge: 'only', name: 'Predicting change', learn: 'cycles',
        items: [
          rng => C(rng, { prompt: 'Ngā tohu o te taiao and monitoring show a stream’s mayfly larvae disappearing as it gets muddier. What does this predict?', right: 'The stream’s health is getting worse',
            wrong: ['The stream is getting healthier', 'Mayflies prefer mud, so it is fine', 'Mud has no effect on stream life'], explain: 'Mayfly larvae need clean, well-oxygenated water, so they are the first to go: sensitive organisms are indicators of ecosystem health.' }),
          rng => C(rng, { prompt: 'A farm wetland is restored by blocking a drain. Over the next ten years, what would you predict?', right: 'Wetland plants and birds return', wrong: ['The area dries out further each year', 'Nothing returns once it has been drained', 'Only introduced weeds ever grow back'],
                          explain: 'Blocking the drain raises the water level again, and wetland plants, then the animals that need them, recolonise.' })
        ] },

      { challenge: 'only', name: 'Global examples', learn: 'harm',
        items: [rng => C(rng, { prompt: 'Coral reefs and rainforests both hold huge biodiversity. What do threats to them have in common?', right: 'People change them faster than life adapts',
          wrong: ['Both are harmed mainly by too much shade', 'Neither can be protected by any law', 'Each threat only affects a single species'], explain: 'Warming seas, pollution and clearing all disrupt conditions; protection and restoration can help.' })] }
    ]
  });
})();
