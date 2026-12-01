# v18: Edit = edit + drag-to-move (whole paragraph) + images; ¶ toggle; single Table mode with floating menu
D="/mnt/user-data/outputs/source/"
a=open(D+"app.js").read()
def R(old,new,cnt=1):
    global a
    assert old in a,("MISSING",old[:110])
    a=a.replace(old,new,cnt)
if "function eDown(" not in a:
    # 1 edit-mode boxes: drag to move, click to edit; images clickable underneath text
    R('''    Ce.forEach((o) => {
      let n = rn(Gn(o), "bx");
      (pe === "edit" &&
          (n.onclick = () => {
            const q = ld.find((z) => z.ls.includes(o));
            q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? ju(q) : Pu(Ce.indexOf(o));
          }),
        pe === "move" && (n.onpointerdown = (r) => Ru(r, n, o)));
    });''','''    pe === "edit" &&
      Rt.forEach((im, k) => {
        if ((im.r[2] - im.r[0]) * (im.r[3] - im.r[1]) > 0.6 * Me * Ze) return;
        let e = rn(im.r, "ib eimg");
        ((e.title = "Click to move or resize this picture"),
          (e.onclick = () => {
            Date.now() - (window.__movedAt || 0) < 500 ||
              ((window.__imgFromEdit = !0), h("[data-m=img]").click(), Dd(k));
          }));
      });
    Ce.forEach((o) => {
      let n = rn(Gn(o), "bx");
      (pe === "edit" &&
          ((n.__ln = o),
          (n.onpointerdown = (r) => eDown(r, o)),
          (n.onclick = () => {
            if (Date.now() - (window.__movedAt || 0) < 500) return;
            window.__lastLine = o;
            const q = ld.find((z) => z.ls.includes(o));
            q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? ju(q) : Pu(Ce.indexOf(o));
          })),
        pe === "move" && (n.onpointerdown = (r) => Ru(r, n, o)));
    });''')
    # 2 table: one mode, remember click x, Delete column in the row menu
    R('''          r.onclick = () => ku(n);''','''          r.onclick = (ev) => {
            const pr = h("#pg").getBoundingClientRect();
            ((window.__rowX = ne[0] + ((ev.clientX - pr.left) / pr.width) * Me), ku(n));
          };''')
    R('''  ((h("#rt").textContent = o.ls.length
    ? `Delete this row (${o.ls.length} cells)?`
    : "Delete this empty row?"),''','''  const tm = Yt[o.tb] && Yt[o.tb][0].tm,
    cs = tm && tm.ruled && tm.cols && tm.cols.length >= 3 ? tm.cols : null,
    x = window.__rowX;
  let cj = -1;
  if (cs && x != null) for (let j = 0; j < cs.length - 1; j++) x >= cs[j].x && x < cs[j + 1].x && (cj = j);
  ((window.__rowCol = cj >= 0 ? { t: Yt[o.tb], j: cj } : null),
    (h("#rcol").hidden = cj < 0),
    (h("#rcol").textContent = "Delete column " + (cj + 1)),
    (h("#rt").textContent = o.ls.length
    ? `Row ${o.i + 1} \\u00b7 ${o.ls.length} cell${o.ls.length > 1 ? "s" : ""}`
    : "Empty row"),''')
    R('h("#cdel").onclick = () => {','h("#rcol").onclick = () => {\n  window.__rowCol && ((yd = window.__rowCol), (h("#rs").hidden = !0), h("#cdel").onclick());\n};\nh("#cdel").onclick = () => {')
    # 3 hints
    R('edit: "Click text to edit it, or click empty space to add new text",','edit: "Click text to edit it, drag it to move it, or click empty space to add text",')
    a=a.replace('rows: "Tap a highlighted table row to delete it"','rows: "Click a table row for row and column options"')
    # 4 drag-to-move in edit mode + paragraph switch
    a+='''
// ---- Edit mode: drag a line (or a whole plain paragraph) to move it; touch needs a short press first
let eDr = null;
function eGroup(o) {
  const q = ld.find((z) => z.ls.includes(o));
  return q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? q.ls : [o];
}
function eDown(ev, o) {
  if (eDr || !ev.isPrimary || ev.button > 0 || window.__inlBusy) return;
  eDr = { o, grp: eGroup(o), sx: ev.pageX, sy: ev.pageY, mv: !1, dx: 0, dy: 0, touch: ev.pointerType === "touch", armed: ev.pointerType !== "touch" };
  if (eDr.touch) {
    const d = eDr;
    d.tm = setTimeout(() => {
      eDr === d && ((d.armed = !0), eMark(d), navigator.vibrate && navigator.vibrate(12));
    }, 380);
  }
}
function eMark(d) {
  ((d.els = [...h("#boxes").children].filter((e) => e.__ln && d.grp.includes(e.__ln))), d.els.forEach((e) => e.classList.add("drg")));
}
window.addEventListener("pointermove", (ev) => {
  if (!eDr) return;
  const k = Me / Co(), px = ev.pageX - eDr.sx, py = ev.pageY - eDr.sy;
  if (!eDr.armed) {
    Math.hypot(px, py) > 8 && (clearTimeout(eDr.tm), (eDr = null));
    return;
  }
  if (!eDr.mv && Math.hypot(px, py) > 6) ((eDr.mv = !0), eDr.els || eMark(eDr));
  if (!eDr.mv) return;
  const R = eDr.grp.map(Gn),
    gb = [Math.min(...R.map((r) => r[0])), Math.min(...R.map((r) => r[1])), Math.max(...R.map((r) => r[2])), Math.max(...R.map((r) => r[3]))],
    [dx, dy] = sd(eDr.grp.length > 1 ? { b: gb, oy: eDr.grp[0].oy } : eDr.o, px * k, py * k, new Set(eDr.grp));
  ((eDr.dx = dx), (eDr.dy = dy));
  for (const e of eDr.els) e.style.transform = `translate(${dx / k}px,${dy / k}px)`;
});
h("#pg").addEventListener("touchmove", (ev) => { eDr && eDr.armed && ev.cancelable && ev.preventDefault(); }, { passive: !1 });
h("#pg").addEventListener("contextmenu", (ev) => { eDr && ev.preventDefault(); });
function eUp(ev) {
  if (!eDr) return;
  const g = eDr;
  if (((eDr = null), clearTimeout(g.tm), g.els && g.els.forEach((e) => e.classList.remove("drg")), !g.mv)) return;
  if ((ad(), (window.__movedAt = Date.now()), ev.type === "pointercancel" || (Math.abs(g.dx) < 0.01 && Math.abs(g.dy) < 0.01))) {
    qe();
    return;
  }
  const m = new Map();
  (g.grp.forEach((l) => m.set("t" + Ce.indexOf(l), [g.dx, g.dy])), $o(m, g.grp.length > 1 ? "Paragraph moved. Save when done." : "Moved. Save when done."));
}
window.addEventListener("pointerup", eUp);
window.addEventListener("pointercancel", eUp);
// ---- floating toolbar asks to switch between one line and the whole paragraph
window.__inlSwitch = () => {
  if (!se) return;
  if (se.para) {
    const i = Ce.indexOf(window.__lastLine);
    i >= 0 && Pu(i);
  } else {
    const q = ld.find((z) => z.ls.includes(se));
    q && ((window.__lastLine = se), ju(q));
  }
};
'''
    # 5 tell the editor whether a switch is possible
    R('((i.bounds = ne), (i.W = Me), (i.H = Ze), (i.ocr = Kr), window.__inl && window.__inl(i));',
      '''(kind === "line" && ((window.__lastLine = s), (i.canPara = !!ld.find((z) => z.ls.length > 1 && z.ls.includes(s))))),
      kind === "para" && (i.canLine = !!window.__lastLine && s.ls.includes(window.__lastLine)),
      (i.bounds = ne), (i.W = Me), (i.H = Ze), (i.ocr = Kr), window.__inl && window.__inl(i);''')
    open(D+"app.js","w").write(a);print("app.js patched")
x=open(D+"extras.js").read()
if "__inlSwitch" not in x:
    def X(old,new):
        global x
        assert old in x,("MISSING extras",old[:90]);x=x.replace(old,new,1)
    X('const bB = btn("tg", "<b>B</b>", "Bold")','const bP = btn("tg pg", "\\u00b6", "Edit the whole paragraph"), bB = btn("tg", "<b>B</b>", "Bold")')
    X('row.append($("#fam"), $("#sz"), sep(), bB, bI, bU, $("#cl"), sep(), del, can, ok);','row.append($("#fam"), $("#sz"), sep(), bB, bI, bU, $("#cl"), bP, sep(), del, can, ok);\n  bP.onclick = () => window.__inlSwitch && window.__inlSwitch();')
    X('    init = { t, ...snapStyle() };','    init = { t, ...snapStyle() };\n    bP.hidden = !(i.canPara || i.canLine); bP.classList.toggle("on", i.kind === "para"); bP.title = i.kind === "para" ? "Edit just this line" : "Edit the whole paragraph"; bP.setAttribute("aria-label", bP.title);')
    # stop the press that closes the editor from also starting a drag on stale text
    X('    const onPage = pg.contains(e.target); commit(); suppress = onPage;','    const onPage = pg.contains(e.target); commit(); suppress = onPage; if (onPage) e.stopPropagation();')
    x+=r'''
// ---- return to Edit after editing a picture picked in Edit mode
(function () {
  const ip1 = $("#ip1"); if (!ip1) return;
  new MutationObserver(() => {
    if (window.__imgFromEdit && ip1.hidden && /^img/.test($("#pg").className)) { window.__imgFromEdit = false; setTimeout(() => { const b = document.querySelector("[data-m=edit]"); b && b.click(); }, 0); }
  }).observe(ip1, { attributes: true, attributeFilter: ["hidden"] });
  document.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.m !== "img") window.__imgFromEdit = false; }, true));
})();
// ---- table row menu floats next to the row you clicked
(function () {
  const rs = $("#rs"), pg = $("#pg"); if (!rs || !pg) return;
  let pt = null;
  pg.addEventListener("pointerdown", (e) => { pt = [e.clientX, e.clientY]; }, true);
  const place = () => {
    if (rs.hidden || !pt) return;
    rs.classList.add("flt");
    const w = rs.offsetWidth, h = rs.offsetHeight, hb = document.querySelector("header").getBoundingClientRect().bottom;
    let top = pt[1] + 14; if (top + h > innerHeight - 8) top = Math.max(hb + 6, pt[1] - h - 14);
    rs.style.top = top + "px"; rs.style.left = Math.max(8, Math.min(pt[0] - w / 2, innerWidth - w - 8)) + "px";
  };
  new MutationObserver(place).observe(rs, { attributes: true, attributeFilter: ["hidden"] });
  addEventListener("resize", place);
  document.addEventListener("pointerdown", (e) => { if (!rs.hidden && !rs.contains(e.target) && !pg.contains(e.target)) $("#rcancel").click(); }, true);
})();
'''
    # help text
    x=x.replace("<li><b>Move</b>: drag a line. The grid and pink guides help you align it.</li><li><b>Paragraph</b>: edit a whole paragraph as one block; it re-wraps.</li>","<li>In <b>Edit</b>, drag text to move it (on a phone: press and hold, then drag). A paragraph moves as one block. The ¶ button switches between one line and the whole paragraph.</li><li>Click a picture in Edit to move or resize it.</li>")
    x=x.replace("<li><b>Table rows / cols</b>: delete, add, duplicate or move rows; delete columns.</li><li><b>Images</b>: move, resize, replace, delete or add pictures.</li>","<li><b>Table</b>: click a row to add, duplicate, move or delete it, or delete the column you clicked in.</li><li><b>Images</b>: add a new picture, or pick any picture (including full-page backgrounds).</li>")
    x=x.replace("<li><b>Add text</b>: tap anywhere on the page and type.</li>","<li>In <b>Edit</b>, click empty space to add new text.</li>")
    open(D+"extras.js","w").write(x);print("extras.js patched")
h=open(D+"head.html").read()
if '#rcol' not in h:
    def H(old,new):
        global h
        assert old in h,("MISSING head",old[:80]);h=h.replace(old,new,1)
    H('<div class="acts"><button id="rcancel">Cancel</button><button id="rdel" class="p">Delete row</button></div></div>','<div class="acts"><button id="rcancel">Cancel</button><button id="rcol" class="dg" hidden>Delete column</button><button id="rdel" class="p">Delete row</button></div></div>')
    H('<button data-m="rows">Table rows</button>','<button data-m="rows">Table</button>')
    k=h.rindex('</style>');h=h[:k]+'''
/* ---- v18: merged modes ---- */
.modes [data-m=move],.modes [data-m=para],.modes [data-m=cols]{display:none}
#pg.edit .bx.drg{background:var(--hl);outline:1.5px solid var(--ac);cursor:grabbing}
#pg.edit .eimg{border-color:transparent;background:none;cursor:pointer}
#pg.edit .eimg:hover{border-color:#1a9e5c;background:rgba(26,158,92,.08)}
#rs.flt{left:auto;right:auto;bottom:auto;width:min(360px,calc(100vw - 16px));border-radius:14px;border:1px solid var(--ln);box-shadow:0 10px 30px rgba(0,0,0,.22);padding:12px}
#rs.flt p{font-size:14px;margin:0 0 8px}#rs.flt label{font-size:13px;margin-bottom:8px}
#rs.flt .acts button{padding:8px 6px;font-size:14px}
#itb .tg.pg{font-size:17px}
'''+h[k:]
    open(D+"head.html","w").write(h);print("head.html patched")
