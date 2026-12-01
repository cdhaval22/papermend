# In-place editor hooks in app.js + inline editor layer in extras.js + styles in head.html
import sys
D="/mnt/user-data/outputs/source/"
a=open(D+"app.js").read()
if "function inlOpen(" not in a:
    def R(old,new,cnt=1):
        global a
        assert old in a,("MISSING",old[:100])
        a=a.replace(old,new,cnt)
    R('((h("#del").hidden = !1), (se.init = initSnap()), (h("#sheet").hidden = !1), h("#tx").focus());\n}\nh("#cancel").onclick',
      '((h("#del").hidden = !1), (se.init = initSnap()), (h("#sheet").hidden = !1), h("#tx").focus(), inlOpen("line"));\n}\nh("#cancel").onclick')
    R('    (h("#sheet").hidden = !1),\n    h("#tx").focus());\n}\nfunction Nu()','    (h("#sheet").hidden = !1),\n    h("#tx").focus(),\n    inlOpen("para"));\n}\nfunction Nu()')
    R('    (h("#sheet").hidden = !1),\n    h("#tx").focus());\n});\nfunction ku(','    (h("#sheet").hidden = !1),\n    h("#tx").focus(),\n    inlOpen("add"));\n});\nfunction ku(')
    R('if (pe !== "add" || !j) return;','if ((pe !== "add" && pe !== "edit") || !j || window.__inlBusy || (o.target.closest && o.target.closest(".bx,#inl"))) return;')
    R('edit: "Tap a line of text to edit it",','edit: "Click text to edit it, or click empty space to add new text",')
    a+='''
// ---- hand the open text editor over to the in-place editor layer (extras.js)
function inlOpen(kind) {
  try {
    const s = se;
    let i;
    if (kind === "add") {
      const sz = parseFloat(h("#sz").value) || 12;
      i = { kind, x: Zr[0], oy: Zr[1] + sz * 0.9, size: sz, lead: sz * 1.2, w0: 0, maxW: ne[2] - 18 - Zr[0], n: 1, font: "", fam: "Helv", lines: [] };
    } else if (kind === "para") {
      i = { kind, x: s.ox, oy: s.oy, size: s.s, lead: s.lead, w0: s.w, maxW: s.w, n: s.ls.length, box: s.b, font: s.ls[0].f || "", fam: s.fam,
        lines: s.ls.map((l) => ({ oy: l.oy, s: l.s, t: l.t.trim(), xs: l.xs })) };
    } else {
      const g = Gn(s);
      i = { kind, x: s.ox, oy: s.oy, size: s.s, lead: s.s * 1.2, w0: g[2] - s.ox, maxW: ne[2] - 18 - s.ox, n: 1, box: g, font: s.f || "", fam: s.fam,
        lines: [{ oy: s.oy, s: s.s, t: s.t.trimEnd(), xs: s.xs }] };
    }
    ((i.bounds = ne), (i.W = Me), (i.H = Ze), (i.ocr = Kr), window.__inl && window.__inl(i));
  } catch (e) {
    console.warn("inline editor", e);
  }
}
'''
    open(D+"app.js","w").write(a);print("app.js hooks added")
x=open(D+"extras.js").read()
if "In-place text editor" not in x:
    x+=r'''
// ================= In-place text editor (Adobe / Sejda style) =================
(function () {
  const pg = $("#pg");
  if (!pg || !$("#tx")) return;
  const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = { trash: SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'), x: SVG('<path d="M6 6l12 12M18 6L6 18"/>'), ok: SVG('<path d="M5 12.5l4.5 4.5L19 7"/>') };
  const ov = document.createElement("textarea");
  ov.id = "inl"; ov.hidden = true; ov.spellcheck = false; ov.setAttribute("aria-label", "Edit text");
  pg.appendChild(ov);
  const tb = document.createElement("div");
  tb.id = "itb"; tb.hidden = true; tb.setAttribute("role", "toolbar"); tb.setAttribute("aria-label", "Text formatting");
  document.body.appendChild(tb);
  const btn = (cls, html, title) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.innerHTML = html; b.title = title; b.setAttribute("aria-label", title); return b; };
  const sep = () => { const s = document.createElement("span"); s.className = "sep"; return s; };
  const bB = btn("tg", "<b>B</b>", "Bold"), bI = btn("tg", "<i>I</i>", "Italic"), bU = btn("tg", "<u>U</u>", "Underline");
  const del = $("#del"), can = $("#cancel"), ok = $("#apply");
  del.innerHTML = ICON.trash; del.title = "Delete this text"; del.setAttribute("aria-label", "Delete this text");
  can.innerHTML = ICON.x; can.title = "Cancel (Esc)"; can.setAttribute("aria-label", "Cancel");
  ok.innerHTML = ICON.ok + "<span>Done</span>"; ok.title = "Apply (click outside or Ctrl+Enter)"; ok.setAttribute("aria-label", "Apply");
  $("#fam").title = "Font"; $("#sz").title = "Size (pt)"; $("#cl").title = "Text colour";
  const row = document.createElement("div"); row.className = "r";
  row.append($("#fam"), $("#sz"), sep(), bB, bI, bU, $("#cl"), sep(), del, can, ok);
  tb.append(row, $("#wm"));
  const box = { bd: [bB, "#bd"], it: [bI, "#it"], ul: [bU, "#ul"] };
  for (const k in box) box[k][0].onclick = () => { const c = $(box[k][1]); c.checked = !c.checked; c.dispatchEvent(new Event("input", { bubbles: true })); c.dispatchEvent(new Event("change", { bubbles: true })); restyle(); ov.focus(); };

  const FAM = { Helv: 'Helvetica, Arial, "Liberation Sans", "Nimbus Sans", sans-serif', TiRo: '"Times New Roman", Times, "Liberation Serif", serif', Cour: '"Courier New", Courier, "Liberation Mono", monospace' };
  let info = null, init = null, open = false, suppress = false, lastPt = null, bg = "#fff";
  const snapStyle = () => ({ sz: $("#sz").value, fam: $("#fam").value, bd: $("#bd").checked, it: $("#it").checked, ul: $("#ul").checked, cl: $("#cl").value });
  const family = () => {
    const v = $("#fam").value;
    if (v !== "ORIG") return FAM[v] || FAM.Helv;
    let n = (info.font || "").replace(/^[A-Z]{6}\+/, "").split(/[,-]/)[0].replace(/(PSMT|MT|PS)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
    return (n ? `"${n}", ` : "") + (FAM[info.fam] || FAM.Helv);
  };
  const size = () => parseFloat($("#sz").value) || info.size;
  function restyle() {
    if (!info) return;
    ov.style.fontFamily = family(); ov.style.fontWeight = $("#bd").checked ? "700" : "400"; ov.style.fontStyle = $("#it").checked ? "italic" : "normal";
    ov.style.textDecoration = $("#ul").checked ? "underline" : "none"; ov.style.color = $("#cl").value; ov.style.background = bg;
    for (const k in box) box[k][0].classList.toggle("on", $(box[k][1]).checked);
    layout();
  }
  function layout() {
    if (!info) return;
    const k = pg.offsetWidth / info.W, sz = size(), lead = info.lead * (sz / info.size), F = sz * k, LH = lead * k, pad = 2;
    ov.style.fontSize = F + "px"; ov.style.lineHeight = LH + "px";
    ov.style.left = (info.x - info.bounds[0]) * k - pad + "px";
    ov.style.top = (info.oy - (lead / 2 + 0.345 * sz) - info.bounds[1]) * k + "px";
    const maxW = Math.max(30, info.maxW) * k + 2 * pad;
    if (info.kind === "para") ov.style.width = maxW + "px";
    else {
      ov.style.whiteSpace = "pre"; ov.style.width = "0px";
      const need = ov.scrollWidth + 2 * pad + 4;
      ov.style.width = Math.min(maxW, Math.max(need, (info.w0 || 50) * k + 2 * pad)) + "px";
    }
    ov.style.whiteSpace = "pre-wrap"; ov.style.height = "0px";
    ov.style.height = Math.max(ov.scrollHeight, info.n * LH) + "px";
    place();
  }
  function place() {
    if (!open) return;
    tb.hidden = false;
    const r = ov.getBoundingClientRect(), th = tb.offsetHeight, tw = tb.offsetWidth, hb = (document.querySelector("header") || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom;
    let top = r.top - th - 10;
    if (top < hb + 4) top = r.bottom + 10;
    if (top + th > innerHeight - 4) top = Math.max(hb + 4, innerHeight - th - 4);
    tb.style.top = top + "px"; tb.style.left = Math.max(8, Math.min(r.left - 4, innerWidth - tw - 8)) + "px";
  }
  function sampleBg() {
    try {
      const img = $("#img"); if (!img.naturalWidth) return "#ffffff";
      const s = img.naturalWidth / info.W, b = info.box || [info.x, info.oy - info.size, info.x + 30, info.oy + 0.3 * info.size];
      const X0 = Math.max(0, Math.floor((b[0] - info.bounds[0]) * s) - 3), Y0 = Math.max(0, Math.floor((b[1] - info.bounds[1]) * s) - 3);
      const X1 = Math.min(img.naturalWidth, Math.ceil((b[2] - info.bounds[0]) * s) + 3), Y1 = Math.min(img.naturalHeight, Math.ceil((b[3] - info.bounds[1]) * s) + 3);
      const w = Math.max(1, X1 - X0), h = Math.max(1, Y1 - Y0), c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, X0, Y0, w, h, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, R = [], G = [], B = [];
      const push = (px, py) => { const i = (py * w + px) * 4; R.push(d[i]); G.push(d[i + 1]); B.push(d[i + 2]); };
      for (let px = 0; px < w; px++) { push(px, 0); push(px, h - 1); }
      for (let py = 0; py < h; py++) { push(0, py); push(w - 1, py); }
      const med = (v) => (v.sort((p, q) => p - q), v[v.length >> 1]);
      return `rgb(${med(R)},${med(G)},${med(B)})`;
    } catch { return "#ffffff"; }
  }
  function caretIndex() {
    if (!lastPt || !info.lines.length) return ov.value.length;
    const x = info.bounds[0] + lastPt[0] * info.W, y = info.bounds[1] + lastPt[1] * info.H;
    let li = 0, best = 1e9;
    info.lines.forEach((l, i) => { const d = y < l.oy - 0.8 * l.s ? l.oy - 0.8 * l.s - y : y > l.oy + 0.25 * l.s ? y - l.oy - 0.25 * l.s : 0; if (d < best) { best = d; li = i; } });
    const L = info.lines[li]; let ci = 0;
    if (L.xs) for (let i = 0; i < Math.min(L.xs.length, L.t.length); i++) if ((L.xs[i][0] + L.xs[i][1]) / 2 < x) ci = i + 1;
    let off = 0; for (let i = 0; i < li; i++) off += info.lines[i].t.length + 1;
    return Math.min(ov.value.length, off + ci);
  }
  window.__inl = (i) => {
    info = i; open = true; window.__inlBusy = true;
    ov.value = $("#tx").value; init = { t: ov.value, ...snapStyle() };
    ov.placeholder = i.kind === "add" ? "Type here" : ""; bg = sampleBg(); ov.hidden = false;
    document.body.classList.add("inl-open");
    restyle();
    const k = pg.offsetWidth / info.W;
    if (matchMedia("(pointer:coarse)").matches && size() * k < 10) {
      let steps = Math.min(3, Math.ceil(Math.log(11 / (size() * k)) / Math.log(1.5)));
      while (steps-- > 0) $("#zi") && $("#zi").click();
      setTimeout(() => { layout(); ov.scrollIntoView({ block: "center", inline: "nearest" }); place(); }, 420);
    }
    requestAnimationFrame(() => { ov.focus({ preventScroll: true }); const c = caretIndex(); ov.setSelectionRange(c, c); place(); });
  };
  const changed = () => { const s = snapStyle(); return ov.value !== init.t || Object.keys(s).some((k) => s[k] !== init[k]); };
  function close() { open = false; info = null; ov.hidden = true; tb.hidden = true; document.body.classList.remove("inl-open"); setTimeout(() => { window.__inlBusy = false; }, 0); }
  function commit() {
    if (!open) return;
    if (!changed() || (info.kind === "add" && !ov.value.trim())) return cancel();
    $("#tx").value = ov.value; close(); ok.click();
  }
  function cancel() { if (!open) return; close(); can.click(); }
  ov.addEventListener("input", () => { const t = $("#tx"); t.value = ov.value; t.dispatchEvent(new Event("input", { bubbles: true })); layout(); });
  ov.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); }
    else if (e.key === "Enter" && (e.ctrlKey || e.metaKey || (!e.shiftKey && info && info.kind === "line"))) { e.preventDefault(); e.stopPropagation(); commit(); }
  });
  ok.addEventListener("click", (e) => { if (!open) return; if (!changed() || (info.kind === "add" && !ov.value.trim())) { e.stopImmediatePropagation(); cancel(); } else { $("#tx").value = ov.value; close(); } }, true);
  can.addEventListener("click", () => { if (open) close(); }, true);
  del.addEventListener("click", () => { if (open) close(); }, true);
  for (const id of ["#fam", "#sz", "#cl"]) { $(id).addEventListener("input", restyle); $(id).addEventListener("change", restyle); }
  new MutationObserver(() => { if ($("#sheet").hidden && open) close(); }).observe($("#sheet"), { attributes: true, attributeFilter: ["hidden"] });
  pg.addEventListener("pointerdown", (e) => { const r = pg.getBoundingClientRect(); lastPt = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }, true);
  document.addEventListener("pointerdown", (e) => {
    suppress = false;
    if (!open || ov.contains(e.target) || tb.contains(e.target)) return;
    const onPage = pg.contains(e.target); commit(); suppress = onPage;
    if (onPage) setTimeout(() => { suppress = false; }, 700);
  }, true);
  document.addEventListener("click", (e) => { if (suppress && pg.contains(e.target)) { suppress = false; e.stopPropagation(); e.preventDefault(); } }, true);
  new ResizeObserver(() => open && layout()).observe(pg);
  addEventListener("resize", place); addEventListener("scroll", place, true);
})();
'''
    open(D+"extras.js","w").write(x);print("extras.js editor layer added")
h=open(D+"head.html").read()
if "#itb{" not in h:
    css='''
/* ---- in-place text editor ---- */
#sheet{display:none!important}
#inl{position:absolute;z-index:6;margin:0;padding:0 2px;border:0;border-radius:2px;resize:none;overflow:hidden;outline:2px solid var(--ac);outline-offset:1px;box-shadow:0 0 0 6px rgba(31,94,255,.14);caret-color:var(--ac);min-height:0;width:auto}
#inl::placeholder{color:#9aa0aa}
#itb{position:fixed;z-index:36;background:var(--sf);border:1px solid var(--ln);border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.2);padding:6px;max-width:calc(100vw - 16px)}
#itb .r{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
#itb select{width:auto;max-width:132px;padding:6px 8px;height:34px;background:var(--bg)}
#itb #sz{width:56px;padding:6px;height:34px;background:var(--bg)}
#itb #cl{width:34px;height:34px;padding:3px;border-radius:8px;flex:0 0 auto}
#itb button{padding:0 9px;min-width:34px;height:34px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;gap:4px;font-size:15px}
#itb button.tg.on{background:var(--ac);border-color:var(--ac);color:#fff}
#itb #apply{padding:0 12px}#itb #del{color:#d12f4a}
#itb .sep{width:1px;height:22px;background:var(--ln);margin:0 2px}
#itb #wm{font-size:12px;margin:6px 4px 0;max-width:340px}
#pg.edit,#pg.edit .bx{cursor:text}
.modes [data-m=add]{display:none}
'''
    k=h.rindex('</style>');h=h[:k]+css+h[k:]
    open(D+"head.html","w").write(h);print("styles added")
