'use strict';
// ── Maths Revise · Writing for feedback: the file that travels ──────────────
// A piece of writing goes back and forth between student and teacher as ONE
// self-contained .html file, sent by email. Double-clicking it opens it in a
// browser, and what it shows depends on where the loop is:
//
//   status 'sent'      the student's latest draft, waiting for feedback. The
//                      teacher reads it here; from draft 2 on it also shows
//                      how the last round of feedback was used.
//   status 'feedback'  the teacher's feedback on the latest draft. The student
//                      reads it, deals with every point, rewrites, and presses
//                      Send, which downloads the next 'sent' file to email back.
//
// Everything the file needs is inside it: this script, its stylesheet, and the
// writing itself as JSON in <script id="wf-data">. That means it works offline,
// from an email attachment, with no account and no server. To make the next
// file, the page copies its own script and stylesheet and swaps in new data.
//
// The same script is loaded by writing.html on the site (to make draft 1) and
// by tools/feedback.js in Node (to read a submission and add feedback), so the
// file format is defined in exactly one place.
//
// The data:
//   { format: 'mrg-writing', v: 1, id, student,
//     task:   { key, title, topic, prompt, criteria: [html], minWords },
//     drafts: [ { n, text, at, words } ],
//     rounds: [ { n, on: draft number, at, summary,
//                 points: [ { n, quote, comment, action } ],
//                 replies: null | [ { n, done, reply } ] } ],
//     status: 'sent' | 'feedback' }
// ─────────────────────────────────────────────────────────────────────────────

const WritingFile = (() => {
  const FORMAT = 'mrg-writing';
  const SCRIPT_END = '</scr' + 'ipt>';   // written in two halves so this file can sit inside a <script>

  // ── Pure helpers (also used by the Node tool) ───────────────────────────
  const words = s => (String(s || '').trim().match(/\S+/g) || []).length;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const slug = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'student';
  const latest = st => st.drafts[st.drafts.length - 1];
  const lastRound = st => st.rounds[st.rounds.length - 1];

  /** The file name for a state: who, which task, which draft or round. */
  function fileName(st) {
    const base = `${slug(st.student)}-${st.task.key}`;
    return st.status === 'feedback'
      ? `feedback-${base}-round${lastRound(st).n}.html`
      : `writing-${base}-draft${latest(st).n}.html`;
  }

  /**
   * Where each point's quote sits in a text: the first place it appears that
   * does not overlap an earlier point. A point with an empty quote, or one
   * that is no longer there, comes back with at = -1.
   */
  function locate(text, points) {
    const taken = [];
    return points.map(p => {
      if (!p.quote) return { n: p.n, at: -1, len: 0 };
      let from = 0, at;
      while ((at = text.indexOf(p.quote, from)) >= 0) {
        const end = at + p.quote.length;
        if (!taken.some(([a, b]) => at < b && end > a)) { taken.push([at, end]); break; }
        from = at + 1;
      }
      return { n: p.n, at, len: at >= 0 ? p.quote.length : 0 };
    });
  }

  /**
   * A word-level comparison of two drafts: a list of [kind, text] with kind
   * '=' (kept), '-' (taken out) or '+' (put in). Whitespace travels with the
   * word before it, so the result reads naturally when joined back up.
   */
  function diff(a, b) {
    const split = s => String(s).match(/\S+\s*|\s+/g) || [];
    const A = split(a), B = split(b);
    const key = t => t.trim();
    const n = A.length, m = B.length;
    // Longest common subsequence, by length table. Drafts are short, so the
    // n × m table is small (a 400-word piece is 160 000 cells).
    const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
      L[i][j] = key(A[i]) === key(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
    const out = [];
    const push = (k, t) => { const last = out[out.length - 1]; if (last && last[0] === k) last[1] += t; else out.push([k, t]); };
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (key(A[i]) === key(B[j])) { push('=', B[j]); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) push('-', A[i++]);
      else push('+', B[j++]);
    }
    while (i < n) push('-', A[i++]);
    while (j < m) push('+', B[j++]);
    return out;
  }

  /** The full .html file for a state, built from this script and its stylesheet. */
  function make(st, css, js) {
    const json = JSON.stringify(st).replace(/</g, '\\u003c');
    const title = st.status === 'feedback'
      ? `Feedback for ${st.student}: ${st.task.title}`
      : `${st.student}: ${st.task.title}, draft ${latest(st).n}`;
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8" />\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
      `<title>${esc(title)}</title>\n` +
      '<link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400&display=swap" />\n' +
      `<style id="wf-style">\n${css}\n</style>\n</head>\n<body>\n<div id="wf-app"></div>\n` +
      `<script type="application/json" id="wf-data">${json}${SCRIPT_END}\n` +
      `<script id="wf-script">\n${js}\n${SCRIPT_END}\n</body>\n</html>\n`;
  }

  /** The state inside a file's text, or null. */
  function read(html) {
    const m = String(html).match(/<script type="application\/json" id="wf-data">([\s\S]*?)<\/script>/);
    if (!m) return null;
    const st = JSON.parse(m[1]);
    return st && st.format === FORMAT ? st : null;
  }

  /** A fresh state for draft 1. */
  function start(student, task, text) {
    return {
      format: FORMAT, v: 1,
      id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
      student, task,
      drafts: [{ n: 1, text, at: new Date().toISOString(), words: words(text) }],
      rounds: [], status: 'sent'
    };
  }

  /** Download a state as its file. */
  function download(st, css, js) {
    const blob = new Blob([make(st, css, js)], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName(st);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    return a.download;
  }

  // ── In the browser: rendering a file ────────────────────────────────────
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k);
    return e;
  }

  const when = iso => { try { return new Date(iso).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (_) { return ''; } };

  /** A draft's text with each point's quote marked and numbered. */
  function marked(text, points) {
    const spots = locate(text, points).filter(s => s.at >= 0).sort((a, b) => a.at - b.at);
    let html = '', pos = 0;
    for (const s of spots) {
      html += esc(text.slice(pos, s.at)) +
        `<mark class="wf-mark" id="wf-mark-${s.n}"><sup>${s.n}</sup>${esc(text.slice(s.at, s.at + s.len))}</mark>`;
      pos = s.at + s.len;
    }
    return html + esc(text.slice(pos));
  }

  const diffHTML = (a, b) => diff(a, b).map(([k, t]) =>
    k === '=' ? esc(t) : k === '-' ? `<del>${esc(t)}</del>` : `<ins>${esc(t)}</ins>`).join('');

  function taskBlock(st, open) {
    return el('details', { class: 'wf-task', open },
      el('summary', { text: 'The task' }),
      el('div', { class: 'wf-prompt', html: st.task.prompt }),
      st.task.criteria && st.task.criteria.length
        ? [el('p', { class: 'wf-label', text: 'What makes it good' }), el('ul', {}, st.task.criteria.map(c => el('li', { html: c })))]
        : null);
  }

  /** Earlier drafts and feedback, oldest first, folded away. */
  function historyBlock(st, upToDraft) {
    const drafts = st.drafts.filter(d => d.n < upToDraft);
    if (!drafts.length) return null;
    return el('details', { class: 'wf-history' },
      el('summary', { text: 'Earlier drafts and feedback' }),
      drafts.map(d => {
        const r = st.rounds.find(x => x.on === d.n);
        return el('section', {},
          el('h3', { text: `Draft ${d.n} · ${d.words} words · ${when(d.at)}` }),
          el('div', { class: 'wf-text', html: r ? marked(d.text, r.points) : esc(d.text) }),
          r ? el('ol', { class: 'wf-oldpoints' }, r.points.map(p => {
            const rep = r.replies && r.replies.find(x => x.n === p.n);
            return el('li', {}, el('span', { text: p.comment + (p.action ? ' Next step: ' + p.action : '') }),
              rep ? el('span', { class: 'wf-reply', text: rep.done ? ' ✓ Done' + (rep.reply ? ': ' + rep.reply : '') : ' Reply: ' + rep.reply }) : null);
          })) : null);
      }));
  }

  // ── The 'sent' view: a draft waiting for feedback ───────────────────────
  function sentView(app, st, justSent) {
    const d = latest(st);
    const prev = st.rounds.find(r => r.on === d.n - 1);
    app.appendChild(el('header', { class: 'wf-head' },
      el('p', { class: 'wf-kicker', text: `Writing for feedback · ${st.task.topic || ''}` }),
      el('h1', { text: st.task.title }),
      el('p', { class: 'wf-meta', text: `${st.student} · draft ${d.n} · ${d.words} words · ${when(d.at)}` })));

    app.appendChild(el('div', { class: 'wf-note' + (justSent ? ' wf-go' : '') },
      el('strong', { text: justSent ? 'Done. Now email this file to your teacher.' : 'For the student: ' }),
      justSent ? el('p', {},
        'A file called ', el('code', { text: fileName(st) }), ' has just downloaded, probably into your Downloads folder. ',
        'Attach it to an email to your teacher. That is all: your teacher will send back a feedback file for you to open.')
        : ' if this is your writing, all you need to do is email this file to your teacher.'));
    if (justSent) app.appendChild(el('p', {}, el('button', { class: 'wf-btn', type: 'button', text: 'Download it again', onclick: () => download(st, selfCSS(), selfJS()) })));

    if (prev) {
      const now = d.text, before = st.drafts.find(x => x.n === prev.on).text;
      const where = locate(now, prev.points);
      app.appendChild(el('section', { class: 'wf-used' },
        el('h2', { text: `How the feedback on draft ${prev.on} was used` }),
        el('ol', { class: 'wf-check' }, prev.points.map((p, i) => {
          const rep = (prev.replies || []).find(x => x.n === p.n) || {};
          const still = p.quote && where[i].at >= 0;
          return el('li', {},
            p.quote ? el('q', { text: p.quote }) : null,
            el('p', { text: p.comment }),
            p.action ? el('p', { class: 'wf-action', text: 'Next step: ' + p.action }) : null,
            el('p', { class: 'wf-reply' }, rep.done ? '✓ The student says this is done.' : 'Not ticked as done.',
              rep.reply ? el('span', { text: ' Their reply: “' + rep.reply + '”' }) : null),
            p.quote ? el('p', { class: still ? 'wf-flag' : 'wf-ok', text: still ? 'The marked words are still there, unchanged.' : 'The marked words have been changed.' }) : null);
        })),
        el('h3', { text: 'What changed' }),
        el('p', { class: 'wf-legend', html: '<del>taken out</del> <ins>put in</ins>' }),
        el('div', { class: 'wf-text wf-diff', html: diffHTML(before, now) })));
    }

    app.appendChild(el('section', {},
      el('h2', { text: `Draft ${d.n}` }),
      el('div', { class: 'wf-text', text: d.text })));
    app.appendChild(taskBlock(st, false));
    const hist = historyBlock(st, d.n);
    if (hist) app.appendChild(hist);
  }

  // ── The 'feedback' view: the student acts on it ─────────────────────────
  function feedbackView(app, st) {
    const d = latest(st), r = lastRound(st);
    const saveKey = `mrg_wf_${st.id}_r${r.n}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(saveKey) || '{}'); } catch (_) {}
    const save = () => {
      try {
        localStorage.setItem(saveKey, JSON.stringify({
          text: box.value, replies: r.points.map((p, i) => ({ n: p.n, done: ticks[i].checked, reply: notes[i].value }))
        }));
      } catch (_) {}
    };

    app.appendChild(el('header', { class: 'wf-head' },
      el('p', { class: 'wf-kicker', text: `Writing for feedback · ${st.task.topic || ''}` }),
      el('h1', { text: st.task.title }),
      el('p', { class: 'wf-meta', text: `Feedback for ${st.student} on draft ${d.n} · ${when(r.at)}` })));

    // Sent already from this file, on this device: offer the file again.
    let sentBefore = null;
    try { sentBefore = JSON.parse(localStorage.getItem(saveKey + '_sent') || 'null'); } catch (_) {}
    if (sentBefore) {
      app.appendChild(el('div', { class: 'wf-note wf-go' },
        el('strong', { text: `You have already sent draft ${d.n + 1}. ` }),
        'If you still need to email it, download it again: ',
        el('button', { class: 'wf-btn', type: 'button', text: 'Download draft ' + (d.n + 1), onclick: () => download(sentBefore, selfCSS(), selfJS()) })));
    }

    app.appendChild(el('div', { class: 'wf-note' },
      el('strong', { text: 'How this works. ' }),
      'Read each numbered point. Change your writing in the box at the bottom, then tick each point when you have done it. ' +
      'If you disagree with a point, you can say why instead: that is fine too. When every point is dealt with, press Send.'));

    if (r.summary) app.appendChild(el('p', { class: 'wf-summary', text: r.summary }));

    app.appendChild(el('section', {},
      el('h2', { text: `Your draft ${d.n}` }),
      el('div', { class: 'wf-text', html: marked(d.text, r.points) })));

    const ticks = [], notes = [];
    const pointList = el('ol', { class: 'wf-points' }, r.points.map((p, i) => {
      const s = (saved.replies || [])[i] || {};
      const tick = el('input', { type: 'checkbox', id: `wf-done-${p.n}` });
      tick.checked = !!s.done;
      const note = el('textarea', { rows: 2, placeholder: 'Only if you disagree: say why.', 'aria-label': `Reply to point ${p.n}` });
      note.value = s.reply || '';
      ticks.push(tick); notes.push(note);
      [tick, note].forEach(x => x.addEventListener(x === tick ? 'change' : 'input', () => { save(); paint(); }));
      return el('li', { class: 'wf-point', id: `wf-point-${p.n}` },
        el('span', { class: 'wf-num', text: p.n }),
        el('div', {},
          p.quote ? el('q', { text: p.quote }) : null,
          el('p', { text: p.comment }),
          p.action ? el('p', { class: 'wf-action' }, el('strong', { text: 'Next step: ' }), p.action) : null,
          el('label', { class: 'wf-tick', for: `wf-done-${p.n}` }, tick, ' I have done this'),
          note));
    }));
    app.appendChild(el('section', {}, el('h2', { text: 'Feedback' }), pointList));

    const box = el('textarea', { class: 'wf-box', rows: 14, spellcheck: 'true', 'aria-label': `Your draft ${d.n + 1}` });
    box.value = saved.text !== undefined ? saved.text : d.text;
    const count = el('span', { class: 'wf-count' });
    box.addEventListener('input', () => { save(); paint(); });

    const status = el('p', { class: 'wf-status' });
    const warn = el('div', { class: 'wf-warn', hidden: true });
    const send = el('button', { class: 'wf-btn wf-primary', type: 'button', text: `Send draft ${d.n + 1}` });

    const answered = i => ticks[i].checked || notes[i].value.trim() !== '';
    function paint() {
      const n = words(box.value);
      count.textContent = `${n} word${n === 1 ? '' : 's'}` + (st.task.minWords && n < st.task.minWords ? ` · aim for at least ${st.task.minWords}` : '');
      const left = r.points.filter((p, i) => !answered(i)).map(p => p.n);
      send.disabled = left.length > 0;
      status.textContent = left.length ? `Still to deal with: point${left.length > 1 ? 's' : ''} ${left.join(', ')}.` : 'Every point is dealt with. Ready to send.';
      warn.hidden = true;
    }

    send.addEventListener('click', () => {
      // A point ticked as done whose marked words are still there unchanged
      // is worth a second look, but it is the student's call.
      const where = locate(box.value, r.points);
      const doubt = r.points.filter((p, i) => ticks[i].checked && p.quote && where[i].at >= 0 && !notes[i].value.trim()).map(p => p.n);
      if (doubt.length && warn.hidden) {
        warn.innerHTML = '';
        warn.appendChild(el('p', { text: `You ticked point${doubt.length > 1 ? 's' : ''} ${doubt.join(', ')} as done, but the marked words are still in your writing exactly as before. ` +
          'Have another look, or press Send again if you are happy with it.' }));
        warn.hidden = false;
        return;
      }
      const next = JSON.parse(JSON.stringify(st));
      lastRound(next).replies = r.points.map((p, i) => ({ n: p.n, done: ticks[i].checked, reply: notes[i].value.trim() }));
      const text = box.value.replace(/\s+$/, '');
      next.drafts.push({ n: d.n + 1, text, at: new Date().toISOString(), words: words(text) });
      next.status = 'sent';
      try { localStorage.setItem(saveKey + '_sent', JSON.stringify(next)); } catch (_) {}
      download(next, selfCSS(), selfJS());
      app.innerHTML = '';
      sentView(app, next, true);
      window.scrollTo(0, 0);
    });

    app.appendChild(el('section', { class: 'wf-write' },
      el('h2', { text: `Your draft ${d.n + 1}` }),
      el('p', { class: 'wf-hint', text: 'Your last draft is already in the box. Change it here. Your changes are saved as you type.' }),
      box, count, warn, status, send));
    app.appendChild(taskBlock(st, false));
    const hist = historyBlock(st, d.n);
    if (hist) app.appendChild(hist);
    paint();
  }

  const selfCSS = () => (document.getElementById('wf-style') || {}).textContent || '';
  const selfJS = () => (document.getElementById('wf-script') || {}).textContent || '';

  function boot() {
    const data = document.getElementById('wf-data');
    const app = document.getElementById('wf-app');
    if (!data || !app) return;
    let st = null;
    try { st = JSON.parse(data.textContent); } catch (_) {}
    if (!st || st.format !== FORMAT) { app.textContent = 'This file could not be read.'; return; }
    const main = el('main', { class: 'wf' });
    app.appendChild(main);
    if (st.status === 'feedback') feedbackView(main, st); else sentView(main, st, false);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }

  return { FORMAT, words, slug, fileName, locate, diff, make, read, start, download, latest, lastRound };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = WritingFile;
