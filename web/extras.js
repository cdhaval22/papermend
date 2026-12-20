// Extras: help screen, keyboard shortcuts, catch-all error message (DOM only)
const $=s=>document.querySelector(s),st=m=>{const e=$("#st");if(e)e.textContent=m};
window.addEventListener("error",e=>{if(e&&e.message&&!/ResizeObserver/.test(e.message))st("Something went wrong: "+e.message)});
window.addEventListener("unhandledrejection",e=>{const m=e&&e.reason&&(e.reason.message||String(e.reason));if(m)st("Something went wrong: "+m)});
const hp=document.createElement("div");hp.id="hp";hp.hidden=true;
hp.innerHTML=`<div class="sgb"><p style="font-size:16px">How to use this editor</p>
<h3>Text</h3><ul><li><b>Edit</b>: tap a line to change its text in place. Select a word to make just that word bold, italic, underlined or coloured. Change font and size, alignment and line spacing from the bar above the text; drag the box's right edge to make a paragraph wider or narrower. Enter applies a line; Shift+Enter starts a new line.</li><li>In <b>Edit</b>, click empty space to add new text.</li><li>In <b>Edit</b>, drag text to move it (on a phone: press and hold, then drag). A paragraph moves as one block. The ¶ button switches between one line and the whole paragraph.</li><li>Click a picture in Edit to move or resize it.</li><li>Right-click (or press and hold) text, a picture or empty space for a menu: edit, copy, cut, duplicate, delete, paste here.</li><li><b>Find</b>: find and replace across all pages, match whole words, or find all email addresses, phone numbers, long numbers or dates; <b>Redact all</b> removes every match from the file for good.</li><li>You can type in any Latin, Greek or Cyrillic alphabet and in Chinese, Japanese and Korean (Arabic, Hebrew, Hindi and Thai aren't supported yet).</li></ul>
<h3>Fonts</h3><ul><li>When the PDF's own font can't be reused (new letters, or bold/italic changed), the editor picks the closest font: free look-alikes are built in for Calibri, Cambria, Arial, Arial Narrow, Times New Roman, Courier New, Georgia, Verdana, Garamond and Comic Sans, plus about 20 popular fonts (Roboto, Open Sans, Montserrat, Inter…). Aptos uses Roboto and Segoe UI uses Noto Sans, the closest free matches.</li><li>Other Google Fonts (about 1,900) are downloaded automatically when a PDF uses them, or pick any from the font menu: <b>More fonts…</b>. Downloads are remembered in this browser.</li><li><b>Add a font file…</b> (.ttf or .otf) to use your own fonts; on desktop Chrome or Edge, <b>Fonts on this computer…</b> can use installed fonts.</li></ul>
<h3>Layout</h3><ul><li><b>Select</b> (in Edit): drag a box or Shift+click to pick several lines or images, then move, align, space evenly, copy, duplicate or delete them. Arrow keys nudge them 1 pt (Shift: 10 pt).</li><li><b>Table</b>: click a row to add, duplicate, move or delete it; add a column left or right of the one you clicked, delete it, or merge the cell with the next one.</li><li><b>Images</b>: add a new picture, or pick any picture (including full-page backgrounds) to move, resize, rotate, flip, crop, fade, replace or delete it.</li></ul>
<h3>Mark up and forms</h3><ul><li><b>Mark up</b>: highlight, draw, shapes, comments, tick and cross stamps (they snap into checkboxes), date, text stamp, signature (draw, type or upload a picture), stamps (Approved, Draft, Paid… or your own text).</li><li><b>Select / move</b> (in Mark up): tap a mark, drag it to move, drag its corner to resize (Shift keeps the shape); tap a comment to read or change its text. Date, text stamps and whiteout can be moved and deleted too. It is greyed out until the page has a mark.</li><li><b>Comment</b> (in Mark up): tap the page where the comment should go and type it. <b>All comments</b> lists every comment and mark in the file, page by page; tap one to go to it, edit or delete it.</li><li><b>Whiteout</b>: drag a box to cover something. It matches the background colour around the box; tap <b>Whiteout</b> again to switch to plain white. The text underneath stays in the file; use Redact to remove it.</li><li><b>Link</b>: drag over text, then enter a web address, an email or a page number. Click a blue box to change or remove a link.</li><li><b>Forms</b>: fill in form fields, or add text fields, checkboxes, dropdowns, lists and radio buttons (drag one box per option). <b>Detect fields</b> turns blank lines and boxes of a flat form into fields; <b>Field options</b> sets a field's name, text size, required and read-only.</li><li><b>Redact</b> (in Mark up): drag a box to remove everything under it for good.</li></ul>
<h3>Pages and saving</h3><ul><li><b>Pages</b>: thumbnails, rotate, delete, reorder, duplicate, insert PDFs, extract, <b>split</b> into several files (one .zip), <b>page size</b> (A4, Letter…), <b>bookmarks</b>, print, <b>OCR scanned pages</b> in 14 languages, watermark, page numbers, crop.</li><li>Open or drop several PDFs at once to combine them.</li><li><b>Scan</b> paper with the camera: the page edges are found and straightened, with Auto, Grayscale or Black &amp; white looks, and OCR if you want the text. <b>Pictures to PDF</b>: open or share photos and screenshots to make a PDF, or insert them into one from Pages. <b>Save as pictures</b> (Pages): pages as JPG or PNG.</li><li><b>Night mode</b> (menu) darkens pages for reading without changing the file. Files reopen on the page you were reading.</li><li><b>Save</b>: file name, title, author, subject, keywords, optimise, flatten, and password protection (choose "No password" to remove a password).</li></ul>
<h3>Tips</h3><ul><li>All pages scroll in one view; the thumbnails on the left (desktop) jump to a page or reorder pages by dragging. Zoom with + / −, Fit width, Fit page, Ctrl+scroll or pinch.</li><li>Drop a PDF anywhere to open it. Your work is saved as a draft in this browser and offered back next time (not for password-protected files).</li><li>In Edit, drag a box on empty space or Shift+click to select several items.</li><li>Undo and Redo cover every change.</li><li>Shortcuts: Ctrl+Z undo, Ctrl+Y redo, Ctrl+S save, Ctrl+C / X / V copy, cut and paste, Ctrl+D duplicate, Ctrl+A select everything, arrow keys nudge, Esc closes a panel, ? opens this help.</li><li>Your files stay on your device. On Android, <b>Share</b> and <b>Save a copy</b> can also send a file to Google Drive, Dropbox or any other app you have.</li></ul>
<p>Found a problem or have an idea? Use <b>Send feedback</b> below; it opens your email app with the app version already filled in.</p>
<p class="ft">PaperMend © 2026 Padmaforge. Free software under the GNU AGPL-3.0, with no warranty: <a id="srclink" href="https://github.com/cdhaval22/papermend" target="_blank" rel="noopener">source code</a> · <a href="#" id="liclink">open-source licences</a>. Powered by MuPDF (AGPL-3.0) and Tesseract OCR (Apache-2.0); fonts under the SIL Open Font License and similar free licences.</p>
<div class="acts" style="margin-top:12px"><button id="hpx" class="p">Close</button></div></div>`;
document.body.appendChild(hp);
const hb=document.createElement("button");hb.id="help";hb.textContent="?";hb.setAttribute("aria-label","Help");
const sv=$("#save");if(sv&&sv.parentNode)sv.parentNode.insertBefore(hb,sv);
const toggle=v=>{hp.hidden=v===undefined?!hp.hidden:!v};hb.onclick=()=>toggle(true);$("#hpx").onclick=()=>toggle(false);hp.addEventListener("click",e=>{if(e.target===hp)toggle(false)});
const click=id=>{const e=document.getElementById(id);if(e&&!e.disabled)e.click()};
const ESC=[["hp","hpx"],["sg","sgx"],["xp","xc"],["ocp","occ"],["svp","svc"],["fm","fmc"],["sheet","cancel"],["rs","rcancel"],["cs","ccancel"],["rdp","rdc"],["pgs","pgx"]];
document.addEventListener("keydown",e=>{const t=e.target,typing=t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable),k=(e.key||"").toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod&&k==="s"){e.preventDefault();click("save");return}
  if(mod&&!typing&&k==="z"){e.preventDefault();click(e.shiftKey?"redo":"undo");return}
  if(mod&&!typing&&k==="y"){e.preventDefault();click("redo");return}
  if(k==="escape"){for(const[p,b]of ESC){const el=document.getElementById(p);if(el&&!el.hidden){click(b);return}}return}
  if(!typing&&k==="?"){toggle();return}
  if(!typing&&(k==="delete"||k==="backspace")){const sp=$("#sp"),dsel=$("#dsel");if(sp&&!sp.hidden){e.preventDefault();click("sdel")}else if(dsel&&!dsel.hidden){e.preventDefault();click("ddel")}}});

// stop native image/text dragging on the page (it cancelled the next drag)
{const im=$("#img");if(im)im.draggable=false;const P=$("#pg");if(P){P.addEventListener("dragstart",e=>e.preventDefault());P.addEventListener("selectstart",e=>{const n=e.target&&e.target.nodeType===3?e.target.parentNode:e.target;if(!(n&&n.closest&&n.closest("#inl")))e.preventDefault()})}}

// ================= In-place text editor (Adobe / Sejda style) =================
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
  let baseC = "#000000", info = null, init = null, open = false, suppress = false, lastPt = null, bg = "#fff", saved = null, align = "left", customW = null;
  const famFor = (font, fam) => {
    let n = (font || "").replace(/^[A-Z]{6}\+/, "").split(/[,-]/)[0].replace(/(PSMT|MT|PS)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
    const k = window.__fontMatch && window.__fontMatch(font, true);
    return (k ? `"pe-${k}", ` : "") + (n ? `"${n}", ` : "") + (FAM[fam] || `"pe-${fam}", ` + FAM.Helv);
  };
  const family = () => { const v = $("#fam").value; return v !== "ORIG" ? FAM[v] || `"pe-${v}", ` + FAM.Helv : famFor(info.font, info.fam); };
  window.addEventListener("pe-font", () => { if (open) { ov.style.fontFamily = family(); repaint(); layout(); } });
  const size = () => parseFloat($("#sz").value) || info.size;
  const getText = () => ov.textContent.replace(/ /g, " ");
  const S0 = () => (info && info.lines[0] && info.lines[0].sty) || null;
  // ---- per-character style model: {si: original style index or -1, b, i, u, c: overrides}
  function eff(st) {
    const S = S0(), s = st.si >= 0 && S && S[st.si];
    return { b: st.b != null ? st.b : s ? !!s.bold : $("#bd").checked, i: st.i != null ? st.i : s ? !!s.it : $("#it").checked, u: st.u != null ? st.u : $("#ul").checked,
      c: st.c || (s ? s.col : baseC), sz: s ? s.s : size(), f: s ? famFor(s.f, s.fam) : family() };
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
    if (m.length && m[m.length - 1][0] === "\n") { const b = document.createElement("br"); b.dataset.end = "1"; ov.append(b); }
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
  $("#cl").addEventListener("input", () => { if (!open) return; if (!(saved && saved[0] !== saved[1])) { baseC = $("#cl").value; const m = readModel().map(([ch, st]) => [ch, { ...st, c: undefined }]); renderModel(m); restyle(); } else applyStyle("c", $("#cl").value); });
  for (const id of ["#fam", "#sz"]) { const f = () => { if (!open) return; toBase(); restyle(); }; $(id).addEventListener("input", f); $(id).addEventListener("change", f); }
  const setAlign = (a) => { align = a; bA.innerHTML = ICON[a]; bA.title = "Align " + a + " (click to change)"; bA.setAttribute("aria-label", bA.title); ov.style.textAlign = a; };
  bA.onclick = () => { setAlign({ left: "center", center: "right", right: "left" }[align]); layout(); };
  sp.onchange = () => layout();
  function restyle() {
    if (!info) return;
    ov.style.fontFamily = family(); ov.style.fontWeight = $("#bd").checked ? "700" : "400"; ov.style.fontStyle = $("#it").checked ? "italic" : "normal";
    ov.style.textDecoration = $("#ul").checked ? "underline" : "none"; ov.style.color = baseC; ov.style.background = bg;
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
    try { const fs = new Set([i.font]); (i.lines || []).forEach((l) => (l.sty || []).forEach((x) => fs.add(x.f))); fs.forEach((f) => f && window.__fontMatch && window.__fontMatch(f)); } catch {}
    info = i; baseC = $("#cl").value; open = true; window.__inlBusy = true; window.__inlFmt = null; saved = null; customW = null; sp.value = ""; setAlign("left");
    const t = $("#tx").value, L = i.lines[0];
    if (i.kind === "line" && L && L.t === t && L.sk && L.sty && L.sty.length) renderModel([...t].map((ch, k) => [ch, { si: L.sk[k] != null ? L.sk[k] : -1 }]));
    else renderModel([...t].map((ch) => [ch, { si: -1 }]));
    bP.hidden = !(i.canPara || i.canLine); bP.classList.toggle("on", i.kind === "para"); bP.title = i.kind === "para" ? "Edit just this line" : "Edit the whole paragraph"; bP.setAttribute("aria-label", bP.title);
    ov.dataset.ph = i.kind === "add" ? "Type here" : ""; bg = sampleBg(); ov.hidden = false;
    document.body.classList.add("inl-open");
    restyle(); init = state();
    const k = pg.offsetWidth / info.W;
    if (matchMedia("(pointer:coarse)").matches && size() * k < 10) {
      window.__zBefore == null && window.__ed && (window.__zBefore = window.__ed.zoom());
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
  const hex = (c) => { if (/^#/.test(c)) return c; const mm = String(c).match(/\d+/g); return mm ? "#" + mm.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join("") : undefined; };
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
      for (const [ch, st] of m) { const k = JSON.stringify(st); if (cur && cur.k === k) cur.t += ch; else { cur = { k, t: ch, si: st.si, b: st.b, i: st.i, u: st.u, c: hex(eff(st).c) }; runs.push(cur); } }
      runs.forEach((r) => delete r.k);
    }
    return { runs, align, width: customW, spacing: parseFloat(sp.value) || null };
  }
  function prep() { window.__inlFmt = payload(); $("#tx").value = getText(); setTimeout(() => { window.__inlFmt = null; }, 0); }
  function close() { try { ov.blur(); document.activeElement && document.activeElement !== document.body && document.activeElement.blur(); } catch {} open = false; info = null; ov.hidden = true; hd.hidden = true; tb.hidden = true; ov.textContent = ""; document.body.classList.remove("inl-open"); setTimeout(() => { window.__inlBusy = false; }, 0); }
  function commit() {
    if (!open) return;
    if (!changed() || (info.kind === "add" && !getText().trim())) return cancel();
    prep(); close(); ok.click();
  }
  function cancel() { if (!open) return; close(); can.click(); }
  const insNL = () => {
    const c = selOff() || [getText().length, getText().length], m = readModel(), st = c[0] > 0 && m[c[0] - 1] ? m[c[0] - 1][1] : m[0] ? m[0][1] : { si: -1 };
    m.splice(c[0], c[1] - c[0], ["\n", st]); renderModel(m); setSel(c[0] + 1);
    const t = $("#tx"); t.value = getText(); t.dispatchEvent(new Event("input", { bubbles: true })); ov.classList.remove("empty"); layout();
  };
  const ins = (s) => { if (s === "\n") return insNL(); if (!document.execCommand("insertText", false, s)) { const r = getSelection().getRangeAt(0); r.deleteContents(); r.insertNode(document.createTextNode(s)); r.collapse(false); } };
  ov.addEventListener("paste", (e) => { e.preventDefault(); ins((e.clipboardData || window.clipboardData).getData("text/plain").replace(/\r\n?/g, "\n")); });
  ov.addEventListener("drop", (e) => e.preventDefault());
  const norm = () => {
    ov.querySelectorAll("br:not([data-end])").forEach((b) => b.replaceWith(document.createTextNode("\n")));
    ov.querySelectorAll("div,p").forEach((d) => { if (d.previousSibling) d.before(document.createTextNode("\n")); d.replaceWith(...d.childNodes); });
  };
  ov.addEventListener("input", () => { if (ov.querySelector("div,p,br:not([data-end])")) { norm(); const c = selOff(); renderModel(readModel().filter(([ch]) => ch !== "​")); c && setSel(c[0]); } const t = $("#tx"); t.value = getText(); t.dispatchEvent(new Event("input", { bubbles: true })); ov.classList.toggle("empty", !getText()); layout(); });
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
    document.querySelectorAll("#boxes .rw.pick").forEach((e) => e.classList.remove("pick"));
    if (rs.hidden || !pt) return;
    const under = document.elementsFromPoint(pt[0], pt[1]).find((e) => e.classList && e.classList.contains("rw")); under && under.classList.add("pick");
    rs.classList.add("flt");
    const w = rs.offsetWidth, h = rs.offsetHeight, hb = Math.max(document.querySelector("header").getBoundingClientRect().bottom, document.querySelector("#tbar") ? document.querySelector("#tbar").getBoundingClientRect().bottom : 0);
    let top = pt[1] + 14; if (top + h > innerHeight - 8) top = Math.max(hb + 6, pt[1] - h - 14);
    rs.style.top = top + "px"; rs.style.left = Math.max(8, Math.min(pt[0] - w / 2, innerWidth - w - 8)) + "px";
  };
  new MutationObserver(place).observe(rs, { attributes: true, attributeFilter: ["hidden"] });
  addEventListener("resize", place);
  document.addEventListener("pointerdown", (e) => { if (!rs.hidden && !rs.contains(e.target) && !pg.contains(e.target)) $("#rcancel").click(); }, true);
})();

// ================= v19: continuous scroll, sidebar, fit zoom, drop-to-open, autosave, merged Select/Redact =================
(function v19() {
  if (!window.__ed) return void setTimeout(v19, 100);
  const E = () => window.__ed, viewer = $("#viewer"), scr = $("#scr"), pg = $("#pg"), hdr = document.querySelector("header");
  if (!viewer || !scr || !pg) return;
  const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const mk = (id, html, title) => { const b = document.createElement("button"); b.id = id; b.type = "button"; b.innerHTML = html; b.title = title; b.setAttribute("aria-label", title); return b; };
  const vsep = () => { const s = document.createElement("span"); s.className = "vsep"; return s; };
  // ---- layout: one sticky tool bar (status, modes, pages + zoom), then sidebar + page stack
  const navs = viewer.querySelectorAll(":scope > .nav"), nav = navs[0];
  nav.id = "navbar";
  const sideBtn = mk("sidebtn", SVG('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'), "Show or hide page thumbnails");
  const fitW = mk("fitw", "Fit width", "Fit the page width to the window"), fitP = mk("fitp", "Fit page", "Show the whole page");
  nav.prepend(sideBtn);
  nav.append(vsep(), $("#zo"), $("#zl"), $("#zi"), fitW, fitP, vsep(), $("#gr"));
  navs[1] && navs[1].remove();
  const tbar = document.createElement("div"); tbar.id = "tbar";
  tbar.append(viewer.querySelector(".modes"), nav);
  viewer.prepend(tbar);
  const work = document.createElement("div"); work.id = "work";
  const side = document.createElement("aside"); side.id = "side"; side.setAttribute("aria-label", "Page thumbnails");
  scr.parentNode.insertBefore(work, scr); work.append(side, scr);
  const stack = document.createElement("div"); stack.id = "stack"; scr.appendChild(stack);
  const setVars = () => { const r = document.documentElement.style; r.setProperty("--hh", (hdr ? hdr.offsetHeight : 0) + "px"); r.setProperty("--tb", tbar.offsetHeight + "px"); };
  new ResizeObserver(setVars).observe(tbar); hdr && new ResizeObserver(setVars).observe(hdr);
  let sideOn = innerWidth >= 1000; document.body.classList.toggle("side-on", sideOn);
  sideBtn.onclick = () => { sideOn = !sideOn; document.body.classList.toggle("side-on", sideOn); sideOn && buildSide(); };

  // ---- page stack
  let slots = [], sig = "", ver = -1, moved = false;
  const cache = new Map(), want = new Set(), cur = () => E().page();
  const topLine = () => tbar.getBoundingClientRect().bottom;
  const io = new IntersectionObserver((es) => {
    for (const e of es) { const i = +e.target.dataset.i; if (e.isIntersecting) want.add(i); else { want.delete(i); dropImg(i); } }
    kick();
  }, { rootMargin: "900px 0px" });
  function dropImg(i) { const c = cache.get(i); if (c) { URL.revokeObjectURL(c.url); cache.delete(i); slots[i] && slots[i].querySelector(".pimg").removeAttribute("src"); } }
  function sigNow() { const n = E().count(); let s = n + ":"; for (let i = 0; i < n; i++) { const b = E().bounds(i); s += Math.round(b[2] - b[0]) + "x" + Math.round(b[3] - b[1]) + ","; } return s; }
  function build() {
    if (pg.parentNode !== scr) scr.appendChild(pg);
    io.disconnect(); cache.forEach((c) => URL.revokeObjectURL(c.url)); cache.clear(); want.clear(); stack.innerHTML = ""; slots = [];
    const n = E().count();
    for (let i = 0; i < n; i++) {
      const b = E().bounds(i), d = document.createElement("div");
      d.className = "ps"; d.dataset.i = i; d.style.aspectRatio = (b[2] - b[0]) + "/" + (b[3] - b[1]);
      const im = document.createElement("img"); im.className = "pimg"; im.alt = "Page " + (i + 1); im.draggable = false;
      d.append(im); stack.append(d); slots.push(d); io.observe(d);
    }
    syncWidths(); buildSide();
  }
  let running = false, again = false;
  function kick() { if (running) { again = true; return; } running = true; setTimeout(renderLoop, 0); }
  async function renderLoop() {
    do {
      again = false;
      const order = [...want].sort((p, q) => Math.abs(p - cur()) - Math.abs(q - cur()));
      for (const i of order) {
        if (i === cur() || !slots[i]) continue;
        const w = Math.round(slots[i].clientWidth * Math.min(2, devicePixelRatio || 1)); if (w < 8) continue;
        const key = (window.__docVer || 0) + "|" + w, c = cache.get(i);
        if (c && c.key === key) continue;
        try { const url = E().render(i, w); slots[i].querySelector(".pimg").src = url; c && URL.revokeObjectURL(c.url); cache.set(i, { url, key }); } catch {}
        await new Promise((r) => setTimeout(r, 0));
      }
    } while (again);
    running = false;
  }
  function syncWidths() {
    const w = pg.style.width || "100%", m = pg.style.maxWidth || "900px";
    for (const d of slots) { d.style.width = w; d.style.maxWidth = m; }
    clearTimeout(syncWidths.t); syncWidths.t = setTimeout(kick, 250);
  }
  new MutationObserver(syncWidths).observe(pg, { attributes: true, attributeFilter: ["style"] });
  function place() {
    const i = cur(), d = slots[i]; if (!d) return;
    if (pg.parentNode !== d) d.appendChild(pg);
    slots.forEach((s, k) => s.classList.toggle("act", k === i));
    markSide();
    const r = d.getBoundingClientRect();
    if (r.bottom < topLine() + 20 || r.top > innerHeight - 40) scrollTo({ top: scrollY + r.top - topLine() - 10 });
    kick();
  }
  window.__onShow = () => {
    if (!slots.length && !E().count()) return;
    const v = window.__docVer || 0;
    if (!slots.length || v !== ver || slots.length !== E().count()) {
      const s = sigNow();
      if (s !== sig || !slots.length) { sig = s; build(); if (!moved) { moved = true; scrollTo({ top: 0 }); } }
      else if (v !== ver) { kick(); sideDirty(); }
      ver = v; autosave();
    }
    place();
  };
  // which page is "live": the one at the reading line, unless something is in progress
  let pdown = false;
  document.addEventListener("pointerdown", () => { pdown = true; }, true);
  const up = () => { pdown = false; setTimeout(pick, 60); };
  document.addEventListener("pointerup", up, true); document.addEventListener("pointercancel", up, true);
  const busy = () => window.__inlBusy || pdown || ["#rs", "#rdp", "#fm", "#svp", "#sheet", "#rs"].some((s) => { const e = $(s); return e && !e.hidden; }) || document.querySelector("#boxes .im, #boxes .sel, #boxes .rd");
  function pick() {
    if (!slots.length || busy()) return;
    const y = topLine() + (innerHeight - topLine()) * 0.35;
    let best = -1, bd = 1e9;
    for (let i = 0; i < slots.length; i++) { const r = slots[i].getBoundingClientRect(), dd = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; if (dd < bd) { bd = dd; best = i; } if (r.top > innerHeight) break; }
    best >= 0 && best !== cur() && E().goto(best);
  }
  let tick = false;
  addEventListener("scroll", () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; pick(); }); }, { passive: true });
  setInterval(pick, 800);
  stack.addEventListener("pointerdown", (e) => { const d = e.target.closest(".ps"); if (d && !d.classList.contains("act") && !window.__inlBusy) E().goto(+d.dataset.i); });
  function go(i) {
    if (!slots.length) return; i = Math.max(0, Math.min(slots.length - 1, i));
    scrollTo({ top: scrollY + slots[i].getBoundingClientRect().top - topLine() - 10 });
    busy() || E().goto(i);
  }
  for (const [id, dlt] of [["prev", -1], ["next", 1]]) $("#" + id).addEventListener("click", (e) => { if (!slots.length) return; e.stopImmediatePropagation(); go(cur() + dlt); }, true);
  window.__goPage = go;

  // ---- sidebar thumbnails (desktop)
  const scache = new Map(); let sdirty = false;
  const sio = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) thumb(+e.target.dataset.i); }, { root: side, rootMargin: "300px 0px" });
  function sideDirty() { sdirty = true; if (sideOn) side.querySelectorAll(".th2").forEach((b) => { const r = b.getBoundingClientRect(), s = side.getBoundingClientRect(); if (r.bottom > s.top - 300 && r.top < s.bottom + 300) thumb(+b.dataset.i); }); }
  function thumb(i) {
    const b = side.querySelector(`.th2[data-i="${i}"]`); if (!b) return;
    const key = String(window.__docVer || 0), c = scache.get(i); if (c && c.key === key) return;
    try { const url = E().render(i, Math.round(136 * Math.min(2, devicePixelRatio || 1))); b.querySelector("img").src = url; c && URL.revokeObjectURL(c.url); scache.set(i, { url, key }); } catch {}
  }
  let dragFrom = -1;
  function buildSide() {
    if (!sideOn) return;
    sio.disconnect(); scache.forEach((c) => URL.revokeObjectURL(c.url)); scache.clear(); side.innerHTML = "";
    slots.forEach((d, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "th2"; b.dataset.i = i; b.draggable = true; b.title = "Page " + (i + 1) + " (drag to reorder)";
      const im = document.createElement("img"); im.alt = ""; im.style.aspectRatio = d.style.aspectRatio; im.draggable = false;
      const s = document.createElement("span"); s.textContent = i + 1; b.append(im, s);
      b.onclick = () => go(i);
      b.ondragstart = (e) => { dragFrom = i; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/x-page", String(i)); };
      b.ondragover = (e) => { if (dragFrom < 0) return; e.preventDefault(); const r = b.getBoundingClientRect(), after = e.clientY > r.top + r.height / 2; b.classList.toggle("dropa", after); b.classList.toggle("dropb", !after); };
      b.ondragleave = () => b.classList.remove("dropa", "dropb");
      b.ondrop = (e) => { e.preventDefault(); const after = b.classList.contains("dropa"); b.classList.remove("dropa", "dropb"); if (dragFrom < 0) return; let to = i + (after ? 1 : 0); if (dragFrom < to) to--; const f = dragFrom; dragFrom = -1; f !== to && E().movePage(f, to); };
      b.ondragend = () => { dragFrom = -1; side.querySelectorAll(".dropa,.dropb").forEach((x) => x.classList.remove("dropa", "dropb")); };
      side.append(b); sio.observe(b);
    });
    markSide();
  }
  function markSide() { if (!sideOn) return; side.querySelectorAll(".th2").forEach((b) => b.classList.toggle("cur", +b.dataset.i === cur())); const c = side.querySelector(".th2.cur"); if (c) { const r = c.getBoundingClientRect(), s = side.getBoundingClientRect(); if (r.top < s.top || r.bottom > s.bottom) c.scrollIntoView({ block: "nearest" }); } }

  // ---- zoom: fit width, fit page, Ctrl+scroll / trackpad pinch
  const base = () => Math.min(scr.clientWidth - 24, 900);
  function zoomKeep(z, anchorY) {
    const d = slots[cur()]; const r0 = d && d.getBoundingClientRect(), y = anchorY == null ? topLine() + 10 : anchorY, f = r0 ? (y - r0.top) / r0.height : 0;
    E().zoom(z); syncWidths();
    if (d) { const r1 = d.getBoundingClientRect(); scrollBy(0, r1.top + f * r1.height - y); }
  }
  fitW.onclick = () => zoomKeep(Math.max(1, (scr.clientWidth - 24) / 900));
  fitP.onclick = () => { const b = E().bounds(cur()), avail = innerHeight - topLine() - 24, tw = Math.min(scr.clientWidth - 24, avail * (b[2] - b[0]) / (b[3] - b[1])); zoomKeep(tw / base(), null); go(cur()); };
  addEventListener("wheel", (e) => { if (!e.ctrlKey || !slots.length || $("#viewer").hidden) return; e.preventDefault(); const z0 = E().zoom(); zoomKeep(Math.max(0.25, Math.min(5, z0 * Math.exp(-e.deltaY * 0.0025))), e.clientY); }, { passive: false });

  // ---- open a PDF by dropping it anywhere
  const dz = document.createElement("div"); dz.id = "drophint"; dz.textContent = "Drop a PDF to open it"; document.body.append(dz);
  let dc = 0; const files = (e) => e.dataTransfer && [...e.dataTransfer.types].includes("Files");
  addEventListener("dragenter", (e) => { if (files(e)) { dc++; dz.classList.add("on"); } });
  addEventListener("dragleave", (e) => { if (files(e) && --dc <= 0) { dc = 0; dz.classList.remove("on"); } });
  addEventListener("dragover", (e) => { if (files(e)) e.preventDefault(); });
  addEventListener("drop", (e) => { if (!files(e)) return; e.preventDefault(); dc = 0; dz.classList.remove("on"); const fs = [...e.dataTransfer.files].filter((f) => /pdf/i.test(f.type) || /\.pdf$/i.test(f.name)); fs.length ? openFile(fs) : st("Only PDF files can be opened"); });
  function openFile(f) { const inp = $("#file"); if (inp.disabled) { st("Still loading, try again in a moment"); return; } const dt = new DataTransfer(); (Array.isArray(f) ? f : [f]).forEach((x) => dt.items.add(x)); inp.files = dt.files; inp.dispatchEvent(new Event("change", { bubbles: true })); }
  window.__openFile = openFile;

  // ---- autosave to this browser (not for password-protected files) and offer to restore
  let curName = "document.pdf";
  $("#file").addEventListener("change", (e) => { const f = e.target.files && e.target.files[0]; if (f) { curName = f.name; moved = false; } }, true);
  const DB = () => new Promise((res, rej) => { try { const r = indexedDB.open("pdfed", 1); r.onupgradeneeded = () => r.result.createObjectStore("drafts"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const tx = async (mode, fn) => { const d = await DB(); return new Promise((res, rej) => { const t = d.transaction("drafts", mode), s = t.objectStore("drafts"), r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
  let at = 0;
  function autosave() {
    clearTimeout(at);
    at = setTimeout(async () => {
      try {
        if ($("#undo").disabled) return;
        if (E().enc()) return;
        await tx("readwrite", (s) => s.put({ name: curName, bytes: E().snap(), time: Date.now() }, "last"));
        const n = $("#asv"); if (n) { n.textContent = "Draft saved in this browser"; clearTimeout(n.t); n.t = setTimeout(() => (n.textContent = ""), 2500); }
      } catch {}
    }, 1500);
  }
  const asv = document.createElement("span"); asv.id = "asv"; nav.append(asv);
  new MutationObserver(() => { if (/^Saved /.test($("#st").textContent)) tx("readwrite", (s) => s.delete("last")).catch(() => {}); }).observe($("#st"), { childList: true, characterData: true, subtree: true });
  (async () => {
    let d = null; try { d = await tx("readonly", (s) => s.get("last")); } catch {}
    if (!d || !d.bytes) return;
    const box = document.createElement("div"); box.id = "restore";
    const when = new Date(d.time).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    box.innerHTML = `<p><b>Unsaved work found</b><br>${d.name.replace(/[<&]/g, "")} &middot; ${when}</p><div class="acts"><button id="rsx">Discard</button><button id="rso" class="p">Restore</button></div>`;
    const em = $("#empty"); (em || document.body).append(box);
    $("#rsx").onclick = () => { tx("readwrite", (s) => s.delete("last")).catch(() => {}); box.remove(); };
    $("#rso").onclick = () => { const wait = () => { if ($("#file").disabled) return setTimeout(wait, 200); openFile(new File([d.bytes], d.name, { type: "application/pdf" })); curName = d.name; box.remove(); }; wait(); };
    $("#file").addEventListener("change", () => box.isConnected && box.remove());
  })();

  // ---- Select lives inside Edit: drag a box on empty space (mouse) or Shift+click items
  let mq = null;
  pg.addEventListener("pointerdown", (e) => {
    if (!/^edit/.test(pg.className) || e.pointerType === "touch" || e.button > 0 || window.__inlBusy) return;
    if (e.target.closest(".bx,.eimg,#inl,#inlh,.ih,.im")) return;
    const r = pg.getBoundingClientRect(); mq = { x: e.clientX - r.left, y: e.clientY - r.top, add: e.shiftKey };
  });
  addEventListener("pointermove", (e) => {
    if (!mq) return; const r = pg.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (!mq.d) { if (Math.hypot(x - mq.x, y - mq.y) < 8) return; mq.d = document.createElement("div"); mq.d.className = "rd mqbox"; $("#boxes").append(mq.d); }
    const s = mq.d.style; s.left = Math.min(mq.x, x) + "px"; s.top = Math.min(mq.y, y) + "px"; s.width = Math.abs(x - mq.x) + "px"; s.height = Math.abs(y - mq.y) + "px"; mq.x1 = x; mq.y1 = y;
  });
  addEventListener("pointerup", () => {
    if (!mq) return; const g = mq; mq = null; if (!g.d) return; g.d.remove(); window.__movedAt = Date.now();
    const r = pg.getBoundingClientRect(), G = E().geom(), f = (px, py) => [G.b[0] + (px / r.width) * G.W, G.b[1] + (py / r.height) * G.H];
    const p = f(Math.min(g.x, g.x1), Math.min(g.y, g.y1)), q = f(Math.max(g.x, g.x1), Math.max(g.y, g.y1));
    E().selectRect([p[0], p[1], q[0], q[1]], g.add);
  });
  const sp = $("#sp");
  if (sp) { const done = mk("sdone", "Done", "Back to editing"); done.className = "p"; const r0 = sp.querySelector(".row"); r0 && r0.append(done); done.onclick = () => document.querySelector("[data-m=edit]").click(); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && /^select/.test(pg.className) && !(e.target && e.target.isContentEditable)) { e.preventDefault(); document.querySelector("[data-m=edit]").click(); } });

  // ---- Redact is a Mark up tool
  const dp = $("#dp"), tools = dp && dp.querySelector(".tools");
  if (tools) {
    const rb = document.createElement("button"); rb.type = "button"; rb.className = "rdt"; rb.dataset.x = "redact"; rb.textContent = "⬛ Redact"; rb.title = "Remove everything inside a box for good";
    tools.append(rb);
    rb.onclick = () => { document.querySelector("[data-m=redact]").click(); dp.hidden = false; tools.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === rb)); const ds = $("#dsel"); ds && (ds.hidden = true); st("Drag a box over what you want to remove for good"); };
    tools.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { if (/^redact/.test(pg.className)) { rb.classList.remove("on"); document.querySelector("[data-m=draw]").click(); } }, true));
  }
  // highlight the visible mode button for the hidden sub-modes
  const map = { select: "edit", redact: "draw" };
  new MutationObserver(() => { const m = (pg.className.split(" ")[0] || ""); document.querySelectorAll(".modes [data-m]").forEach((b) => b.classList.toggle("on2", map[m] === b.dataset.m)); if (m !== "redact") { const rb = dp && dp.querySelector(".rdt"); rb && rb.classList.remove("on"); } }).observe(pg, { attributes: true, attributeFilter: ["class"] });
})();

// ---- v20: arrow-key nudge, copy / cut / paste / duplicate, right-click menu
(function p2c() {
  const E = () => window.__ed;
  if (!E() || !E().nudge) return setTimeout(p2c, 100);
  const $ = (s) => document.querySelector(s), pg = $("#pg"), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  const typing = (t) => t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
  const busy = () => window.__inlBusy || !E().count();
  // nudges are gathered for a moment and applied as one move (one undo step)
  let nd = null;
  const nudge = (dx, dy) => {
    if (!nd) nd = { dx: 0, dy: 0, t: 0 };
    nd.dx += dx; nd.dy += dy;
    const G = E().geom(), k = pg.offsetWidth / G.W;
    document.querySelectorAll("#boxes .sel").forEach((b) => (b.style.transform = `translate(${nd.dx * k}px,${nd.dy * k}px)`));
    clearTimeout(nd.t);
    nd.t = setTimeout(() => { const n = nd; nd = null; E().nudge(n.dx, n.dy); }, 350);
  };
  const flush = () => { if (nd) { clearTimeout(nd.t); const n = nd; nd = null; E().nudge(n.dx, n.dy); } };
  document.addEventListener("keydown", (e) => {
    if (typing(e.target) || busy()) return;
    const k = (e.key || "").toLowerCase(), mod = e.ctrlKey || e.metaKey, hasSel = E().sel().length > 0;
    const A = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k];
    if (A && hasSel && !mod) { e.preventDefault(); e.stopImmediatePropagation(); const s = e.shiftKey ? 10 : 1; nudge(A[0] * s, A[1] * s); return; }
    if (!mod) return;
    if ((k === "c" || k === "x") && hasSel && !String(getSelection())) { e.preventDefault(); flush(); E().copy(k === "x"); }
    else if (k === "v" && E().hasClip()) { e.preventDefault(); flush(); E().paste(); }
    else if (k === "d" && hasSel) { e.preventDefault(); flush(); E().dup(); }
    else if (k === "a" && /^(select|edit)/.test(pg.className)) { e.preventDefault(); const b = $("#sall"); E().setSel([]); b && b.click(); }
  }, true);

  // extra buttons in the selection bar
  const sp = $("#sp"), acts = sp && sp.querySelector(".acts");
  if (acts) for (const [id, t, f] of [["scp", "Copy", () => E().copy()], ["sdup", "Duplicate", () => E().dup()]]) {
    const b = document.createElement("button"); b.id = id; b.type = "button"; b.textContent = t; b.onclick = () => { flush(); f(); }; acts.prepend(b);
  }

  // right-click menu
  const cm = document.createElement("div"); cm.id = "cm"; cm.hidden = true; cm.setAttribute("role", "menu"); document.body.append(cm);
  const hide = () => { cm.hidden = true; };
  const fire = (x, y) => {
    const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", button: 0, isPrimary: true };
    const t = document.elementFromPoint(x, y) || pg;
    t.dispatchEvent(new PointerEvent("pointerdown", o)); t.dispatchEvent(new PointerEvent("pointerup", o)); t.dispatchEvent(new MouseEvent("click", o));
  };
  const go = (m) => { if (E().mode() !== m) document.querySelector("[data-m=" + m + "]").click(); };
  pg.addEventListener("contextmenu", (e) => {
    if (busy() || e.target.closest("#inl,#inlh")) return;
    const m = E().mode();
    if (!/^(edit|select)$/.test(m)) return;
    e.preventDefault(); flush();
    const r = pg.getBoundingClientRect(), G = E().geom(), x = G.b[0] + ((e.clientX - r.left) / r.width) * G.W, y = G.b[1] + ((e.clientY - r.top) / r.height) * G.H;
    const key = E().hit(x, y), sel = E().sel(), inSel = key && sel.includes(key), cx = e.clientX, cy = e.clientY;
    const one = (f) => () => { if (!inSel) E().setSel([key]); f(); };
    const items = [];
    if (inSel && sel.length > 1) {
      items.push([sel.length + " selected"], ["Copy", "Ctrl+C", () => E().copy()], ["Cut", "Ctrl+X", () => E().copy(true)], ["Duplicate", "Ctrl+D", () => E().dup()], ["Delete", "Del", () => E().del(), "danger"], ["Done selecting", "Esc", () => go("edit")]);
    } else if (key) {
      const isT = key[0] === "t";
      if (isT) items.push(["Edit text", "", () => { go("edit"); requestAnimationFrame(() => fire(cx, cy)); }]);
      else items.push(["Move or resize", "", () => { go("edit"); requestAnimationFrame(() => fire(cx, cy)); }]);
      items.push(["Select", "Shift+click", () => E().setSel(inSel ? sel : [key])], ["Copy", "Ctrl+C", one(() => E().copy())], ["Cut", "Ctrl+X", one(() => E().copy(true))],
        ["Duplicate", "Ctrl+D", one(() => E().dup())], ["Delete", "Del", one(() => E().del()), "danger"]);
    } else {
      if (E().hasClip()) items.push(["Paste here", "Ctrl+V", () => E().paste([x, y])]);
      items.push(["Add text here", "", () => { go("edit"); requestAnimationFrame(() => fire(cx, cy)); }], ["Select everything", "Ctrl+A", () => { const b = $("#sall"); E().setSel([]); b && b.click(); }]);
    }
    cm.textContent = "";
    for (const [t, kb, f, cls] of items) {
      if (!f) { const h = document.createElement("div"); h.className = "cmh"; h.textContent = t; cm.append(h); continue; }
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); cls && (b.className = cls);
      b.innerHTML = `<span></span><kbd></kbd>`; b.firstChild.textContent = t; b.lastChild.textContent = kb;
      b.onclick = () => { hide(); f(); }; cm.append(b);
    }
    cm.hidden = false;
    const w = cm.offsetWidth, hgt = cm.offsetHeight;
    cm.style.left = Math.max(4, Math.min(cx, innerWidth - w - 4)) + "px"; cm.style.top = Math.max(4, Math.min(cy, innerHeight - hgt - 4)) + "px";
    cm.querySelector("button") && cm.querySelector("button").focus({ preventScroll: true });
  });
  document.addEventListener("pointerdown", (e) => { if (!cm.hidden && !cm.contains(e.target)) hide(); }, true);
  document.addEventListener("keydown", (e) => {
    if (cm.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); hide(); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); e.stopImmediatePropagation();
      const bs = [...cm.querySelectorAll("button")], i = bs.indexOf(document.activeElement);
      bs[(i + (e.key === "ArrowDown" ? 1 : -1) + bs.length) % bs.length].focus();
    }
  }, true);
  // a long-press that turns into a drag (touch) should not leave the menu open
  let cmAt = null; pg.addEventListener("contextmenu", (e) => { cmAt = [e.clientX, e.clientY]; });
  addEventListener("pointermove", (e) => { if (!cm.hidden && e.buttons && cmAt && Math.hypot(e.clientX - cmAt[0], e.clientY - cmAt[1]) > 10) hide(); });
  addEventListener("scroll", hide, true); addEventListener("resize", hide);
})();

// ---- v21: fonts. Built-in look-alikes, Google Fonts on demand, your own font files and installed fonts
(function fonts() {
  if (!window.__regFont) return setTimeout(fonts, 100);
  const $ = (s) => document.querySelector(s), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  const REG = new Map(); // key -> {label, cat, src}
  const ALIAS = { calibri: "Carlito", cambria: "Caladea", arial: "LibSans", arialnarrow: "LibNarrow", timesnewroman: "LibSerif", couriernew: "LibMono",
    georgia: "Gelasio", verdana: "DejaVuSans", tahoma: "DejaVuSans", garamond: "EBGaramond", adobegaramond: "EBGaramond", adobegaramondpro: "EBGaramond",
    comicsansms: "ComicNeue", comicsans: "ComicNeue", franklingothic: "LibreFranklin", franklingothicbook: "LibreFranklin", franklingothicmedium: "LibreFranklin",
    futura: "Jost", sourcesanspro: "SourceSans3", sourceserifpro: "SourceSerif4", dejavusans: "DejaVuSans", liberationsans: "LibSans",
    aptos: "Roboto", aptosdisplay: "Roboto", segoeui: "NotoSans", segoeuisemibold: "NotoSans", liberationserif: "LibSerif", liberationmono: "LibMono", liberationsansnarrow: "LibNarrow", arimo: "LibSans", tinos: "LibSerif", cousine: "LibMono" };
  const STYLE = /(PSMT|PS|MT|Regular|Roman|Book|Normal|Bold|Italic|Oblique|Light|Medium|Semi|Demi|Extra|Ultra|Black|Heavy|Thin|Condensed|Cond)+$/;
  const key0 = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  function parse(name) {
    let n = (name || "").replace(/^[A-Z]{6}\+/, ""), fam = n.split(/[,-]/)[0], prev;
    do { prev = fam; fam = fam.replace(STYLE, ""); } while (fam !== prev && fam.length > 2);
    const low = n.toLowerCase();
    const w = /thin|hairline/.test(low) ? 100 : /(extra|ultra)light/.test(low) ? 200 : /light/.test(low) ? 300 : /medium/.test(low) ? 500 : /(semi|demi)bold|demi\b/.test(low) ? 600 : /(extra|ultra)bold/.test(low) ? 800 : /black|heavy/.test(low) ? 900 : 400;
    return { k: key0(fam), w, it: /italic|oblique/.test(low) };
  }
  // ---- Google Fonts catalogue: "Family|category|weights" per line
  const CATN = { s: "Sans", r: "Serif", m: "Mono", d: "Display", h: "Handwriting" }, GF = new Map();
  try {
    const el = $("#fontcat");
    for (const line of (el ? el.textContent : "").trim().split("\n")) {
      const [f, c, v] = line.split("|"); if (!f) continue;
      GF.set(key0(f), { f, c, v: (v || "400").split(",") });
    }
    el && el.remove();
  } catch {}
  // ---- registry
  function addFaces(key, bytes) {
    try {
      bytes.forEach((b, i) => { if (!b) return; const ff = new FontFace("pe-" + key, b, { weight: i & 1 ? "700" : "400", style: i & 2 ? "italic" : "normal" }); document.fonts.add(ff); ff.load().catch(() => {}); });
    } catch {}
  }
  let selDirty = false;
  function register(key, label, cat, bytes, src) {
    window.__regFont(key, bytes.slice());
    addFaces(key, bytes);
    REG.set(key, { label, cat, src });
    if (!selDirty) { selDirty = true; setTimeout(() => { selDirty = false; fillSelect(); }, 0); }
    window.dispatchEvent(new Event("pe-font"));
  }
  // ---- remembered fonts (downloads and your own files) live in this browser
  const db = () => new Promise((ok, no) => { const r = indexedDB.open("pdfed-fonts", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction("f", mode), q = fn(t.objectStore("f")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
  const remember = (key, rec) => tx("readwrite", (s) => s.put(rec, key)).catch(() => {});
  // ---- matching a PDF font name to a font we have (or can get)
  const pending = new Map(), failed = new Set();
  function bestW(vs, want, it) {
    const ws = vs.filter((v) => /i$/.test(v) === it).map((v) => parseInt(v, 10)).filter((x) => x);
    if (!ws.length) return null;
    return ws.sort((a, b) => Math.abs(a - want) - Math.abs(b - want) || b - a)[0];
  }
  window.__fontMatch = (name, noFetch) => {
    if (!name) return null;
    const p = parse(name), raw = key0((name || "").replace(/^[A-Z]{6}\+/, ""));
    for (const [k, r] of REG) if (r.src === "yours" && (key0(r.label) === p.k || key0(r.label) === raw)) return k;
    const alias = ALIAS[p.k] || ALIAS[raw];
    let bundled = alias && REG.has(alias) ? alias : null;
    if (!bundled) for (const [k, r] of REG) if (r.src === "built-in" && key0(r.label.replace(/\s*\(.*\)$/, "")) === p.k) { bundled = k; break; }
    // a look-alike that is no longer built in (licence: fonts with reserved names are downloaded unmodified instead)
    const g = GF.get(p.k) || (alias && !bundled ? GF.get(key0(alias)) : null), w = p.w === 700 ? 400 : p.w;
    if (g && (w !== 400 || !bundled)) {
      const bw = bestW(g.v, w, false) || 400, gk = g.f.replace(/[^A-Za-z0-9]/g, "") + (bw !== 400 ? "@" + bw : "");
      if (REG.has(gk)) return gk;
      if (!noFetch) download(g, bw, gk);
    }
    return bundled;
  };
  // a download that the given PDF font name is waiting for (so an edit can wait for the right weight)
  window.__fontPending = (name) => {
    try {
      const p = parse(name), raw = key0((name || "").replace(/^[A-Z]{6}\+/, "")), al = ALIAS[p.k] || ALIAS[raw];
      const g = GF.get(p.k) || (al && !REG.has(al) ? GF.get(key0(al)) : null); if (!g) return null;
      const w = p.w === 700 ? 400 : p.w, bw = bestW(g.v, w, false) || 400, gk = g.f.replace(/[^A-Za-z0-9]/g, "") + (bw !== 400 ? "@" + bw : "");
      return REG.has(gk) ? null : pending.get(gk) || null;
    } catch { return null; }
  };
  const b64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); };
  const u64 = (a) => btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  // fonts.gstatic.com serves the same face as TrueType under a sibling address (last byte of the id differs)
  const toTTF = (u) => { if (/\.ttf(\?|$)/.test(u)) return u; const m = u.match(/^(.*\/)([A-Za-z0-9_-]+)\.woff2$/); if (!m) return null; const a = b64u(m[2]); a[a.length - 1] ^= 5; return m[1] + u64(a) + ".ttf"; };
  // WOFF (version 1) -> TrueType: the engine reads TrueType only. Each table is zlib-packed or stored as is.
  async function woffToTTF(buf) {
    const d = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    if (d.getUint32(0) !== 0x774f4646) return buf; // not WOFF: assume it is TrueType/OpenType already
    const flavor = d.getUint32(4), n = d.getUint16(12), tabs = [];
    for (let i = 0; i < n; i++) {
      const o = 44 + i * 20, tag = d.getUint32(o), off = d.getUint32(o + 4), comp = d.getUint32(o + 8), len = d.getUint32(o + 12), sum = d.getUint32(o + 16);
      let data = buf.subarray(off, off + comp);
      if (comp < len) data = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());
      if (data.length !== len) throw new Error("bad font table");
      tabs.push({ tag, sum, data });
    }
    let es = 0; while (2 ** (es + 1) <= n) es++;
    const sr = 2 ** es * 16, head = 12 + n * 16;
    let size = head; for (const t of tabs) size += (t.data.length + 3) & ~3;
    const out = new Uint8Array(size), v = new DataView(out.buffer);
    v.setUint32(0, flavor); v.setUint16(4, n); v.setUint16(6, sr); v.setUint16(8, es); v.setUint16(10, n * 16 - sr);
    let at = head;
    tabs.forEach((t, i) => { const o = 12 + i * 16; v.setUint32(o, t.tag); v.setUint32(o + 4, t.sum); v.setUint32(o + 8, at); v.setUint32(o + 12, t.data.length); out.set(t.data, at); at += (t.data.length + 3) & ~3; });
    return out;
  }
  // the same Google font as static WOFF files, one per weight (Fontsource on jsDelivr); used when Google serves formats we can't read
  async function fromFontsource(g, x, s) {
    const slug = g.f.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const r = await fetch(`https://cdn.jsdelivr.net/npm/@fontsource/${slug}@5/files/${slug}-latin-${x}-${s}.woff`);
    if (!r.ok) return null;
    return woffToTTF(new Uint8Array(await r.arrayBuffer()));
  }
  function download(g, base, key) {
    if (pending.has(key) || failed.has(key)) return pending.get(key) || Promise.resolve(false);
    // a semibold/medium/heavy line keeps its own weight whether or not the PDF marks it bold
    const bold = base >= 500 ? base : bestW(g.v, 700, false) || base, ib = bestW(g.v, base, true), ibb = bestW(g.v, bold, true);
    const want = [[base, "normal"], [bold, "normal"], [ib, "italic"], [ibb, "italic"]];
    const fams = [...new Set(want.filter(([x]) => x).map(([x, s]) => x + (s === "italic" ? "italic" : "")))].join(",");
    const job = (async () => {
      try {
        st("Getting the font " + g.f + "…");
        const css = await (await fetch("https://fonts.googleapis.com/css?family=" + encodeURIComponent(g.f).replace(/%20/g, "+") + ":" + fams + "&display=swap")).text();
        const faces = new Map(), re = /(?:\/\*\s*([\w-]+)\s*\*\/\s*)?@font-face\s*\{([^}]*)\}/g; let m;
        while ((m = re.exec(css))) {
          if (m[1] && m[1] !== "latin") continue;
          const b = m[2], sty = (b.match(/font-style:\s*(\w+)/) || [])[1] || "normal", wt = (b.match(/font-weight:\s*(\d+)/) || [])[1] || "400", u = (b.match(/url\(([^)]+)\)/) || [])[1];
          u && !faces.has(sty + wt) && faces.set(sty + wt, u.replace(/['"]/g, ""));
        }
        const bytes = await Promise.all(want.map(async ([x, s]) => {
          if (!x) return null;
          const u = faces.get(s + x), t = u && toTTF(u);
          if (t) { try { const r = await fetch(t); if (r.ok) return new Uint8Array(await r.arrayBuffer()); } catch {} }
          // phones and current browsers are given compressed web fonts the editor can't read: get the same face elsewhere
          try { return await fromFontsource(g, x, s); } catch { return null; }
        }));
        if (!bytes[0]) throw new Error("no regular face");
        const label = g.f + (base !== 400 ? " " + base : "");
        register(key, label, CATN[g.c] || "Sans", bytes, "google");
        remember(key, { key, label, cat: CATN[g.c] || "Sans", src: "google", bytes });
        st("Font ready: " + label);
        return true;
      } catch (e) {
        failed.add(key); st("Couldn't get the font " + g.f + " (" + (e.message || "offline") + "). A similar built-in font is used.");
        return false;
      } finally { pending.delete(key); }
    })();
    pending.set(key, job);
    return job;
  }
  window.__fontGet = (family, weight) => { const g = GF.get(key0(family)); if (!g) return Promise.resolve(null); const bw = bestW(g.v, weight || 400, false) || 400, k = g.f.replace(/[^A-Za-z0-9]/g, "") + (bw !== 400 ? "@" + bw : ""); return REG.has(k) ? Promise.resolve(k) : download(g, bw, k).then((ok) => (ok ? k : null)); };
  // ---- reading a font file's own family name, weight and italic flag
  function fontMeta(buf) {
    const d = new DataView(buf.buffer, buf.byteOffset, buf.byteLength); let off = 0;
    if (d.getUint32(0) === 0x74746366) off = d.getUint32(12); // .ttc: first face
    const n = d.getUint16(off + 4), T = {};
    for (let i = 0; i < n; i++) { const r = off + 12 + i * 16; T[String.fromCharCode(buf[r], buf[r + 1], buf[r + 2], buf[r + 3])] = d.getUint32(r + 8); }
    const out = { family: "", sub: "", w: 400, it: false };
    if (T.name != null) {
      const b = T.name, cnt = d.getUint16(b + 2), so = b + d.getUint16(b + 4), got = {};
      for (let i = 0; i < cnt; i++) {
        const r = b + 6 + i * 12, pid = d.getUint16(r), id = d.getUint16(r + 6), len = d.getUint16(r + 8), o = so + d.getUint16(r + 10);
        if (![1, 2, 16, 17].includes(id) || (got[id] && pid !== 3)) continue;
        let s = "";
        if (pid === 3 || pid === 0) for (let k = 0; k < len; k += 2) s += String.fromCharCode(d.getUint16(o + k));
        else for (let k = 0; k < len; k++) s += String.fromCharCode(buf[o + k]);
        got[id] = s;
      }
      out.family = got[16] || got[1] || ""; out.sub = got[17] || got[2] || "";
    }
    if (T["OS/2"] != null) { out.w = d.getUint16(T["OS/2"] + 4); out.it = !!(d.getUint16(T["OS/2"] + 62) & 1); }
    if (/italic|oblique/i.test(out.sub)) out.it = true;
    if (/bold|black|heavy/i.test(out.sub) && out.w < 600) out.w = 700;
    return out;
  }
  async function addFiles(files, src) {
    const fams = new Map();
    for (const f of files) {
      try {
        const b = new Uint8Array(await f.arrayBuffer()), sig = new DataView(b.buffer).getUint32(0);
        if (![0x00010000, 0x4f54544f, 0x74727565, 0x74746366].includes(sig)) { st(f.name + ": only .ttf and .otf font files can be used"); continue; }
        const m = fontMeta(b), fam = m.family || f.name.replace(/\.[^.]+$/, "");
        fams.has(fam) || fams.set(fam, [null, null, null, null]);
        const slot = (m.w >= 600 ? 1 : 0) + (m.it ? 2 : 0), a = fams.get(fam);
        if (!a[slot] || Math.abs(m.w - (slot & 1 ? 700 : 400)) < Math.abs((a[slot].w || 400) - (slot & 1 ? 700 : 400))) a[slot] = Object.assign(b, { w: m.w });
      } catch (e) { st("Couldn't read " + f.name); }
    }
    let last = null;
    for (const [fam, a] of fams) {
      if (!a[0]) a[0] = a[1] || a[2] || a[3];
      const key = "My" + fam.replace(/[^A-Za-z0-9]/g, ""), bytes = a.map((x) => (x ? new Uint8Array(x) : null));
      register(key, fam, "Yours", bytes, "yours");
      src !== "local" && remember(key, { key, label: fam, cat: "Yours", src: "yours", bytes });
      last = key;
    }
    fams.size && st("Added " + [...fams.keys()].join(", ") + (src === "local" ? "" : ". It's remembered in this browser."));
    return last;
  }
  // ---- start: built-in fonts, then remembered ones
  (async () => {
    const el = $("#fontpack"); if (!el) return;
    let pack = {}; try { pack = JSON.parse(el.textContent); } catch {} el.remove();
    const gun = async (b64) => { if (!b64) return null; const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); return new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); };
    await Promise.all(Object.entries(pack).map(async ([key, v]) => {
      try { const bytes = await Promise.all(v.f.map(gun)); register(key, v.n, v.c || (/(Serif|Caladea|Gelasio|Garamond|Baskerville|Lora|Playfair|Merriweather)/.test(v.n) ? "Serif" : /Mono|Courier/.test(v.n) ? "Mono" : "Sans"), bytes, "built-in"); } catch {}
    }));
    try {
      const d = await db(), all = await new Promise((ok) => { const r = d.transaction("f").objectStore("f").getAll(); r.onsuccess = () => ok(r.result || []); r.onerror = () => ok([]); });
      for (const r of all) r && r.bytes && r.bytes[0] && register(r.key, r.label, r.cat, r.bytes, r.src);
    } catch {}
    window.__fontsReady = true; window.dispatchEvent(new Event("pe-font"));
  })();
  // ---- font menu in the editor bar
  const sel = $("#fam");
  const SPECIAL = { __more: 1, __file: 1, __local: 1 };
  function fillSelect() {
    if (!sel) return;
    const cur = sel.value;
    sel.querySelectorAll("optgroup,option[data-x]").forEach((o) => o.remove());
    const grp = (label, items) => { if (!items.length) return; const g = document.createElement("optgroup"); g.label = label; for (const [k, r] of items) { const o = document.createElement("option"); o.value = k; o.textContent = r.label; g.append(o); } sel.append(g); };
    const list = [...REG].sort((a, b) => a[1].label.localeCompare(b[1].label));
    grp("Your fonts", list.filter(([, r]) => r.src === "yours"));
    grp("Downloaded", list.filter(([, r]) => r.src === "google"));
    grp("Built-in", list.filter(([, r]) => r.src === "built-in"));
    const g = document.createElement("optgroup"); g.label = "More";
    for (const [v, t] of [["__more", "More fonts…"], ["__file", "Add a font file…"], ...("queryLocalFonts" in window ? [["__local", "Fonts on this computer…"]] : [])]) { const o = document.createElement("option"); o.value = v; o.textContent = t; o.dataset.x = 1; g.append(o); }
    sel.append(g);
    if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
  }
  let prev = sel ? sel.value : "ORIG";
  sel && sel.addEventListener("focus", () => (prev = sel.value));
  sel && sel.addEventListener("pointerdown", () => (prev = sel.value));
  const choose = (key) => { if (!sel || !key) return; fillSelect(); sel.value = key; prev = key; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); };
  for (const ev of ["input", "change"]) document.addEventListener(ev, (e) => {
    if (e.target !== sel || !SPECIAL[sel.value]) { if (e.target === sel) prev = sel.value; return; }
    e.stopImmediatePropagation(); const v = sel.value; sel.value = prev;
    v === "__more" ? openPicker() : v === "__file" ? pickFiles() : useLocal();
  }, true);
  const fileIn = document.createElement("input"); fileIn.type = "file"; fileIn.accept = ".ttf,.otf,.ttc,font/ttf,font/otf"; fileIn.multiple = true; fileIn.hidden = true; document.body.append(fileIn);
  let fileDone = null;
  fileIn.onchange = async () => { const k = await addFiles([...fileIn.files], "file"); fileIn.value = ""; if (k) { pk.hidden || closePicker(); choose(k); } fileDone && fileDone(k); fileDone = null; };
  const pickFiles = () => new Promise((ok) => { fileDone = ok; fileIn.click(); });
  let LF = null;
  async function useLocal() {
    try {
      LF = LF || (await window.queryLocalFonts());
      if (!LF.length) throw new Error("none");
      openPicker("local");
    } catch (e) { st("This browser didn't allow access to the fonts on your computer here. You can add font files instead (Add a font file…)."); }
  }
  // ---- picker
  const pk = document.createElement("div"); pk.id = "fpk"; pk.hidden = true; pk.setAttribute("role", "dialog"); pk.setAttribute("aria-label", "Fonts");
  pk.innerHTML = `<div class="fpb"><div class="fph"><b>Fonts</b><input id="fpq" type="search" placeholder="Search fonts" aria-label="Search fonts"><button id="fpx" type="button" aria-label="Close">✕</button></div>
  <div class="fpt"><button type="button" data-t="all" class="on">All</button><button type="button" data-t="Sans">Sans</button><button type="button" data-t="Serif">Serif</button><button type="button" data-t="Mono">Mono</button><button type="button" data-t="Display">Display</button><button type="button" data-t="Handwriting">Handwriting</button></div>
  <div id="fpl" role="listbox"></div><p class="fpn" id="fpn"></p>
  <div class="acts"><button type="button" id="fpf">Add a font file…</button>${"queryLocalFonts" in window ? '<button type="button" id="fploc">Fonts on this computer…</button>' : ""}</div></div>`;
  document.body.append(pk);
  let mode = "all", src = "web";
  const q = pk.querySelector("#fpq"), L = pk.querySelector("#fpl"), N = pk.querySelector("#fpn");
  function rows() {
    const s = key0(q.value), out = [];
    if (src === "local") {
      const seen = new Set();
      for (const f of LF || []) if (!seen.has(f.family) && (!s || key0(f.family).includes(s))) { seen.add(f.family); out.push({ t: f.family, sub: "On this computer", act: () => fromLocal(f.family) }); }
      return out;
    }
    for (const [k, r] of REG) if ((mode === "all" || r.cat === mode) && (!s || key0(r.label).includes(s))) out.push({ t: r.label, sub: r.src === "built-in" ? "Built in" : r.src === "google" ? "Downloaded" : "Your font", k, fam: "pe-" + k });
    out.sort((a, b) => a.t.localeCompare(b.t));
    const have = new Set([...REG.values()].map((r) => key0(r.label.replace(/\s*\(.*\)$/, ""))));
    for (const g of GF.values()) if ((mode === "all" || CATN[g.c] === mode) && (!s || key0(g.f).includes(s)) && !have.has(key0(g.f))) out.push({ t: g.f, sub: CATN[g.c] + " · downloads when picked", g });
    return out;
  }
  function render() {
    const r = rows(), shown = r.slice(0, 150);
    L.textContent = "";
    for (const it of shown) {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "option"); b.className = "fpr";
      b.innerHTML = "<span></span><small></small>"; b.firstChild.textContent = it.t; b.lastChild.textContent = it.sub; it.fam && (b.firstChild.style.fontFamily = `"${it.fam}", sans-serif`);
      b.onclick = async () => {
        if (it.k) { closePicker(); return choose(it.k); }
        if (it.act) { const k = await it.act(); closePicker(); return choose(k); }
        b.lastChild.textContent = "Downloading…"; b.disabled = true;
        const k = await window.__fontGet(it.t, 400);
        if (k) { closePicker(); choose(k); } else { b.lastChild.textContent = "Couldn't download it (offline?)"; b.disabled = false; }
      };
      L.append(b);
    }
    N.textContent = r.length > shown.length ? `Showing ${shown.length} of ${r.length}. Type to narrow it down.` : r.length ? "" : "No fonts match.";
  }
  async function fromLocal(family) {
    const faces = (LF || []).filter((f) => f.family === family), files = [];
    for (const f of faces.slice(0, 12)) { try { const b = await f.blob(); files.push(new File([b], f.postscriptName + ".ttf")); } catch {} }
    return addFiles(files, "local");
  }
  function openPicker(s) { src = s || "web"; pk.hidden = false; q.value = ""; pk.querySelector(".fpt").hidden = src === "local"; render(); q.focus(); }
  function closePicker() { pk.hidden = true; }
  q.addEventListener("input", render);
  pk.querySelectorAll(".fpt [data-t]").forEach((b) => (b.onclick = () => { mode = b.dataset.t; pk.querySelectorAll(".fpt [data-t]").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
  pk.querySelector("#fpx").onclick = closePicker;
  pk.querySelector("#fpf").onclick = () => pickFiles();
  const lb = pk.querySelector("#fploc"); lb && (lb.onclick = () => useLocal());
  pk.addEventListener("pointerdown", (e) => e.stopPropagation());
  pk.addEventListener("mousedown", (e) => { if (e.target.closest("button")) e.preventDefault(); });
  document.addEventListener("keydown", (e) => { if (!pk.hidden && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); closePicker(); } }, true);
  window.__fonts = { list: () => [...REG].map(([k, r]) => ({ k, ...r })), open: openPicker, addFiles, catalog: () => GF.size };
  fillSelect();
})();

// ---- v22: whiteout, links, movable markups, comments list, typed/uploaded signatures
(function p3() {
  const E = () => window.__ed;
  if (!E() || !E().marks || !E().tool) return setTimeout(p3, 100);
  const $ = (s) => document.querySelector(s), pg = $("#pg"), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  const inDraw = () => /^draw/.test(pg.className);
  const toPdf = (cx, cy) => { const r = pg.getBoundingClientRect(), G = E().geom(); return [G.b[0] + ((cx - r.left) / r.width) * G.W, G.b[1] + ((cy - r.top) / r.height) * G.H]; };
  const toPx = (b) => { const G = E().geom(); return { left: ((b[0] - G.b[0]) / G.W) * 100 + "%", top: ((b[1] - G.b[1]) / G.H) * 100 + "%", width: ((b[2] - b[0]) / G.W) * 100 + "%", height: ((b[3] - b[1]) / G.H) * 100 + "%" }; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // ---- small popover (note text, link address)
  function pop(cx, cy, html, onOpen) {
    const p = document.createElement("div"); p.className = "pop3"; p.innerHTML = html; document.body.append(p);
    const w = p.offsetWidth, h = p.offsetHeight;
    p.style.left = Math.max(8, Math.min(cx - 20, innerWidth - w - 8)) + "px"; p.style.top = Math.max(8, Math.min(cy + 14, innerHeight - h - 8)) + "px";
    p.addEventListener("pointerdown", (e) => e.stopPropagation());
    const close = () => { p.remove(); document.removeEventListener("pointerdown", out, true); document.removeEventListener("keydown", key, true); };
    const out = (e) => { if (!p.contains(e.target)) close(); };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); } };
    setTimeout(() => { document.addEventListener("pointerdown", out, true); document.addEventListener("keydown", key, true); }, 0);
    onOpen && onOpen(p, close);
    return p;
  }
  window.__notePrompt = (cx, cy, text, cb, title) => pop(cx, cy, `<p>${esc(title || "Comment")}</p><textarea aria-label="${esc(title || "Comment")} text"></textarea><div class="acts"><button type="button" data-x>Cancel</button><button type="button" class="p" data-ok>Save</button></div>`, (p, close) => {
    const ta = p.querySelector("textarea"); ta.value = text || ""; setTimeout(() => ta.focus(), 0);
    const ok = () => { const v = ta.value.trim(); close(); cb(v); };
    p.querySelector("[data-ok]").onclick = ok; p.querySelector("[data-x]").onclick = close;
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ok(); } });
  });
  // ---- tool hints
  const HINT = { wo: "Drag a box over what you want to cover", link: "Drag a box over text to make a link, or click a blue link box to change it" };
  document.querySelectorAll("#dp [data-t]").forEach((b) => b.addEventListener("click", () => { HINT[b.dataset.t] && st(HINT[b.dataset.t]); setTimeout(drawLinks, 0); }));
  // ---- whiteout colour choice
  const tools = $("#dp .tools");
  const woc = document.createElement("select"); woc.id = "wocol"; woc.setAttribute("aria-label", "Whiteout colour"); woc.innerHTML = '<option value="bg">Match background</option><option value="w">White</option>'; woc.hidden = true;
  tools && $("#dp [data-t=wo]").after(woc);
  // one control (1.3): the Whiteout button shows the colour it uses; tapping it again while it is on switches the colour
  try { const sv = localStorage.getItem("pm-wocol"); if (sv === "w" || sv === "bg") woc.value = sv; } catch {}
  const woBtn = $("#dp [data-t=wo]"), WON = { bg: "matching", w: "white" };
  const syncWo = () => {
    woc.hidden = true; if (!woBtn) return;
    const on = inDraw() && E().tool() === "wo";
    woBtn.textContent = on ? "⬜ Whiteout: " + WON[woc.value] + " ▾" : "⬜ Whiteout";
    woBtn.setAttribute("aria-label", on ? "Whiteout, colour " + (woc.value === "w" ? "white" : "matching the background") + ". Tap to change the colour" : "Whiteout");
  };
  let woWas = false;
  woBtn && woBtn.addEventListener("pointerdown", () => { woWas = inDraw() && E().tool() === "wo"; }, true);
  woBtn && woBtn.addEventListener("click", (e) => {
    const was = woWas || (e.detail === 0 && inDraw() && E().tool() === "wo"); woWas = false;
    setTimeout(syncWo, 0); if (!was) return;
    const r = woBtn.getBoundingClientRect();
    pop(r.left, r.bottom - 10, `<p>Whiteout colour</p><div class="wopts" role="radiogroup" aria-label="Whiteout colour">${[["bg", "Match the background", "Covers with the colour around the box (best for tinted or scanned pages)"], ["w", "White", "Always plain white"]].map(([v, t, d]) => `<button type="button" role="radio" aria-checked="${woc.value === v}" data-v="${v}"><b>${woc.value === v ? "✓ " : ""}${t}</b><span>${d}</span></button>`).join("")}</div>`, (p, close) => {
      p.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => { woc.value = b.dataset.v; try { localStorage.setItem("pm-wocol", woc.value); } catch {} close(); syncWo(); st("Whiteout colour: " + (woc.value === "w" ? "white" : "matching the background")); }));
    });
  }, true);
  new MutationObserver(syncWo).observe(pg, { attributes: true, attributeFilter: ["class"] }); syncWo();
  document.querySelectorAll("#dp [data-t]").forEach((b) => b.addEventListener("click", () => setTimeout(syncWo, 0)));
  function bgAround(r) {
    try {
      const img = $("#img"); if (!img || !img.naturalWidth) return [1, 1, 1];
      const G = E().geom(), s = img.naturalWidth / G.W, X0 = Math.max(0, Math.floor((r[0] - G.b[0]) * s) - 3), Y0 = Math.max(0, Math.floor((r[1] - G.b[1]) * s) - 3);
      const X1 = Math.min(img.naturalWidth, Math.ceil((r[2] - G.b[0]) * s) + 3), Y1 = Math.min(img.naturalHeight, Math.ceil((r[3] - G.b[1]) * s) + 3), w = Math.max(1, X1 - X0), h = Math.max(1, Y1 - Y0);
      const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, X0, Y0, w, h, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, ch = [[], [], []], push = (px, py) => { const i = (py * w + px) * 4; for (let k = 0; k < 3; k++) ch[k].push(d[i + k]); };
      for (let px = 0; px < w; px++) { push(px, 0); push(px, h - 1); } for (let py = 0; py < h; py++) { push(0, py); push(w - 1, py); }
      return ch.map((v) => (v.sort((a, b) => a - b), v[v.length >> 1] / 255));
    } catch { return [1, 1, 1]; }
  }
  // ---- drag a box for whiteout / link
  let dr = null;
  pg.addEventListener("pointerdown", (e) => {
    if (!inDraw() || e.button > 0) return; const t = E().tool(); if (t !== "wo" && t !== "link") return;
    if (e.target.closest(".lk")) return;
    e.preventDefault(); const r = pg.getBoundingClientRect(); dr = { t, x: e.clientX, y: e.clientY, d: document.createElement("div") };
    dr.d.className = "rd"; dr.d.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:0;height:0`; $("#boxes").append(dr.d); pg.setPointerCapture(e.pointerId);
  });
  pg.addEventListener("pointermove", (e) => {
    if (!dr) return; const r = pg.getBoundingClientRect(), s = dr.d.style;
    s.left = Math.min(dr.x, e.clientX) - r.left + "px"; s.top = Math.min(dr.y, e.clientY) - r.top + "px"; s.width = Math.abs(e.clientX - dr.x) + "px"; s.height = Math.abs(e.clientY - dr.y) + "px"; dr.x1 = e.clientX; dr.y1 = e.clientY;
  });
  pg.addEventListener("pointerup", (e) => {
    if (!dr) return; const g = dr; dr = null; g.d.remove();
    if (g.x1 == null || Math.abs(g.x1 - g.x) < 5 || Math.abs(g.y1 - g.y) < 4) return;
    const a = toPdf(Math.min(g.x, g.x1), Math.min(g.y, g.y1)), b = toPdf(Math.max(g.x, g.x1), Math.max(g.y, g.y1)), rect = [a[0], a[1], b[0], b[1]];
    if (g.t === "wo") E().whiteout(rect, woc.value === "w" ? [1, 1, 1] : bgAround(rect));
    else linkPop(Math.max(g.x, g.x1), Math.max(g.y, g.y1), rect, null);
  });
  // ---- links
  function linkPop(cx, cy, rect, ex) {
    const cur = ex ? (/^#page=(\d+)/.test(ex.u) ? ex.u.match(/^#page=(\d+)/)[1] : ex.u) : "";
    pop(cx, cy, `<p>${ex ? "Link" : "New link"}</p><input type="text" aria-label="Web address or page number" placeholder="https://… , email, or a page number"><p class="hint">A page number links inside this PDF.</p><div class="acts">${ex ? '<button type="button" class="dg" data-del>Remove</button>' : ""}<button type="button" data-x>Cancel</button><button type="button" class="p" data-ok>${ex ? "Save" : "Add link"}</button></div>`, (p, close) => {
      const inp = p.querySelector("input"); inp.value = cur; setTimeout(() => inp.focus(), 0);
      const ok = () => {
        let v = inp.value.trim(); if (!v) return inp.focus();
        const n = E().count();
        if (/^\d+$/.test(v)) { if (+v < 1 || +v > n) { st("This PDF has pages 1 to " + n); return; } v = "#page=" + +v; }
        else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) v = "mailto:" + v;
        else if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = "https://" + v;
        close(); ex ? E().linkDel(ex.i, [rect, v]) : E().linkAdd(rect, v); setTimeout(drawLinks, 0);
      };
      p.querySelector("[data-ok]").onclick = ok; p.querySelector("[data-x]").onclick = close;
      const dl = p.querySelector("[data-del]"); dl && (dl.onclick = () => { close(); E().linkDel(ex.i); setTimeout(drawLinks, 0); });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); ok(); } });
    });
  }
  function drawLinks() {
    let L = pg.querySelector("#lklayer"); if (!L) { L = document.createElement("div"); L.id = "lklayer"; pg.append(L); }
    L.textContent = "";
    if (!inDraw() || E().tool() !== "link") return;
    let ls = []; try { ls = E().links(); } catch {}
    for (const l of ls) {
      const d = document.createElement("div"); d.className = "lk"; Object.assign(d.style, toPx(l.r)); d.title = l.u.startsWith("#page=") ? "Goes to page " + l.u.slice(6) : l.u;
      d.onpointerdown = (e) => e.stopPropagation();
      d.onclick = (e) => { e.stopPropagation(); linkPop(e.clientX, e.clientY, l.r, l); };
      L.append(d);
    }
  }
  const prevShow = window.__onShow;
  window.__onShow = (...a) => { prevShow && prevShow(...a); drawLinks(); cm.open && refresh(); };
  new MutationObserver(() => { if (pg.querySelector("#lklayer")) { if (!(inDraw() && E().tool() === "link")) pg.querySelector("#lklayer").textContent = ""; } else drawLinks(); }).observe(pg, { attributes: true, attributeFilter: ["class"] });
  // ---- move / resize the selected markup (Mark up > Select / move)
  let mv = null;
  pg.addEventListener("pointerdown", (e) => {
    const el = e.target.closest && e.target.closest(".an.sel"); if (!el || !inDraw()) return;
    const b = el.getBoundingClientRect(), corner = e.clientX > b.right - 14 && e.clientY > b.bottom - 14;
    const G = E().geom(), m = E().marks()[+el.dataset.i]; if (!m) return;
    e.preventDefault(); e.stopPropagation(); pg.setPointerCapture(e.pointerId);
    mv = { el, i: +el.dataset.i, r0: m.r, x: e.clientX, y: e.clientY, corner, k: G.W / pg.getBoundingClientRect().width, t: m.t };
  }, true);
  addEventListener("pointermove", (e) => {
    if (!mv) return; const dx = (e.clientX - mv.x) * mv.k, dy = (e.clientY - mv.y) * mv.k, r = mv.r0;
    let n = mv.corner ? [r[0], r[1], Math.max(r[0] + 6, r[2] + dx), Math.max(r[1] + 6, r[3] + dy)] : [r[0] + dx, r[1] + dy, r[2] + dx, r[3] + dy];
    if (mv.corner && e.shiftKey) { const s = Math.max((n[2] - r[0]) / (r[2] - r[0]), (n[3] - r[1]) / (r[3] - r[1])); n = [r[0], r[1], r[0] + (r[2] - r[0]) * s, r[1] + (r[3] - r[1]) * s]; }
    mv.n = n; const pad = 2; Object.assign(mv.el.style, toPx([n[0] - pad, n[1] - pad, n[2] + pad, n[3] + pad]));
  });
  addEventListener("pointerup", () => {
    if (!mv) return; const g = mv; mv = null;
    if (!g.n || Math.hypot(g.n[0] - g.r0[0], g.n[1] - g.r0[1]) + Math.abs(g.n[2] - g.r0[2]) < 0.5) return;
    E().markMove(g.i, g.n);
  });
  pg.addEventListener("dblclick", (e) => {
    const el = (e.target.closest && e.target.closest(".an")) || document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.classList && x.classList.contains("an")); if (!el || !inDraw()) return;
    const m = E().marks()[+el.dataset.i]; if (!m || !/^(Text|FreeText)$/.test(m.t)) return;
    window.__notePrompt(e.clientX, e.clientY, m.c, (v) => E().markText(m.p, m.i, v), "Edit comment");
  });
  // ---- comments list
  const TN = { Text: "Comment", FreeText: "Text box", Highlight: "Highlight", Underline: "Underline", StrikeOut: "Strike-out", Squiggly: "Squiggly", Ink: "Drawing", Square: "Rectangle", Circle: "Ellipse", Line: "Line", Polygon: "Polygon", PolyLine: "Polyline", Stamp: "Stamp", Caret: "Caret", FileAttachment: "Attachment", Sound: "Sound" };
  const cm = document.createElement("aside"); cm.id = "cmts"; cm.hidden = true; cm.setAttribute("aria-label", "Comments and marks");
  cm.innerHTML = '<div class="ch"><b>Comments and marks</b><button type="button" id="cmx" aria-label="Close">✕</button></div><div class="cl" id="cml"></div>';
  document.body.append(cm);
  let lastVer = -1;
  function refresh(force) {
    if (!cm.open) return; if (!force && lastVer === window.__docVer) return; lastVer = window.__docVer;
    const L = cm.querySelector("#cml"); let ms = []; try { ms = E().marks(true); } catch {}
    cm.querySelector("b").textContent = `Comments and marks (${ms.length})`;
    L.textContent = "";
    if (!ms.length) { L.innerHTML = '<p class="empty">No comments or marks yet. Use the Mark up tools to add notes, highlights and drawings.</p>'; return; }
    for (const m of ms) {
      const d = document.createElement("div"); d.className = "ci"; const editable = /^(Text|FreeText)$/.test(m.t);
      d.innerHTML = `<div class="m"><span>${esc(m.wo ? "Whiteout" : m.t === "FreeText" ? "Text stamp" : TN[m.t] || m.t)}</span><span>· page ${m.p + 1}</span>${m.au ? `<span>· ${esc(m.au)}</span>` : ""}</div>${m.c ? `<div class="t">${esc(m.c)}</div>` : ""}<div class="a">${editable ? '<button type="button" data-e>Edit</button>' : ""}<button type="button" class="dg" data-d>Delete</button></div>`;
      d.onclick = (e) => { if (e.target.closest("button")) return; window.__goPage ? window.__goPage(m.p) : E().goto(m.p); setTimeout(() => { E().selMark(m.i); const el = pg.querySelector(`.an[data-i="${m.i}"]`); el && el.scrollIntoView({ block: "center", behavior: "smooth" }); }, 250); };
      const eb = d.querySelector("[data-e]"); eb && (eb.onclick = (e) => window.__notePrompt(e.clientX - 260, e.clientY, m.c, (v) => E().markText(m.p, m.i, v), "Edit comment"));
      d.querySelector("[data-d]").onclick = () => E().markDel(m.p, m.i);
      L.append(d);
    }
  }
  cm.querySelector("#cmx").onclick = () => { cm.hidden = true; cm.open = false; };
  const cb = $("#cmtb"); cb && (cb.onclick = () => { cm.hidden = !cm.hidden; cm.open = !cm.hidden; refresh(true); });
  setInterval(() => cm.open && refresh(), 700);
  // ---- signature: Draw / Type / Upload
  const sgb = $("#sg .sgb"), canv = $("#sgc");
  if (sgb && canv) {
    const tabs = document.createElement("div"); tabs.className = "sgtabs";
    tabs.innerHTML = '<button type="button" data-s="draw" class="on">Draw</button><button type="button" data-s="type">Type</button><button type="button" data-s="up">Upload</button>';
    const title = sgb.querySelector("p"); title.after(tabs);
    const ty = document.createElement("div"); ty.id = "sgtype"; ty.hidden = true;
    ty.innerHTML = '<input id="sgname" type="text" placeholder="Type your name" aria-label="Your name"><div id="sgfonts"></div><canvas id="sgprev" width="640" height="200"></canvas>';
    const up = document.createElement("div"); up.id = "sgup"; up.hidden = true;
    up.innerHTML = '<input id="sgfile" type="file" accept="image/*" aria-label="Signature image"><label><input id="sgwb" type="checkbox" checked> Remove white background</label><canvas id="sgprev2" width="640" height="200" style="width:100%;height:auto;background:#fff;border:1px dashed var(--ln);border-radius:8px"></canvas>';
    canv.after(ty, up);
    const FONTS = [["DancingScript", "Dancing Script"], ["GreatVibes", "Great Vibes"], ["Caveat", "Caveat"]];
    let fsel = FONTS[0][0], mode = "draw", upImg = null;
    const fb = ty.querySelector("#sgfonts");
    for (const [k, n] of FONTS) { const b = document.createElement("button"); b.type = "button"; b.textContent = "Signature"; b.title = n; b.style.fontFamily = `"pe-${k}", cursive`; b.dataset.k = k; b.onclick = () => { fsel = k; fb.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); drawTyped(); }; fb.append(b); }
    fb.firstChild.classList.add("on");
    const pv = ty.querySelector("#sgprev"), name = ty.querySelector("#sgname");
    async function drawTyped() {
      const t = name.value.trim(), x = pv.getContext("2d"); x.clearRect(0, 0, 640, 200);
      fb.querySelectorAll("button").forEach((b) => (b.textContent = t || "Signature"));
      if (!t) return;
      try { await document.fonts.load(`80px "pe-${fsel}"`); } catch {}
      let sz = 96; x.font = `${sz}px "pe-${fsel}", cursive`; while (x.measureText(t).width > 600 && sz > 20) { sz -= 4; x.font = `${sz}px "pe-${fsel}", cursive`; }
      x.fillStyle = "#0b1f6b"; x.textBaseline = "middle"; x.fillText(t, 20, 104);
    }
    name.addEventListener("input", drawTyped);
    const pv2 = up.querySelector("#sgprev2");
    function drawUp() {
      const x = pv2.getContext("2d"); x.clearRect(0, 0, 640, 200); if (!upImg) return;
      const s = Math.min(620 / upImg.width, 180 / upImg.height), w = upImg.width * s, h = upImg.height * s;
      const c = document.createElement("canvas"); c.width = upImg.width; c.height = upImg.height; const cx = c.getContext("2d"); cx.drawImage(upImg, 0, 0);
      if (up.querySelector("#sgwb").checked) {
        const d = cx.getImageData(0, 0, c.width, c.height), p = d.data;
        for (let i = 0; i < p.length; i += 4) { const l = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]; if (l > 200) p[i + 3] = 0; else if (l > 150) p[i + 3] = Math.round(p[i + 3] * (200 - l) / 50); }
        cx.putImageData(d, 0, 0);
      }
      upImg.c = c; x.drawImage(c, 10 + (620 - w) / 2, 10 + (180 - h) / 2, w, h);
    }
    up.querySelector("#sgfile").onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { upImg = await createImageBitmap(f); drawUp(); } catch { st("Couldn't read that image"); } };
    up.querySelector("#sgwb").onchange = drawUp;
    const setMode = (m) => {
      mode = m; tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.s === m));
      canv.hidden = m !== "draw"; ty.hidden = m !== "type"; up.hidden = m !== "up";
      const clr = $("#sgclr"); clr && (clr.hidden = m !== "draw");
      title.textContent = { draw: "Draw your signature", type: "Type your signature", up: "Upload a picture of your signature" }[m];
      m === "type" && setTimeout(() => name.focus(), 0);
    };
    tabs.querySelectorAll("button").forEach((b) => (b.onclick = () => setMode(b.dataset.s)));
    // crop transparent edges and place
    const trim = (src) => {
      const w = src.width, h = src.height, d = src.getContext("2d").getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 10) { x < x0 && (x0 = x); x > x1 && (x1 = x); y < y0 && (y0 = y); y > y1 && (y1 = y); }
      if (x1 < 0) return null; const p = 6, c = document.createElement("canvas"); x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(w - 1, x1 + p); y1 = Math.min(h - 1, y1 + p);
      c.width = x1 - x0 + 1; c.height = y1 - y0 + 1; c.getContext("2d").drawImage(src, x0, y0, c.width, c.height, 0, 0, c.width, c.height); return c;
    };
    const ok = $("#sgok");
    ok && ok.addEventListener("click", (e) => {
      if (mode === "draw") return;
      e.stopImmediatePropagation();
      let src = null;
      if (mode === "type") { if (!name.value.trim()) return st("Type your name first"); src = trim(pv); }
      else { if (!upImg || !upImg.c) return st("Choose a picture first"); src = trim(upImg.c); }
      if (!src) return st("Nothing to place");
      if ($("#sgrem") && $("#sgrem").checked) try { localStorage.setItem("pdfed_sig", src.toDataURL("image/png")); } catch {}
      $("#sg").hidden = true; src.toBlob((b) => E().sigImage(b), "image/png");
    }, true);
    new MutationObserver(() => { if (!$("#sg").hidden) setMode("draw"); }).observe($("#sg"), { attributes: true, attributeFilter: ["hidden"] });
  }
  window.__p3 = { drawLinks, refresh: () => refresh(true) };
})();

// ---- v23: Find presets (emails, phone numbers…) and Redact all
(function v23find() {
  const E = () => window.__ed;
  if (!E() || !E().redactMatches) return setTimeout(v23find, 100);
  const $ = (s) => document.querySelector(s), fq = $("#fq"), pre = $("#fpre");
  const P = {
    email: ["email addresses", "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}"],
    phone: ["phone numbers", "(?<!\\d[\\s.-]?)(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{2,4}\\)\\s?|\\d{2,4}[\\s.-])\\d{3,4}[\\s.-]\\d{4}(?![\\s.-]?\\d)"],
    num: ["long numbers", "(?<!\\d[\\s-]?)(?!\\d{4}-\\d{1,2}-\\d{1,2}(?!\\d))\\d(?:[ -]?\\d){7,}(?![\\s-]?\\d)"],
    date: ["dates", "\\b\\d{1,4}[/.-]\\d{1,2}[/.-]\\d{1,4}\\b|\\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.? \\d{1,2},? \\d{4}\\b|\\b\\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \\d{4}\\b"],
  };
  if (!pre || !fq) return;
  const run = () => { fq.dispatchEvent(new Event("input", { bubbles: true })); };
  pre.onchange = () => {
    const v = pre.value;
    if (P[v]) { window.__findRe = P[v][1]; fq.value = "‹" + P[v][0] + "›"; fq.readOnly = true; }
    else { window.__findRe = null; if (fq.readOnly) { fq.value = ""; fq.readOnly = false; } }
    run(); $("#ffind") && $("#ffind").click();
  };
  fq.addEventListener("pointerdown", () => { if (fq.readOnly) { pre.value = ""; pre.onchange(); fq.focus(); } });
  $("#fww") && ($("#fww").onchange = run);
  $("#fred").onclick = () => {
    const n = E().findCount();
    if (!n) { $("#st").textContent = "Nothing found to redact"; return; }
    const b = $("#fred");
    if (!b.dataset.arm) { b.dataset.arm = 1; b.textContent = `Remove ${n} match${n > 1 ? "es" : ""}?`; clearTimeout(b.t); b.t = setTimeout(() => { delete b.dataset.arm; b.textContent = "Redact all"; }, 4000); return; }
    delete b.dataset.arm; b.textContent = "Redact all"; E().redactMatches($("#fbk").checked);
  };
})();

// ---- v23: split into several PDFs (downloaded together as one .zip)
(function v23split() {
  const E = () => window.__ed;
  if (!E() || !E().split) return setTimeout(v23split, 100);
  const $ = (s) => document.querySelector(s), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  // minimal ZIP writer (stored, no compression: PDFs are already compressed)
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    for (const f of files) {
      const nm = enc.encode(f.name), c = crc32(f.data), h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint32(14, c, true); h.setUint32(18, f.data.length, true); h.setUint32(22, f.data.length, true); h.setUint16(26, nm.length, true);
      parts.push(new Uint8Array(h.buffer), nm, f.data);
      const ch = new DataView(new ArrayBuffer(46)); ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint32(16, c, true); ch.setUint32(20, f.data.length, true); ch.setUint32(24, f.data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nm); off += 30 + nm.length + f.data.length;
    }
    const cs = cen.reduce((a, b) => a + b.length, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cs, true); end.setUint32(16, off, true);
    const all = [...parts, ...cen, new Uint8Array(end.buffer)], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0)); let p = 0; for (const a of all) { out.set(a, p); p += a.length; }
    return out;
  }
  window.__zip = zip;
  function groups(kind, val, n, sel) {
    const all = [...Array(n).keys()];
    if (kind === "every") { const k = Math.max(1, parseInt(val, 10) || 1), g = []; for (let i = 0; i < n; i += k) g.push(all.slice(i, i + k)); return g; }
    if (kind === "each") return all.map((i) => [i]);
    if (kind === "at") { const cuts = [...new Set(sel.filter((i) => i > 0))].sort((a, b) => a - b), g = []; let s = 0; for (const c of cuts) { g.push(all.slice(s, c)); s = c; } g.push(all.slice(s)); return g.filter((x) => x.length); }
    // custom ranges: "1-3, 4, 7-"
    const g = [];
    for (const part of String(val).split(/[,;]+/)) {
      const m = part.trim().match(/^(\d+)?\s*(?:[-–]\s*(\d+)?)?$/); if (!m || (!m[1] && !m[2])) { if (part.trim()) return null; continue; }
      const a = m[1] ? +m[1] : 1, b = /[-–]/.test(part) ? (m[2] ? +m[2] : n) : a;
      if (a < 1 || b > n || a > b) return null; g.push(all.slice(a - 1, b));
    }
    return g.length ? g : null;
  }
  const label = (g) => g.map((x) => (x.length > 1 ? `${x[0] + 1}–${x[x.length - 1] + 1}` : `${x[0] + 1}`)).join(", ");
  const btn = $("#pg-split"); if (!btn) return;
  btn.onclick = () => {
    const n = E().count(), sel = E().selPages();
    const ov = document.createElement("div"); ov.id = "spl"; ov.className = "modal3";
    ov.innerHTML = `<div class="pop3 center" role="dialog" aria-label="Split PDF"><p>Split into separate PDFs</p>
      <label><input type="radio" name="spk" value="every" checked> Every <input id="spn" type="number" min="1" value="${Math.min(2, n)}" style="width:64px"> pages</label>
      <label><input type="radio" name="spk" value="each"> Each page on its own</label>
      <label><input type="radio" name="spk" value="at"> Before each selected page (pick pages in the list first)</label>
      <label><input type="radio" name="spk" value="ranges"> Page ranges <input id="spr" type="text" placeholder="e.g. 1-3, 4-6, 7-" style="width:150px"></label>
      <p class="hint" id="spinfo"></p><div class="acts"><button type="button" data-x>Cancel</button><button type="button" class="p" data-ok>Download .zip</button></div></div>`;
    document.body.append(ov);
    const kind = () => ov.querySelector("[name=spk]:checked").value, val = () => (kind() === "every" ? ov.querySelector("#spn").value : ov.querySelector("#spr").value);
    const info = () => { const g = groups(kind(), val(), n, sel); ov.querySelector("#spinfo").textContent = g ? `${g.length} file${g.length > 1 ? "s" : ""}: pages ${label(g).slice(0, 160)}` : "Check the page ranges (this PDF has " + n + " pages)"; ov.querySelector("[data-ok]").disabled = !g || g.length < 1; return g; };
    ov.querySelectorAll("input").forEach((i) => i.addEventListener("input", info)); ov.querySelector("#spr").addEventListener("focus", () => (ov.querySelector("[value=ranges]").checked = true, info())); ov.querySelector("#spn").addEventListener("focus", () => (ov.querySelector("[value=every]").checked = true, info()));
    info();
    const close = () => ov.remove();
    ov.querySelector("[data-x]").onclick = close; ov.addEventListener("pointerdown", (e) => e.target === ov && close());
    ov.querySelector("[data-ok]").onclick = async () => {
      const g = info(); if (!g) return; close(); st("Splitting…");
      await new Promise((r) => setTimeout(r, 30));
      try {
        const base = E().fileName().replace(/(-edited)?\.pdf$/i, ""), parts = E().split(g);
        const files = parts.map((d, i) => ({ name: `${base}-part${String(i + 1).padStart(String(g.length).length, "0")}-p${label([g[i]])}.pdf`.replace(/–/g, "-"), data: d }));
        await E().download(base + "-split.zip", zip(files));
      } catch (e) { st("Split failed: " + e.message); }
    };
  };
})();

// ---- v23: picture tools in the image panel
(function v23img() {
  const E = () => window.__ed;
  if (!E() || !E().imgRotate) return setTimeout(v23img, 100);
  const $ = (s) => document.querySelector(s), st = (t) => { const s = $("#st"); if (s) s.textContent = t; }, pg = $("#pg"), ip1 = $("#ip1");
  if (!ip1) return;
  const row = document.createElement("div"); row.className = "acts itools";
  row.innerHTML = '<button type="button" data-r="-90" title="Rotate left">⟲ Rotate</button><button type="button" data-r="90" title="Rotate right">⟳ Rotate</button><button type="button" data-f="h" title="Flip left to right">⇋ Flip</button><button type="button" data-f="v" title="Flip upside down">⇵ Flip</button><button type="button" id="icrop">✂ Crop</button><label class="iop">Opacity <input id="iopa" type="range" min="10" max="100" step="5" value="100"><span id="iopv">100 %</span></label>';
  ip1.prepend(row);
  row.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => E().imgRotate(+b.dataset.r)));
  row.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => E().imgFlip(b.dataset.f === "h")));
  const op = $("#iopa"), opv = $("#iopv");
  op.oninput = () => (opv.textContent = op.value + " %");
  op.onchange = () => { const a = +op.value / 100; E().imgFade(a); };
  new MutationObserver(() => { if (!ip1.hidden) { op.value = 100; opv.textContent = "100 %"; } }).observe(ip1, { attributes: true, attributeFilter: ["hidden"] });
  // crop: drag a box over the part to keep
  let cr = null;
  const toPdf = (cx, cy) => { const r = pg.getBoundingClientRect(), G = E().geom(); return [G.b[0] + ((cx - r.left) / r.width) * G.W, G.b[1] + ((cy - r.top) / r.height) * G.H]; };
  $("#icrop").onclick = () => {
    const im = pg.querySelector(".im"); if (!im) return;
    const ov = document.createElement("div"); ov.className = "cropov"; im.append(ov);
    cr = { im, ov, box: null }; st("Drag a box over the part of the picture to keep");
    ov.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation(); ov.setPointerCapture(e.pointerId);
      const b = ov.getBoundingClientRect(); cr.x = Math.max(b.left, Math.min(b.right, e.clientX)); cr.y = Math.max(b.top, Math.min(b.bottom, e.clientY));
      cr.box || ((cr.box = document.createElement("div")), (cr.box.className = "cropbox"), ov.append(cr.box)); cr.drag = true;
    });
    ov.addEventListener("pointermove", (e) => {
      if (!cr || !cr.drag) return; const b = ov.getBoundingClientRect(), x = Math.max(b.left, Math.min(b.right, e.clientX)), y = Math.max(b.top, Math.min(b.bottom, e.clientY));
      cr.x1 = x; cr.y1 = y; Object.assign(cr.box.style, { left: Math.min(cr.x, x) - b.left + "px", top: Math.min(cr.y, y) - b.top + "px", width: Math.abs(x - cr.x) + "px", height: Math.abs(y - cr.y) + "px" });
    });
    ov.addEventListener("pointerup", (e) => {
      e.stopPropagation(); if (!cr) return; cr.drag = false;
      if (cr.x1 == null || Math.abs(cr.x1 - cr.x) < 6 || Math.abs(cr.y1 - cr.y) < 6) return;
      let bar = ip1.querySelector(".cropbar");
      if (!bar) { bar = document.createElement("div"); bar.className = "acts cropbar"; bar.innerHTML = '<button type="button" data-x>Cancel crop</button><button type="button" class="p" data-ok>Apply crop</button>'; ip1.prepend(bar); bar.querySelector("[data-x]").onclick = endCrop; bar.querySelector("[data-ok]").onclick = doCrop; }
    });
  };
  function endCrop() { if (cr) { cr.ov.remove(); cr = null; } const b = ip1.querySelector(".cropbar"); b && b.remove(); }
  async function doCrop() {
    if (!cr) return;
    const a = toPdf(Math.min(cr.x, cr.x1), Math.min(cr.y, cr.y1)), b = toPdf(Math.max(cr.x, cr.x1), Math.max(cr.y, cr.y1));
    endCrop();
    const P = E().imgPNG(); if (!P) return;
    // page -> picture unit square (inverse of the picture's matrix)
    const m = P.m, det = m[0] * m[3] - m[1] * m[2], inv = (x, y) => { const X = x - m[4], Y = y - m[5]; return [(X * m[3] - Y * m[2]) / det, (Y * m[0] - X * m[1]) / det]; };
    const pts = [inv(a[0], a[1]), inv(b[0], a[1]), inv(a[0], b[1]), inv(b[0], b[1])], cl = (v) => Math.max(0, Math.min(1, v));
    const f = [cl(Math.min(...pts.map((p) => p[0]))), cl(Math.min(...pts.map((p) => p[1]))), cl(Math.max(...pts.map((p) => p[0]))), cl(Math.max(...pts.map((p) => p[1])))];
    if (f[2] - f[0] < 0.01 || f[3] - f[1] < 0.01) return;
    try {
      const bmp = await createImageBitmap(new Blob([P.png], { type: "image/png" })), W = bmp.width, H = bmp.height;
      const sx = Math.round(f[0] * W), sy = Math.round(f[1] * H), sw = Math.max(1, Math.round((f[2] - f[0]) * W)), sh = Math.max(1, Math.round((f[3] - f[1]) * H));
      const c = document.createElement("canvas"); c.width = sw; c.height = sh; c.getContext("2d").drawImage(bmp, sx, sy, sw, sh, 0, 0, sw, sh);
      const jpg = !P.alpha && sw * sh > 160000, blob = await new Promise((r) => c.toBlob(r, jpg ? "image/jpeg" : "image/png", 0.92));
      E().imgCrop(new Uint8Array(await blob.arrayBuffer()), [sx / W, sy / H, (sx + sw) / W, (sy + sh) / H]);
    } catch (e) { st("Couldn't crop: " + e.message); }
  }
  const icn = $("#icancel"); icn && icn.addEventListener("click", endCrop, true);
})();

// ---- v23: stamps, bookmarks, field options, detect fields, page size, print
(function v23b() {
  const E = () => window.__ed;
  if (!E() || !E().stampAdd || !window.__notePrompt) return setTimeout(v23b, 100);
  const $ = (s) => document.querySelector(s), pg = $("#pg"), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const inDraw = () => /^draw/.test(pg.className);
  const toPdf = (cx, cy) => { const r = pg.getBoundingClientRect(), G = E().geom(); return [G.b[0] + ((cx - r.left) / r.width) * G.W, G.b[1] + ((cy - r.top) / r.height) * G.H]; };
  // ---- stamps
  const STD = [["Approved", "APPROVED"], ["NotApproved", "NOT APPROVED"], ["Draft", "DRAFT"], ["Final", "FINAL"], ["Confidential", "CONFIDENTIAL"], ["ForComment", "FOR COMMENT"], ["Paid", "PAID"], ["Received", "RECEIVED + date"], ["Void", "VOID"], ["Copy", "COPY"], ["Reviewed", "REVIEWED"], ["TopSecret", "TOP SECRET"], ["Expired", "EXPIRED"], ["__custom", "Your own text…"]];
  const STDNAMES = new Set(["Approved", "NotApproved", "Draft", "Final", "Confidential", "ForComment", "TopSecret", "Expired", "AsIs", "Departmental", "Experimental", "ForPublicRelease", "NotForPublicRelease", "Sold"]);
  const COL = { red: [0.82, 0.07, 0.12], green: [0.05, 0.5, 0.2], blue: [0.05, 0.25, 0.75], black: [0.1, 0.1, 0.1] };
  const tools = $("#dp .tools"), bar = document.createElement("div"); bar.id = "stbar"; bar.className = "row"; bar.hidden = true;
  bar.innerHTML = `<select id="stn" aria-label="Stamp">${STD.map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select><input id="stc" type="text" placeholder="Stamp text" hidden aria-label="Stamp text"><select id="stcol" aria-label="Stamp colour"><option value="auto">Usual colour</option><option value="red">Red</option><option value="green">Green</option><option value="blue">Blue</option><option value="black">Black</option></select>`;
  tools && tools.after(bar);
  $("#stn").onchange = () => { $("#stc").hidden = $("#stn").value !== "__custom"; $("#stc").hidden || $("#stc").focus(); };
  const syncBar = () => (bar.hidden = !(inDraw() && E().tool() === "stamp"));
  new MutationObserver(syncBar).observe(pg, { attributes: true, attributeFilter: ["class"] });
  document.querySelectorAll("#dp [data-t]").forEach((b) => b.addEventListener("click", () => { setTimeout(syncBar, 0); b.dataset.t === "stamp" && st("Pick a stamp, then tap where it goes"); }));
  pg.addEventListener("pointerdown", (e) => {
    if (!inDraw() || E().tool() !== "stamp" || e.button > 0) return;
    e.preventDefault();
    const v = $("#stn").value;
    let name = v === "__custom" ? $("#stc").value.trim() : v === "Received" ? "Received " + new Date().toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : v;
    if (!name) { st("Type the stamp text first"); $("#stc").focus(); return; }
    const label = STDNAMES.has(name) ? STD.find((x) => x[0] === name)[1] : name, w = Math.max(90, label.length * 10.5 + 34), h = 34, p = toPdf(e.clientX, e.clientY);
    const cv = $("#stcol").value, col = cv === "auto" ? (/^(Paid|Approved|Final|Received)/.test(name) ? COL.green : /^(Reviewed|Copy|ForComment)/.test(name) ? COL.blue : STDNAMES.has(name) || /^Void/.test(name) ? COL.red : COL.red) : COL[cv];
    E().stampAdd([p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2], name, col);
  });
  // ---- side panel helper
  function side(id, title) {
    const a = document.createElement("aside"); a.id = id; a.className = "side3"; a.hidden = true;
    a.innerHTML = `<div class="ch"><b>${title}</b><button type="button" class="x" aria-label="Close">✕</button></div><div class="cl"></div>`;
    document.body.append(a); a.querySelector(".x").onclick = () => (a.hidden = true); return a;
  }
  // ---- bookmarks
  const bm = side("bms", "Bookmarks");
  function bmRender() {
    const L = bm.querySelector(".cl"), list = E().outline(); L.textContent = "";
    const add = document.createElement("button"); add.type = "button"; add.className = "p addb"; add.textContent = "+ Bookmark this page"; L.append(add);
    add.onclick = () => {
      const pi = E().page(); let t = "Page " + (pi + 1);
      try { const g = E().pageTitle && E().pageTitle(); g && (t = g); } catch {}
      const r = add.getBoundingClientRect();
      window.__notePrompt(r.left, r.bottom, t, (v) => { if (!v) return; const nl = list.slice(); let at = nl.findIndex((x) => x.p > pi && x.lvl === 0); at < 0 && (at = nl.length); nl.splice(at, 0, { lvl: 0, t: v, p: pi }); E().setOutline(nl, "Bookmark added. Save when done.") && bmRender(); }, "Bookmark title");
    };
    if (!list.length) { const p = document.createElement("p"); p.className = "empty"; p.textContent = "This PDF has no bookmarks yet."; L.append(p); return; }
    list.forEach((b, i) => {
      const d = document.createElement("div"); d.className = "bmi"; d.style.paddingLeft = 8 + b.lvl * 16 + "px";
      d.innerHTML = `<span class="bt">${esc(b.t)}</span><small>${b.p >= 0 ? "p. " + (b.p + 1) : ""}</small><span class="ba"><button type="button" title="Rename" data-a="ren">✎</button><button type="button" title="Move up" data-a="up">↑</button><button type="button" title="Move down" data-a="dn">↓</button><button type="button" title="Outdent" data-a="out">⇤</button><button type="button" title="Indent" data-a="in">⇥</button><button type="button" title="Delete" data-a="del" class="dg">✕</button></span>`;
      d.querySelector(".bt").onclick = () => b.p >= 0 && (window.__goPage ? window.__goPage(b.p) : E().goto(b.p));
      d.querySelectorAll("[data-a]").forEach((x) => (x.onclick = (e) => {
        const nl = list.map((o) => ({ ...o })), a = x.dataset.a;
        // a bookmark moves with its sub-bookmarks
        let end = i + 1; while (end < nl.length && nl[end].lvl > nl[i].lvl) end++;
        const blk = nl.slice(i, end);
        if (a === "ren") return window.__notePrompt(e.clientX - 200, e.clientY, b.t, (v) => { if (!v) return; nl[i].t = v; E().setOutline(nl, "Bookmark renamed. Save when done.") && bmRender(); }, "Rename bookmark");
        if (a === "del") nl.splice(i, end - i);
        if (a === "in") { if (i === 0 || nl[i - 1].lvl < nl[i].lvl) return; blk.forEach((o) => o.lvl++); }
        if (a === "out") { if (!nl[i].lvl) return; blk.forEach((o) => o.lvl--); }
        if (a === "up" || a === "dn") {
          nl.splice(i, end - i);
          if (a === "up") { let j = i - 1; while (j > 0 && nl[j].lvl > b.lvl) j--; if (i === 0) return; nl.splice(Math.max(0, j), 0, ...blk); }
          else { let j = i; if (j >= nl.length) return; let k = j + 1; while (k < nl.length && nl[k].lvl > nl[j].lvl) k++; nl.splice(k, 0, ...blk); }
        }
        E().setOutline(nl) && bmRender();
      }));
      bm.querySelector(".cl").append(d);
    });
  }
  const bmb = $("#pg-bm"); bmb && (bmb.onclick = () => { bm.hidden = !bm.hidden; bm.hidden || bmRender(); });
  // ---- field options
  window.__fieldProps = (i, el) => {
    const f = E().fields()[i]; if (!f) return;
    const r = el.getBoundingClientRect(), box = f.t === "checkbox" || f.t === "radiobutton";
    window.__notePrompt(r.left, r.bottom, "", () => {}, "Field options");
    const p = [...document.querySelectorAll(".pop3")].pop(); if (!p) return;
    p.querySelector("textarea").outerHTML = `<label>Name <input type="text" data-k="name" value="${esc(f.name)}"></label>${box ? "" : `<label>Text size <input type="number" data-k="fs" min="0" max="72" step="1" value="${f.fs || 0}" style="width:70px"> <span class="hint">0 = fit to box</span></label>`}<label><input type="checkbox" data-k="req" ${f.req ? "checked" : ""}> Required</label><label><input type="checkbox" data-k="ro" ${f.ro ? "checked" : ""}> Read-only</label>${f.t === "text" ? `<label><input type="checkbox" data-k="ml" ${f.ml ? "checked" : ""}> Several lines</label>` : ""}`;
    p.querySelector("[data-ok]").onclick = () => {
      const g = (k) => p.querySelector(`[data-k=${k}]`), o = { name: g("name").value, req: g("req").checked, ro: g("ro").checked, ml: g("ml") ? g("ml").checked : false };
      g("fs") && (o.fs = Math.max(0, +g("fs").value || 0)); p.remove(); E().fieldSet(i, o);
    };
  };
  const fdet = $("#fdet"); fdet && (fdet.onclick = () => E().detectFields());
  // ---- page size
  const SIZES = { a4: [595.28, 841.89, "A4"], letter: [612, 792, "Letter"], legal: [612, 1008, "Legal"], a5: [419.53, 595.28, "A5"], a3: [841.89, 1190.55, "A3"], tabloid: [792, 1224, "Tabloid"] };
  const psb = $("#pg-size");
  psb && (psb.onclick = () => {
    const sel = E().selPages(), n = E().count();
    const ov = document.createElement("div"); ov.className = "modal3";
    ov.innerHTML = `<div class="pop3 center" role="dialog" aria-label="Page size"><p>Page size</p><label>Size <select id="psz">${Object.entries(SIZES).map(([k, v]) => `<option value="${k}">${v[2]}</option>`).join("")}<option value="custom">Custom (mm)</option></select><span id="pscw" hidden><input id="psw" type="number" value="210" style="width:70px"> × <input id="psh" type="number" value="297" style="width:70px"> mm</span></label>
      <label><input type="radio" name="psm" value="fit" checked> Scale the content to fit</label><label><input type="radio" name="psm" value="keep"> Keep the content size (adds or trims margins)</label>
      <label><input type="radio" name="psp" value="sel" ${sel.length > 1 ? "checked" : ""}> ${sel.length > 1 ? sel.length + " selected pages" : "This page"}</label><label><input type="radio" name="psp" value="all" ${sel.length > 1 ? "" : "checked"}> All ${n} pages</label>
      <p class="hint">Portrait and landscape pages keep their direction.</p><div class="acts"><button type="button" data-x>Cancel</button><button type="button" class="p" data-ok>Apply</button></div></div>`;
    document.body.append(ov);
    const s = ov.querySelector("#psz"); s.onchange = () => (ov.querySelector("#pscw").hidden = s.value !== "custom");
    ov.querySelector("[data-x]").onclick = () => ov.remove(); ov.addEventListener("pointerdown", (e) => e.target === ov && ov.remove());
    ov.querySelector("[data-ok]").onclick = () => {
      let W, H; if (s.value === "custom") { W = (+ov.querySelector("#psw").value || 210) * 72 / 25.4; H = (+ov.querySelector("#psh").value || 297) * 72 / 25.4; } else [W, H] = SIZES[s.value];
      const fit = ov.querySelector("[name=psm]:checked").value === "fit", all = ov.querySelector("[name=psp]:checked").value === "all";
      ov.remove(); E().pageSize(W, H, fit, all ? E().allPages() : sel);
    };
  });
  // ---- print: pages as pictures in a print-only area
  const prb = $("#pg-print");
  prb && (prb.onclick = async () => {
    const n = E().count(); if (!n) return;
    if (n > 200 && !confirm(`Print all ${n} pages? This can take a while.`)) return;
    st(`Preparing ${n} page${n > 1 ? "s" : ""} for printing…`);
    let area = $("#printarea"); area && area.remove(); area = document.createElement("div"); area.id = "printarea"; document.body.append(area);
    for (let i = 0; i < n; i++) {
      const b = E().bounds(i), img = document.createElement("img"); img.src = E().render(i, 1500); img.style.aspectRatio = `${b[2] - b[0]} / ${b[3] - b[1]}`; area.append(img);
      i % 10 === 9 && (await new Promise((r) => setTimeout(r, 0)));
    }
    await Promise.all([...area.images ? [] : area.querySelectorAll("img")].map((im) => im.decode().catch(() => {})));
    const done = () => { area.querySelectorAll("img").forEach((im) => URL.revokeObjectURL(im.src)); area.remove(); removeEventListener("afterprint", done); };
    addEventListener("afterprint", done);
    st("Opening the print window… If nothing appears, save the PDF and print it from your device.");
    try { window.print(); } catch { st("Printing isn't allowed here. Save the PDF and print it from your device."); done(); }
  });
})();

// ---- v23: OCR language choice
(function ocrLang() {
  const $ = (s) => document.querySelector(s), sel = $("#oclang"), en = $("#ocen");
  if (!sel) return;
  try { const v = localStorage.getItem("pdfed_ocrlang"); v && [...sel.options].some((o) => o.value === v) && (sel.value = v); } catch {}
  const set = () => { const v = sel.value; en.parentNode.hidden = v === "eng"; window.__ocrLang = v === "eng" ? "eng" : en.checked ? v + "+eng" : v; try { localStorage.setItem("pdfed_ocrlang", v); } catch {} };
  sel.onchange = set; en.onchange = set; set();
})();

// ---- PaperMend Android app: open from other apps, Save as, Share, Print, back button.
// Runs only inside the Android app (Capacitor); the web version is unchanged.
(function native() {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const $ = (s) => document.querySelector(s), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  document.documentElement.classList.add("native");
  // without the @capacitor/core JavaScript, talk to plugins through the native bridge directly
  const reg = (name) => (C.registerPlugin ? C.registerPlugin(name) : new Proxy({}, { get: (_, m) => (m === "then" ? undefined : m === "addListener" ? (ev, cb) => C.addListener(name, ev, cb) : (opts) => C.nativePromise(name, m, opts || {})) }));
  const PM = reg("PaperMend"), FS = reg("Filesystem"), SH = reg("Share"), APP = reg("App");
  // write bytes into the app cache in pieces (base64 over the bridge)
  async function toCache(name, bytes) {
    // each file in its own folder, so it keeps its real name when shared
    const path = "out/" + Date.now() + "/" + name.replace(/[^A-Za-z0-9._ -]/g, "_"), CH = 3 * 1024 * 1024;
    let uri = null;
    for (let i = 0; i < bytes.length || i === 0; i += CH) {
      const part = bytes.subarray(i, Math.min(bytes.length, i + CH)); let s = "";
      for (let k = 0; k < part.length; k += 32768) s += String.fromCharCode.apply(null, part.subarray(k, k + 32768));
      const data = btoa(s);
      if (i === 0) uri = (await FS.writeFile({ path, data, directory: "CACHE", recursive: true })).uri;
      else await FS.appendFile({ path, data, directory: "CACHE" });
      if (!bytes.length) break;
    }
    return { uri, file: decodeURIComponent(uri.replace(/^file:\/\//, "")) };
  }
  const mimeOf = (n) => (/\.zip$/i.test(n) ? "application/zip" : /\.png$/i.test(n) ? "image/png" : /\.jpe?g$/i.test(n) ? "image/jpeg" : "application/pdf");
  window.__native = { toCache, PM, SH, FS };
  let shareNext = false;
  // the editor saves through window.claude.use("downloads"): give it an Android version
  window.claude = window.claude || {};
  window.claude.use = async (cap) => cap !== "downloads" ? null : {
    save: async ({ filename, data }) => {
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data), f = await toCache(filename, bytes);
      if (shareNext) { shareNext = false; await SH.share({ title: filename, files: [f.uri], dialogTitle: "Share " + filename }); return; }
      const r = await PM.saveAs({ name: filename, mime: mimeOf(filename), path: f.file });
      if (!r || !r.saved) throw Object.assign(new Error("cancelled"), { code: "declined" });
    },
  };
  // Share button in the save panel
  const svg = $("#svg");
  if (svg) { const b = document.createElement("button"); b.type = "button"; b.id = "svshare"; b.textContent = "Share…"; b.onclick = () => { shareNext = true; svg.click(); }; svg.before(b); }
  // Print through Android's print service
  const pr = $("#pg-print");
  if (pr) pr.addEventListener("click", async (ev) => {
    ev.stopImmediatePropagation();
    try { const E = window.__ed, bytes = E.snap(), name = (E.fileName() || "document.pdf"); const f = await toCache(name, bytes); await PM.print({ path: f.file, name }); }
    catch (e) { st("Couldn't print: " + (e.message || e)); }
  }, true);
  // PDFs opened or shared from other apps
  async function incoming() {
    let r; try { r = await PM.takeIncoming(); } catch { return; }
    const files = [];
    for (const f of (r && r.files) || []) {
      if (f.error) { st(f.error); continue; }
      try { const b = await (await fetch(C.convertFileSrc("file://" + f.path))).arrayBuffer(); files.push(new File([b], f.name, { type: f.mime || (/\.pdf$/i.test(f.name) ? "application/pdf" : "") })); FS.deleteFile({ path: f.path }).catch(() => {}); } catch (e) { st("Couldn't open " + f.name); }
    }
    if (!files.length) return;
    const go = () => { const inp = $("#file"); if (!inp || inp.disabled || !window.__openFile) return setTimeout(go, 200); window.__openFile(files.length > 1 ? files : files[0]); };
    go();
  }
  PM.addListener("incoming", incoming); incoming();
  // Android back button: close whatever is open, otherwise leave the app
  const OPEN = ["#wnew", "#licp", "#scan", "#imgopt", "#expimg", "#inl", "#fpk", ".pop3", ".modal3", "#cm", "#hp", "#sg", "#svp", "#pgs", "#ocp", "#rs", "#cs", "#xp", "#fm", "#sheet", "#restore", "#rdp"];
  const visible = () => OPEN.flatMap((s) => [...document.querySelectorAll(s)]).filter((e) => !e.hidden && e.getClientRects().length > 0).length;
  APP.addListener("backButton", () => {
    const panelOpen = OPEN.some((sel) => [...document.querySelectorAll(sel)].some((e) => !e.hidden && e.getClientRects().length > 0));
    if (!panelOpen && window.__mBack && window.__mBack()) return;
    const side = [...document.querySelectorAll(".side3, #cmts")].find((e) => !e.hidden);
    if (side) { side.hidden = true; side.open = false; return; }
    const wn = document.querySelector("#wnew"); if (wn) { wn.remove(); return; }
    const lic = document.querySelector("#licp"); if (lic) { window.__licOpen ? window.__licOpen() : lic.remove(); return; }
    const tour = document.querySelector("#tour"); if (tour) { const sk = tour.querySelector("[data-a=skip]"); sk && sk.textContent ? sk.click() : tour.querySelector("[data-a=next]").click(); return; }
    // on the home screen with nothing open, Back is about leaving the app (the editor behind it is not touched)
    if (document.body.classList.contains("m-home") && visible() === 0) { if (window.__backExit && !window.__backExit()) return; APP.minimizeApp(); return; }
    const before = visible(), pgc = $("#pg") && $("#pg").className;
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    (document.activeElement || document.body).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    setTimeout(() => { if (visible() === before && (!$("#pg") || $("#pg").className === pgc) && before === 0) { if (window.__backExit && !window.__backExit()) return; APP.minimizeApp(); } }, 60);
  });
})();

// ---- Phone design (Material 3): Android app, and the web version on narrow screens.
// Adds an app bar, a bottom navigation bar, a home screen with recent files, bottom sheets and a snackbar.
// The editor underneath is the same; these controls press its existing buttons.
(function mobileUI() {
  const E = () => window.__ed;
  if (!E() || !E().snap || !window.__openFile || !document.querySelector("#tbar")) return setTimeout(mobileUI, 100);
  const $ = (s) => document.querySelector(s), root = document.documentElement, body = document.body;
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const IC = {"list": "M280-600v-80h560v80H280Zm0 160v-80h560v80H280Zm0 160v-80h560v80H280ZM160-600q-17 0-28.5-11.5T120-640q0-17 11.5-28.5T160-680q17 0 28.5 11.5T200-640q0 17-11.5 28.5T160-600Zm0 160q-17 0-28.5-11.5T120-480q0-17 11.5-28.5T160-520q17 0 28.5 11.5T200-480q0 17-11.5 28.5T160-440Zm0 160q-17 0-28.5-11.5T120-320q0-17 11.5-28.5T160-360q17 0 28.5 11.5T200-320q0 17-11.5 28.5T160-280Z", "arrow_back": "m274-450 248 248-42 42-320-320 320-320 42 42-248 248h526v60H274Z", "undo": "M259-200v-60h310q70 0 120.5-46.5T740-422q0-69-50.5-115.5T569-584H274l114 114-42 42-186-186 186-186 42 42-114 114h294q95 0 163.5 64T800-422q0 94-68.5 158T568-200H259Z", "redo": "M392-200q-95 0-163.5-64T160-422q0-94 68.5-158T392-644h294L572-758l42-42 186 186-186 186-42-42 114-114H391q-70 0-120.5 46.5T220-422q0 69 50.5 115.5T391-260h310v60H392Z", "more_vert": "M479.86-160Q460-160 446-174.14t-14-34Q432-228 446.14-242t34-14Q500-256 514-241.86t14 34Q528-188 513.86-174t-34 14Zm0-272Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm0-272Q460-704 446-718.14t-14-34Q432-772 446.14-786t34-14Q500-800 514-785.86t14 34Q528-732 513.86-718t-34 14Z", "edit": "M180-180h44l472-471-44-44-472 471v44Zm-60 60v-128l575-574q8-8 19-12.5t23-4.5q11 0 22 4.5t20 12.5l44 44q9 9 13 20t4 22q0 11-4.5 22.5T823-694L248-120H120Zm659-617-41-41 41 41Zm-105 64-22-22 44 44-22-22Z", "draw": "M160-120v-128l571-571q11-11 22.5-16t24.5-5q12 0 23.5 5t22.5 16l35 35q11 10 16 21.5t5 24.5q0 12-5 24t-16 23L288-120H160Zm60-60h44l446-446-22-22-22-22-446 446v44Zm601-557-44-44 44 44Zm-133 89-22-22 44 44-22-22ZM560-120q78 0 139-36.5T760-260q0-40-29.5-73.5T638-386l-47 47q50 12 79.5 34t29.5 45q0 32-40.5 56T560-180q-12 0-21 8.5t-9 21.5q0 12 9 21t21 9ZM240-414l48-48q-54-13-81-27.5T180-520q0-16 21.5-30.5T290-590q83-31 111.5-59.5T430-719q0-56-41-88.5T280-840q-42 0-76 14.5T153-789q-8 9-7.5 21t11.5 20q10 8 22.5 6.5T200-751q15-15 34-22t46-7q46 0 68 18t22 43q0 20-19 35t-85 39q-94 34-120 62t-26 63q0 32 28 62t92 44Z", "dynamic_form": "M140-510q-24.75 0-42.37-17.63Q80-545.25 80-570v-170q0-24.75 17.63-42.38Q115.25-800 140-800h400v290H140Zm0-60h340v-170H140v170Zm0 410q-24.75 0-42.37-17.63Q80-195.25 80-220v-170q0-24.75 17.63-42.38Q115.25-450 140-450h480v290H140Zm0-60h420v-170H140v170Zm540 60v-350h-80v-290h280l-80 220h80L680-160ZM195-275h60v-60h-60v60Zm0-350h60v-60h-60v60Zm-55 55v-170 170Zm0 350v-170 170Z", "auto_stories": "M480-160q-48-38-104-59t-116-21q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740v506q51-33 107-49.5T700-300q36 0 78.5 7t81.5 29v-505q9.89 3.75 19.44 7.87Q889-757 898-752q10 6 16 15.68 6 9.67 6 20.32v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-60 0-116 21t-104 59Zm60-167v-353l260-260v387L540-327Zm-120 63v-439q-34-19-79-28t-81-9q-47 0-87.5 10T100-704.47V-264q35-17 75.5-26.5t85-9.5q44.5 0 84.5 9.5t75 26.5Zm0 0v-439 439Z", "apps": "M179-179q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19ZM179-433q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19ZM179-687q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Z", "folder_open": "M140-160q-23 0-41.5-18.5T80-220v-520q0-23 18.5-41.5T140-800h281l60 60h339q23 0 41.5 18.5T880-680H455l-60-60H140v520l102-400h698L833-206q-6 24-22 35t-41 11H140Zm63-60h572l84-340H287l-84 340Zm0 0 84-340-84 340Zm-63-460v-60 60Z", "history": "M477-120q-149 0-253-105.5T120-481h60q0 125 86 213t211 88q127 0 215-89t88-216q0-124-89-209.5T477-780q-68 0-127.5 31T246-667h105v60H142v-208h60v106q52-61 123.5-96T477-840q75 0 141 28t115.5 76.5Q783-687 811.5-622T840-482q0 75-28.5 141t-78 115Q684-177 618-148.5T477-120Zm128-197L451-469v-214h60v189l137 134-43 43Z", "picture_as_pdf": "M331-431h37v-83h48q15.73 0 26.36-10.64Q453-535.28 453-551v-48q0-15.72-10.64-26.36Q431.73-636 416-636h-85v205Zm37-120v-48h48v48h-48Zm129 120h84q15 0 26-10.64 11-10.63 11-26.36v-131q0-15.72-11-26.36Q596-636 581-636h-84v205Zm37-37v-131h47v131h-47Zm133 37h37v-83h50v-37h-50v-48h50v-37h-87v205ZM260-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h560q24 0 42 18t18 42v560q0 24-18 42t-42 18H260Zm0-60h560v-560H260v560ZM140-80q-24 0-42-18t-18-42v-620h60v620h620v60H140Zm120-740v560-560Z", "search": "M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389Z", "table": "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm270-250H180v190h270v-190Zm60 0v190h270v-190H510Zm-60-60v-190H180v190h270Zm60 0h270v-190H510v190ZM180-680h600v-100H180v100Z", "image": "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm56-97h489L578-473 446-302l-93-127-117 152Zm-56 97v-600 600Z", "save": "M840-683v503q0 24-18 42t-42 18H180q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h503l157 157Zm-60 27L656-780H180v600h600v-476ZM553.5-275.26q30.5-30.27 30.5-73.5 0-43.24-30.26-73.74-30.27-30.5-73.5-30.5-43.24 0-73.74 30.26-30.5 30.27-30.5 73.5 0 43.24 30.26 73.74 30.27 30.5 73.5 30.5 43.24 0 73.74-30.26ZM233-584h358v-143H233v143Zm-53-72v476-600 124Z", "share": "M686-80q-47.5 0-80.75-33.25T572-194q0-8 5-34L278-403q-16.28 17.34-37.64 27.17Q219-366 194-366q-47.5 0-80.75-33T80-480q0-48 33.25-81T194-594q24 0 45 9.3 21 9.29 37 25.7l301-173q-2-8-3.5-16.5T572-766q0-47.5 33.25-80.75T686-880q47.5 0 80.75 33.25T800-766q0 47.5-33.25 80.75T686-652q-23.27 0-43.64-9Q622-670 606-685L302-516q3 8 4.5 17.5t1.5 18q0 8.5-1 16t-3 15.5l303 173q16-15 36.09-23.5 20.1-8.5 43.07-8.5Q734-308 767-274.75T800-194q0 47.5-33.25 80.75T686-80Zm.04-60q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5Zm-492-286q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5ZM724.5-727.54q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54ZM686-194ZM194-480Zm492-286Z", "print": "M658-648v-132H302v132h-60v-192h476v192h-60Zm-518 60h680-680Zm599 95q12 0 21-9t9-21q0-12-9-21t-21-9q-12 0-21 9t-9 21q0 12 9 21t21 9Zm-81 313v-192H302v192h356Zm60 60H242v-176H80v-246q0-45.05 30.5-75.53Q141-648 186-648h588q45.05 0 75.53 30.47Q880-587.05 880-542v246H718v176Zm102-236v-186.21Q820-562 806.78-575q-13.23-13-32.78-13H186q-19.55 0-32.77 13.22Q140-561.55 140-542v186h102v-76h476v76h102Z", "help": "M511-258q11-11 11-27t-11-27q-11-11-27-11t-27 11q-11 11-11 27t11 27q11 11 27 11t27-11Zm-62-135h59q0-26 6.5-47.5T555-490q31-26 44-51t13-55q0-53-34.5-85T486-713q-49 0-86.5 24.5T345-621l53 20q11-28 33-43.5t52-15.5q34 0 55 18.5t21 47.5q0 22-13 41.5T508-512q-30 26-44.5 51.5T449-393Zm31 313q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z", "close": "m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z", "check": "M378-246 154-470l43-43 181 181 384-384 43 43-427 427Z", "delete": "M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570ZM367-266h60v-399h-60v399Zm166 0h60v-399h-60v399ZM261-750v570-570Z", "add": "M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z", "text_fields": "M290-160v-540H80v-100h520v100H390v540H290Zm360 0v-340H520v-100h360v100H750v340H650Z", "select_all": "M285-285v-390h390v390H285Zm60-60h270v-270H345v270ZM180-180v60q-24.75 0-42.37-17.63Q120-155.25 120-180h60Zm-60-105v-60h60v60h-60Zm0-165v-60h60v60h-60Zm0-165v-60h60v60h-60Zm60-165h-60q0-24.75 17.63-42.38Q155.25-840 180-840v60Zm105 660v-60h60v60h-60Zm0-660v-60h60v60h-60Zm165 660v-60h60v60h-60Zm0-660v-60h60v60h-60Zm165 660v-60h60v60h-60Zm0-660v-60h60v60h-60Zm165 660v-60h60q0 25-17.62 42.5Q804.75-120 780-120Zm0-165v-60h60v60h-60Zm0-165v-60h60v60h-60Zm0-165v-60h60v60h-60Zm0-165v-60q24.75 0 42.38 17.62Q840-804.75 840-780h-60Z", "link": "M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z", "bookmarks": "M160-80v-581q0-24.75 17.63-42.38Q195.25-721 220-721h360q24.75 0 42.38 17.62Q640-685.75 640-661v581L400-199 160-80Zm60-97 180-89 180 89v-484H220v484Zm520-62v-582H284v-60h456q24.75 0 42.38 17.62Q800-845.75 800-821v582h-60ZM220-661h360-360Z", "comment": "M240-400h480v-60H240v60Zm0-130h480v-60H240v60Zm0-130h480v-60H240v60ZM880-80 720-240H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42v740ZM140-300h606l74 80v-600H140v520Zm0 0v-520 520Z", "document_scanner": "M80-745v-175h175v60H140v115H80Zm740 0v-115H705v-60h175v175h-60ZM80-40v-175h60v115h115v60H80Zm625 0v-60h115v-115h60v175H705ZM260-220h440v-520H260v520Zm0 60q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h440q24 0 42 18t18 42v520q0 24-18 42t-42 18H260Zm110-410h220v-60H370v60Zm0 120h220v-60H370v60Zm0 120h220v-60H370v60ZM260-220v-520 520Z", "chevron_right": "M530-481 332-679l43-43 241 241-241 241-43-43 198-198Z", "info": "M453-280h60v-240h-60v240Zm50.5-323.2q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z", "grid_on": "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h160v-160H180v160Zm220 0h160v-160H400v160Zm220 0h160v-160H620v160ZM180-400h160v-160H180v160Zm220 0h160v-160H400v160Zm220 0h160v-160H620v160ZM180-620h160v-160H180v160Zm220 0h160v-160H400v160Zm220 0h160v-160H620v160Z", "download": "M480-313 287-506l43-43 120 120v-371h60v371l120-120 43 43-193 193ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z", "tune": "M427-120v-225h60v83h353v60H487v82h-60Zm-307-82v-60h247v60H120Zm187-166v-82H120v-60h187v-84h60v226h-60Zm120-82v-60h413v60H427Zm166-165v-225h60v82h187v60H653v83h-60Zm-473-83v-60h413v60H120Z", "font_download": "M264-240h67l45-124h209l45 124h66L512-720h-65L264-240Zm133-179 82-230h2l82 230H397ZM140-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h680q24 0 42 18t18 42v680q0 24-18 42t-42 18H140Zm1-60h680v-680H141v680Zm0-680v680-680Z", "description": "M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z", "fit_width": "M120-120v-720h60v720h-60Zm660 0v-720h60v720h-60ZM285-450v-60h60v60h-60Zm165 0v-60h60v60h-60Zm165 0v-60h60v60h-60Z", "zoom_in": "M796-121 533-384q-30 26-69.96 40.5Q423.08-329 378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l264 262-44 44ZM377-389q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Zm-31-85v-82h-82v-60h82v-81h60v81h81v60h-81v82h-60Z", "zoom_out": "M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389ZM275-556v-60h201v60H275Z", "open_in_new": "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h279v60H180v600h600v-279h60v279q0 24-18 42t-42 18H180Zm202-219-42-43 398-398H519v-60h321v321h-60v-218L382-339Z", "visibility_off": "m629-419-44-44q26-71-27-118t-115-24l-44-44q17-11 38-16t43-5q71 0 120.5 49.5T650-500q0 22-5.5 43.5T629-419Zm129 129-40-40q49-36 85.5-80.5T857-500q-50-111-150-175.5T490-740q-42 0-86 8t-69 19l-46-47q35-16 89.5-28T485-800q143 0 261.5 81.5T920-500q-26 64-67 117t-95 93Zm58 226L648-229q-35 14-79 21.5t-89 7.5q-146 0-265-81.5T40-500q20-52 55.5-101.5T182-696L56-822l42-43 757 757-39 44ZM223-654q-37 27-71.5 71T102-500q51 111 153.5 175.5T488-260q33 0 65-4t48-12l-64-64q-11 5-27 7.5t-30 2.5q-70 0-120-49t-50-121q0-15 2.5-30t7.5-27l-97-97Zm305 142Zm-116 58Z", "photo_camera": "M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z", "photo_library": "M360-400h400L622-580l-92 120-62-80-108 140Zm-40 160q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-560h80v560h560v80H160Zm160-720v480-480Z", "dark_mode": "M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z", "star": "m354-287 126-76 126 77-33-144 111-96-146-13-58-136-58 135-146 13 111 97-33 143ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-350Z", "mail": "M140-160q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42v520q0 24-18 42t-42 18H140Zm340-302L140-685v465h680v-465L480-462Zm0-60 336-218H145l335 218ZM140-685v-55 520-465Z", "format_shapes": "M40-40v-213h79v-454H40v-213h213v79h454v-79h213v213h-79v454h79v213H707v-79H253v79H40Zm213-139h454v-74h74v-454h-74v-74H253v74h-74v454h74v74Zm54-127 149-392h47l150 392h-51l-40-108H403l-40 108h-56Zm110-154h126l-60-166h-7l-59 166ZM100-767h93v-93h-93v93Zm667 0h93v-93h-93v93Zm0 667h93v-93h-93v93Zm-667 0h93v-93h-93v93Zm93-667Zm574 0Zm0 574Zm-574 0Z"};
  const ic = (n, s = 24) => `<svg viewBox="0 -960 960 960" width="${s}" height="${s}" aria-hidden="true"><path d="${IC[n] || ""}"/></svg>`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const press = (sel) => { const b = typeof sel === "string" ? $(sel) : sel; b && !b.disabled && b.click(); };
  const mode = (m) => press(`[data-m=${m}]`);
  const wantM = () => native || matchMedia("(max-width: 760px)").matches;
  const apply = () => { root.classList.toggle("m", wantM()); root.classList.add("mready"); };
  apply(); matchMedia("(max-width: 760px)").addEventListener("change", apply);
  const isHome = () => body.classList.contains("m-home") || $("#viewer").hidden;

  // ---- app bar
  const LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAPmklEQVR42u2de3Bd1XXGf2vv87j36m0ZP2TJYGzjYExtCCahjdPw6oM2KZ1EbqBQCsyQNk2byXQmbVISxXk0M/0jdDJpOyGkiWmTZqxAyQB5FKjbTqcQxklMAIEdx7awLRssv2RJ93HO3qt/nCtjg21ksK5k6e6Za49kj67u95219trfWnstYbyrRw19vULvWgcw/y4tSNp/lZBerd6tRv0SkDngGkCEablUwYwAryCyTcQ+jc1tlKbOJ3ffI0UAujdYlncr68SP5yeOD6hutfSKA1hw+/aVWHOr+uR9orpUbIyqB5+i6kA903qJQcSCCRAxqCsDZgtiHkH0/j1fX/zz12L25gnoUcM6UUA779i2QpG78a5bokaj6Wj1zXEogiDT98k/iSUoiqCAFZtDgjxaGfbYYEMq9vMv33f+84DQ0yOsW+fPnIDuDZbetY7uDbaj6Yq7wf+1sXHOV46Capo9ChjqCxQP6hEJTNSMd6UimL8dOLrpi2MYjrnu8RFQNZ/5tz63UMLCehPk3+PLhwHvQGwd8dOy4cBYE7fgXWkjbuS2gW9euutULklOBX7HbVtWiQ2/JzZc6MtDKYKdOS7mrLgoZ+LmQNNKv/rijQPrV2w+GQnm9W5HXMdtz60SGzyGUAVfgjr4Z7RTCyKBLw+lGDlfbP6xBbc8u5JeydzRSQnoUUPvWtf5oZcWYHIPIzJbk1GXgV9fb5KHoIrhbKL8w1139HfQu9bT02NeQ4AKfQg9GvjSyHdMEHdqUkwRU/f3bz1stZoUU7Fxl3PF79Cjlr5LBFReJaC719ArrqN/y9+YXOu7XnU79XW2LMGXh1KTa1nTsfOFT2aRUa/JNuEeNaxD59+1c5kkbjOaBqgzdZ8/ARuzBB6xqfp01d71y7bQg2TyAqKUi58zQS5GHXXwJ2hj1hQT5GLgcyBKX28G9Nw/+sUl1vIMPpFqaFonYKKObKCYUJ1j5cv3L33eAFjj7zRhg81OdHXwJ9IMULwJG6w1/k4AmXvL5gZr42fFhos0rfi6vDDxsoUEkVFX2aFxywoTBI3vwNhF6spaB78mNmDUlRUTLDKV4jsN+GvExoD4Ojo1Wz7D3F9jFL8a9aBa9/21c0OCehS/2qC6BJ+S6fn1VSM3JPgUVJcYYI76euxf6zNBFfM5AfiGeuQ5KdsAoA2TKjPX6p1Vp7BINJnAV1LNzoYT62+JApmyJASTAX6SKs4rHbMCrIBOEAsCeFUGDiREoXnj2gSpvQoT1Br81CktBeErH+rkqosbEJnY8Mur8ul/2cXXvr+X1sYQr3rMGo65QDEgtlpuYmtKQk0JMEYYHk74zE0d/MblzTV5zyRVPvze+fikxNce+SWtjTFaJUHGHn4JEBuBzQFRNQ8l09AFqWJFWTwvwnlQVayZ2A/qPAyNOP7s9xejrsS9//4crU0ZCV6rxx8TIEEOEyliDGjt0iFB7dMSSuo81mTgTPTnlGq52NBIwp93r0Bdma8+sJm2plxGwlgsoh41IWJjMOH03YTBVwvKarv3iMCRkTJ/8cG3g3q++sDPaG2KwYOKgg9Qn6LqEVUQrYkbMjMoH4UgGQk3reZD77+Mw0dLiDkxV1LreDWYKeCj2d9+jISbVwNkltBcmDnngMnIAaauGvVUQ15BGBou89GbVyMCX33gGdra8midgAn4gAbmtoaUEyVJlcQpzinOw4EjZT689gpSL9z38Bba21vqBJz1D2iFrtnRCWFp4pQk9VQSpZR4PnvXleTiiK99fw/NudqehM0Mqcg5tqyBXCg05S3tzQEL2kNmNxluvu6C+h7wVgOQU50pTvZ9rf7hfEbKSDGpE1BLYXxMhhg7IxgjM5sA75Udew4xUko4Uyy8V1qa8iyc13LO5fWCqeB2RGDw8Cgv7hwkCu2bckUD+4/S1pSjuTE+9jPrBJyB22ksRMxuLVBO3JkJAJJZQGMhTy4X1NyVTRsXVMiFrF6xgCRxyBkiqKrE0bkZUU+p39qInLNATpMw9C0qkHJinHkuuKIpFobKWY4z6wSMeznn2bbrIKOl5DgixuRhfRXVcSTOVZUwMCzpaicXB3UCxheGFtm26+BxYahmfSdsDpUQRTCagCu9mkg/jSWVKym5OGRJ1yxU9exa13QMQ1uaYua2N1KqpFnGTAIICsjwDvKlnQgppbAT13wRog5NR097ab+xEHJeW+Hsu7bp6oJyUcAVyztIU5eVhpQPUvnpF9BdP8C6IQTFSQGd+y7Cyz6BnbUUTdPj3NKJG7C1MqWBn6JytBIEBiqHKG+8BV5+Coln4aT6JOOR3Y/iBn+MffvdBEtuOq7O8twUdqfUb60+u6JW+dnfke59EvIdgMmAp3p/JJqFpiVK//tRyv/zp2hxf/Yx1GUtGmpQ7ThNCdCsIKo0SNr/CJKbBb7C6+DUNKtii2eRbn+Q0g9+F7f7cbzYaosGPadqvaeMC0pTxwu7RrH7f8yFyRG85Kuu5RSZXnVIrh0/PEDl8ZsZ7rqF/nkfI8y3sbwzJIyic+IwYKZKEubgkVG27xlieLTyasLkDQtNi9jGeUSX3EZb+gLnP/uHHPnlEwyW4uxGqPd1CxhvGNraXKDrvAp+ZBFubxNGy5zWmaiCsUQXXI9p7oLWxZx3+AUad3wKv3ULXPHxapnh1O4xNWX2gCgMuHzZLC6/bBXhwuvw5UNgolM2ztO0RLjgVzFNCyAdhXQEWpaSX3Er4d5HKP3wRvyRbRn46pmqW7OZakU8RpTw8k9g2i5GS/vBBCf68ir4tm0x4dzLwKcc2PwopQP9WTmhDYkuvpmgoY3yf6wl2bK+emqWzBrqBJwGfzGZipmfR+76DdgF16LFwUwlHZMefIqEBeKFV4ONwBiazr+MsGkOmpRwxSOQDBPMW01u2Y24vn+gtPHOLFwVWyVB6wScOlGe1RFKQwe56/+N+MrPYo3HuNFME1JH1PVupHEulcHtVA70E513IbbQSvlAP4df3AhBDJoguTZyK/4Y6w5R+sF7cbsfr+4HMmX6m06ZMDRJPVt2DjJaqmCMZAIaQHQrZtEyzt/zRZqGf4JvXU5w3qXgK5SP7AP1RLMXgQi52RcQz+oClzK6bwtxyzxsvonwwt/Bv/BtSo99kHDFR4gu+ysI8lVrMPUwNAtDi/TvPczQcJmDR0ocGipzcKjEwf172G/exuaue3mp/XZ0ZC86vBskomnRapqWXIUvDnH4uR+hLs1uuohQ2r8dVx4BE6HF/fjyUSRuJXn+Hyn+8Pfwgz+tWoNOqkuaMmFoW3OOzjnNjJYTzHEimgKiCSoh+xb1kAxdxcL+vydu3UnQ+e5jp2WbaxyrQQf1zFr1PnAVQEh2/x9+eC8SFpBcO3qwj9KPPkC48mPYSz5SdX46s11QFFpWLpt3krSkHgNI1JGaDyDF95A+/UnSvm8RX3gDJt9O0+J3ggk48vxjmCCmaemvgQS4gy+SvPIMEuYzv68ewkZQT+XpHsz+Z8hf/U/VTV5neBha1e7luIq1V7/O7nIFOGx+NvGv34t9259Q2vo90pc3ASGkFRo6lpOfuzQT5ipHKff/F2KCE7GthqNSmE+6rRde/BIEjZNyo/sc1HDtsWxZuOxW4uu+TTp8mPLW74JPCdq6CBpmAVB5aSNaOVo9S+jrDx0+gfxs2PotdGhrdkuyxiSYc7XdCJLJDKZlCbnf/C6y4AaKfd/BDfZBUCDdu4n04FYkyJ0m5Kxm3sqH8IPPZP8XX78fMH4eqjKDCNGqv8TNX0OyqYfKzsdQ55AgP754Xz2aHJ0U9dRMh4EKYzKDnXslud96ELvo/Zk+5EpV9/NGKARIYd6kSBXT54LGmDXYPNGVnye+Zj1SmI+WDmb/drL8sFhIi9B8IXbOldVEv5n+BEzYPjcWSqrDdl5L7oZHCRZ3o+VD4JLMGsRmLxNkm3A6Cis/jsbt2dfMgCtKgRW8r+Zvz/pLUCzqs4xZvOYrRO/6MkTNaHE/Wj6UvYqDYEKiNV/Gz/1tgvTopOQNglqLbc4pO14uYUwrMpH1m8fAVMIlf0DYdQ1+58P4g89nQVTrMuzCG9BCJwJs3zdKkmYFXDpdCXCqNBZCvvTAbpZ1hLzjba0gMNG3g1QdEpwHy+444fupAy1V+MnWQ3zh/udoKMRZFq6G9UTScVuf1tYKHOVSEa0cpWuWx2iFrIHdRP8a+rqQVMTgVNi1v4SXHPnGVggas4YdNdqMJ6FbihBFEWob6D8wgjrJWpbWpG2pPan0EefbMEEONXEmW4hM44OYCBAgNk++McgGM+EnTxEWqbqdADFB1jWrth2zan2lTY6TjS2YDHydJAaEsRpSmYSecapBNhtRGmutgYA57rLuTGzcawAdMcArWY+0yWrsWOunjilxGas6H+kVA/ILMr1cqa9ald9otdzmF0aETVnbxjoBNZ2jIQYRNhmMfUJdWWuuQs3w4WLZEAf7hJGW+ClcukNsLNUZMvU10SNMbCy4dIe0xE+Z3fcsLIoED0mQB+oEUIvpGUEeEfvQ7nsWFg2AM9HXfTLikEkqDZhRszPE+GTEOSNfz4LR7g123zcu6FN1D5qoyWTzyetrgqJPb6Imo849uO8bF/XRvcEalncrqIiJPuXTUrlaQVC3golIQ5kA70olicK7QYXl3WpYJ57uXjPwzxdu8Zp83sTNFsXVATvrzseZuNniky8M3Ld4K929hnXi5dg42+5eQ3c3HY9u2WiihjX1iapn9eFPTdwc+GT0vwdGLroWgF48iFZjf1GWP6+sFW9UblJX3iVhPqgK9fX1FsGXMB9oWnrJmtzN9Ipn+WfGmlO/RoTp3mDpXesW3PLsSqLC49lU7WLdEt4S+IUA9YNJOnLtK/f/ys/HMD51U5fq4PmO255bJSb/kATR+b58JM2E8vqoq3FvuKrOxC2Bd5WdUhm9cc+/XvrMGLactiqiVxzdagfWr9isOrrG+2SjybUHWeZW6y7pjcF3YMTk2wPvk/8U49acCvxTl6X0iqN7gx345qW7BoY2Xe+T4qexYdFELXbMtOqyxYnyAqopgIlaLDYs+qT4qYHORdfvue+i3ZnbEXfmfaV6egzr1imgnXdsW6HI3XjXLVGj0XQUdWUAh2aJpZnjolTRbCIkYMXmkCCPJiMOY3qdt5/b940L+rKR8T3CunWnfFjHB9hx5rPg9u0rseZWXPpe8BeJjbPDs09RdVPm8hsTWIsq1co6EVN9CM0WjH1YrL1/970Ln30tZmens1qPZvPnqzv4/Lv2FCRNrhLSq9W71ahfAjIHXMP0tQTVLIXLK4hsE7FPY3Mbpanzyd33SPFYJLm8W1k3vvHA/w/ywfebSMGPXQAAAABJRU5ErkJggg==";
  const bar = document.createElement("div"); bar.id = "mbar"; bar.setAttribute("role", "toolbar");
  body.prepend(bar);
  function drawBar() {
    if (isHome()) {
      bar.innerHTML = `<span class="logo"><img src="${LOGO}" alt="" width="40" height="40"></span><div class="tt"><b>PaperMend</b></div><button class="mib" id="mhelp" aria-label="Help">${ic("help")}</button>`;
      bar.querySelector("#mhelp").onclick = () => press("#help");
      return;
    }
    const name = (E().fileName() || "document.pdf").replace(/-edited(?=\.pdf$)/i, ""), n = E().count();
    bar.innerHTML = `<button class="mib" id="mback" aria-label="Back to files">${ic("arrow_back")}</button><div class="tt"><b>${esc(name)}</b><small>${n} page${n === 1 ? "" : "s"}</small></div>
      <button class="mib" id="mundo" aria-label="Undo">${ic("undo")}</button><button class="mib" id="mredo" aria-label="Redo">${ic("redo")}</button>
      <button class="mib" id="msave" aria-label="Save">${ic("save")}</button><button class="mib" id="mmenub" aria-label="More options">${ic("more_vert")}</button>`;
    bar.querySelector("#mback").onclick = goHome;
    bar.querySelector("#mundo").onclick = () => press("#undo");
    bar.querySelector("#mredo").onclick = () => press("#redo");
    bar.querySelector("#msave").onclick = () => press("#save");
    bar.querySelector("#mmenub").onclick = openMenu;
    syncBtns();
  }
  function syncBtns() {
    for (const [a, b] of [["#mundo", "#undo"], ["#mredo", "#redo"], ["#msave", "#save"]]) { const x = $(a), y = $(b); x && y && (x.disabled = y.disabled); }
  }
  new MutationObserver(syncBtns).observe($("header"), { attributes: true, subtree: true, attributeFilter: ["disabled"] });
  addEventListener("scroll", () => root.classList.toggle("scrolled", scrollY > 4), { passive: true });

  // ---- bottom navigation
  const nav = document.createElement("nav"); nav.id = "mnav"; nav.setAttribute("aria-label", "Tools");
  const NAV = [["edit", "edit", "Edit"], ["markup", "draw", "Mark up"], ["forms", "dynamic_form", "Forms"], ["pages", "auto_stories", "Pages"], ["more", "apps", "More"]];
  nav.innerHTML = NAV.map(([k, i, t]) => `<button type="button" data-n="${k}"><span class="pill">${ic(i)}</span>${t}</button>`).join("");
  body.append(nav);
  nav.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    const k = b.dataset.n;
    if (k === "edit") mode("edit"); else if (k === "markup") mode("draw"); else if (k === "forms") mode("forms");
    else if (k === "pages") press("#pages"); else openMore();
  }));
  const pg = $("#pg");
  function syncNav() {
    const m = (pg.className || "").split(" ")[0];
    const k = /^(edit|select|add|move|para)$/.test(m) ? "edit" : /^(draw|redact)$/.test(m) ? "markup" : m === "forms" ? "forms" : "more";
    nav.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.n === k));
  }
  new MutationObserver(syncNav).observe(pg, { attributes: true, attributeFilter: ["class"] }); syncNav();

  // ---- scrim, "More" sheet, overflow menu
  const scrim = document.createElement("div"); scrim.className = "mscrim"; body.append(scrim);
  const more = document.createElement("div"); more.id = "mmore"; more.setAttribute("role", "dialog"); more.setAttribute("aria-label", "More tools"); body.append(more);
  const menu = document.createElement("div"); menu.id = "mmenu"; menu.setAttribute("role", "menu"); body.append(menu);
  const closeAll = () => { scrim.classList.remove("show"); more.classList.remove("show"); menu.classList.remove("show"); };
  scrim.onclick = closeAll;
  const redact = () => { mode("draw"); setTimeout(() => press("#dp .rdt"), 50); };
  const MORE = [
    ["search", "Find & replace", () => mode("find")], ["table", "Table rows & columns", () => mode("rows")], ["image", "Pictures", () => mode("img")],
    ["select_all", "Select several", () => mode("select")], ["visibility_off", "Redact", redact], ["comment", "Add a comment", () => window.__addComment && window.__addComment()], ["list", "All comments", () => { mode("draw"); press("#cmtb"); }],
    ["bookmarks", "Bookmarks", () => press("#pg-bm")], ["document_scanner", "Read scanned pages", () => press("#pg-ocr")], ["font_download", "Fonts", () => window.__fonts && window.__fonts.open()],
    ["photo_camera", "Scan pages", () => window.__scan && window.__scan.open("insert")], ["photo_library", "Save as pictures", () => window.__exportImages && window.__exportImages()], ["dark_mode", "Night mode", () => window.__night && window.__night()],
    ["fit_width", "Fit width", () => press("#fitw")], ["grid_on", "Grid", () => press("#gr")], ["help", "Help", () => press("#help")], ["mail", "Send feedback", () => window.__feedback && window.__feedback()],
  ];
  more.innerHTML = '<div class="grid">' + MORE.map(([i, t], k) => `<button type="button" data-k="${k}"><span class="ico">${ic(i)}</span>${t}</button>`).join("") + "</div>";
  more.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { closeAll(); MORE[+b.dataset.k][2](); }));
  function openMore() { scrim.classList.add("show"); more.classList.add("show"); }
  function openMenu() {
    const items = [["save", "Save a copy", () => press("#save")], ...(native ? [["share", "Share", () => { press("#save"); setTimeout(() => press("#svshare"), 60); }]] : []),
      ["print", "Print", () => press("#pg-print")], ["photo_library", "Save pages as pictures", () => window.__exportImages && window.__exportImages()],
      ["dark_mode", root.classList.contains("night") ? "Night mode: on" : "Night mode: off", () => window.__night && window.__night()], ["description", "Document details", () => window.__docInfo ? window.__docInfo() : press("#save")], ["mail", "Send feedback", () => window.__feedback && window.__feedback()], ["share", "Share PaperMend", () => window.__sharePM && window.__sharePM()], ...(native ? [["star", "Rate PaperMend", () => window.__ratePM && window.__ratePM()]] : []), ["info", "Help and about", () => press("#help")]];
    menu.innerHTML = items.map(([i, t], k) => `<button type="button" role="menuitem" data-k="${k}">${ic(i)}<span>${t}</span></button>`).join("");
    menu.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { closeAll(); items[+b.dataset.k][2](); }));
    scrim.classList.add("show"); menu.classList.add("show");
  }

  // ---- snackbar instead of the status line
  const snack = document.createElement("div"); snack.id = "msnack"; snack.setAttribute("role", "status"); snack.setAttribute("aria-live", "polite"); body.append(snack);
  let st0 = "", sT = 0;
  snack.onclick = () => snack.classList.remove("show");
  new MutationObserver(() => {
    const t = ($("#st").textContent || "").trim();
    if (!t || t === st0 || /^Loading|First load/.test(t)) return; st0 = t;
    if (!root.classList.contains("m") || isHome()) return;
    snack.textContent = t; snack.classList.add("show"); clearTimeout(sT);
    sT = setTimeout(() => snack.classList.remove("show"), t.length > 90 ? 6000 : 3200);
  }).observe($("#st"), { childList: true, characterData: true, subtree: true });
  // a message that must show even on the home screen (e.g. "Press back again to exit")
  window.__snack = (t, ms) => { snack.textContent = t; snack.classList.add("show"); clearTimeout(sT); sT = setTimeout(() => snack.classList.remove("show"), ms || 2200); };

  // ---- page number chip while scrolling
  const chip = document.createElement("div"); chip.id = "mpage"; body.append(chip);
  let cT = 0;
  addEventListener("scroll", () => { if (isHome()) return; const n = $("#pn"); chip.textContent = n ? n.textContent : ""; chip.classList.add("show"); clearTimeout(cT); cT = setTimeout(() => chip.classList.remove("show"), 1200); }, { passive: true });

  // ---- keyboard: keep the text toolbar above it
  const vv = window.visualViewport;
  vv && vv.addEventListener("resize", () => root.style.setProperty("--kb", Math.max(0, innerHeight - vv.height - vv.offsetTop) + "px"));
  // ---- keep the text being edited above the keyboard and the text toolbar
  function keepVisible() {
    if (!root.classList.contains("m") || !body.classList.contains("inl-open")) return;
    const ov = $("#inl"); if (!ov || ov.hidden) return;
    const r = ov.getBoundingClientRect(), tb = $("#itb"), bar = $("#mbar");
    const visBottom = vv ? vv.offsetTop + vv.height : innerHeight;
    const tbTop = tb && !tb.hidden && tb.offsetHeight ? tb.getBoundingClientRect().top : visBottom;
    const limit = Math.min(visBottom, tbTop) - 16, top = (bar ? bar.getBoundingClientRect().bottom : 0) + 12;
    let dy = 0;
    if (r.bottom > limit) dy = Math.min(r.bottom - limit, r.top - top);
    else if (r.top < top) dy = r.top - top;
    if (Math.abs(dy) > 2) scrollBy({ top: dy, behavior: "smooth" });
  }
  const kv = () => { clearTimeout(kv.t); kv.t = setTimeout(keepVisible, 120); };
  vv && vv.addEventListener("resize", kv);
  addEventListener("resize", kv);
  new MutationObserver(() => { if (body.classList.contains("inl-open")) { setTimeout(keepVisible, 350); setTimeout(keepVisible, 800); } }).observe(body, { attributes: true, attributeFilter: ["class"] });
  window.__keepVisible = keepVisible;

  // ---- home screen with recent files
  const empty = $("#empty"), home = document.createElement("div"); home.id = "mhome"; empty.append(home);
  const dbp = () => new Promise((ok, no) => { const r = indexedDB.open("pdfed-recent", 1); r.onupgradeneeded = () => r.result.createObjectStore("r"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (m, f) => { const d = await dbp(); return new Promise((ok, no) => { const t = d.transaction("r", m), q = f(t.objectStore("r")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
  const allRecent = async () => { try { return ((await tx("readonly", (s) => s.getAll())) || []).sort((a, b) => b.time - a.time); } catch { return []; } };
  const when = (t) => { const d = new Date(t), now = new Date(); return d.toDateString() === now.toDateString() ? d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" }); };
  async function thumb() { try { const u = E().render(0, 120), b = await (await fetch(u)).blob(); URL.revokeObjectURL(u); return await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); } catch { return ""; } }
  async function remember(name, bytes) {
    if (!bytes || bytes.length > 60e6 || E().enc()) return;
    try {
      const rec = { name, time: Date.now(), pages: E().count(), thumb: await thumb(), bytes };
      await tx("readwrite", (s) => s.put(rec, name));
      const all = await allRecent(); let tot = 0;
      for (const [i, r] of all.entries()) { tot += (r.bytes && r.bytes.length) || 0; if (i >= 10 || tot > 200e6) await tx("readwrite", (s) => s.delete(r.name)); }
    } catch {}
    drawHome();
  }
  let curName = null;
  async function drawHome() {
    const list = await allRecent(), loaded = !$("#viewer").hidden || (E().count && E().count() > 0);
    home.innerHTML = `<div class="hero"><h2>Edit your PDFs</h2><p>Change the text in place, fill in forms, sign, redact and more.</p><p class="mpriv">Your files never leave this device. Nothing is uploaded.</p><button type="button" id="mopen">${ic("folder_open")}Open a PDF</button><div class="two"><button type="button" id="mscan">${ic("document_scanner", 20)}Scan</button><button type="button" id="mpics">${ic("image", 20)}Pictures to PDF</button></div>${native ? "" : `<a class="mplay" href="https://play.google.com/store/apps/details?id=com.papermend.app" target="_blank" rel="noopener">Get the Android app on Google Play</a>`}</div>`
      + (loaded && curName ? `<div class="cont" id="mcont">${ic("edit")}<div style="flex:1;min-width:0"><b style="font-weight:500">Continue editing</b><br><small style="color:var(--m-onv)">${esc(curName)}</small></div><button type="button" class="x" id="mcx" aria-label="Close this file">${ic("close", 20)}</button></div>` : "")
      + `<h3>Recent</h3>` + (list.length ? list.map((r, i) => `<div class="ri" data-i="${i}" role="button" tabindex="0"><span class="rth" style="background-image:url('${r.thumb || ""}')"></span><div class="tx"><b>${esc(r.name)}</b><small>${when(r.time)} · ${r.pages || "?"} page${r.pages === 1 ? "" : "s"}</small></div><button type="button" class="x" aria-label="Remove from recent">${ic("close", 20)}</button></div>`).join("") : '<p class="none">Files you open appear here.</p>');
    home.querySelector("#mopen").onclick = () => press("#open");
    home.querySelector("#mscan").onclick = () => window.__scan && window.__scan.open();
    home.querySelector("#mpics").onclick = () => window.__v25 && window.__v25.pickPictures();
    const c = home.querySelector("#mcont"); c && (c.onclick = (e) => { if (!e.target.closest("button")) leaveHome(); });
    const cx = home.querySelector("#mcx"); cx && (cx.onclick = (e) => {
      e.stopPropagation();
      const dirty = !$("#undo").disabled;
      if (dirty && !cx.dataset.sure) { cx.dataset.sure = 1; c.querySelector("small").textContent = "Unsaved changes will be lost. Tap \u00d7 again to close."; c.classList.add("warn"); return; }
      curName = null; drawHome();
    });
    if (loaded && curName && !list.some((r) => r.name === curName) && !drawHome.healed) { drawHome.healed = curName; remember(curName, E().snap()); }
    home.querySelectorAll(".ri").forEach((el) => {
      const r = list[+el.dataset.i];
      el.querySelector(".x").onclick = async (e) => { e.stopPropagation(); try { await tx("readwrite", (s) => s.delete(r.name)); } catch {} drawHome(); };
      el.onclick = () => { if (!r.bytes) return; pendingName = r.name; pendingBytes = null; window.__openFile(new File([r.bytes], r.name, { type: "application/pdf" })); };
    });
  }
  function goHome() { body.classList.add("m-home"); snack.classList.remove("show"); closeAll(); try { document.querySelectorAll(".pop3").forEach((x) => x.remove()); const cm = $("#cmts"); cm && (cm.hidden = true, cm.open = false); const em = $("[data-m=edit]"); em && !em.classList.contains("on") && mode("edit"); } catch {} drawBar(); drawHome(); scrollTo(0, 0); }
  // the editor zooms in to edit small text on a phone; go back to the earlier zoom when editing ends
  // (the editor records the zoom it started from in window.__zBefore before zooming in)
  new MutationObserver(() => {
    const open = body.classList.contains("inl-open");
    if (!open && window.__zBefore != null) {
      const z = window.__zBefore; window.__zBefore = null;
      root.classList.contains("m") && Math.abs(E().zoom() - z) > 0.01 && setTimeout(() => { E().zoom(z); const sc = $("#scr"); sc && (sc.scrollLeft = 0); }, 350);
    }
  }).observe(body, { attributes: true, attributeFilter: ["class"] });
  function leaveHome() { body.classList.remove("m-home"); drawBar(); }
  window.__mBack = () => {
    if (!root.classList.contains("m")) return false;
    if (scrim.classList.contains("show")) { closeAll(); return true; }
    if (!isHome()) { goHome(); return true; }
    return false;
  };
  // remember files when they're opened, and again when they're saved
  let pendingName = null, pendingBytes = null;
  document.addEventListener("change", (e) => {
    if (e.target.id !== "file" || !e.target.files.length) return;
    const fs = [...e.target.files]; pendingName = fs.length > 1 ? "combined.pdf" : fs[0].name;
    pendingBytes = fs.length > 1 ? null : fs[0].arrayBuffer().then((b) => new Uint8Array(b));
    body.classList.remove("m-home");
  }, true);
  let lastVerName = "";
  const prevShow = window.__onShow;
  window.__onShow = (...a) => {
    prevShow && prevShow(...a);
    const fn = E().fileName();
    if (fn !== lastVerName) {
      lastVerName = fn;
      if (pendingName) {
        const nm = pendingName, pb = pendingBytes; pendingName = null; pendingBytes = null; curName = nm;
        setTimeout(async () => { remember(nm, pb ? await pb : E().snap()); root.classList.contains("m") && press("#fitw"); }, 700);
      }
      body.classList.remove("m-home");
    }
    isHome() || drawBar();
  };
  new MutationObserver(() => { const t = $("#st").textContent || ""; if (/^Saved /.test(t) && curName) remember(curName, E().snap()); }).observe($("#st"), { childList: true, characterData: true, subtree: true });
  new MutationObserver(() => { drawBar(); isHome() && drawHome(); }).observe($("#viewer"), { attributes: true, attributeFilter: ["hidden"] });
  $("#viewer").hidden && body.classList.add("m-home");
  drawBar(); drawHome();
})();

// ---- v25: pictures to PDF, camera scanner, pages as pictures, night mode, remember the last page
(function v25() {
  const E = () => window.__ed;
  if (!E() || !E().snap || !E().render || !window.__openFile || !document.querySelector("#pgs")) return setTimeout(v25, 100);
  const $ = (s, r = document) => r.querySelector(s), st = (t) => { const s = $("#st"); if (s) s.textContent = t; };
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const stamp = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}.${p(d.getMinutes())}`; };

  // ================= a small PDF writer for pictures =================
  const enc = new TextEncoder();
  async function deflate(u8) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()); }
  function exifOrient(b, t) {
    const le = b[t] === 0x49, r16 = (o) => (le ? b[o] | (b[o + 1] << 8) : (b[o] << 8) | b[o + 1]);
    const r32 = (o) => (le ? (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0 : ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0);
    try { const ifd = t + r32(t + 4), n = r16(ifd); for (let k = 0; k < n; k++) { const e = ifd + 2 + k * 12; if (r16(e) === 0x0112) return r16(e + 8); } } catch {}
    return 1;
  }
  // width, height, colour channels and EXIF orientation of a JPEG, or null
  function jpegInfo(b) {
    if (b[0] !== 0xff || b[1] !== 0xd8) return null;
    let i = 2, orient = 1;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m === 0xff) { i++; continue; }
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = (b[i + 2] << 8) | b[i + 3];
      if (m === 0xe1 && b[i + 4] === 0x45 && b[i + 5] === 0x78 && b[i + 6] === 0x69 && b[i + 7] === 0x66) orient = exifOrient(b, i + 10);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: (b[i + 5] << 8) | b[i + 6], w: (b[i + 7] << 8) | b[i + 8], nc: b[i + 9], orient };
      if (m === 0xda) break;
      i += 2 + len;
    }
    return null;
  }
  const num = (v) => (Math.round(v * 100) / 100).toString();
  const pdfStr = (s) => String(s || "").replace(/[^\x20-\x7e]/g, "").replace(/[()\\]/g, (c) => "\\" + c);
  // items: { w, h, data, filter, cs, bpc, pw, ph, place:[x,y,w,h] } -> PDF bytes
  function buildPdf(items, title) {
    const chunks = [], offs = []; let len = 0;
    const put = (x) => { const u = typeof x === "string" ? enc.encode(x) : x; chunks.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; put(n + " 0 obj\n"); typeof body === "function" ? body() : put(body); put("\nendobj\n"); };
    put("%PDF-1.5\n%\xb5\xb6\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, `<< /Type /Pages /Count ${items.length} /Kids [${items.map((_, k) => 3 + 3 * k + " 0 R").join(" ")}] >>`);
    items.forEach((it, k) => {
      const p = 3 + 3 * k, [x, y, w, h] = it.place, cs = `q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(y)} cm /Im0 Do Q`;
      obj(p, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(it.pw)} ${num(it.ph)}] /Resources << /XObject << /Im0 ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`);
      obj(p + 1, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
      obj(p + 2, () => { put(`<< /Type /XObject /Subtype /Image /Width ${it.w} /Height ${it.h} /ColorSpace /${it.cs} /BitsPerComponent ${it.bpc} /Filter /${it.filter} /Length ${it.data.length} >>\nstream\n`); put(it.data); put("\nendstream"); });
    });
    const info = 3 + 3 * items.length, d = new Date(), p2 = (n) => String(n).padStart(2, "0");
    obj(info, `<< /Producer (PaperMend) /Title (${pdfStr(title)}) /CreationDate (D:${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}) >>`);
    const xref = len;
    put(`xref\n0 ${info + 1}\n0000000000 65535 f \n`);
    for (let n = 1; n <= info; n++) put(String(offs[n]).padStart(10, "0") + " 00000 n \n");
    put(`trailer\n<< /Size ${info + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    const out = new Uint8Array(len); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  }
  const A4 = [595.28, 841.89], LETTER = [612, 792];
  // where the picture goes on its page
  function layout(it, size, margin) {
    const m = margin ? 28 : 0;
    if (size === "scan") { // a scanned sheet: A4 or Letter when it is about that shape, otherwise A4 width
      const a = it.h / it.w, land = a < 1, r = land ? 1 / a : a;
      let pw, ph;
      if (Math.abs(r - 1.414) < 0.07) [pw, ph] = A4; else if (Math.abs(r - 1.294) < 0.05) [pw, ph] = LETTER; else { pw = 595.28; ph = 595.28 * r; }
      if (land) [pw, ph] = [ph, pw];
      return Object.assign(it, { pw, ph, place: [0, 0, pw, ph] });
    }
    if (size === "a4" || size === "letter") {
      let [pw, ph] = size === "a4" ? A4 : LETTER;
      if (it.w > it.h) [pw, ph] = [ph, pw];
      const s = Math.min((pw - 2 * m) / it.w, (ph - 2 * m) / it.h), w = it.w * s, h = it.h * s;
      return Object.assign(it, { pw, ph, place: [(pw - w) / 2, (ph - h) / 2, w, h] });
    }
    const s = Math.min(0.75, 842 / Math.max(it.w, it.h)), w = it.w * s, h = it.h * s;
    return Object.assign(it, { pw: w + 2 * m, ph: h + 2 * m, place: [m, m, w, h] });
  }
  const blobBytes = async (b) => new Uint8Array(await b.arrayBuffer());
  const toBlob = (c, type, q) => new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("Couldn't encode the picture"))), type, q));
  // a canvas as a PDF picture: JPEG for photos, lossless for screenshots and drawings
  async function canvasItem(c, kind) {
    const w = c.width, h = c.height;
    if (kind === "jpeg") return { w, h, data: await blobBytes(await toBlob(c, "image/jpeg", 0.88)), filter: "DCTDecode", cs: "DeviceRGB", bpc: 8 };
    const px = c.getContext("2d").getImageData(0, 0, w, h).data, rgb = new Uint8Array(w * h * 3);
    for (let i = 0, j = 0; i < px.length; i += 4, j += 3) { const a = px[i + 3] / 255, k = 255 * (1 - a); rgb[j] = px[i] * a + k; rgb[j + 1] = px[i + 1] * a + k; rgb[j + 2] = px[i + 2] * a + k; }
    return { w, h, data: await deflate(rgb), filter: "FlateDecode", cs: "DeviceRGB", bpc: 8 };
  }
  // black-and-white page: 1 bit per pixel (0 = black)
  async function bitsItem(bits, w, h) {
    const row = (w + 7) >> 3, out = new Uint8Array(row * h).fill(255);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (bits[y * w + x]) out[y * row + (x >> 3)] &= ~(0x80 >> (x & 7));
    return { w, h, data: await deflate(out), filter: "FlateDecode", cs: "DeviceGray", bpc: 1 };
  }
  const MAXPX = 4800;
  async function decode(blob) {
    let bmp = await createImageBitmap(blob);
    const s = Math.min(1, MAXPX / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close && bmp.close();
    return c;
  }
  const isImg = (f) => /^image\//.test(f.type || "") || /\.(jpe?g|png|gif|webp|bmp|hei[cf]|avif)$/i.test(f.name || "");
  async function fileItem(f) {
    const b = new Uint8Array(await f.arrayBuffer()), j = jpegInfo(b);
    // a normal JPEG goes in unchanged (no quality loss)
    if (j && j.orient === 1 && (j.nc === 3 || j.nc === 1) && Math.max(j.w, j.h) <= 10000) return { w: j.w, h: j.h, data: b, filter: "DCTDecode", cs: j.nc === 1 ? "DeviceGray" : "DeviceRGB", bpc: 8 };
    let c;
    try { c = await decode(new Blob([b], { type: f.type || "" })); }
    catch { throw new Error(`${f.name} isn't a picture this device can read` + (/\.hei[cf]$/i.test(f.name) ? " (HEIC photos: share them as JPEG instead)" : "")); }
    return canvasItem(c, j ? "jpeg" : "flate");
  }
  async function imagesToPdf(files, opt, title) {
    const items = [];
    for (let k = 0; k < files.length; k++) { st(`Adding picture ${k + 1} of ${files.length}…`); items.push(layout(await fileItem(files[k]), opt.size, opt.margin)); await sleep(0); }
    return buildPdf(items, title);
  }
  window.__img2pdf = { buildPdf, layout, canvasItem, bitsItem, imagesToPdf, jpegInfo };

  // ================= pictures in the Open / Insert pickers =================
  for (const id of ["#file", "#pgf"]) { const i = $(id); i && (i.accept = "application/pdf,.pdf,image/*"); }
  const ins = $("#pg-ins"); ins && (ins.textContent = "Insert PDF / pictures");
  function askImg(n) {
    return new Promise((done) => {
      const o = ls.get("pm-img-opt", { size: "fit", margin: false });
      const ov = document.createElement("div"); ov.className = "modal3"; ov.id = "imgopt";
      ov.innerHTML = `<div class="pop3 center" role="dialog" aria-label="Pictures to PDF"><p>Make a PDF from ${n} picture${n > 1 ? "s" : ""}</p>
        <label>Page size <select id="ipsz"><option value="fit">Same as each picture</option><option value="a4">A4</option><option value="letter">Letter</option></select></label>
        <label><input type="checkbox" id="ipmg"> White margin around each picture</label>
        <p class="hint">One page per picture, in the order you chose them. You can reorder pages afterwards in Pages.</p>
        <div class="acts"><button type="button" data-x>Cancel</button><button type="button" class="p" data-ok>Make PDF</button></div></div>`;
      document.body.append(ov);
      $("#ipsz", ov).value = o.size; $("#ipmg", ov).checked = !!o.margin;
      const end = (v) => { ov.remove(); done(v); };
      $("[data-x]", ov).onclick = () => end(null);
      ov.addEventListener("pointerdown", (e) => e.target === ov && end(null));
      ov.addEventListener("keydown", (e) => e.key === "Escape" && end(null));
      $("[data-ok]", ov).onclick = () => { const v = { size: $("#ipsz", ov).value, margin: $("#ipmg", ov).checked }; ls.set("pm-img-opt", v); end(v); };
      $("[data-ok]", ov).focus();
    });
  }
  let passing = false;
  function pass(inp, files) {
    const dt = new DataTransfer(); files.forEach((f) => dt.items.add(f)); inp.files = dt.files;
    passing = true; try { inp.dispatchEvent(new Event("change", { bubbles: true })); } finally { passing = false; }
  }
  window.addEventListener("change", async (e) => {
    const inp = e.target;
    if (passing || !inp || (inp.id !== "file" && inp.id !== "pgf") || !inp.files || ![...inp.files].some(isImg)) return;
    e.stopImmediatePropagation();
    const files = [...inp.files]; inp.value = "";
    const pics = files.filter(isImg), opt = await askImg(pics.length);
    if (!opt) { st("Cancelled"); return; }
    try {
      // runs of pictures become one PDF each; PDFs in between stay as they are
      const out = []; let run = [];
      const flush = async () => {
        if (!run.length) return;
        const name = files.length === 1 ? run[0].name.replace(/\.[^.]+$/, "") + ".pdf" : `Pictures ${stamp()}.pdf`;
        out.push(new File([await imagesToPdf(run, opt, name.replace(/\.pdf$/, ""))], name, { type: "application/pdf" })); run = [];
      };
      for (const f of files) { if (isImg(f)) run.push(f); else { await flush(); out.push(f); } }
      await flush();
      st("Opening…");
      pass(inp, out);
    } catch (err) { st(err.message || String(err)); }
  }, true);
  // choosing the same file again should open it again
  const ob = $("#open"); ob && ob.addEventListener("click", () => { const f = $("#file"); f && (f.value = ""); }, true);
  // pick pictures from anywhere (home screen, empty screen)
  function pickPictures() {
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.multiple = true;
    i.onchange = () => i.files.length && window.__openFile([...i.files]);
    i.click();
  }

  // ================= camera scanner =================
  const css = document.createElement("style");
  css.textContent = `
#scan{position:fixed;inset:0;z-index:200;background:#000;color:#fff;display:flex;flex-direction:column;font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-user-select:none;user-select:none}
#scan[hidden]{display:none}
#scan .stg{flex:1;display:flex;flex-direction:column;min-height:0}
#scan .stg[hidden]{display:none}
#scan .top{display:flex;align-items:center;gap:6px;padding:calc(6px + env(safe-area-inset-top)) 8px 6px;min-height:56px;box-sizing:border-box}
#scan .top b{flex:1;font-size:18px;font-weight:500;padding-left:4px}
#scan button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#scan button:disabled{opacity:.4}
#scan .ib{position:relative!important;flex:none;width:48px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center}
#scan .ib:active,#scan .ib.on{background:rgba(255,255,255,.16)}
#scan svg{fill:currentColor}
#scan .view{flex:1;position:relative;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center}
#scan video,#scan .view>canvas.img{max-width:100%;max-height:100%;width:auto;height:auto;display:block}
#scan video{width:100%;height:100%;object-fit:contain}
#scan .ov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#scan .msg{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(0,0,0,.62);padding:6px 14px;border-radius:16px;white-space:nowrap;font-size:13px}
#scan .msg:empty{display:none}
#scan .fail{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center}
#scan .fail[hidden]{display:none}
#scan .fail p{max-width:340px;margin:0 0 6px;color:#ddd}
#scan .bot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px calc(14px + env(safe-area-inset-bottom));min-height:96px;box-sizing:border-box}
#scan .thm,#scan .shut,#scan .pill,#scan .chip,#scan .card .del{position:relative!important}
#scan .card .del{position:absolute!important}
#scan .shut{width:76px;height:76px;border-radius:50%;border:4px solid #fff!important;background:rgba(255,255,255,.22)!important;flex:none}
#scan .shut:active{background:#fff!important}
#scan .thm{width:56px;height:56px;border-radius:10px;background:#333 center/cover no-repeat;position:relative;flex:none;border:2px solid #fff!important}
#scan .thm[hidden]{visibility:hidden;display:block}
#scan .thm span{position:absolute;right:-8px;top:-8px;background:#b0c6ff;color:#002d6e;border-radius:12px;min-width:22px;height:22px;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:0 5px;box-sizing:border-box}
#scan .pill{min-height:48px;padding:0 20px;border-radius:24px;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;background:rgba(255,255,255,.14)!important}
#scan .pill.p{background:#b0c6ff!important;color:#002d6e}
#scan .side{width:56px;display:flex;justify-content:center;flex:none}
#scan .crop{position:relative;touch-action:none;max-width:100%;max-height:100%}
#scan .crop canvas{display:block;max-width:100%;max-height:100%}
#scan .crop svg.q{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#scan .h{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;touch-action:none;cursor:grab;display:flex;align-items:center;justify-content:center}
#scan .h::after{content:"";width:22px;height:22px;border-radius:50%;border:3px solid #b0c6ff;background:rgba(0,0,0,.35);box-sizing:border-box}
#scan .lens{position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #fff;overflow:hidden;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.6);display:none}
#scan .lens canvas{width:100%;height:100%}
#scan .chips{display:flex;gap:8px;overflow-x:auto;padding:4px 16px 0;justify-content:center;flex-wrap:wrap}
#scan .chip{min-height:36px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.4)!important;font-size:14px}
#scan .chip.on{background:#b0c6ff!important;color:#002d6e;border-color:#b0c6ff!important}
#scan .grid{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px;padding:8px 16px;align-content:start}
#scan .card{position:relative;background:#222;border-radius:10px;overflow:hidden;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center}
#scan .card img{max-width:100%;max-height:100%;display:block}
#scan .card .n{position:absolute;left:6px;bottom:6px;background:rgba(0,0,0,.65);border-radius:8px;padding:1px 8px;font-size:12px}
#scan .card .del{position:absolute;right:2px;top:2px;width:40px;height:40px;border-radius:20px;background:rgba(0,0,0,.55)!important;display:flex;align-items:center;justify-content:center}
#scan label.ocr{display:flex;align-items:center;gap:8px;padding:4px 16px;font-size:14px;color:#ddd}
#scan label.ocr input{width:20px;height:20px;accent-color:#b0c6ff}
#scan .busy{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-size:15px}
#scan .busy[hidden]{display:none}
html.night .ps .pimg,html.night #pg #img{filter:invert(.9) hue-rotate(180deg)}
html.night body.inl-open #pg #img{filter:none}
html.night .ps{background:#1a1a1a}
.dsk-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.dsk-acts button{padding:9px 16px;border-radius:8px;border:1px solid var(--ln);background:var(--sf);color:var(--tx);font:inherit;cursor:pointer}
html.m .dsk-acts{display:none}
#mhome .hero .two{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}
#mhome .hero .two button{min-height:48px;padding:0 18px;border-radius:14px;font-size:15px;background:transparent;color:var(--m-onpric);box-shadow:none;border:1px solid currentColor}
`;
  document.head.append(css);
  const P = {
    close: "m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z",
    back: "m274-450 248 248-42 42-320-320 320-320 42 42-248 248h526v60H274Z",
    flash: "M480-80v-240H320l200-560v240h160L480-80Z",
    gallery: "M360-400h400L622-580l-92 120-62-80-108 140Zm-40 160q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-560h80v560h560v80H160Z",
    rotate: "M440-80q-74-8-138.5-41.5t-112-85.5Q142-259 115-326.5T88-469q0-75 28-141.5T193-727l57 57q-38 38-60 91.5T168-469q0 117 75.5 205T440-160v80Zm80 0v-80q119-15 199.5-104T800-469q0-131-89.5-221.5T490-788h-14l64 64-56 56-160-160 160-160 56 56-64 64h14q166 0 278 115.5T880-469q0 150-99 261.5T520-80Z",
    full: "M120-120v-240h80v160h160v80H120Zm480 0v-80h160v-160h80v240H600ZM120-600v-240h240v80H200v160h-80Zm640 0v-160H600v-80h240v240h-80Z",
    check: "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z",
    add: "M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z",
    del: "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360Z",
    camera: "M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Z",
  };
  const ico = (n, s = 24) => `<svg viewBox="0 -960 960 960" width="${s}" height="${s}" aria-hidden="true"><path d="${P[n]}"/></svg>`;

  // ---- image maths: edge detection, perspective, clean-up filters
  function boxBlur(a, w, h, r) {
    const t = new Float32Array(a.length);
    for (let y = 0; y < h; y++) { let s = 0; const o = y * w; for (let x = -r; x <= r; x++) s += a[o + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { t[o + x] = s / (2 * r + 1); s += a[o + Math.min(w - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * r + 1); s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
    return a;
  }
  function otsu(g) {
    const hist = new Float64Array(256); for (let i = 0; i < g.length; i++) hist[g[i] | 0]++;
    let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
    let wB = 0, sB = 0, best = 0, t = 127;
    for (let i = 0; i < 256; i++) { wB += hist[i]; if (!wB) continue; const wF = g.length - wB; if (!wF) break; sB += i * hist[i]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; t = i; } }
    return t;
  }
  const area = (q) => { let a = 0; for (let i = 0; i < q.length; i++) { const [x1, y1] = q[i], [x2, y2] = q[(i + 1) % q.length]; a += x1 * y2 - x2 * y1; } return Math.abs(a) / 2; };
  function hull(pts) {
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  // the four hull points enclosing the largest area (kept in hull order, so the shape stays convex)
  function bestQuad(H) {
    const n = H.length; if (n < 4) return null;
    const pick = (f) => { let b = 0; for (let i = 1; i < n; i++) if (f(H[i]) > f(H[b])) b = i; return b; };
    let id = [pick((p) => -p[0] - p[1]), pick((p) => p[0] - p[1]), pick((p) => p[0] + p[1]), pick((p) => p[1] - p[0])];
    if (new Set(id).size < 4) { id = [0, n >> 2, n >> 1, (3 * n) >> 2]; }
    id.sort((a, b) => a - b);
    let A = area(id.map((i) => H[i]));
    for (let round = 0; round < 12; round++) {
      let changed = false;
      for (let c = 0; c < 4; c++) {
        const prev = id[(c + 3) % 4], next = id[(c + 1) % 4];
        for (let k = (prev + 1) % n; k !== next; k = (k + 1) % n) {
          const t = id.slice(); t[c] = k; const a = area(t.map((i) => H[i]));
          if (a > A + 1e-6) { A = a; id = t; changed = true; }
        }
      }
      if (!changed) break;
    }
    return id.map((i) => H[i]);
  }
  // corners in the order top-left, top-right, bottom-right, bottom-left
  function order(q) {
    const cx = q.reduce((s, p) => s + p[0], 0) / 4, cy = q.reduce((s, p) => s + p[1], 0) / 4;
    const s = q.slice().sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
    let k = 0; for (let i = 1; i < 4; i++) if (s[i][0] + s[i][1] < s[k][0] + s[k][1]) k = i;
    return [0, 1, 2, 3].map((i) => s[(k + i) % 4]);
  }
  // find a sheet of paper in a small RGBA image; returns 4 corners or null
  function detect(px, w, h) {
    const n = w * h, g = new Float32Array(n);
    for (let i = 0, j = 0; i < n; i++, j += 4) g[i] = 0.299 * px[j] + 0.587 * px[j + 1] + 0.114 * px[j + 2];
    boxBlur(g, w, h, 2);
    const t = otsu(g), lab = new Int32Array(n), queue = new Int32Array(n);
    let best = null, bestScore = 0;
    for (const bright of [true, false]) {
      lab.fill(0); let id = 0, bigId = 0, bigN = 0;
      for (let s = 0; s < n; s++) {
        if (lab[s] || (g[s] > t) !== bright) continue;
        id++; let qh = 0, qt = 0, cnt = 0; queue[qt++] = s; lab[s] = id;
        while (qh < qt) {
          const p = queue[qh++], x = p % w; cnt++;
          const nb = [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w];
          for (const q of nb) if (q >= 0 && q < n && !lab[q] && (g[q] > t) === bright) { lab[q] = id; queue[qt++] = q; }
        }
        if (cnt > bigN) { bigN = cnt; bigId = id; }
      }
      if (bigN < 0.1 * n) continue;
      const pts = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const p = y * w + x; if (lab[p] !== bigId) continue;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1 || lab[p - 1] !== bigId || lab[p + 1] !== bigId || lab[p - w] !== bigId || lab[p + w] !== bigId) pts.push([x, y]);
      }
      const q = bestQuad(hull(pts)); if (!q) continue;
      const qa = area(q), fill = bigN / qa;
      if (qa < 0.12 * n || qa > 0.97 * n || fill < 0.82) continue;
      const score = qa * fill; if (score > bestScore) { bestScore = score; best = q; }
    }
    return best ? order(best) : null;
  }
  // 3x3 projective transform taking the unit rectangle (0..W, 0..H) to the quad
  function homography(W, H, q) {
    const src = [[0, 0], [W, 0], [W, H], [0, H]], A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = q[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    for (let c = 0; c < 8; c++) {
      let piv = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      [A[c], A[piv]] = [A[piv], A[c]]; [b[c], b[piv]] = [b[piv], b[c]];
      for (let r = 0; r < 8; r++) { if (r === c) continue; const f = A[r][c] / A[c][c]; if (!f) continue; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; }
    }
    return b.map((v, i) => v / A[i][i]);
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // width / height of the real sheet, worked out from the perspective; null when it can't be told
  function trueRatio(q, iw, ih) {
    const [tl, tr, br, bl] = q, u0 = iw / 2, v0 = ih / 2, h = (p) => [p[0], p[1], 1];
    const m1 = h(tl), m2 = h(tr), m3 = h(bl), m4 = h(br);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const k2 = dot(cross(m1, m4), m3) / dot(cross(m2, m4), m3), k3 = dot(cross(m1, m4), m2) / dot(cross(m3, m4), m2);
    const n2 = m2.map((v, i) => k2 * v - m1[i]), n3 = m3.map((v, i) => k3 * v - m1[i]);
    if (Math.abs(n2[2]) < 1e-6 || Math.abs(n3[2]) < 1e-6) return null; // no perspective: sides already true
    const f2 = -((n2[0] * n3[0] - (n2[0] * n3[2] + n2[2] * n3[0]) * u0 + n2[2] * n3[2] * u0 * u0) + (n2[1] * n3[1] - (n2[1] * n3[2] + n2[2] * n3[1]) * v0 + n2[2] * n3[2] * v0 * v0)) / (n2[2] * n3[2]);
    if (!(f2 > 0)) return null;
    const f = Math.sqrt(f2); if (f < 0.3 * Math.max(iw, ih) || f > 5 * Math.max(iw, ih)) return null;
    const qf = (n) => { const x = (n[0] - u0 * n[2]) / f, y = (n[1] - v0 * n[2]) / f; return x * x + y * y + n[2] * n[2]; };
    const r = Math.sqrt(qf(n2) / qf(n3));
    return r > 0.2 && r < 5 ? r : null;
  }
  // cut the sheet out of the photo and make it a flat rectangle
  function warp(srcCanvas, q, maxSide = 2600) {
    let W = Math.max(dist(q[0], q[1]), dist(q[3], q[2])), H = Math.max(dist(q[0], q[3]), dist(q[1], q[2]));
    const r = trueRatio(q, srcCanvas.width, srcCanvas.height);
    if (r) { if (W / H > r) H = W / r; else W = H * r; }
    const s = Math.min(1, maxSide / Math.max(W, H)); W = Math.max(8, Math.round(W * s)); H = Math.max(8, Math.round(H * s));
    const sw = srcCanvas.width, sh = srcCanvas.height, src = srcCanvas.getContext("2d").getImageData(0, 0, sw, sh).data;
    const out = document.createElement("canvas"); out.width = W; out.height = H;
    const g = out.getContext("2d"), img = g.createImageData(W, H), d = img.data, m = homography(W, H, q);
    for (let y = 0; y < H; y++) {
      const yy = y + 0.5;
      for (let x = 0; x < W; x++) {
        const xx = x + 0.5, den = m[6] * xx + m[7] * yy + 1;
        let sx = (m[0] * xx + m[1] * yy + m[2]) / den - 0.5, sy = (m[3] * xx + m[4] * yy + m[5]) / den - 0.5;
        sx = sx < 0 ? 0 : sx > sw - 1.001 ? sw - 1.001 : sx; sy = sy < 0 ? 0 : sy > sh - 1.001 ? sh - 1.001 : sy;
        const x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, i00 = (y0 * sw + x0) * 4, i10 = i00 + 4, i01 = i00 + sw * 4, i11 = i01 + 4, o = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) d[o + c] = (src[i00 + c] * (1 - fx) + src[i10 + c] * fx) * (1 - fy) + (src[i01 + c] * (1 - fx) + src[i11 + c] * fx) * fy;
        d[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return out;
  }
  function rotated(c, turns) {
    turns = ((turns % 4) + 4) % 4; if (!turns) return c;
    const o = document.createElement("canvas"); o.width = turns % 2 ? c.height : c.width; o.height = turns % 2 ? c.width : c.height;
    const g = o.getContext("2d"); g.translate(o.width / 2, o.height / 2); g.rotate((turns * Math.PI) / 2); g.drawImage(c, -c.width / 2, -c.height / 2);
    return o;
  }
  // brightness of the paper around each point, so shadows and uneven light can be evened out
  function paperLevel(L, w, h) {
    const B = Math.max(8, Math.round(Math.max(w, h) / 40)), gw = Math.ceil(w / B), gh = Math.ceil(h / B), grid = new Float32Array(gw * gh);
    for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
      let mx = 0; const y1 = Math.min(h, (gy + 1) * B), x1 = Math.min(w, (gx + 1) * B);
      for (let y = gy * B; y < y1; y += 2) for (let x = gx * B; x < x1; x += 2) { const v = L[y * w + x]; if (v > mx) mx = v; }
      grid[gy * gw + gx] = mx;
    }
    // spread the paper level into text-heavy blocks, then smooth it
    const t = new Float32Array(grid.length);
    for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) { let mx = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = gy + dy, xx = gx + dx; if (yy >= 0 && yy < gh && xx >= 0 && xx < gw) mx = Math.max(mx, grid[yy * gw + xx]); } t[gy * gw + gx] = mx; }
    boxBlur(t, gw, gh, 1); boxBlur(t, gw, gh, 1);
    return (x, y) => {
      const fx = Math.min(gw - 1, Math.max(0, x / B - 0.5)), fy = Math.min(gh - 1, Math.max(0, y / B - 0.5)), x0 = fx | 0, y0 = fy | 0, x1 = Math.min(gw - 1, x0 + 1), y1 = Math.min(gh - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
      return (t[y0 * gw + x0] * (1 - ax) + t[y0 * gw + x1] * ax) * (1 - ay) + (t[y1 * gw + x0] * (1 - ax) + t[y1 * gw + x1] * ax) * ay;
    };
  }
  // filters: "auto" (clean colour), "orig", "gray", "bw". Returns { canvas, bits? }
  function applyFilter(c, f) {
    if (f === "orig") return { canvas: c };
    const w = c.width, h = c.height, g = c.getContext("2d"), img = g.getImageData(0, 0, w, h), d = img.data, n = w * h, L = new Float32Array(n);
    for (let i = 0, j = 0; i < n; i++, j += 4) L[i] = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2];
    const lvl = paperLevel(L, w, h), curve = new Uint8ClampedArray(256);
    for (let i = 0; i < 256; i++) curve[i] = 255 * Math.pow(Math.min(1, i / 240), 1.35);
    const o = document.createElement("canvas"); o.width = w; o.height = h;
    const og = o.getContext("2d"), oi = og.createImageData(w, h), od = oi.data;
    const N = new Float32Array(f === "bw" ? n : 0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, j = i * 4, k = 255 / Math.max(48, lvl(x, y));
      if (f === "auto") { od[j] = curve[Math.min(255, d[j] * k) | 0]; od[j + 1] = curve[Math.min(255, d[j + 1] * k) | 0]; od[j + 2] = curve[Math.min(255, d[j + 2] * k) | 0]; }
      else { const v = Math.min(255, L[i] * k); if (f === "bw") N[i] = v; else od[j] = od[j + 1] = od[j + 2] = curve[v | 0]; }
      od[j + 3] = 255;
    }
    if (f !== "bw") { og.putImageData(oi, 0, 0); return { canvas: o }; }
    // black and white: compare each pixel with its neighbourhood (works with uneven light)
    const S = Math.max(8, Math.round(Math.max(w, h) / 24)), I = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += N[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + row; } }
    const bits = new Uint8Array(n);
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - S), y1 = Math.min(h, y + S + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - S), x1 = Math.min(w, x + S + 1), cnt = (y1 - y0) * (x1 - x0);
        const sum = I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0], i = y * w + x;
        const black = N[i] < Math.min(200, (sum / cnt) * 0.86); bits[i] = black ? 1 : 0;
        const v = black ? 0 : 255, j = i * 4; od[j] = od[j + 1] = od[j + 2] = v;
      }
    }
    og.putImageData(oi, 0, 0);
    return { canvas: o, bits };
  }
  function small(src, maxSide) {
    const sw = src.videoWidth || src.width, sh = src.videoHeight || src.height, s = Math.min(1, maxSide / Math.max(sw, sh));
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(sw * s)); c.height = Math.max(1, Math.round(sh * s));
    c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
    return { c, s };
  }
  function findSheet(src) {
    const { c, s } = small(src, 320), q = detect(c.getContext("2d").getImageData(0, 0, c.width, c.height).data, c.width, c.height);
    return q ? q.map(([x, y]) => [(x + 0.5) / s, (y + 0.5) / s]) : null;
  }
  const wholeQuad = (c, inset = 0) => { const w = c.width, h = c.height, i = Math.round(Math.min(w, h) * inset); return [[i, i], [w - i, i], [w - i, h - i], [i, h - i]]; };
  window.__scanMath = { trueRatio, detect, findSheet, warp, applyFilter, order, homography };

  // ---- the scanner screens
  const FX = [["auto", "Auto"], ["orig", "Original"], ["gray", "Grayscale"], ["bw", "Black & white"]];
  const S = document.createElement("div"); S.id = "scan"; S.hidden = true; S.setAttribute("role", "dialog"); S.setAttribute("aria-label", "Scan pages");
  S.innerHTML = `
  <div class="stg" data-s="cam">
    <div class="top"><button class="ib" data-a="close" aria-label="Close scanner">${ico("close")}</button><b>Scan</b><button class="ib" data-a="torch" aria-label="Flash" hidden>${ico("flash")}</button></div>
    <div class="view"><video playsinline muted autoplay></video><canvas class="ov"></canvas><p class="msg"></p>
      <div class="fail" hidden><p class="why"></p><button class="pill p" data-a="snap">${ico("camera", 20)}Take a photo</button><button class="pill" data-a="import">${ico("gallery", 20)}Choose pictures</button></div></div>
    <div class="bot"><button class="thm" data-a="review" aria-label="Scanned pages" hidden><span>0</span></button><button class="shut" data-a="shoot" aria-label="Take picture"></button><div class="side"><button class="ib" data-a="import" aria-label="Choose pictures">${ico("gallery")}</button></div></div>
  </div>
  <div class="stg" data-s="crop" hidden>
    <div class="top"><button class="ib" data-a="cropBack" aria-label="Back">${ico("back")}</button><b>Adjust the corners</b><button class="ib" data-a="whole" aria-label="Use the whole picture">${ico("full")}</button></div>
    <div class="view"><div class="crop"><canvas></canvas><svg class="q"><polygon fill="rgba(176,198,255,.18)" stroke="#b0c6ff" stroke-width="2"/></svg></div><div class="lens"><canvas width="110" height="110"></canvas></div><p class="msg"></p></div>
    <div class="bot"><button class="ib" data-a="cropRot" aria-label="Rotate">${ico("rotate")}</button><span></span><button class="pill p" data-a="cropOk">${ico("check", 20)}Next</button></div>
  </div>
  <div class="stg" data-s="fx" hidden>
    <div class="top"><button class="ib" data-a="fxBack" aria-label="Back to corners">${ico("back")}</button><b>Pick a look</b><button class="ib" data-a="fxRot" aria-label="Rotate">${ico("rotate")}</button></div>
    <div class="view"><canvas class="img"></canvas><div class="busy" hidden>Working…</div></div>
    <div class="chips">${FX.map(([k, t]) => `<button class="chip" data-fx="${k}">${t}</button>`).join("")}</div>
    <div class="bot"><button class="pill" data-a="more">${ico("add", 20)}Scan more</button><button class="pill p" data-a="keep">${ico("check", 20)}Done</button></div>
  </div>
  <div class="stg" data-s="list" hidden>
    <div class="top"><button class="ib" data-a="listBack" aria-label="Back to the camera">${ico("back")}</button><b>Scanned pages</b></div>
    <div class="grid"></div>
    <label class="ocr"><input type="checkbox" data-a="ocr"> Make the text searchable and editable (OCR)</label>
    <div class="bot"><button class="pill" data-a="more">${ico("add", 20)}Scan more</button><button class="pill p" data-a="save">${ico("check", 20)}Save PDF</button></div>
  </div>`;
  document.body.append(S);
  const video = $("video", S), ov = $(".ov", S), stages = [...S.querySelectorAll(".stg")];
  let stream = null, track = null, loopT = 0, pages = [], cur = null, target = "open", stage = "cam", fx = ls.get("pm-scan-fx", "auto");
  const show = (k) => { stage = k; stages.forEach((s) => (s.hidden = s.dataset.s !== k)); k === "cam" ? startCam() : stopCam(); };
  const msg = (k, t) => { const m = $(`[data-s=${k}] .msg`, S); m && (m.textContent = t || ""); };
  function updThumb() {
    const t = $(".thm", S), last = pages[pages.length - 1];
    t.hidden = !pages.length; $("span", t).textContent = pages.length;
    if (last) t.style.backgroundImage = `url(${last.thumb})`;
  }
  async function startCam() {
    $(".fail", S).hidden = true; msg("cam", "");
    if (stream) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return camFail("The camera isn't available here.");
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 4032 }, height: { ideal: 3024 } } });
    } catch (e) {
      stream = null;
      return camFail(e && e.name === "NotAllowedError" ? "Camera access is turned off for PaperMend. You can allow it in the phone's settings, or use the buttons below." : "The camera couldn't start.");
    }
    if (stage !== "cam" || S.hidden) return stopCam();
    track = stream.getVideoTracks()[0]; video.srcObject = stream;
    try { await video.play(); } catch {}
    let caps = {}; try { caps = track.getCapabilities ? track.getCapabilities() : {}; } catch {}
    // ask for the camera's real resolution (phones often start lower) and keep focusing
    try {
      const want = { advanced: [] };
      if (caps.width && caps.height && caps.width.max) { want.width = { ideal: Math.min(caps.width.max, 4096) }; want.height = { ideal: Math.min(caps.height.max, 4096) }; }
      if (caps.focusMode && caps.focusMode.includes("continuous")) want.advanced.push({ focusMode: "continuous" });
      if (!want.advanced.length) delete want.advanced;
      await track.applyConstraints(want);
    } catch {}
    const tb = $("[data-a=torch]", S); tb.hidden = !caps.torch; tb.classList.remove("on");
    msg("cam", "Fit the page in the frame");
    clearInterval(loopT); loopT = setInterval(live, 350);
  }
  function stopCam() { clearInterval(loopT); loopT = 0; if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; track = null; video.srcObject = null; const g = ov.getContext("2d"); g.clearRect(0, 0, ov.width, ov.height); }
  function camFail(why) { stopCam(); $(".fail", S).hidden = false; $(".why", S).textContent = why; msg("cam", ""); }
  // outline the page in the live picture
  function live() {
    if (!video.videoWidth || stage !== "cam") return;
    const r = ov.getBoundingClientRect(); ov.width = r.width * devicePixelRatio; ov.height = r.height * devicePixelRatio;
    const g = ov.getContext("2d"); g.clearRect(0, 0, ov.width, ov.height);
    const q = findSheet(video); if (!q) { msg("cam", "Fit the page in the frame"); return; }
    const vw = video.videoWidth, vh = video.videoHeight, s = Math.min(ov.width / vw, ov.height / vh), ox = (ov.width - vw * s) / 2, oy = (ov.height - vh * s) / 2;
    g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo : g.moveTo).call(g, ox + x * s, oy + y * s)); g.closePath();
    g.fillStyle = "rgba(176,198,255,.2)"; g.fill(); g.lineWidth = 3 * devicePixelRatio; g.strokeStyle = "#b0c6ff"; g.stroke();
    msg("cam", "Page found. Hold steady and tap the button");
  }
  // tiny grey copy of a picture, to compare two pictures of the same scene
  function sig(src, turns) {
    const c = rotated(small(src, 48).c, turns), g = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, out = new Float32Array(c.width * c.height);
    for (let i = 0; i < out.length; i++) out[i] = g[i * 4] * 0.3 + g[i * 4 + 1] * 0.59 + g[i * 4 + 2] * 0.11;
    return { w: c.width, h: c.height, d: out };
  }
  function diff(a, b) {
    if (Math.abs(a.w / a.h - b.w / b.h) > 0.08) return 1e9;
    const w = Math.min(a.w, b.w), h = Math.min(a.h, b.h); let s = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) s += Math.abs(a.d[Math.floor((y * a.h) / h) * a.w + Math.floor((x * a.w) / w)] - b.d[Math.floor((y * b.h) / h) * b.w + Math.floor((x * b.w) / w)]);
    return s / (w * h);
  }
  async function grab() {
    const vw = video.videoWidth, vh = video.videoHeight, frame = small(video, 99999).c;
    let c = null;
    // a full-resolution photo when the device offers one; turned the same way as the preview
    try {
      if (window.ImageCapture && track) {
        const ic = new ImageCapture(track);
        let pc = {}; try { pc = await ic.getPhotoCapabilities(); } catch {}
        try { const cp = track.getCapabilities ? track.getCapabilities() : {}; if (cp.focusMode && cp.focusMode.includes("single-shot")) { await track.applyConstraints({ advanced: [{ focusMode: "single-shot" }] }); await sleep(450); } } catch {}
        const opts = pc.imageWidth && pc.imageWidth.max ? { imageWidth: pc.imageWidth.max, imageHeight: pc.imageHeight.max } : undefined;
        const blob = await Promise.race([ic.takePhoto(opts).catch(() => ic.takePhoto()).catch(() => null), sleep(8000).then(() => null)]);
        if (blob) {
          const p = await decode(blob), ref = sig(frame, 0);
          let best = null;
          for (const t of [0, 1, 3, 2]) { const d = diff(sig(p, t), ref); if (!best || d < best.d) best = { t, d }; }
          if (best && best.d < 40 && p.width * p.height > vw * vh) c = rotated(p, best.t);
        }
      }
    } catch {}
    try { const cp = track && track.getCapabilities ? track.getCapabilities() : {}; cp.focusMode && cp.focusMode.includes("continuous") && track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {}); } catch {}
    return c || frame;
  }
  async function addPhoto(c, goCrop = true) {
    const q = findSheet(c);
    const p = { src: c, quad: q || wholeQuad(c, 0.04), found: !!q, rot: 0, fx, out: null };
    cur = p;
    if (goCrop) openCrop(p);
    return p;
  }
  // ---- corner adjusting
  const cropBox = $(".crop", S), cropCv = $(".crop canvas", S), poly = $(".crop polygon", S), lens = $(".lens", S);
  let handles = [], cropScale = 1;
  function openCrop(p) {
    cur = p; show("crop");
    const view = $("[data-s=crop] .view", S), vr = view.getBoundingClientRect();
    const s = Math.min((vr.width - 32) / p.src.width, (vr.height - 32) / p.src.height, 1), dpr = Math.min(3, devicePixelRatio || 1);
    const cw = Math.round(p.src.width * s), chh = Math.round(p.src.height * s);
    cropCv.width = Math.min(p.src.width, Math.round(cw * dpr)); cropCv.height = Math.min(p.src.height, Math.round(chh * dpr));
    const cg = cropCv.getContext("2d"); cg.imageSmoothingQuality = "high"; cg.drawImage(p.src, 0, 0, cropCv.width, cropCv.height);
    cropCv.style.width = cw + "px"; cropCv.style.height = chh + "px"; cropScale = cw / p.src.width;
    handles.forEach((h) => h.remove());
    handles = p.quad.map((_, i) => { const h = document.createElement("div"); h.className = "h"; h.dataset.i = i; cropBox.append(h); dragH(h); return h; });
    msg("crop", p.found ? `Photo ${p.src.width} × ${p.src.height}` : "Drag the corners to the edges of the page");
    drawQuad();
  }
  function drawQuad() {
    const s = cropScale;
    cur.quad.forEach(([x, y], i) => { handles[i].style.left = x * s + "px"; handles[i].style.top = y * s + "px"; });
    poly.setAttribute("points", cur.quad.map(([x, y]) => `${x * s},${y * s}`).join(" "));
  }
  function dragH(h) {
    h.addEventListener("pointerdown", (e) => {
      e.preventDefault(); h.setPointerCapture(e.pointerId);
      const i = +h.dataset.i, s = cropScale, r0 = cropCv.getBoundingClientRect(), p0 = cur.quad[i].slice(), sx = e.clientX, sy = e.clientY;
      const lg = $("canvas", lens).getContext("2d");
      const move = (ev) => {
        const x = Math.max(0, Math.min(cur.src.width, p0[0] + (ev.clientX - sx) / s)), y = Math.max(0, Math.min(cur.src.height, p0[1] + (ev.clientY - sy) / s));
        cur.quad[i] = [x, y]; drawQuad();
        // magnifier above the finger
        const vr = lens.parentNode.getBoundingClientRect();
        lens.style.display = "block"; lens.style.left = Math.max(0, Math.min(vr.width - 110, r0.left - vr.left + x * s - 55)) + "px"; lens.style.top = Math.max(0, r0.top - vr.top + y * s - 150) + "px";
        lg.fillStyle = "#000"; lg.fillRect(0, 0, 110, 110); const z = 40; lg.drawImage(cur.src, x - z, y - z, 2 * z, 2 * z, 0, 0, 110, 110);
        lg.strokeStyle = "#b0c6ff"; lg.lineWidth = 2; lg.beginPath(); lg.moveTo(55, 40); lg.lineTo(55, 70); lg.moveTo(40, 55); lg.lineTo(70, 55); lg.stroke();
      };
      const up = () => { lens.style.display = "none"; cur.quad = order(cur.quad); drawQuad(); h.removeEventListener("pointermove", move); h.removeEventListener("pointerup", up); h.removeEventListener("pointercancel", up); };
      h.addEventListener("pointermove", move); h.addEventListener("pointerup", up); h.addEventListener("pointercancel", up);
    });
  }
  // ---- look (filters)
  const fxCv = $("[data-s=fx] canvas.img", S), busy = $("[data-s=fx] .busy", S);
  async function render(p) {
    busy.hidden = false; await sleep(30);
    try {
      if (!p.flat) p.flat = warp(p.src, p.quad);
      const r = applyFilter(rotated(p.flat, p.rot), p.fx); p.out = r.canvas; p.bits = r.bits || null;
      const t = small(p.out, 360).c; p.thumb = t.toDataURL("image/jpeg", 0.7);
    } finally { busy.hidden = true; }
  }
  async function openFx(p) {
    show("fx"); S.querySelectorAll("[data-fx]").forEach((b) => b.classList.toggle("on", b.dataset.fx === p.fx));
    await render(p); paintFx(p);
  }
  function paintFx(p) {
    const view = $("[data-s=fx] .view", S).getBoundingClientRect(), s = Math.min((view.width - 24) / p.out.width, (view.height - 24) / p.out.height, 1), dpr = Math.min(3, devicePixelRatio || 1);
    const cw = Math.round(p.out.width * s), chh = Math.round(p.out.height * s);
    fxCv.width = Math.min(p.out.width, Math.round(cw * dpr)); fxCv.height = Math.min(p.out.height, Math.round(chh * dpr));
    const g = fxCv.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(p.out, 0, 0, fxCv.width, fxCv.height);
    fxCv.style.width = cw + "px"; fxCv.style.height = chh + "px";
  }
  function keepCur() { if (cur && !pages.includes(cur)) pages.push(cur); updThumb(); }
  function drawList() {
    const g = $(".grid", S);
    g.innerHTML = pages.map((p, i) => `<div class="card" data-i="${i}"><img src="${p.thumb}" alt="Page ${i + 1}"><span class="n">${i + 1}</span><button class="del" data-del="${i}" aria-label="Remove page ${i + 1}">${ico("del", 20)}</button></div>`).join("") || `<p style="color:#bbb">No pages yet.</p>`;
    g.querySelectorAll("[data-del]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); pages.splice(+b.dataset.del, 1); updThumb(); drawList(); }));
    g.querySelectorAll(".card").forEach((c) => (c.onclick = () => { const p = pages[+c.dataset.i]; p.flat = null; openCrop(p); }));
    $("[data-a=save]", S).disabled = !pages.length;
    $("[data-a=ocr]", S).checked = !!ls.get("pm-scan-ocr", false);
  }
  async function importPics(files, snap) {
    if (!files.length) return;
    const many = files.length > 1;
    for (const f of files) {
      try { const c = await decode(f); const p = await addPhoto(c, !many); if (many) { await render(p); pages.push(p); } } catch { st(f.name + " couldn't be read"); }
    }
    updThumb();
    if (many) { drawList(); show("list"); }
  }
  function chooser(capture) {
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
    if (capture) i.setAttribute("capture", "environment"); else i.multiple = true;
    i.onchange = () => importPics([...i.files]);
    i.click();
  }
  async function save() {
    if (!pages.length) return;
    const ocr = $("[data-a=ocr]", S).checked; ls.set("pm-scan-ocr", ocr);
    const sb = $("[data-a=save]", S); sb.disabled = true; sb.lastChild.textContent = "Saving…";
    try {
      const items = [];
      for (const p of pages) {
        if (!p.out) await render(p);
        items.push(layout(p.bits ? await bitsItem(p.bits, p.out.width, p.out.height) : await canvasItem(p.out, "jpeg"), "scan"));
      }
      const name = `Scan ${stamp()}.pdf`, file = new File([buildPdf(items, name.replace(/\.pdf$/, ""))], name, { type: "application/pdf" });
      const n = pages.length, into = target === "insert" && E().count() > 0;
      close(true);
      if (into) pass($("#pgf"), [file]); else window.__openFile(file);
      if (ocr) runOcr(into ? null : name, n);
    } catch (e) { st("Couldn't make the PDF: " + (e.message || e)); }
    finally { sb.disabled = false; sb.lastChild.textContent = "Save PDF"; }
  }
  async function runOcr(name, n) {
    for (let t = 0; t < 100; t++) { await sleep(150); if (!name || (E().fileName && E().fileName().indexOf(name.replace(/\.pdf$/, "")) === 0 && E().count() >= n)) break; }
    await sleep(900);
    const b = $("#pg-ocr"); if (!b) return;
    b.click(); await sleep(50);
    const sel = $("#ocsel"); sel && (sel.value = "all"); const sk = $("#ocskip"); sk && (sk.checked = true);
    $("#oco") && $("#oco").click();
  }
  function open(where) {
    target = where || "open"; pages = []; cur = null; updThumb();
    S.hidden = false; document.body.classList.add("scan-open"); show("cam");
  }
  function close(keep) {
    stopCam(); S.hidden = true; document.body.classList.remove("scan-open");
    if (!keep) pages = [];
  }
  function back() {
    if (stage === "crop") { cur && pages.includes(cur) ? (drawList(), show("list")) : show("cam"); }
    else if (stage === "fx") openCrop(cur);
    else if (stage === "list") show("cam");
    else if (pages.length && !confirmLeave()) return;
    else close();
  }
  let leaveArmed = 0;
  function confirmLeave() {
    if (Date.now() - leaveArmed < 3000) return true;
    leaveArmed = Date.now(); msg("cam", `Tap close again to discard ${pages.length} scanned page${pages.length > 1 ? "s" : ""}`); return false;
  }
  S.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-a],[data-fx]"); if (!b || b.disabled) return;
    const a = b.dataset.a;
    if (b.dataset.fx) { if (!cur) return; cur.fx = fx = b.dataset.fx; ls.set("pm-scan-fx", fx); S.querySelectorAll("[data-fx]").forEach((x) => x.classList.toggle("on", x === b)); await render(cur); paintFx(cur); return; }
    if (a === "close") { if (pages.length && !confirmLeave()) return; close(); }
    else if (a === "torch") { const on = !b.classList.contains("on"); try { await track.applyConstraints({ advanced: [{ torch: on }] }); b.classList.toggle("on", on); } catch {} }
    else if (a === "shoot") {
      if (!video.videoWidth) return; b.disabled = true; msg("cam", "Taking picture…");
      try { addPhoto(await grab()); } catch (err) { msg("cam", "Couldn't take the picture"); } finally { b.disabled = false; }
    }
    else if (a === "import") chooser(false);
    else if (a === "snap") chooser(true);
    else if (a === "review") { drawList(); show("list"); }
    else if (a === "cropBack") back();
    else if (a === "whole") { cur.quad = wholeQuad(cur.src); cur.flat = null; drawQuad(); }
    else if (a === "cropRot") { cur.rot = (cur.rot + 1) % 4; cur.flat = null; openFx(cur); }
    else if (a === "cropOk") { cur.flat = null; openFx(cur); }
    else if (a === "fxBack") back();
    else if (a === "fxRot") { cur.rot = (cur.rot + 1) % 4; await render(cur); paintFx(cur); }
    else if (a === "more") { keepCur(); show("cam"); }
    else if (a === "keep") { keepCur(); drawList(); show("list"); }
    else if (a === "listBack") back();
    else if (a === "save") save();
  });
  S.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); back(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !S.hidden) { e.stopImmediatePropagation(); back(); } }, true);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopCam(); else if (!S.hidden && stage === "cam") startCam(); });
  addEventListener("resize", () => { if (S.hidden) return; if (stage === "crop" && cur) openCrop(cur); else if (stage === "fx" && cur && cur.out) paintFx(cur); });
  window.__scan = { open, close, back, isOpen: () => !S.hidden, importPics, pages: () => pages, stage: () => stage, cur: () => cur };

  // ================= pages as pictures =================
  async function pageImage(i, dpi, fmt) {
    const b = E().bounds(i), wpx = Math.max(1, Math.round(((b[2] - b[0]) / 72) * dpi));
    const u = E().render(i, wpx), png = await (await fetch(u)).blob(); URL.revokeObjectURL(u);
    if (fmt === "png") return blobBytes(png);
    const c = await decode(png); return blobBytes(await toBlob(c, "image/jpeg", 0.9));
  }
  function exportDialog() {
    if (!E().count()) return;
    const n = E().count(), sel = (E().selPages ? E().selPages() : []).filter((i) => i >= 0 && i < n), curP = E().page();
    const o = ls.get("pm-exp", { fmt: "jpg", dpi: 150 });
    const ov = document.createElement("div"); ov.className = "modal3"; ov.id = "expimg";
    ov.innerHTML = `<div class="pop3 center" role="dialog" aria-label="Save pages as pictures"><p>Save pages as pictures</p>
      <label><input type="radio" name="exw" value="cur" checked> This page (${curP + 1})</label>
      ${sel.length > 1 ? `<label><input type="radio" name="exw" value="sel"> Selected pages (${sel.length})</label>` : ""}
      <label><input type="radio" name="exw" value="all"> All pages (${n})</label>
      <div class="row" style="display:flex;gap:8px"><select id="exf" aria-label="Format"><option value="jpg">JPG (smaller)</option><option value="png">PNG (sharpest)</option></select>
      <select id="exq" aria-label="Quality"><option value="110">Small</option><option value="150">Standard</option><option value="300">High (for printing)</option></select></div>
      <p class="hint" id="exh"></p>
      <div class="acts"><button type="button" data-x>Cancel</button>${native ? '<button type="button" data-sh>Share…</button>' : ""}<button type="button" class="p" data-ok>Save</button></div></div>`;
    document.body.append(ov);
    $("#exf", ov).value = o.fmt; $("#exq", ov).value = String(o.dpi);
    const which = () => { const v = ov.querySelector("[name=exw]:checked").value; return v === "all" ? [...Array(n).keys()] : v === "sel" ? sel.slice().sort((a, b) => a - b) : [curP]; };
    const hint = () => { const k = which().length; $("#exh", ov).textContent = k > 1 ? (native ? `${k} pictures` + " go to your Pictures folder (PaperMend)." : `${k} pictures, downloaded together as one .zip file.`) : native ? "The picture goes to your Pictures folder (PaperMend)." : ""; };
    ov.querySelectorAll("input,select").forEach((x) => x.addEventListener("change", hint)); hint();
    const close = () => ov.remove();
    $("[data-x]", ov).onclick = close; ov.addEventListener("pointerdown", (e) => e.target === ov && close());
    const go = async (share) => {
      const list = which(), fmt = $("#exf", ov).value, dpi = +$("#exq", ov).value; ls.set("pm-exp", { fmt, dpi }); close();
      const base = (E().fileName() || "document.pdf").replace(/(-edited)?\.pdf$/i, ""), pad = String(n).length;
      const files = [];
      try {
        for (let k = 0; k < list.length; k++) {
          st(`Making picture ${k + 1} of ${list.length}…`); await sleep(20);
          files.push({ name: `${base}-page${String(list[k] + 1).padStart(pad, "0")}.${fmt}`, data: await pageImage(list[k], dpi, fmt) });
        }
        await deliver(files, fmt, share, base);
      } catch (e) { st("Couldn't make the pictures: " + (e.message || e)); }
    };
    $("[data-ok]", ov).onclick = () => go(false);
    const sh = $("[data-sh]", ov); sh && (sh.onclick = () => go(true));
  }
  async function deliver(files, fmt, share, base) {
    const N = window.__native, mime = fmt === "png" ? "image/png" : "image/jpeg";
    if (N) {
      if (share) {
        const uris = []; for (const f of files) uris.push((await N.toCache(f.name, f.data)).uri);
        await N.SH.share({ title: base, files: uris, dialogTitle: "Share pictures" }); st(`Shared ${files.length} picture${files.length > 1 ? "s" : ""}`); return;
      }
      try {
        for (let k = 0; k < files.length; k++) { st(`Saving ${k + 1} of ${files.length}…`); const c = await N.toCache(files[k].name, files[k].data); await N.PM.saveImage({ path: c.file, name: files[k].name, mime }); }
        st(`Saved ${files.length} picture${files.length > 1 ? "s" : ""} to Pictures/PaperMend`); return;
      } catch (e) { /* older Android: fall back to "Save as" */ }
    }
    if (files.length === 1) await E().download(files[0].name, files[0].data);
    else await E().download(base + "-pictures.zip", window.__zip(files));
  }
  window.__exportImages = exportDialog;
  const ext = $("#pg-ext");
  if (ext) {
    const b1 = document.createElement("button"); b1.id = "pg-img"; b1.textContent = "Save as pictures"; b1.onclick = exportDialog;
    const b2 = document.createElement("button"); b2.id = "pg-scan"; b2.textContent = "Scan pages"; b2.onclick = () => open("insert");
    ext.after(b1); $("#pg-ins").after(b2);
  }

  // ================= night mode =================
  const night = (on) => { if (on == null) on = !document.documentElement.classList.contains("night"); document.documentElement.classList.toggle("night", on); ls.set("pm-night", on); const b = $("#nightb"); b && b.setAttribute("aria-pressed", on); st(on ? "Night mode on (only changes how pages look here, not the file)" : "Night mode off"); return on; };
  ls.get("pm-night", false) && document.documentElement.classList.add("night");
  window.__night = night;
  const hdrSave = $("header #save");
  if (hdrSave) { const nb = document.createElement("button"); nb.id = "nightb"; nb.title = "Night mode for reading"; nb.textContent = "☾ Night"; nb.setAttribute("aria-pressed", document.documentElement.classList.contains("night")); nb.onclick = () => night(); hdrSave.before(nb); }

  // ================= remember the last page =================
  let key = null, justOpened = false;
  document.addEventListener("change", (e) => {
    if (e.target.id !== "file" || !e.target.files || !e.target.files.length) return;
    const fs = [...e.target.files]; key = fs.length === 1 ? fs[0].name + "|" + fs[0].size : null; justOpened = true;
  }, true);
  let saveT = 0;
  const prevShow = window.__onShow;
  window.__onShow = (...a) => {
    prevShow && prevShow(...a);
    if (!key) return;
    const map = ls.get("pm-lastpage", {});
    if (justOpened) {
      justOpened = false;
      const want = map[key] && map[key].p;
      if (want > 0) setTimeout(() => { if (want < E().count() && E().page() === 0) { window.__goPage ? window.__goPage(want) : E().goto(want); st(`Back on page ${want + 1}, where you left off`); } }, 1100);
      return;
    }
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      const m = ls.get("pm-lastpage", {}); m[key] = { p: E().page(), t: Date.now() };
      const ks = Object.keys(m); if (ks.length > 60) ks.sort((a, b) => m[a].t - m[b].t).slice(0, ks.length - 60).forEach((k) => delete m[k]);
      ls.set("pm-lastpage", m);
    }, 600);
  };

  // ================= where to find these =================
  const empty = $("#empty");
  if (empty) {
    const d = document.createElement("div"); d.className = "dsk-acts";
    d.innerHTML = `<button type="button" id="dscan">📷 Scan with camera</button><button type="button" id="dpics">🖼 Make a PDF from pictures</button>`;
    empty.append(d); $("#dscan").onclick = () => open(); $("#dpics").onclick = pickPictures;
  }
  window.__v25 = { pickPictures, night, scan: open };
})();

// ---- v26: when a page is only a picture, offer to read its text (OCR) right there
(function v26() {
  if (!window.__ed || !document.querySelector("#pg-ocr") || !document.querySelector("#st")) return setTimeout(v26, 100);
  const $ = (s) => document.querySelector(s), root = document.documentElement;
  const css = document.createElement("style");
  css.textContent = `
#ocrhint{position:fixed;left:50%;transform:translateX(-50%);top:118px;z-index:70;width:max-content;max-width:min(600px,calc(100vw - 24px));box-sizing:border-box;background:var(--sf,#fff);color:var(--tx,#111);border:1px solid var(--ln,#ccc);border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.18);padding:10px 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:14px;line-height:1.35}
#ocrhint[hidden]{display:none}
#ocrhint .b{display:flex;gap:6px;margin-left:auto;align-items:center}
#ocrhint button{font:inherit;padding:7px 12px;border-radius:8px;border:1px solid var(--ln,#ccc);background:transparent;color:inherit;cursor:pointer}
#ocrhint button.p{background:#1a5fd6;border-color:#1a5fd6;color:#fff}
#ocrhint button.x{border:0;padding:7px 9px}
html.m #ocrhint{top:auto;bottom:calc(var(--navh,80px) + var(--sb,0px) + 12px);border-radius:16px;font-size:15px;width:calc(100vw - 24px);background:var(--m-sc,#eef0f8);border:0}
html.m #ocrhint button{min-height:44px;padding:0 16px;border-radius:22px}
html.m #ocrhint .b{margin-left:0;width:100%;justify-content:flex-end}`;
  document.head.append(css);
  const bar = document.createElement("div");
  bar.id = "ocrhint"; bar.hidden = true; bar.setAttribute("role", "status");
  bar.innerHTML = `<span>This page is a picture with no text yet. Read its text to edit it.</span><div class="b"><button type="button" class="x" data-o="x" aria-label="Dismiss">✕</button><button type="button" data-o="all">All pages</button><button type="button" class="p" data-o="cur">Read this page</button></div>`;
  document.body.append(bar);
  const isMsg = (t) => /picture with no text yet/.test(t || "");
  const key = () => (window.__docVer || 0) + ":" + window.__ed.page();
  let dismissed = null;
  const show = () => {
    if (dismissed === key()) return;
    bar.hidden = false;
    setTimeout(() => { const s = $("#msnack"); s && s.classList.remove("show"); }, 0);
  };
  new MutationObserver(() => { isMsg($("#st").textContent) ? show() : (bar.hidden = true); }).observe($("#st"), { childList: true, characterData: true, subtree: true });
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-o]"); if (!b) return;
    bar.hidden = true;
    if (b.dataset.o === "x") { dismissed = key(); return; }
    $("#pg-ocr").click();
    const sel = $("#ocsel"); if (sel) sel.value = b.dataset.o;
    const sk = $("#ocskip"); sk && (sk.checked = true);
    setTimeout(() => $("#oco").click(), 30);
  });
  // leaving edit mode or the document hides it
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("[data-m], #mnav button, #mback")) bar.hidden = true; }, true);
  window.__ocrHint = { show, bar };
})();

// ---- v26: Document details, its own sheet (not the Save dialog)
(function details() {
  if (!window.__ed || !window.__ed.meta) return setTimeout(details, 100);
  const $ = (s, r = document) => r.querySelector(s), E = () => window.__ed;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pdfDate = (d) => {
    const m = /D:(\d{4})(\d{2})?(\d{2})?(\d{2})?(\d{2})?/.exec(d || ""); if (!m) return "";
    try { return new Date(+m[1], (+m[2] || 1) - 1, +m[3] || 1, +m[4] || 0, +m[5] || 0).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }); } catch { return d; }
  };
  const paper = (w, h) => {
    const a = Math.min(w, h), b = Math.max(w, h), near = (x, y) => Math.abs(a - x) < 3 && Math.abs(b - y) < 3;
    const name = near(595, 842) ? "A4" : near(612, 792) ? "Letter" : near(612, 1008) ? "Legal" : near(420, 595) ? "A5" : near(842, 1191) ? "A3" : "";
    return `${(w / 72 * 25.4).toFixed(0)} × ${(h / 72 * 25.4).toFixed(0)} mm${name ? " (" + name + (w > h ? ", landscape" : "") + ")" : ""}`;
  };
  const kb = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");
  function open() {
    if (!E().count()) return;
    const m = E().meta(), name = ((E().fileName && E().fileName()) || m.name || "").replace(/-edited(?=\.pdf$)/i, "");
    const ov = document.createElement("div"); ov.className = "modal3"; ov.id = "docinfo";
    const row = (k, v) => (v ? `<div class="di-r"><span>${k}</span><b>${esc(v)}</b></div>` : "");
    ov.innerHTML = `<div class="pop3 center" role="dialog" aria-label="Document details"><p>Document details</p>
      <div class="di">${row("File", name)}${row("Pages", String(m.pages))}${row("Page size", paper(m.w, m.h))}<div class="di-r"><span>File size</span><b id="disz">…</b></div>
      ${row("PDF version", m.format)}${row("Password", m.locked ? "Yes" : "")}${row("Created", pdfDate(m.created))}${row("Changed", pdfDate(m.modified))}${row("Made with", [m.creator, m.producer].filter(Boolean).join(" · "))}</div>
      <label>Title <input id="dititle" value="${esc(m.title)}"></label><label>Author <input id="diauthor" value="${esc(m.author)}"></label>
      <label>Subject <input id="disubject" value="${esc(m.subject)}"></label><label>Keywords <input id="dikw" value="${esc(m.keywords)}" placeholder="separated by commas"></label>
      <div class="acts"><button type="button" data-x>Close</button><button type="button" class="p" data-ok>Apply</button></div></div>`;
    document.body.append(ov);
    if (!$("#distyle")) { const st = document.createElement("style"); st.id = "distyle"; st.textContent = "#docinfo .di{display:grid;gap:4px;margin:0 0 12px;font-size:14px}#docinfo .di-r{display:flex;justify-content:space-between;gap:16px}#docinfo .di-r span{opacity:.7}#docinfo .di-r b{font-weight:500;text-align:right;word-break:break-word}#docinfo label{display:grid;gap:4px;margin:6px 0}#docinfo input{width:100%;box-sizing:border-box}"; document.head.append(st); }
    setTimeout(() => { try { $("#disz").textContent = kb(E().snap().length); } catch { $("#disz").textContent = "?"; } }, 30);
    const close = () => ov.remove();
    $("[data-x]", ov).onclick = close; ov.addEventListener("pointerdown", (e) => e.target === ov && close());
    ov.addEventListener("keydown", (e) => e.key === "Escape" && close());
    $("[data-ok]", ov).onclick = () => {
      const v = { Title: $("#dititle").value, Author: $("#diauthor").value, Subject: $("#disubject").value, Keywords: $("#dikw").value };
      const was = { Title: m.title, Author: m.author, Subject: m.subject, Keywords: m.keywords };
      if (JSON.stringify(v) !== JSON.stringify(was)) { E().setMeta(v); const s = $("#st"); s && (s.textContent = "Details updated. They're kept when you save the file."); }
      close();
    };
  }
  window.__docInfo = open;
})();

// ---- v27 (1.1): notes open when tapped, Select / move only when there are marks, send feedback
(() => {
  const $ = (s, r = document) => r.querySelector(s), E = () => window.__ed, pg = $("#pg");
  const st = (t) => { const s = $("#st"); s && (s.textContent = t); };
  if (!pg) return;
  const inDraw = () => /^draw/.test(pg.className);
  const toPdf = (cx, cy) => { const r = pg.getBoundingClientRect(), G = E().geom(); return [G.b[0] + ((cx - r.left) / r.width) * G.W, G.b[1] + ((cy - r.top) / r.height) * G.H]; };
  const isText = (m) => m && /^(Text|FreeText)$/.test(m.t);
  // the note or text box under a page point (a little slack for fingers)
  function textAt(pt) {
    let ms = []; try { ms = E().marks(); } catch {}
    const pad = 6;
    for (let k = ms.length - 1; k >= 0; k--) { const m = ms[k], r = m.r; if (isText(m) && pt[0] >= r[0] - pad && pt[0] <= r[2] + pad && pt[1] >= r[1] - pad && pt[1] <= r[3] + pad) return m; }
    return null;
  }
  function openNote(m, cx, cy) {
    if (!window.__notePrompt) return;
    window.__notePrompt(cx, cy, m.c, (v) => {
      if (v === m.c) return;
      if (!v) { E().markDel(m.p, m.i); st(m.t === "Text" ? "Note deleted. Save when done." : "Text box deleted. Save when done."); }
      else E().markText(m.p, m.i, v);
    }, m.t === "Text" ? "Note (clear the text to delete it)" : "Text (clear it to delete)");
  }
  // Note tool: tapping an existing note opens it instead of starting a new one (called from the editor)
  window.__noteAt = (ev, pt) => { const m = textAt(pt); if (!m) return false; openNote(m, ev.clientX, ev.clientY); return true; };
  // Pan tool: tap a note to read or change it
  let down = null;
  pg.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; }, true);
  pg.addEventListener("click", (e) => {
    if (!inDraw() || !down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) return;
    const t = E().tool();
    if (t === "pan") { const m = textAt(toPdf(e.clientX, e.clientY)); m && openNote(m, e.clientX, e.clientY); return; }
    // Select / move: tap a selected note again to open it
    if (t === "sel") {
      const el = e.target.closest && e.target.closest(".an.sel"); if (!el) return;
      const m = E().marks()[+el.dataset.i]; isText(m) && openNote(m, e.clientX, e.clientY);
    }
  }, true);
  // Select / move: greyed out when the page has no marks; "Edit text" for a selected note
  const selB = $("#dp [data-t=sel]"), dsel = $("#dsel"), ddel = $("#ddel");
  const eb = document.createElement("button"); eb.type = "button"; eb.id = "dedit"; eb.textContent = "Edit text"; eb.hidden = true;
  ddel && ddel.before(eb);
  eb.onclick = (e) => { const i = E().selected(), m = E().marks()[i]; isText(m) && openNote(m, e.clientX, e.clientY); };
  let busy = false;
  function sync() {
    if (busy || !selB) return; busy = true;
    try {
      let ms = []; try { ms = E() && E().count && E().count() ? E().marks() : []; } catch {}
      const none = !ms.length;
      selB.disabled = none; selB.title = none ? "Nothing to select: add a mark first" : "";
      if (none && inDraw() && E().tool() === "sel") E().setTool("pan");
      const m = ms[E() && E().selected ? E().selected() : -1]; eb.hidden = !isText(m);
    } finally { busy = false; }
  }
  const prevShow = window.__onShow;
  window.__onShow = (...a) => { prevShow && prevShow(...a); setTimeout(sync, 0); };
  new MutationObserver(() => setTimeout(sync, 0)).observe(pg, { attributes: true, attributeFilter: ["class"] });
  dsel && new MutationObserver(() => setTimeout(sync, 0)).observe(dsel, { attributes: true, attributeFilter: ["hidden"] });
  pg.addEventListener("click", () => setTimeout(sync, 50));
  setInterval(() => inDraw() && sync(), 1500);
  sync();
  // ---- send feedback by email, with the app version and phone filled in
  async function feedback() {
    const N = window.__native; let info = { version: "web", model: navigator.userAgent, android: "" };
    if (N && N.PM && N.PM.info) { try { info = await N.PM.info(); } catch {} }
    const to = "contact@padmaforge.com", subject = `PaperMend feedback (${info.version})`;
    const body = `\n\n\n---\nApp: PaperMend ${info.version}\nPhone: ${info.model}${info.android ? `\nAndroid: ${info.android}` : ""}`;
    if (N && N.PM && N.PM.email) { try { await N.PM.email({ to, subject, body }); return; } catch { st("No email app found. Please write to contact@padmaforge.com"); return; } }
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  window.__feedback = feedback;
  const hpx = $("#hpx");
  if (hpx) { const fb = document.createElement("button"); fb.type = "button"; fb.id = "hpfb"; fb.textContent = "Send feedback"; fb.onclick = feedback; hpx.before(fb); }
})();

// ---- v28: desktop landing page (its markup and styles are in the page so it shows while the editor loads)
(() => {
  const $ = (s, r = document) => r.querySelector(s), body = document.body;
  const viewer = $("#viewer"), land = $("#land"), file = $("#file");
  if (!viewer || !land) return;
  const sync = () => body.classList.toggle("nodoc", viewer.hidden);
  new MutationObserver(sync).observe(viewer, { attributes: true, attributeFilter: ["hidden"] }); sync();
  ["#pages", "#undo", "#redo", "#save"].forEach((s) => { const b = $(s); b && b.addEventListener("click", (e) => { if (viewer.hidden) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); });
  const op = land.querySelector(".lopen"), pics = land.querySelector(".lpics"), stat = land.querySelector(".lstat");
  const ready = () => { const r = file && !file.disabled; op.disabled = pics.disabled = !r; op.textContent = r ? "Open a PDF" : "Loading the editor…"; };
  file && new MutationObserver(ready).observe(file, { attributes: true, attributeFilter: ["disabled"] }); ready();
  op.onclick = () => { const o = $("#open"); o && o.click(); };
  pics.onclick = () => { const b = $("#dpics"); b ? b.click() : window.__v25 && window.__v25.pickPictures(); };
  // problems while loading are shown on the landing page (the status line is hidden there)
  const st = $("#st"); st && new MutationObserver(() => { const t = (st.textContent || "").trim(); const bad = /wrong|fail|can't|cannot|error|not supported/i.test(t); stat.hidden = !(bad && viewer.hidden); stat.textContent = t; }).observe(st, { childList: true, characterData: true, subtree: true });
})();

// ---- v29 (1.2): an edit waits briefly for the matching font weight (e.g. Medium, SemiBold) to finish downloading
(() => {
  const $ = (s) => document.querySelector(s), ap = $("#apply");
  if (!ap || !window.__inl) return;
  let names = [], again = false;
  const prev = window.__inl;
  window.__inl = (i) => { try { const fs = new Set([i.font]); (i.lines || []).forEach((l) => (l.sty || []).forEach((x) => fs.add(x.f))); names = [...fs].filter(Boolean); } catch { names = []; } return prev(i); };
  ap.addEventListener("click", (e) => {
    if (again || !window.__fontPending) return;
    const waits = names.map((n) => window.__fontPending(n)).filter(Boolean);
    if (!waits.length) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const s = $("#st"); s && (s.textContent = "Getting the matching font…");
    Promise.race([Promise.allSettled(waits), new Promise((r) => setTimeout(r, 6000))]).then(() => { again = true; try { ap.click(); } finally { again = false; } });
  }, true);
})();

// ---- v30 (1.2): press back again to exit, share and rate PaperMend, website links in Help, first-run tour
(() => {
  const $ = (s, r = document) => r.querySelector(s), root = document.documentElement;
  const st = (t) => { const s = $("#st"); s && (s.textContent = t); };
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const PLAY = "https://play.google.com/store/apps/details?id=com.papermend.app", WEB = "https://papermend.padmaforge.com", STUDIO = "https://padmaforge.com";
  // Android back on the main screen: the first press only warns
  let lastBack = 0;
  window.__backExit = () => { const now = Date.now(); if (now - lastBack < 2200) return true; lastBack = now; window.__snack ? window.__snack("Press back again to exit", 2200) : st("Press back again to exit"); return false; };
  // links open in the browser (or the Play Store app) on Android, in a new tab on the web
  window.__openUrl = async (url, fallback) => {
    const N = window.__native;
    if (native && N && N.PM && N.PM.openUrl) { try { await N.PM.openUrl({ url, fallback: fallback || "" }); } catch { st("Couldn't open the link"); } return; }
    window.open(fallback && /^market:/.test(url) ? fallback : url, "_blank", "noopener");
  };
  window.__sharePM = async () => {
    const text = "PaperMend: edit the text in your PDFs, fill in forms, sign and scan. Free, and your files never leave your phone.", url = native ? PLAY : WEB;
    const N = window.__native;
    try {
      if (native && N && N.SH) { await N.SH.share({ title: "PaperMend", text: text + " " + url, dialogTitle: "Share PaperMend" }); return; }
      if (navigator.share) { await navigator.share({ title: "PaperMend", text, url }); return; }
      await navigator.clipboard.writeText(url); st("Link copied: " + url);
    } catch (e) { if (!/cancel|abort/i.test(String(e && (e.message || e.name)))) st("Couldn't share: " + url); }
  };
  window.__ratePM = () => window.__openUrl("market://details?id=com.papermend.app", PLAY);
  // Help: share, rate, tour and website links
  const hp = $("#hp"), ft = hp && hp.querySelector(".ft");
  if (ft) {
    const box = document.createElement("div"); box.className = "hpx2";
    box.innerHTML = `<div class="acts"><button type="button" data-a="share">Share PaperMend</button>${native ? '<button type="button" data-a="rate">Rate PaperMend</button>' : ""}<button type="button" data-a="tour">Show the tour</button></div>
      <p>PaperMend in your browser: <a href="${WEB}" target="_blank" rel="noopener">papermend.padmaforge.com</a><br>More from Padmaforge: <a href="${STUDIO}" target="_blank" rel="noopener">padmaforge.com</a></p>`;
    ft.before(box);
    box.querySelector("[data-a=share]").onclick = () => window.__sharePM();
    const rb = box.querySelector("[data-a=rate]"); rb && (rb.onclick = () => window.__ratePM());
    box.querySelector("[data-a=tour]").onclick = () => { const x = $("#hpx"); x && x.click(); setTimeout(() => window.__tour && window.__tour(true), 100); };
  }
  // on Android, every outside link in Help opens in the browser
  native && hp && hp.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest("a[href^='http']"); if (!a) return; e.preventDefault(); window.__openUrl(a.href); });
  // ---- first-run tour (phone layout)
  const CARDS = [
    ["edit", "Edit the text itself", "Open a PDF and tap any line to change it. The font, size and colour are kept."],
    ["draw", "Sign, fill in and mark up", "The bar at the bottom has Edit, Mark up, Forms, Pages and More."],
    ["document_scanner", "Scan and convert", "Scan paper with your camera, turn pictures into a PDF, or read the text of scanned pages."],
    ["lock", "Private by design", "Your files never leave this device. Nothing is uploaded. Save a copy or share it when you're done."],
  ];
  const ICO = { edit: "M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z",
    draw: "M554-120q-54 0-91-37t-37-89q0-76 61.5-137.5T641-460q-3-36-18-54.5T582-533q-30 0-65 25t-83 82q-78 93-114.5 121T241-277q-51 0-86-38t-35-92q0-54 23.5-110.5T223-653q19-26 28-44t9-29q0-7-2.5-10.5T250-740q-10 0-25 12.5T190-689l-70-71q32-39 65-59.5t65-20.5q46 0 78 32t32 80q0 29-15 64t-50 84q-38 54-56.5 95T220-413q0 17 5.5 26.5T241-377q10 0 17.5-5.5T286-409q13-14 31-34.5t44-50.5q63-75 114-107t107-32q67 0 110 45t47 123h82v80h-82q-11 132-73.5 208.5T554-120Zm2-80q32 0 54-36.5T640-378q-46 11-80 43.5T526-252q0 21 8 26.5t22 5.5Z",
    document_scanner: "M40-680v-240h240v80H120v160H40ZM40-40v-240h80v160h160v80H40Zm640 0v-80h160v-160h80v240H680Zm160-640v-160H680v-80h240v240h-80ZM200-200v-560h560v560H200Zm80-80h400v-400H280v400Zm80-240h240v-80H360v80Zm0 120h240v-80H360v80Zm0 120h240v-80H360v80Zm-80 80v-400 400Z",
    lock: "M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" };
  const seen = () => { try { return localStorage.getItem("pm-tour") === "1"; } catch { return true; } };
  const mark = () => { try { localStorage.setItem("pm-tour", "1"); } catch {} };
  window.__tour = (force) => {
    if ($("#tour") || (!force && seen())) return;
    let k = 0; const t = document.createElement("div"); t.id = "tour"; t.setAttribute("role", "dialog"); t.setAttribute("aria-label", "Welcome to PaperMend");
    const draw = () => {
      const [i, h, p] = CARDS[k], last = k === CARDS.length - 1;
      t.innerHTML = `<div class="tc"><div class="ti"><svg viewBox="0 -960 960 960" width="40" height="40" aria-hidden="true"><path fill="currentColor" d="${ICO[i]}"/></svg></div><h2>${h}</h2><p>${p}</p>
        <div class="dots">${CARDS.map((_, j) => `<span class="${j === k ? "on" : ""}"></span>`).join("")}</div>
        <div class="tb"><button type="button" data-a="skip">${last ? "" : "Skip"}</button><button type="button" class="p" data-a="next">${last ? "Get started" : "Next"}</button></div></div>`;
      t.querySelector("[data-a=skip]").onclick = done; t.querySelector("[data-a=next]").onclick = () => (last ? done() : (k++, draw()));
    };
    const done = () => { mark(); t.remove(); };
    draw(); document.body.append(t); t.querySelector("[data-a=next]").focus();
  };
  // first start: show it once the phone home screen is up
  const first = () => { if (!root.classList.contains("m") || seen()) return; if (!document.body.classList.contains("m-home") || !$("#mhome")) return setTimeout(first, 400); window.__tour(); };
  setTimeout(first, 600);
  const css = document.createElement("style");
  css.textContent = `#hp .hpx2 .acts{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 6px}#hp .hpx2 p{margin:6px 0 0;line-height:1.6}
#tour{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;padding:16px}
#tour .tc{background:var(--m-surf,#fff);color:var(--m-on,#1b1b21);border-radius:28px;max-width:440px;width:100%;padding:28px 24px 18px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3)}
#tour .ti{width:72px;height:72px;margin:0 auto 14px;border-radius:22px;display:flex;align-items:center;justify-content:center;background:var(--m-pric,#dbe1ff);color:var(--m-onpric,#00174b)}
#tour h2{font-size:22px;font-weight:500;margin:0 0 8px}#tour p{font-size:15px;line-height:22px;margin:0 0 18px;color:var(--m-onv,#45464f)}
#tour .dots{display:flex;gap:6px;justify-content:center;margin-bottom:16px}#tour .dots span{width:8px;height:8px;border-radius:50%;background:var(--m-outv,#c5c6d0)}#tour .dots span.on{background:var(--m-pri,#1a5fd6);width:22px;border-radius:4px}
#tour .tb{display:flex;justify-content:space-between;gap:8px}#tour .tb button{min-height:44px;padding:0 20px;border-radius:22px;border:0;background:transparent;color:var(--m-pri,#1a5fd6);font:inherit;font-size:15px;font-weight:500}
#tour .tb button.p{background:var(--m-pri,#1a5fd6);color:var(--m-onpri,#fff)}`;
  document.head.append(css);
})();

// ---- v31 (1.3): open-source licences, What's new, screen reader labels, "Add a comment", OCR text keeps its look
(() => {
  const $ = (s, r = document) => r.querySelector(s), root = document.documentElement;
  const st = (t) => { const s = $("#st"); s && (s.textContent = t); };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // ---- open-source licences (text built into the page by build.py from licenses.txt)
  const licEl = $("#licences"), LIC = licEl ? licEl.textContent : ""; licEl && licEl.remove();
  window.__licences = () => {
    if ($("#licp")) return;
    const d = document.createElement("div"); d.id = "licp"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Open-source licences");
    d.innerHTML = `<div class="lb"><div class="lh"><b>Open-source licences</b><button type="button" class="p" data-x>Close</button></div><pre tabindex="0"></pre></div>`;
    // licence texts are wrapped at ~70 characters: join the lines of each paragraph so they fit a phone screen
    const flow = (t) => t.split(/\n{2,}/).map((p) => p.split("\n").reduce((out, ln, k, a) => {
      const keep = k === 0 || /^\s|^=+$|^[-*•]|^\d+[.)]|^\([a-z0-9]\)/.test(ln) || /^=+$/.test(a[k - 1]) || /[.:;]$/.test(a[k - 1]) && /^[A-Z]/.test(ln) && a[k - 1].length < 40;
      return out + (k === 0 ? "" : keep ? "\n" : " ") + (keep ? ln : ln.trim());
    }, "")).join("\n\n").replace(/^=+$/gm, "────────");
    d.querySelector("pre").textContent = LIC ? flow(LIC) : "PaperMend is free software under the GNU AGPL-3.0. Source code: https://github.com/cdhaval22/papermend";
    const close = () => { d.remove(); document.removeEventListener("keydown", key, true); window.__licOpen = false; };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); } };
    d.querySelector("[data-x]").onclick = close; d.addEventListener("click", (e) => { if (e.target === d) close(); });
    document.addEventListener("keydown", key, true); document.body.append(d); window.__licOpen = close; d.querySelector("[data-x]").focus();
  };
  const ll = $("#liclink"); ll && ll.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); window.__licences(); }, true);
  // ---- screen reader names for controls that show only a symbol or a placeholder
  const NAMES = { prev: "Previous page", next: "Next page", zo: "Zoom out", zi: "Zoom in", spm: "Password protection", fms: "Choose a value", fmv: "Field value",
    xsel: "Which pages", ocsel: "Which pages", wmc: "Watermark colour", pnc: "Page number colour", pns: "Page number size", pnm: "Page number margin" };
  const nameAll = () => {
    for (const [id, n] of Object.entries(NAMES)) { const e = document.getElementById(id); e && !e.getAttribute("aria-label") && e.setAttribute("aria-label", n); }
    document.querySelectorAll("input[placeholder]:not([aria-label]),textarea[placeholder]:not([aria-label])").forEach((e) => { if (!(e.labels && e.labels.length)) e.setAttribute("aria-label", e.placeholder); });
    document.querySelectorAll("input[title]:not([aria-label]),select[title]:not([aria-label])").forEach((e) => e.setAttribute("aria-label", e.title));
  };
  nameAll(); setTimeout(nameAll, 1500); setTimeout(nameAll, 5000);
  // ---- "Add a comment": Mark up with the Comment tool on
  window.__addComment = () => {
    const m = $("[data-m=draw]"); m && !/^draw/.test(($("#pg") || {}).className || "") && m.click();
    setTimeout(() => { const t = $("#dp [data-t=note]"); t && t.click(); st("Tap the page where the comment should go"); window.__snack && window.__snack("Tap the page where the comment should go", 2600); }, 60);
  };
  const nt = $("#dp [data-t=note]"); nt && nt.addEventListener("click", () => st("Tap the page where the comment should go"));
  // ---- What's new: once after updating (not on a first start: the tour covers that)
  const NEW_ID = "1.3", NEWS = [
    ["Add a comment", "In Mark up, tap <b>Comment</b>, then tap the page. <b>All comments</b> lists them."],
    ["Simpler Whiteout", "One button. Tap it again to switch between matching the background and plain white."],
    ["Scanned pages", "Edited text on a scanned page keeps the colour and boldness of the original."],
    ["Licences and labels", "Open-source licences are in Help, and screen readers name every button."],
  ];
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  window.__whatsNew = (force) => {
    if ($("#wnew") || (!force && ls.get("pm-new") === NEW_ID)) return;
    ls.set("pm-new", NEW_ID);
    const d = document.createElement("div"); d.id = "wnew"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "What's new in PaperMend");
    d.innerHTML = `<div class="wc"><h2>What's new</h2><ul>${NEWS.map(([h, p]) => `<li><b>${esc(h)}</b><span>${p}</span></li>`).join("")}</ul><div class="tb"><button type="button" class="p" data-x>Got it</button></div></div>`;
    const close = () => d.remove(); d.querySelector("[data-x]").onclick = close; d.addEventListener("click", (e) => { if (e.target === d) close(); });
    document.body.append(d); d.querySelector("[data-x]").focus();
  };
  const firstRun = ls.get("pm-tour") !== "1"; // the tour has not been seen: a new install, nothing to announce
  if (firstRun) ls.set("pm-new", NEW_ID);
  else setTimeout(function wn() { if ($("#tour") || (root.classList.contains("m") && !document.body.classList.contains("m-home"))) return setTimeout(wn, 800); window.__whatsNew(); }, 1200);
  // ---- OCR text keeps its look: colour and weight are read from the scanned picture, not from the hidden OCR font
  function ocrLook(i) {
    const E = window.__ed, box = i.box; if (!E || !E.pixels || !box) return null;
    const sizePt = i.size || (i.lines[0] && i.lines[0].s) || 12, sc = Math.max(2, Math.min(4, 40 / sizePt));
    const P = E.pixels(sc), { d, w, h, st: sd, b, S } = P;
    const x0 = Math.max(0, Math.floor((box[0] - b[0]) * S)), x1 = Math.min(w - 1, Math.ceil((box[2] - b[0]) * S));
    const y0 = Math.max(0, Math.floor((box[1] - b[1]) * S)), y1 = Math.min(h - 1, Math.ceil((box[3] - b[1]) * S));
    if (x1 - x0 < 4 || y1 - y0 < 4) return null;
    const px = (x, y) => { const k = y * sd + x * 3; return [d[k], d[k + 1], d[k + 2]]; };
    const ring = [], pad = 3;
    for (let x = x0; x <= x1; x += 2) for (const y of [Math.max(0, y0 - pad), Math.min(h - 1, y1 + pad)]) ring.push(px(x, y));
    for (let y = y0; y <= y1; y += 2) for (const x of [Math.max(0, x0 - pad), Math.min(w - 1, x1 + pad)]) ring.push(px(x, y));
    const med = (a) => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
    const bg = [0, 1, 2].map((c) => med(ring.map((p) => p[c])));
    const diff = (p) => Math.abs(p[0] - bg[0]) + Math.abs(p[1] - bg[1]) + Math.abs(p[2] - bg[2]);
    const all = [];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const p = px(x, y); all.push([diff(p), p]); }
    all.sort((p, q) => q[0] - p[0]);
    const top = all.slice(0, Math.max(1, Math.floor(all.length * 0.03))), maxD = top[0][0];
    if (maxD < 60) return null; // nothing that looks like ink
    const ink = [0, 1, 2].map((c) => Math.round(top.reduce((s, p) => s + p[1][c], 0) / top.length));
    // stroke weight: horizontal runs of ink across the letters' upright strokes, compared with the text size
    const thr = maxD * 0.5, runs = [], em = sizePt * S;
    for (let y = y0; y <= y1; y++) {
      let run = 0;
      for (let x = x0; x <= x1 + 1; x++) {
        const on = x <= x1 && diff(px(x, y)) > thr;
        if (on) run++; else { if (run && run < em * 0.45) runs.push(run); run = 0; }
      }
    }
    if (runs.length < 12) return { ink, bold: null };
    // a trimmed mean of the middle half: a smooth value even when strokes are only a few pixels wide
    runs.sort((p, q) => p - q); const mid = runs.slice(runs.length >> 2, runs.length - (runs.length >> 2));
    const stroke = mid.reduce((a, v) => a + v, 0) / mid.length, ratio = stroke / em;
    return { ink, bold: ratio > window.__boldAt, ratio };
  }
  window.__boldAt = 0.112;
  const hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  const prevInl = window.__inl;
  if (prevInl) window.__inl = (i) => {
    try {
      if (i && i.ocr && i.kind !== "add") {
        const L = ocrLook(i); window.__ocrLook = L;
        if (L) {
          const c = hex(L.ink); $("#cl").value = c;
          if (L.bold != null) $("#bd").checked = L.bold;
          // the editor's own copy of the line's styles: the hidden OCR font says nothing about how the text looks
          const own = i.kind === "line" && window.__lastLine && window.__lastLine.sty;
          const sizes = (own || []).map((x) => x.s).filter((v) => v > 0).sort((p, q) => p - q), mSz = sizes.length ? sizes[sizes.length >> 1] : null;
          (own || []).forEach((x) => {
            x.col = L.ink.map((v) => v / 255); if (mSz) x.s = mSz;
            if (L.bold != null) { if (L.bold && x.fo && !x.fo.isBold()) x.fo = null; x.bold = L.bold; }
          });
          (i.lines || []).forEach((l) => (l.sty || []).forEach((x) => { x.col = c; if (mSz) x.s = mSz; if (L.bold != null) x.bold = L.bold; }));
        }
      }
    } catch (e) { console.warn("ocr look", e); }
    return prevInl(i);
  };
  const css = document.createElement("style");
  css.textContent = `#licp,#wnew{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}
#licp .lb{background:var(--m-surf,#fff);color:var(--m-on,#1b1b21);border-radius:20px;width:100%;max-width:760px;max-height:90vh;display:flex;flex-direction:column;box-shadow:0 10px 40px rgba(0,0,0,.3)}
#licp .lh{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(127,127,127,.25)}
#licp pre{margin:0;padding:14px 18px;overflow:auto;white-space:pre-wrap;word-break:break-word;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace}
#licp button,#wnew button{min-height:40px;padding:0 18px;border-radius:20px;border:0;background:var(--m-pri,#1a5fd6);color:var(--m-onpri,#fff);font:inherit;font-weight:500}
#wnew{align-items:flex-end}#wnew .wc{background:var(--m-surf,#fff);color:var(--m-on,#1b1b21);border-radius:28px;max-width:440px;width:100%;padding:24px 22px 16px;box-shadow:0 10px 40px rgba(0,0,0,.3)}
#wnew h2{font-size:22px;font-weight:500;margin:0 0 10px}#wnew ul{list-style:none;margin:0 0 14px;padding:0}#wnew li{padding:8px 0;border-top:1px solid rgba(127,127,127,.18);line-height:1.45}#wnew li:first-child{border-top:0}
#wnew li>b{display:block;font-weight:600}#wnew li span{color:var(--m-onv,#45464f);font-size:14px}#wnew .tb{display:flex;justify-content:flex-end}
@media (min-width:700px){#wnew{align-items:center}}
.pop3 .wopts{display:flex;flex-direction:column;gap:6px;margin-top:6px}.pop3 .wopts button{text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit;cursor:pointer}
.pop3 .wopts button[aria-checked=true]{border-color:var(--m-pri,#1a5fd6)}.pop3 .wopts span{display:block;font-size:12px;opacity:.75}`;
  document.head.append(css);
})();
