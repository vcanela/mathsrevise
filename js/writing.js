'use strict';
// ── Maths Revise · Writing for feedback: the site page ──────────────────────
// writing.html is where a piece of writing starts. The student gives their
// first name, picks one of the English "Write it" tasks (or follows a link
// with ?task=<key> straight to one), writes, and presses Send. That downloads
// draft 1 as a self-contained file (see writing-file.js) for them to email to
// their teacher. Every later round happens in the files, not on the site.
//
// Not linked from home: the teacher sends the link.
// ─────────────────────────────────────────────────────────────────────────────

const Writing = (() => {
  const h = Exercise.h;
  const KEY = 'mrg_wf_site';                  // { name }
  const DRAFT = k => 'mrg_wf_draft_' + k;     // the draft for one task, as typed

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; } };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {} };

  // The file's own script and stylesheet, fetched once so Send works at once.
  const root = (document.querySelector('meta[name="site-version"]') || {}).dataset || {};
  const ver = (document.querySelector('meta[name="site-version"]') || { content: '' }).content;
  let parts = null;
  const fetchParts = () => parts || (parts = Promise.all(
    ['css/writing-file.css', 'js/writing-file.js'].map(p => fetch((root.root || '') + p + '?v=' + ver).then(r => {
      if (!r.ok) throw new Error(p + ': ' + r.status);
      return r.text();
    }))).catch(err => { parts = null; throw err; }));

  /**
   * Every English "Write it" task, in site order, grouped by exercise. Each
   * slot item is called once with a fixed seed: a write task does not vary,
   * so one call gives its brief, criteria and key.
   */
  function tasks() {
    const out = [];
    for (const u of Manifest.units('english')) for (const e of u.exercises) {
      const t = window.Topics && window.Topics[e.id];
      if (!t || !t.slots) continue;
      const seen = new Set();
      t.slots.forEach(slot => slot.items.forEach(item => {
        let q = null;
        try { q = item(new RNG(1), 'core'); } catch (_) {}
        if (!q || !q.input || q.input.kind !== 'write' || !q.input.key || seen.has(q.input.key)) return;
        seen.add(q.input.key);
        out.push({
          key: q.input.key,
          title: (q.input.title || '').replace(/^W\d+\s+(Year 9\s+)?Write it:\s*/i, '').replace(/^./, c => c.toUpperCase()),
          year9: slot.challenge === 'only',
          topic: `${e.label} ${t.title}`,
          prompt: q.prompt, criteria: q.input.checklist || [], minWords: q.input.minWords || 40,
          hints: q.hints || []
        });
      }));
    }
    return out;
  }

  function start() {
    document.title = 'Writing for feedback · Revision';
    const app = document.getElementById('app') || document.body;
    app.innerHTML = '';
    const main = h('main', { class: 'diag wf-site' });
    app.appendChild(main);
    fetchParts().catch(() => {});
    const st = load();
    const want = new URLSearchParams(location.search).get('task');
    if (!st.name) return intro(main, want);
    const all = tasks();
    const t = want && all.find(x => x.key === want);
    return t ? write(main, st, t) : choose(main, st, all);
  }

  function intro(main, want) {
    const name = h('input', { type: 'text', class: 'ans-box wide', placeholder: 'Your first name', 'aria-label': 'Your first name', autocomplete: 'given-name' });
    const go = h('button', { type: 'button', class: 'tool-btn primary', text: 'Start' });
    main.appendChild(h('section', { class: 'diag-intro' },
      h('h1', { text: 'Writing for feedback' }),
      h('p', { class: 'diag-lead', text: 'Good writing is rewritten writing. Here you write a piece, your teacher gives you a few clear points to work on, and you improve it. Then round it goes again.' }),
      h('h2', { text: 'How it works' }),
      h('ul', {},
        h('li', {}, h('strong', { text: 'Choose a task and write it here. ' }), 'Your writing is saved as you type, so you can close the page and come back.'),
        h('li', {}, h('strong', { text: 'Press Send. ' }), 'A file downloads. Email it to your teacher as an attachment. That is all you send.'),
        h('li', {}, h('strong', { text: 'Your teacher emails back a feedback file. ' }), 'Open it: your feedback is inside. You do not need to come back to this page.'),
        h('li', {}, h('strong', { text: 'Act on the feedback. ' }), 'Rewrite in the feedback file, tick each point as you deal with it, and press Send again. If you disagree with a point, say why: that counts too.')),
      h('p', { text: 'Nobody expects a perfect piece. What matters is that each draft is better than the last.' }),
      h('div', { class: 'diag-actions' }, name, go)));
    const begin = () => {
      const n = name.value.trim();
      if (!n) { name.focus(); name.classList.add('bad'); return; }
      save({ name: n });
      main.innerHTML = '';
      const all = tasks(), t = want && all.find(x => x.key === want);
      if (t) write(main, { name: n }, t); else choose(main, { name: n }, all);
    };
    go.addEventListener('click', begin);
    name.addEventListener('keydown', ev => { if (ev.key === 'Enter') begin(); });
    name.focus();
  }

  function choose(main, st, all) {
    main.innerHTML = '';
    const groups = [];
    for (const t of all) {
      let g = groups.find(x => x.topic === t.topic);
      if (!g) groups.push(g = { topic: t.topic, list: [] });
      g.list.push(t);
    }
    main.appendChild(h('section', { class: 'diag-intro' },
      h('h1', { text: 'Choose a piece to write' }),
      h('p', { class: 'diag-small' }, `Writing as ${st.name}. `,
        h('a', { href: '#', text: 'Not you?', onclick(ev) { ev.preventDefault(); save({}); start(); } })),
      groups.flatMap(g => [
        h('h2', { text: g.topic }),
        h('div', { class: 'wf-tasks' }, g.list.map(t => {
          let draft = '';
          try { draft = localStorage.getItem(DRAFT(t.key)) || ''; } catch (_) {}
          return h('button', { type: 'button', class: 'wf-task-btn', onclick: () => write(main, st, t) },
            h('span', { class: 'wf-task-title', text: t.title }),
            h('span', { class: 'wf-task-meta', text: `about ${t.minWords} words` + (t.year9 ? ' · Year 9' : '') + (draft.trim() ? ' · draft started' : '') }));
        }))])));
  }

  function write(main, st, t) {
    main.innerHTML = '';
    const box = h('textarea', { class: 'write-box', rows: Math.max(8, Math.round(t.minWords / 8)), spellcheck: 'true', placeholder: 'Write here…', 'aria-label': 'Your writing' });
    try { box.value = localStorage.getItem(DRAFT(t.key)) || ''; } catch (_) {}
    const count = h('span', { class: 'write-count' });
    const msg = h('p', { class: 'wf-site-msg' });
    const send = h('button', { type: 'button', class: 'tool-btn primary', text: 'Send to my teacher' });
    let confirmShort = false;
    const paint = () => {
      const n = WritingFile.words(box.value);
      count.textContent = `${n} word${n === 1 ? '' : 's'}` + (n < t.minWords ? ` · aim for at least ${t.minWords}` : '');
      count.classList.toggle('short', n < t.minWords);
      msg.textContent = ''; confirmShort = false;
    };
    box.addEventListener('input', () => { paint(); try { localStorage.setItem(DRAFT(t.key), box.value); } catch (_) {} });

    send.addEventListener('click', async () => {
      const text = box.value.replace(/\s+$/, '');
      const n = WritingFile.words(text);
      if (!n) { msg.textContent = 'Write your piece first.'; box.focus(); return; }
      if (n < t.minWords && !confirmShort) {
        msg.textContent = `It is shorter than the ${t.minWords} words suggested. Press Send again if you are happy with it.`;
        confirmShort = true; return;
      }
      let css, js;
      try { [css, js] = await fetchParts(); }
      catch (_) { msg.textContent = 'The file could not be made: check you are online, then press Send again.'; return; }
      const state = WritingFile.start(st.name, { key: t.key, title: t.title, topic: t.topic, prompt: t.prompt, criteria: t.criteria, minWords: t.minWords }, text);
      const file = WritingFile.download(state, css, js);
      sent(main, st, t, state, css, js, file);
    });

    main.appendChild(h('section', { class: 'diag-intro' },
      h('p', { class: 'diag-small' }, h('a', { href: '#', text: '← All tasks', onclick(ev) { ev.preventDefault(); choose(main, st, tasks()); } })),
      h('h1', { text: t.title }),
      h('div', { class: 'wf-site-prompt', html: t.prompt }),
      t.criteria.length ? [h('h2', { text: 'What makes it good' }), h('ul', {}, t.criteria.map(c => h('li', { html: c })))] : null,
      t.hints.length ? h('details', { class: 'wf-site-hints' }, h('summary', { text: 'Need a way in?' }), h('ul', {}, t.hints.map(x => h('li', { html: x })))) : null,
      h('h2', { text: 'Your writing' }),
      box, count,
      h('div', { class: 'diag-actions' }, msg, send)));
    paint();
    box.focus();
  }

  function sent(main, st, t, state, css, js, file) {
    main.innerHTML = '';
    main.appendChild(h('section', { class: 'diag-intro' },
      h('h1', { text: 'Now email it to your teacher' }),
      h('p', { class: 'diag-lead' }, 'A file called ', h('code', { text: file }), ' has downloaded, probably into your Downloads folder.'),
      h('ul', {},
        h('li', { text: 'Write an email to your teacher and attach that file.' }),
        h('li', { text: 'Your teacher will email back a feedback file. Open it, and your feedback will be there.' }),
        h('li', { text: 'You can close this page now.' })),
      h('div', { class: 'diag-actions' },
        h('button', { type: 'button', class: 'tool-btn', text: 'Download it again', onclick: () => WritingFile.download(state, css, js) }),
        h('button', { type: 'button', class: 'tool-btn', text: 'Choose another task', onclick: () => choose(main, st, tasks()) }))));
  }

  return { start, tasks };
})();
