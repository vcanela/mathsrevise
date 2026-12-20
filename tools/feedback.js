'use strict';
// ── Maths Revise · Writing for feedback: the teacher's side ─────────────────
// A student emails a writing file (writing-<name>-<task>-draftN.html). This
// reads it and, once the feedback is agreed, writes the feedback file to email
// back (feedback-<name>-<task>-roundN.html).
//
//   node tools/feedback.js read <writing file>
//       Prints the task, the latest draft, and from draft 2 on how each point
//       of the last feedback was answered and what changed.
//
//   node tools/feedback.js give <writing file> <points.json>
//       Adds a round of feedback and writes the feedback file next to the
//       writing file. points.json:
//         { "summary": "What is working, in a sentence or two.",
//           "points": [ { "quote": "exact words from the draft",
//                         "comment": "what we noticed",
//                         "action": "what to do next" } ] }
//       A quote must appear exactly in the latest draft; leave it "" for a
//       point about the whole piece.
//
// Student files are private: keep them in reference/ (never committed).
// The feedback file is built from the current js/writing-file.js and
// css/writing-file.css, so improvements to those reach the next file sent.
// ─────────────────────────────────────────────────────────────────────────────

const fs = require('fs');
const path = require('path');
const WF = require('../js/writing-file.js');

const ROOT = path.join(__dirname, '..');
const css = () => fs.readFileSync(path.join(ROOT, 'css/writing-file.css'), 'utf8');
const js = () => fs.readFileSync(path.join(ROOT, 'js/writing-file.js'), 'utf8');

function load(file) {
  const st = WF.read(fs.readFileSync(file, 'utf8'));
  if (!st) throw new Error(file + ' is not a writing-for-feedback file.');
  return st;
}

const strip = html => String(html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function readCmd(file) {
  const st = load(file);
  const d = WF.latest(st);
  const out = [];
  out.push(`${st.student} · ${st.task.title} (${st.task.topic}) · task key ${st.task.key}`);
  out.push(`Status: ${st.status === 'sent' ? `draft ${d.n} sent, waiting for feedback` : `feedback round ${WF.lastRound(st).n} sent, waiting for the student`}`);
  out.push(`Drafts: ${st.drafts.map(x => `${x.n} (${x.words} words, ${x.at.slice(0, 10)})`).join(', ')}`);
  out.push('', 'TASK', strip(st.task.prompt), `Aim: at least ${st.task.minWords} words.`);
  if (st.task.criteria.length) out.push('What makes it good:', ...st.task.criteria.map(c => '  - ' + strip(c)));

  const prev = st.rounds.find(r => r.on === d.n - 1);
  if (prev) {
    const before = st.drafts.find(x => x.n === prev.on).text;
    const where = WF.locate(d.text, prev.points);
    out.push('', `HOW THE FEEDBACK ON DRAFT ${prev.on} WAS USED`);
    prev.points.forEach((p, i) => {
      const rep = (prev.replies || []).find(x => x.n === p.n) || {};
      out.push(`  ${p.n}. ${p.quote ? `"${p.quote}"  ` : ''}${p.comment}${p.action ? ' Next step: ' + p.action : ''}`,
        `     Student: ${rep.done ? 'ticked as done' : 'not ticked'}${rep.reply ? `; replied "${rep.reply}"` : ''}.` +
        (p.quote ? (where[i].at >= 0 ? ' The quoted words are STILL THERE unchanged.' : ' The quoted words have been changed.') : ''));
    });
    out.push('', 'WHAT CHANGED  ([-taken out-] {+put in+})',
      WF.diff(before, d.text).map(([k, t]) => k === '=' ? t : k === '-' ? `[-${t.trim()}-] ` : `{+${t.trim()}+} `).join(''));
  }
  out.push('', `DRAFT ${d.n}`, d.text);
  console.log(out.join('\n'));
}

function giveCmd(file, pointsFile) {
  const st = load(file);
  if (st.status !== 'sent') throw new Error('This file already holds feedback that the student has not answered yet.');
  const spec = JSON.parse(fs.readFileSync(pointsFile, 'utf8'));
  const d = WF.latest(st);
  const points = (spec.points || []).map((p, i) => ({ n: i + 1, quote: p.quote || '', comment: p.comment || '', action: p.action || '' }));
  if (!points.length) throw new Error('No points given.');
  const where = WF.locate(d.text, points);
  const missing = points.filter((p, i) => p.quote && where[i].at < 0);
  if (missing.length) {
    throw new Error('These quotes are not in the draft exactly as written (or overlap another point):\n' +
      missing.map(p => `  ${p.n}. "${p.quote}"`).join('\n'));
  }
  st.rounds.push({ n: st.rounds.length + 1, on: d.n, at: new Date().toISOString(), summary: spec.summary || '', points, replies: null });
  st.status = 'feedback';
  const outFile = path.join(path.dirname(file), WF.fileName(st));
  fs.writeFileSync(outFile, WF.make(st, css(), js()));
  console.log('Wrote ' + outFile);
}

const [cmd, a, b] = process.argv.slice(2);
try {
  if (cmd === 'read' && a) readCmd(a);
  else if (cmd === 'give' && a && b) giveCmd(a, b);
  else {
    console.log('Usage:\n  node tools/feedback.js read <writing file>\n  node tools/feedback.js give <writing file> <points.json>');
    process.exitCode = 1;
  }
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
