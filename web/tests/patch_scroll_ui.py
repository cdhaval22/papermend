D="/mnt/user-data/outputs/source/"
x=open(D+"extras.js").read()
if "v19: continuous scroll" not in x:
    x+=r'''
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
  addEventListener("drop", (e) => { if (!files(e)) return; e.preventDefault(); dc = 0; dz.classList.remove("on"); const f = [...e.dataTransfer.files].find((f) => /pdf/i.test(f.type) || /\.pdf$/i.test(f.name)); f ? openFile(f) : st("Only PDF files can be opened"); });
  function openFile(f) { const inp = $("#file"); if (inp.disabled) { st("Still loading, try again in a moment"); return; } const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; inp.dispatchEvent(new Event("change", { bubbles: true })); }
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
    if (e.target.closest(".bx,.eimg,#inl,.ih,.im")) return;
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
'''
    # help text
    x=x.replace("<li>Zoom with + / − or pinch. Undo and Redo cover every change.</li>","<li>All pages scroll in one view; the thumbnails on the left (desktop) jump to a page or reorder pages by dragging. Zoom with + / −, Fit width, Fit page, Ctrl+scroll or pinch.</li><li>Drop a PDF anywhere to open it. Your work is saved as a draft in this browser and offered back next time (not for password-protected files).</li><li>In Edit, drag a box on empty space or Shift+click to select several items.</li><li>Undo and Redo cover every change.</li>")
    x=x.replace("<li><b>Redact</b>: drag a box to remove everything under it for good.</li>","<li><b>Redact</b> (in Mark up): drag a box to remove everything under it for good.</li>")
    x=x.replace("<li><b>Select</b>: pick several lines or images, then move, align, space evenly or delete them.</li>","<li><b>Select</b> (in Edit): drag a box or Shift+click to pick several lines or images, then move, align, space evenly or delete them.</li>")
    open(D+"extras.js","w").write(x);print("extras.js patched")
h=open(D+"head.html").read()
if "/* ---- v19 layout ---- */" not in h:
    k=h.rindex('</style>');h=h[:k]+'''
/* ---- v19 layout ---- */
:root{--hh:57px;--tb:110px}
#tbar{position:sticky;top:var(--hh);z-index:4;background:var(--bg);border-bottom:1px solid var(--ln);padding-bottom:2px}
#navbar{flex-wrap:wrap;gap:6px;padding:4px 8px 6px}
#navbar button{padding:7px 11px}
#navbar .vsep{width:1px;height:22px;background:var(--ln);margin:0 4px}
#asv{font-size:12px;color:var(--mu);min-width:0}
#work{display:flex;align-items:flex-start}
#side{display:none;flex:0 0 170px;position:sticky;top:calc(var(--hh) + var(--tb));height:calc(100vh - var(--hh) - var(--tb));overflow-y:auto;padding:12px 12px 60px;border-right:1px solid var(--ln);background:var(--sf)}
body.side-on #side{display:block}
@media (max-width:899px){body.side-on #side,#sidebtn{display:none}}
#scr{flex:1;min-width:0;padding:16px 12px 0}
#stack{display:flex;flex-direction:column;align-items:center;gap:18px;padding-bottom:200px}
.ps{position:relative;width:100%;max-width:900px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.25);flex:0 0 auto}
.ps .pimg{width:100%;height:100%;display:block}
.ps.act .pimg{display:none}
.ps:not(.act){cursor:pointer}
#stack .ps #pg{width:100%!important;max-width:none!important;margin:0;box-shadow:none}
.th2{display:block;width:100%;padding:6px;margin:0 0 10px;border-radius:8px;background:transparent;border:2px solid transparent;text-align:center;cursor:pointer}
.th2:hover{background:var(--hl)}
.th2 img{width:100%;display:block;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}
.th2 span{display:block;font-size:12px;color:var(--mu);margin-top:4px}
.th2.cur{border-color:var(--ac)}
.th2.dropb{box-shadow:0 -3px 0 var(--ac)}.th2.dropa{box-shadow:0 3px 0 var(--ac)}
#drophint{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(31,94,255,.12);border:3px dashed var(--ac);font-size:22px;font-weight:600;color:var(--ac);pointer-events:none}
#drophint.on{display:flex}
#restore{max-width:420px;margin:18px auto 0;background:var(--sf);border:1px solid var(--ln);border-radius:14px;padding:14px;text-align:left;box-shadow:0 6px 20px rgba(0,0,0,.12)}
#restore p{margin:0 0 10px;font-size:14px;color:var(--tx)}
.modes [data-m=select],.modes [data-m=redact]{display:none}
.modes button.on2{background:var(--ac);border-color:var(--ac);color:#fff}
.mqbox{border-color:var(--ac)!important;background:rgba(31,94,255,.1)!important}
#rdp{z-index:12}
@media (max-width:699px){#tbar{position:static}}
'''+h[k:];open(D+"head.html","w").write(h);print("head.html patched")
