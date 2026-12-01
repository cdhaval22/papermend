# Phase 2b (extras.js): in-place editor with per-character styles, alignment, spacing, width handle
D="/mnt/user-data/outputs/source/"
x=open(D+"extras.js").read()
i=x.index("// ================= In-place text editor");j=x.index("// ---- return to Edit after editing a picture")
if "function readModel(" not in x[i:j]:
    NEW=r'''// ================= In-place text editor (Adobe / Sejda style) =================
(function () {
  const pg = $("#pg");
  if (!pg || !$("#tx")) return;
  const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = { trash: SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'), x: SVG('<path d="M6 6l12 12M18 6L6 18"/>'), ok: SVG('<path d="M5 12.5l4.5 4.5L19 7"/>'),
    left: SVG('<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'), center: SVG('<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'), right: SVG('<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>') };
  const ov = document.createElement("div");
  ov.id = "inl"; ov.hidden = true; ov.spellcheck = false; ov.setAttribute("role", "textbox"); ov.setAttribute("aria-multiline", "true"); ov.setAttribute("aria-label", "Edit text");
  ov.contentEditable = "plaintext-only"; if (ov.contentEditable !== "plaintext-only") ov.contentEditable = "true";
  pg.appendChild(ov);
  const hd = document.createElement("div"); hd.id = "inlh"; hd.hidden = true; hd.title = "Drag to change the width"; pg.appendChild(hd);
  const tb = document.createElement("div");
  tb.id = "itb"; tb.hidden = true; tb.setAttribute("role", "toolbar"); tb.setAttribute("aria-label", "Text formatting");
  document.body.appendChild(tb);
  const btn = (cls, html, title) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.innerHTML = html; b.title = title; b.setAttribute("aria-label", title); return b; };
  const sep = () => { const s = document.createElement("span"); s.className = "sep"; return s; };
  const bP = btn("tg pg", "¶", "Edit the whole paragraph"), bB = btn("tg", "<b>B</b>", "Bold (Ctrl+B)"), bI = btn("tg", "<i>I</i>", "Italic (Ctrl+I)"), bU = btn("tg", "<u>U</u>", "Underline (Ctrl+U)"), bA = btn("tg al", ICON.left, "Align left");
  const sp = document.createElement("select"); sp.id = "isp"; sp.title = "Line spacing";
  sp.innerHTML = '<option value="">↕ Auto</option><option value="1">↕ 1.0</option><option value="1.15">↕ 1.15</option><option value="1.5">↕ 1.5</option><option value="2">↕ 2.0</option>';
  const del = $("#del"), can = $("#cancel"), ok = $("#apply");
  del.innerHTML = ICON.trash; del.title = "Delete this text"; del.setAttribute("aria-label", "Delete this text");
  can.innerHTML = ICON.x; can.title = "Cancel (Esc)"; can.setAttribute("aria-label", "Cancel");
  ok.innerHTML = ICON.ok + "<span>Done</span>"; ok.title = "Apply (click outside or Ctrl+Enter)"; ok.setAttribute("aria-label", "Apply");
  $("#fam").title = "Font (whole box)"; $("#sz").title = "Size in pt (whole box)"; $("#cl").title = "Colour (selected words, or everything)";
  const row = document.createElement("div"); row.className = "r";
  row.append($("#fam"), $("#sz"), sep(), bB, bI, bU, $("#cl"), sep(), bA, sp, bP, sep(), del, can, ok);
  bP.onclick = () => window.__inlSwitch && window.__inlSwitch();
  tb.append(row, $("#wm"));
  // keep the text selection when pressing toolbar buttons
  tb.addEventListener("mousedown", (e) => { if (e.target.closest("button")) e.preventDefault(); });

  const FAM = { Helv: 'Helvetica, Arial, "Liberation Sans", "Nimbus Sans", sans-serif', TiRo: '"Times New Roman", Times, "Liberation Serif", serif', Cour: '"Courier New", Courier, "Liberation Mono", monospace' };
  let info = null, init = null, open = false, suppress = false, lastPt = null, bg = "#fff", saved = null, align = "left", customW = null;
  const famFor = (font, fam) => {
    let n = (font || "").replace(/^[A-Z]{6}\+/, "").split(/[,-]/)[0].replace(/(PSMT|MT|PS)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
    return (n ? `"${n}", ` : "") + (FAM[fam] || FAM.Helv);
  };
  const family = () => { const v = $("#fam").value; return v !== "ORIG" ? FAM[v] || FAM.Helv : famFor(info.font, info.fam); };
  const size = () => parseFloat($("#sz").value) || info.size;
  const getText = () => ov.textContent.replace(/ /g, " ");
  const S0 = () => (info && info.lines[0] && info.lines[0].sty) || null;
  // ---- per-character style model: {si: original style index or -1, b, i, u, c: overrides}
  function eff(st) {
    const S = S0(), s = st.si >= 0 && S && S[st.si];
    return { b: st.b != null ? st.b : s ? !!s.bold : $("#bd").checked, i: st.i != null ? st.i : s ? !!s.it : $("#it").checked, u: st.u != null ? st.u : $("#ul").checked,
      c: st.c || (s ? s.col : $("#cl").value), sz: s ? s.s : size(), f: s ? famFor(s.f, s.fam) : family() };
  }
  const plainSt = (st) => st.si === -1 && st.b == null && st.i == null && st.u == null && !st.c;
  function readModel() {
    const m = [], w = document.createTreeWalker(ov, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const spn = n.parentNode && n.parentNode.closest ? n.parentNode.closest("span[data-st]") : null;
      const st = spn && ov.contains(spn) ? JSON.parse(spn.dataset.st) : { si: -1 };
      for (const ch of n.data.replace(/ /g, " ")) m.push([ch, st]);
    }
    return m;
  }
  function paint(el, st) {
    const e = eff(st);
    el.style.fontWeight = e.b ? "700" : "400"; el.style.fontStyle = e.i ? "italic" : "normal"; el.style.textDecoration = e.u ? "underline" : "none";
    el.style.color = e.c; el.style.fontSize = e.sz / size() + "em"; el.style.fontFamily = e.f;
  }
  function renderModel(m) {
    ov.textContent = ""; let i = 0;
    while (i < m.length) {
      const k = JSON.stringify(m[i][1]); let j = i, t = "";
      while (j < m.length && JSON.stringify(m[j][1]) === k) { t += m[j][0]; j++; }
      if (plainSt(m[i][1])) ov.append(document.createTextNode(t));
      else { const s = document.createElement("span"); s.dataset.st = k; s.textContent = t; paint(s, m[i][1]); ov.append(s); }
      i = j;
    }
  }
  const repaint = () => ov.querySelectorAll("span[data-st]").forEach((s) => paint(s, JSON.parse(s.dataset.st)));
  function selOff() {
    const s = getSelection(); if (!s.rangeCount) return null; const r = s.getRangeAt(0);
    if (!ov.contains(r.startContainer) || !ov.contains(r.endContainer)) return null;
    const pre = document.createRange(); pre.selectNodeContents(ov); pre.setEnd(r.startContainer, r.startOffset);
    const a = pre.toString().length; return [a, a + r.toString().length];
  }
  function pos(n) {
    const w = document.createTreeWalker(ov, NodeFilter.SHOW_TEXT); let node, left = n, last = null;
    while ((node = w.nextNode())) { last = node; if (left <= node.length) return [node, left]; left -= node.length; }
    return last ? [last, last.length] : [ov, 0];
  }
  function setSel(a, b) { const r = document.createRange(), p = pos(a), q = pos(b == null ? a : b); r.setStart(p[0], p[1]); r.setEnd(q[0], q[1]); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  const caretSet = (n) => setSel(n);
  document.addEventListener("selectionchange", () => { if (!open) return; const o = selOff(); if (o) { saved = o; syncBtns(); } });
  function range() { const m = readModel(); return saved && saved[0] !== saved[1] ? [m, saved[0], saved[1]] : [m, 0, m.length]; }
  function syncBtns() {
    if (!open) return;
    const [m, a, b] = range(), part = m.slice(a, Math.max(b, a + 1)).filter(([ch]) => ch !== "\n");
    const all = (p) => part.length > 0 && part.every(([, st]) => eff(st)[p]);
    bB.classList.toggle("on", all("b")); bI.classList.toggle("on", all("i")); bU.classList.toggle("on", all("u"));
  }
  function applyStyle(p, val) {
    const [m, a, b] = range(); if (!m.length) return;
    if (val === "toggle") { const part = m.slice(a, b).filter(([ch]) => ch !== "\n"); val = !(part.length && part.every(([, st]) => eff(st)[p])); }
    for (let k = a; k < b; k++) m[k] = [m[k][0], { ...m[k][1], [p]: val }];
    const keep = saved; renderModel(m); ov.focus({ preventScroll: true });
    keep ? setSel(keep[0], keep[1]) : setSel(m.length); syncBtns(); layout();
  }
  // font or size changed for the whole box: keep bold/italic/underline/colour of each word, drop original fonts
  function toBase() { const m = readModel().map(([ch, st]) => { const e = eff(st); return [ch, { si: -1, b: e.b, i: e.i, u: e.u, c: e.c }]; }); const keep = selOff(); renderModel(m); keep && setSel(keep[0], keep[1]); }
  bB.onclick = () => applyStyle("b", "toggle"); bI.onclick = () => applyStyle("i", "toggle"); bU.onclick = () => applyStyle("u", "toggle");
  $("#cl").addEventListener("input", () => { if (open) applyStyle("c", $("#cl").value); });
  for (const id of ["#fam", "#sz"]) { const f = () => { if (!open) return; toBase(); restyle(); }; $(id).addEventListener("input", f); $(id).addEventListener("change", f); }
  const setAlign = (a) => { align = a; bA.innerHTML = ICON[a]; bA.title = "Align " + a + " (click to change)"; bA.setAttribute("aria-label", bA.title); ov.style.textAlign = a; };
  bA.onclick = () => { setAlign({ left: "center", center: "right", right: "left" }[align]); layout(); };
  sp.onchange = () => layout();
  function restyle() {
    if (!info) return;
    ov.style.fontFamily = family(); ov.style.fontWeight = $("#bd").checked ? "700" : "400"; ov.style.fontStyle = $("#it").checked ? "italic" : "normal";
    ov.style.textDecoration = $("#ul").checked ? "underline" : "none"; ov.style.color = $("#cl").value; ov.style.background = bg;
    repaint(); syncBtns(); layout();
  }
  function layout() {
    if (!info) return;
    const k = pg.offsetWidth / info.W, sz = size(), spc = parseFloat(sp.value), lead = spc ? sz * spc : info.lead * (sz / info.size), F = sz * k, LH = lead * k, pad = 2;
    ov.style.fontSize = F + "px"; ov.style.lineHeight = LH + "px";
    ov.style.left = (info.x - info.bounds[0]) * k - pad + "px";
    ov.style.top = (info.oy - (lead / 2 + 0.345 * sz) - info.bounds[1]) * k + "px";
    const maxW = Math.max(30, info.maxW) * k + 2 * pad;
    if (customW) ov.style.width = customW * k + 2 * pad + "px";
    else if (info.kind === "para") ov.style.width = maxW + "px";
    else {
      ov.style.whiteSpace = "pre"; ov.style.width = "max-content";
      const need = ov.offsetWidth + 6;
      ov.style.width = Math.min(maxW, Math.max(need, (info.w0 || 50) * k + 2 * pad)) + "px";
    }
    ov.style.whiteSpace = "pre-wrap"; ov.style.minHeight = info.n * LH + "px";
    sp.hidden = info.kind === "line" && getText().indexOf("\n") < 0 && !customW;
    hd.hidden = false; hd.style.left = ov.offsetLeft + ov.offsetWidth - 5 + "px"; hd.style.top = ov.offsetTop + "px"; hd.style.height = ov.offsetHeight + "px";
    place();
  }
  // width handle
  let hdr = null;
  hd.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); hd.setPointerCapture(e.pointerId); hdr = { x: e.clientX, w: ov.offsetWidth }; });
  hd.addEventListener("pointermove", (e) => { if (!hdr || !info) return; const k = pg.offsetWidth / info.W; customW = Math.max(20, (hdr.w + e.clientX - hdr.x - 4) / k); layout(); });
  hd.addEventListener("pointerup", () => { hdr = null; ov.focus({ preventScroll: true }); });
  function place() {
    if (!open) return;
    tb.hidden = false;
    const r = ov.getBoundingClientRect(), th = tb.offsetHeight, tw = tb.offsetWidth, hb = Math.max((document.querySelector("header") || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom, document.querySelector("#tbar") ? document.querySelector("#tbar").getBoundingClientRect().bottom : 0);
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
    const len = getText().length;
    if (!lastPt || !info.lines.length) return len;
    const x = info.bounds[0] + lastPt[0] * info.W, y = info.bounds[1] + lastPt[1] * info.H;
    let li = 0, best = 1e9;
    info.lines.forEach((l, i) => { const d = y < l.oy - 0.8 * l.s ? l.oy - 0.8 * l.s - y : y > l.oy + 0.25 * l.s ? y - l.oy - 0.25 * l.s : 0; if (d < best) { best = d; li = i; } });
    const L = info.lines[li]; let ci = 0;
    if (L.xs) for (let i = 0; i < Math.min(L.xs.length, L.t.length); i++) if ((L.xs[i][0] + L.xs[i][1]) / 2 < x) ci = i + 1;
    let off = 0; for (let i = 0; i < li; i++) off += info.lines[i].t.length + 1;
    return Math.min(len, off + ci);
  }
  const snapStyle = () => ({ sz: $("#sz").value, fam: $("#fam").value, bd: $("#bd").checked, it: $("#it").checked, ul: $("#ul").checked, cl: $("#cl").value });
  const state = () => JSON.stringify({ m: readModel(), s: snapStyle(), a: align, w: customW, sp: sp.value });
  window.__inl = (i) => {
    info = i; open = true; window.__inlBusy = true; window.__inlFmt = null; saved = null; customW = null; sp.value = ""; setAlign("left");
    const t = $("#tx").value, L = i.lines[0];
    if (i.kind === "line" && L && L.t === t && L.sk && L.sty && L.sty.length) renderModel([...t].map((ch, k) => [ch, { si: L.sk[k] != null ? L.sk[k] : -1 }]));
    else renderModel([...t].map((ch) => [ch, { si: -1 }]));
    bP.hidden = !(i.canPara || i.canLine); bP.classList.toggle("on", i.kind === "para"); bP.title = i.kind === "para" ? "Edit just this line" : "Edit the whole paragraph"; bP.setAttribute("aria-label", bP.title);
    ov.dataset.ph = i.kind === "add" ? "Type here" : ""; bg = sampleBg(); ov.hidden = false;
    document.body.classList.add("inl-open");
    restyle(); init = state();
    const k = pg.offsetWidth / info.W;
    if (matchMedia("(pointer:coarse)").matches && size() * k < 10) {
      let steps = Math.min(3, Math.ceil(Math.log(11 / (size() * k)) / Math.log(1.5)));
      while (steps-- > 0) $("#zi") && $("#zi").click();
      setTimeout(() => { layout(); ov.scrollIntoView({ block: "center", inline: "start" }); const sc = $("#scr"); if (sc) sc.scrollLeft = Math.max(0, sc.scrollLeft - 12); place(); }, 420);
    }
    requestAnimationFrame(() => { ov.focus({ preventScroll: true }); caretSet(caretIndex()); place(); });
  };
  window.__inlText = () => (open ? getText() : null);
  window.__inlSel = (a, b) => { if (open) { ov.focus(); setSel(a, b); saved = [a, b]; syncBtns(); } };
  const changed = () => state() !== init;
  // what to send to the app: runs when the text has mixed styles (or came from a mixed line)
  function payload() {
    const m = readModel(), E = m.map(([, st]) => eff(st)), key = (e) => [e.b, e.i, e.u, e.c, e.sz, e.f].join("|");
    const uniform = E.length > 0 && E.every((e) => key(e) === key(E[0])), richSrc = info.kind === "line" && S0() && S0().length > 1;
    let runs = null;
    if (uniform && !richSrc) {
      const e = E[0], set = (id, v) => { const c = $(id); if (c.checked !== v) c.checked = v; };
      set("#bd", e.b); set("#it", e.i); set("#ul", e.u);
      if (/^#/.test(e.c)) $("#cl").value = e.c; else { const mm = String(e.c).match(/\d+/g); if (mm) $("#cl").value = "#" + mm.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join(""); }
    } else if (m.length) {
      runs = []; let cur = null;
      for (const [ch, st] of m) { const k = JSON.stringify(st); if (cur && cur.k === k) cur.t += ch; else { cur = { k, t: ch, si: st.si, b: st.b, i: st.i, u: st.u, c: st.c && /^#/.test(st.c) ? st.c : undefined }; runs.push(cur); } }
      runs.forEach((r) => delete r.k);
    }
    return { runs, align, width: customW, spacing: parseFloat(sp.value) || null };
  }
  function prep() { window.__inlFmt = payload(); $("#tx").value = getText(); setTimeout(() => { window.__inlFmt = null; }, 0); }
  function close() { open = false; info = null; ov.hidden = true; hd.hidden = true; tb.hidden = true; ov.textContent = ""; document.body.classList.remove("inl-open"); setTimeout(() => { window.__inlBusy = false; }, 0); }
  function commit() {
    if (!open) return;
    if (!changed() || (info.kind === "add" && !getText().trim())) return cancel();
    prep(); close(); ok.click();
  }
  function cancel() { if (!open) return; close(); can.click(); }
  const ins = (s) => { if (!document.execCommand("insertText", false, s)) { const r = getSelection().getRangeAt(0); r.deleteContents(); r.insertNode(document.createTextNode(s)); r.collapse(false); } };
  ov.addEventListener("paste", (e) => { e.preventDefault(); ins((e.clipboardData || window.clipboardData).getData("text/plain").replace(/\r\n?/g, "\n")); });
  ov.addEventListener("drop", (e) => e.preventDefault());
  ov.addEventListener("input", () => { if (ov.querySelector("div,br,p")) { const c = selOff(); renderModel(readModel().filter(([ch]) => ch !== "​")); c && setSel(c[0]); } const t = $("#tx"); t.value = getText(); t.dispatchEvent(new Event("input", { bubbles: true })); ov.classList.toggle("empty", !getText()); layout(); });
  ov.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); }
    else if (mod && (k === "b" || k === "i" || k === "u")) { e.preventDefault(); e.stopPropagation(); saved = selOff(); applyStyle(k, "toggle"); }
    else if (e.key === "Enter") {
      e.preventDefault(); e.stopPropagation();
      if (mod || (!e.shiftKey && info && info.kind === "line")) commit(); else ins("\n");
    }
  });
  ok.addEventListener("click", (e) => { if (!open) return; if (!changed() || (info.kind === "add" && !getText().trim())) { e.stopImmediatePropagation(); cancel(); } else { prep(); close(); } }, true);
  can.addEventListener("click", () => { if (open) close(); }, true);
  del.addEventListener("click", () => { if (open) close(); }, true);
  new MutationObserver(() => { if ($("#sheet").hidden && open) close(); }).observe($("#sheet"), { attributes: true, attributeFilter: ["hidden"] });
  pg.addEventListener("pointerdown", (e) => { const r = pg.getBoundingClientRect(); lastPt = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }, true);
  document.addEventListener("pointerdown", (e) => {
    suppress = false;
    if (!open || ov.contains(e.target) || tb.contains(e.target) || hd.contains(e.target)) return;
    const onPage = pg.contains(e.target); commit(); suppress = onPage; if (onPage) e.stopPropagation();
    if (onPage) setTimeout(() => { suppress = false; }, 700);
  }, true);
  document.addEventListener("click", (e) => { if (suppress && pg.contains(e.target)) { suppress = false; e.stopPropagation(); e.preventDefault(); } }, true);
  new ResizeObserver(() => open && layout()).observe(pg);
  addEventListener("resize", place); addEventListener("scroll", place, true);
})();

'''
    x=x[:i]+NEW+x[j:]
    x=x.replace('if (e.target.closest(".bx,.eimg,#inl,.ih,.im")) return;','if (e.target.closest(".bx,.eimg,#inl,#inlh,.ih,.im")) return;')
    open(D+"extras.js","w").write(x);print("extras.js editor rewritten")
h=open(D+"head.html").read()
if "#inlh{" not in h:
    k=h.rindex('</style>');h=h[:k]+'''
/* ---- phase 2: editor extras ---- */
#inlh{position:absolute;z-index:7;width:10px;cursor:ew-resize;border-radius:3px;background:linear-gradient(90deg,transparent 3px,var(--ac) 3px,var(--ac) 7px,transparent 7px);opacity:.55;touch-action:none}
#inlh:hover{opacity:1}
#itb #isp{width:auto;max-width:96px;padding:6px;height:34px;background:var(--bg)}
#itb .tg.al svg{display:block}
'''+h[k:];open(D+"head.html","w").write(h);print("head.html styles")
