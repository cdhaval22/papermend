# Find highlight per word, style runs on edit/move/replace, paragraph-aware click.  Applied to source/app.js
import sys
P="/mnt/user-data/outputs/source/app.js"
a=open(P).read()
if "function runsFor(" in a: print("already applied");sys.exit()
def R(old,new,cnt=1):
    global a
    assert old in a,("MISSING",old[:100])
    a=a.replace(old,new,cnt)
R('''          mono: !1,
          bold: !1,
        };
      },
      onChar(e, f, p, d, l, g) {
        (r.t || ((r.ox = f[0]), (r.oy = f[1])),
          r.fo || (r.fo = p),''','''          mono: !1,
          bold: !1,
          sk: [],
          sty: [],
          xs: [],
        };
      },
      onChar(e, f, p, d, l, g) {
        (r.t || ((r.ox = f[0]), (r.oy = f[1])),
          r.fo || (r.fo = p),
          Rk(r, e, p, d, g, l),''')
R('r.t.trim() && ((r.fam = Cc(r.f, r.fo)), n.push(r));','r.t.trim() && ((r.fam = Cc(r.f, r.fo)), r.sty.forEach((s) => (s.fam = Cc(s.f, s.fo))), n.push(r));')
R('function br(o, n, r, e) {\n  let f = r.getObject(),','function br(o, n, r, e) {\n  if (e.runs) {\n    let x = e.ox,\n      fell = !1;\n    for (const u of e.runs) {\n      const sub = { ...e, ...u, runs: null, ox: x };\n      (br(o, n, r, sub), sub.fell && (fell = !0), (x += Uc(o, u.txt, u.fam, u.bold, u.it, u.size, u.fo)));\n    }\n    e.fell = fell;\n    return;\n  }\n  let f = r.getObject(),')
R('    ul: !!o.ulr,\n  });\nfunction En(','    ul: !!o.ulr,\n    runs: runsFor(o, o.t.trimEnd()),\n  });\nfunction En(')
R('    f = { txt: o, size: n, col: e, ...Go(se), ul: h("#ul").checked };\n  se\n    ? ((f.ox = se.ox),','    f = { txt: o, size: n, col: e, ...Go(se), ul: h("#ul").checked };\n  (se && se.sty && se.sty.length > 1 && o.indexOf("\\n") < 0 && !styleTouched() && (f.runs = runsFor(se, o)),\n  se\n    ? ((f.ox = se.ox),')
R('''      : (h("#sheet").hidden = !0);
};
h("#pg").addEventListener("click", (o) => {''','''      : (h("#sheet").hidden = !0));
};
h("#pg").addEventListener("click", (o) => {''')
R('((h("#del").hidden = !1), (h("#sheet").hidden = !1), h("#tx").focus());\n}\nh("#cancel").onclick','((h("#del").hidden = !1), (se.init = initSnap()), (h("#sheet").hidden = !1), h("#tx").focus());\n}\nh("#cancel").onclick')
R('''      let e = rn(
        Gn(r),
        "bx mt" + (o && o.p === n.p && o.k === n.k ? " act" : ""),
      );
      e.style.pointerEvents = "none";
    });''','''      let cls = "bx mt" + (o && o.p === n.p && o.k === n.k ? " act" : ""),
        t = Gn(r),
        re = hd(),
        m,
        any = !1;
      for (re.lastIndex = 0; (m = re.exec(r.t)) !== null; ) {
        if (m[0].length === 0) {
          re.lastIndex++;
          continue;
        }
        let a1 = r.xs && r.xs[m.index],
          b1 = r.xs && r.xs[m.index + m[0].length - 1];
        ((rn(a1 && b1 ? [a1[0] - 0.6, t[1], b1[1] + 0.6, t[3]] : t, cls).style.pointerEvents = "none"), (any = !0));
      }
      any || (rn(t, cls).style.pointerEvents = "none");
    });''')
R('(pe === "edit" && (n.onclick = () => Pu(Ce.indexOf(o))),','(pe === "edit" &&\n          (n.onclick = () => {\n            const q = ld.find((z) => z.ls.includes(o));\n            q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? ju(q) : Pu(Ce.indexOf(o));\n          }),')
R('''            l.push({
              ...eo(p[w], 0, 0),
              txt: p[w].t.replace(hd(), () => n).trimEnd(),
            }));''','''            l.push(
              (() => {
                const nt = p[w].t.replace(hd(), () => n).trimEnd();
                return { ...eo(p[w], 0, 0), txt: nt, runs: runsFor(p[w], nt) };
              })(),
            ));''')
a+='''
// ---- style runs (keep bold labels, mixed colours etc. when editing/moving a line)
function Rk(r, ch, f, sz, col, q) {
  const key = f.getName() + "|" + sz + "|" + col.join(",") + "|" + f.isBold() + "|" + f.isItalic();
  let si;
  if (ch === " " && r.sk.length) si = r.sk[r.sk.length - 1];
  else {
    si = r.sty.findIndex((s) => s.key === key);
    if (si < 0) {
      si = r.sty.length;
      r.sty.push({ key, fo: f, f: f.getName(), s: sz, col, bold: f.isBold(), it: f.isItalic() });
    }
  }
  (r.sk.push(si), r.xs.push([q[0], q[2]]));
}
function runsFor(l, nt) {
  const sty = l.sty, sk = l.sk;
  if (!sty || sty.length < 2) return null;
  const old = l.t.trimEnd();
  let p = 0;
  while (p < old.length && p < nt.length && old[p] === nt[p]) p++;
  let s = 0;
  while (s < old.length - p && s < nt.length - p && old[old.length - 1 - s] === nt[nt.length - 1 - s]) s++;
  const removed = old.length - p - s, idx = [];
  for (let i = 0; i < nt.length; i++) {
    if (i < p) idx.push(sk[i]);
    else if (i >= nt.length - s) idx.push(sk[old.length - (nt.length - i)]);
    else idx.push(removed > 0 ? sk[p] : p > 0 ? sk[p - 1] : sk[0]);
  }
  const runs = [];
  for (let i = 0; i < nt.length; i++) {
    const st = sty[idx[i]], last = runs[runs.length - 1];
    if (last && last.si === idx[i]) last.txt += nt[i];
    else runs.push({ si: idx[i], txt: nt[i], size: st.s, col: yi(st.col), fam: st.fam, fo: st.fo, bold: st.bold, it: st.it });
  }
  return runs.length ? runs : null;
}
function initSnap() {
  return { sz: h("#sz").value, fam: h("#fam").value, bd: h("#bd").checked, it: h("#it").checked, cl: h("#cl").value };
}
function styleTouched() {
  const i = se && se.init;
  return !!i && (h("#sz").value !== i.sz || h("#fam").value !== i.fam || h("#bd").checked !== i.bd || h("#it").checked !== i.it || h("#cl").value !== i.cl);
}
'''
open(P,'w').write(a);print("applied")
