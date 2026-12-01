# Phase 2a (app.js): multi-line + aligned drawing with runs; apply paths read window.__inlFmt {runs, align, width, spacing}
D="/mnt/user-data/outputs/source/"
a=open(D+"app.js").read()
def R(old,new,cnt=1):
    global a
    assert old in a,("MISSING",old[:110])
    a=a.replace(old,new,cnt)
if "function fmtRuns(" not in a:
    # drawing: split multi-line / aligned text into single lines (runs sliced per line), then draw each
    R('''function br(o, n, r, e) {
  if (e.runs) {''','''function br(o, n, r, e) {
  if (!e.__one && (e.txt.indexOf("\\n") >= 0 || (e.align && e.align !== "left"))) {
    const lines = e.txt.split("\\n"), lead = e.lead || e.size * 1.2,
      lw = (t, rr) => (rr ? rr.reduce((s, u) => s + Uc(o, u.txt, u.fam, u.bold, u.it, u.size, u.fo), 0) : Uc(o, t, e.fam, e.bold, e.it, e.size, e.fo));
    let off = 0, fell = !1;
    const parts = lines.map((t) => { const rr = e.runs ? sliceRuns(e.runs, off, off + t.length) : null; off += t.length + 1; return { t, rr, w: lw(t, rr) }; }),
      box = e.boxW || Math.max(...parts.map((p) => p.w));
    parts.forEach((p, i) => {
      const dx = e.align === "center" ? (box - p.w) / 2 : e.align === "right" ? box - p.w : 0,
        sub = { ...e, txt: p.t, runs: p.rr, ox: e.ox + dx, oy: e.oy + i * lead, __one: !0 };
      p.t.length && (br(o, n, r, sub), sub.fell && (fell = !0));
    });
    e.fell = fell;
    return;
  }
  if (e.runs) {''')
    # line / add apply: explicit runs, alignment, width, spacing from the in-place editor
    R('''  (se && se.sty && se.sty.length > 1 && o.indexOf("\\n") < 0 && !styleTouched() && (f.runs = runsFor(se, o)),''','''  const X = window.__inlFmt || {};
  (X.runs ? (f.runs = fmtRuns(se, X.runs, f, o)) : se && se.sty && se.sty.length > 1 && o.indexOf("\\n") < 0 && !styleTouched() && (f.runs = runsFor(se, o)),
  X.align && X.align !== "left" && ((f.align = X.align), (f.boxW = X.width || (se ? Math.max(1, se.b[2] - se.ox) : 0))),
  X.spacing && (f.lead = n * X.spacing),''')
    R('''      h("#tx").value = dd(h("#tx").value, Au(), o.fam, o.bold, o.it, n, o.fo);''','''      h("#tx").value = dd(h("#tx").value, (window.__inlFmt && window.__inlFmt.width) || Au(), o.fam, o.bold, o.it, n, o.fo);''')
    # paragraph apply
    R('''    g = h("#tx").value;
  try {
    g = dd(g, o.w, r, e, f, p, n.fo);
  } catch {}''','''    g = h("#tx").value,
    X = window.__inlFmt || {},
    BW = X.width || o.w;
  try {
    g = dd(g, BW, r, e, f, p, n.fo);
  } catch {}''')
    R('''        ul: h("#ul").checked,
        lead: (o.lead * p) / o.s,
      },
    ],
    "Paragraph updated. Save when done.",''','''        ul: h("#ul").checked,
        lead: X.spacing ? p * X.spacing : (o.lead * p) / o.s,
        runs: X.runs ? fmtRuns(null, X.runs, { size: p, col: l, fam: r, fo: n.fo, bold: e, it: f, ul: h("#ul").checked }, g) : null,
        align: X.align || "left",
        boxW: BW,
      },
    ],
    "Paragraph updated. Save when done.",''')
    a+='''
// ---- runs from the in-place editor: [{t, si, b, i, u, c}] -> drawable runs aligned to the final (possibly wrapped) text
function fmtRuns(sl, Rn, f, txt) {
  const S = sl && sl.sty ? sl.sty : null, chars = [];
  for (const q of Rn) for (const ch of q.t) chars.push([ch, q]);
  if (!chars.length) return null;
  const out = [];
  let k = 0;
  for (const ch of txt) {
    if (ch === "\\n" && k < chars.length && (chars[k][0] === " " || chars[k][0] === "\\n")) { out.push([ch, chars[k][1]]); k++; continue; }
    while (k < chars.length && chars[k][0] !== ch && /\\s/.test(chars[k][0])) k++;
    const q = k < chars.length ? chars[k][1] : chars[chars.length - 1][1];
    (k++, out.push([ch, q]));
  }
  const style = (q) => {
    const s = q.si >= 0 && S && S[q.si];
    const o = s ? { size: s.s, col: yi(s.col), fam: s.fam, fo: s.fo, bold: s.bold, it: s.it } : { size: f.size, col: f.col, fam: f.fam, fo: f.fo, bold: f.bold, it: f.it };
    q.b != null && q.b !== o.bold && ((o.bold = q.b), (o.fo = null));
    q.i != null && q.i !== o.it && ((o.it = q.i), (o.fo = null));
    q.c && (o.col = [1, 3, 5].map((p) => parseInt(q.c.substr(p, 2), 16) / 255));
    o.ul = q.u != null ? q.u : !!f.ul;
    return o;
  };
  const runs = [];
  for (const [ch, q] of out) {
    const last = runs[runs.length - 1];
    last && last.q === q ? (last.txt += ch) : runs.push({ q, txt: ch, ...style(q) });
  }
  return runs;
}
function sliceRuns(rs, a, b) {
  const out = [];
  let pos = 0;
  for (const u of rs) {
    const s = pos, e2 = pos + u.txt.length;
    pos = e2;
    if (e2 <= a || s >= b) continue;
    out.push({ ...u, txt: u.txt.slice(Math.max(0, a - s), Math.min(u.txt.length, b - s)) });
  }
  return out.filter((u) => u.txt.length);
}
'''
    open(D+"app.js","w").write(a);print("app.js phase 2a patched")
