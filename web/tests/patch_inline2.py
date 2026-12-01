# Rich in-place editor: contenteditable box that shows each run's real style
D="/mnt/user-data/outputs/source/"
a=open(D+"app.js").read()
old='lines: [{ oy: s.oy, s: s.s, t: s.t.trimEnd(), xs: s.xs }] };'
if old in a:
    a=a.replace(old,'lines: [{ oy: s.oy, s: s.s, t: s.t.trimEnd(), xs: s.xs, sk: s.sk, sty: (s.sty || []).map((x) => ({ bold: x.bold, it: x.it, col: Qr(x.col), s: x.s, f: x.f, fam: x.fam })) }] };')
    open(D+"app.js","w").write(a);print("app.js: line styles passed to editor")
x=open(D+"extras.js").read()
i=x.index("// ================= In-place text editor")
x=x[:i]+r'''// ================= In-place text editor (Adobe / Sejda style) =================
(function () {
  const pg = $("#pg");
  if (!pg || !$("#tx")) return;
  const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = { trash: SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'), x: SVG('<path d="M6 6l12 12M18 6L6 18"/>'), ok: SVG('<path d="M5 12.5l4.5 4.5L19 7"/>') };
  const ov = document.createElement("div");
  ov.id = "inl"; ov.hidden = true; ov.spellcheck = false; ov.setAttribute("role", "textbox"); ov.setAttribute("aria-multiline", "true"); ov.setAttribute("aria-label", "Edit text");
  ov.contentEditable = "plaintext-only"; if (ov.contentEditable !== "plaintext-only") ov.contentEditable = "true";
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
  for (const k in box) box[k][0].onclick = () => { const c = $(box[k][1]); c.checked = !c.checked; c.dispatchEvent(new Event("input", { bubbles: true })); c.dispatchEvent(new Event("change", { bubbles: true })); flatten(); restyle(); ov.focus(); };

  const FAM = { Helv: 'Helvetica, Arial, "Liberation Sans", "Nimbus Sans", sans-serif', TiRo: '"Times New Roman", Times, "Liberation Serif", serif', Cour: '"Courier New", Courier, "Liberation Mono", monospace' };
  let info = null, init = null, open = false, suppress = false, lastPt = null, bg = "#fff", rich = false;
  const snapStyle = () => ({ sz: $("#sz").value, fam: $("#fam").value, bd: $("#bd").checked, it: $("#it").checked, ul: $("#ul").checked, cl: $("#cl").value });
  const famFor = (font, fam) => {
    let n = (font || "").replace(/^[A-Z]{6}\+/, "").split(/[,-]/)[0].replace(/(PSMT|MT|PS)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
    return (n ? `"${n}", ` : "") + (FAM[fam] || FAM.Helv);
  };
  const family = () => { const v = $("#fam").value; return v !== "ORIG" ? FAM[v] || FAM.Helv : famFor(info.font, info.fam); };
  const size = () => parseFloat($("#sz").value) || info.size;
  const getText = () => ov.textContent.replace(/ /g, " ");
  function setPlain(t) { ov.textContent = t; rich = false; }
  function renderRuns(L) {
    const t = L.t, sk = L.sk, sty = L.sty;
    if (!sk || !sty || sty.length < 2) return setPlain(t);
    ov.textContent = ""; let i = 0;
    while (i < t.length) {
      let j = i; while (j < t.length && sk[j] === sk[i]) j++;
      const st = sty[sk[i]] || {}, sp = document.createElement("span");
      sp.textContent = t.slice(i, j); sp.style.fontWeight = st.bold ? "700" : "400"; sp.style.fontStyle = st.it ? "italic" : "normal";
      sp.style.color = st.col || ""; sp.style.fontSize = (st.s && info.size ? st.s / info.size : 1) + "em"; sp.style.fontFamily = famFor(st.f, st.fam);
      ov.appendChild(sp); i = j;
    }
    rich = true;
  }
  function flatten() { if (rich) { const c = caretGet(); setPlain(getText()); caretSet(c); } }
  function caretGet() { const s = getSelection(); if (!s.rangeCount || !ov.contains(s.anchorNode)) return getText().length; const r = document.createRange(); r.selectNodeContents(ov); r.setEnd(s.anchorNode, s.anchorOffset); return r.toString().length; }
  function caretSet(n) {
    const w = document.createTreeWalker(ov, NodeFilter.SHOW_TEXT); let node, left = n, last = null;
    while ((node = w.nextNode())) { last = node; if (left <= node.length) { const r = document.createRange(); r.setStart(node, left); r.collapse(true); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return; } left -= node.length; }
    const r = document.createRange(); if (last) r.setStart(last, last.length); else r.setStart(ov, 0); r.collapse(true); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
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
      ov.style.whiteSpace = "pre"; ov.style.width = "max-content";
      const need = ov.offsetWidth + 6;
      ov.style.width = Math.min(maxW, Math.max(need, (info.w0 || 50) * k + 2 * pad)) + "px";
    }
    ov.style.whiteSpace = "pre-wrap"; ov.style.minHeight = info.n * LH + "px";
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
  window.__inl = (i) => {
    info = i; open = true; window.__inlBusy = true;
    const t = $("#tx").value;
    if (i.kind === "line" && i.lines[0] && i.lines[0].t === t) renderRuns(i.lines[0]); else setPlain(t);
    init = { t, ...snapStyle() };
    ov.dataset.ph = i.kind === "add" ? "Type here" : ""; bg = sampleBg(); ov.hidden = false;
    document.body.classList.add("inl-open");
    restyle();
    const k = pg.offsetWidth / info.W;
    if (matchMedia("(pointer:coarse)").matches && size() * k < 10) {
      let steps = Math.min(3, Math.ceil(Math.log(11 / (size() * k)) / Math.log(1.5)));
      while (steps-- > 0) $("#zi") && $("#zi").click();
      setTimeout(() => { layout(); ov.scrollIntoView({ block: "center", inline: "nearest" }); place(); }, 420);
    }
    requestAnimationFrame(() => { ov.focus({ preventScroll: true }); caretSet(caretIndex()); place(); });
  };
  window.__inlText = () => (open ? getText() : null);
  const changed = () => { const s = snapStyle(); return getText() !== init.t || Object.keys(s).some((k) => s[k] !== init[k]); };
  function close() { open = false; info = null; ov.hidden = true; tb.hidden = true; ov.textContent = ""; document.body.classList.remove("inl-open"); setTimeout(() => { window.__inlBusy = false; }, 0); }
  function commit() {
    if (!open) return;
    if (!changed() || (info.kind === "add" && !getText().trim())) return cancel();
    $("#tx").value = getText(); close(); ok.click();
  }
  function cancel() { if (!open) return; close(); can.click(); }
  const ins = (s) => { if (!document.execCommand("insertText", false, s)) { const r = getSelection().getRangeAt(0); r.deleteContents(); r.insertNode(document.createTextNode(s)); r.collapse(false); } };
  ov.addEventListener("paste", (e) => { e.preventDefault(); ins((e.clipboardData || window.clipboardData).getData("text/plain").replace(/\r\n?/g, "\n")); });
  ov.addEventListener("drop", (e) => e.preventDefault());
  ov.addEventListener("input", () => { if (ov.querySelector("div,br,p")) { const c = caretGet(); setPlain(ov.innerText.replace(/\n$/, "")); caretSet(c); } const t = $("#tx"); t.value = getText(); t.dispatchEvent(new Event("input", { bubbles: true })); ov.classList.toggle("empty", !getText()); layout(); });
  ov.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); }
    else if (e.key === "Enter") {
      e.preventDefault(); e.stopPropagation();
      if (e.ctrlKey || e.metaKey || (!e.shiftKey && info && info.kind === "line")) commit(); else { flatten(); ins("\n"); }
    }
  });
  ok.addEventListener("click", (e) => { if (!open) return; if (!changed() || (info.kind === "add" && !getText().trim())) { e.stopImmediatePropagation(); cancel(); } else { $("#tx").value = getText(); close(); } }, true);
  can.addEventListener("click", () => { if (open) close(); }, true);
  del.addEventListener("click", () => { if (open) close(); }, true);
  for (const id of ["#fam", "#sz", "#cl"]) { const f = () => { flatten(); restyle(); }; $(id).addEventListener("input", f); $(id).addEventListener("change", f); }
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
open(D+"extras.js","w").write(x);print("extras.js: rich editor")
h=open(D+"head.html").read()
old='#inl::placeholder{color:#9aa0aa}'
if old in h:
    h=h.replace(old,'#inl{display:block;cursor:text;word-break:normal;overflow-wrap:break-word}#inl:empty::before{content:attr(data-ph);color:#9aa0aa;pointer-events:none}#inl span{line-height:inherit}')
    open(D+"head.html","w").write(h);print("head.html: rich editor styles")
