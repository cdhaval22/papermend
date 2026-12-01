# v19: hooks for continuous scroll, sidebar, zoom, autosave, merged select (app.js); UI layer (extras.js); styles (head.html)
D="/mnt/user-data/outputs/source/"
a=open(D+"app.js").read()
def R(old,new,cnt=1):
    global a
    assert old in a,("MISSING",old[:110])
    a=a.replace(old,new,cnt)
if "window.__ed =" not in a:
    n=a.count("Le.push(kt())"); a=a.replace("Le.push(kt())","(window.__docVer = (window.__docVer || 0) + 1, Le.push(kt()))"); print("docVer bumps:",n)
    R('function Bo(o, n) {\n  let r = ge.openDocument(o, "application/pdf");','function Bo(o, n) {\n  window.__docVer = (window.__docVer || 0) + 1;\n  let r = ge.openDocument(o, "application/pdf");')
    R('    (h("#redo").disabled = !Ot.length),\n    q(Pi()));\n}','    (h("#redo").disabled = !Ot.length),\n    q(Pi()),\n    window.__onShow && window.__onShow());\n}')
    R('  o = Math.max(1, Math.min(5, o));\n  let n = h("#scr"),','  o = Math.max(0.25, Math.min(5, o));\n  let n = h("#scr"),')
    R('if ((pe !== "add" && pe !== "edit") || !j || window.__inlBusy ||','if ((pe !== "add" && pe !== "edit") || !j || window.__inlBusy || Date.now() - (window.__movedAt || 0) < 500 ||')
    R('''          (n.onclick = () => {
            if (Date.now() - (window.__movedAt || 0) < 500) return;''','''          (n.onclick = (ev) => {
            if (Date.now() - (window.__movedAt || 0) < 500) return;
            if (ev && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) return window.__ed.selectToggle("t" + Ce.indexOf(o));''')
    R('''          (e.onclick = () => {
            Date.now() - (window.__movedAt || 0) < 500 ||''','''          (e.onclick = (ev) => {
            if (ev && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) return window.__ed.selectToggle("i" + k);
            Date.now() - (window.__movedAt || 0) < 500 ||''')
    R('  if (eDr || !ev.isPrimary || ev.button > 0 || window.__inlBusy) return;','  if (eDr || !ev.isPrimary || ev.button > 0 || ev.shiftKey || ev.ctrlKey || ev.metaKey || window.__inlBusy) return;')
    a+='''
// ---- small API used by the layout layer (extras.js): pages, zoom, autosave, multi-select
window.__ed = {
  goto(i) {
    j && i >= 0 && i < j.countPages() && i !== ue && ((ue = i), Ke());
  },
  page: () => ue,
  count: () => (j ? j.countPages() : 0),
  bounds: (i) => j.loadPage(i).getBounds(),
  geom: () => ({ b: ne, W: Me, H: Ze }),
  render(i, w) {
    const p = j.loadPage(i), b = p.getBounds(), s = Math.max(0.05, w / (b[2] - b[0]));
    return URL.createObjectURL(new Blob([p.toPixmap(dt.scale(s, s), Q.DeviceRGB, !1, !0).asPNG()], { type: "image/png" }));
  },
  zoom: (z) => (z == null ? Fn : Si(z)),
  snap: () => kt(),
  enc: () => Lo,
  movePage(from, to) {
    const n = j.countPages();
    if (from === to || from < 0 || to < 0 || from >= n || to >= n) return;
    const a = [...Array(n).keys()], [x] = a.splice(from, 1);
    a.splice(to, 0, x);
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []), j.rearrangePages(a), (ue = a.indexOf(ue)), Ke(), q("Page moved. Save when done."));
    } catch (e) {
      (Le.pop(), q("Couldn't move the page: " + e.message));
    }
  },
  selectRect(r, add) {
    const hit = (b) => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1];
    (pe !== "select" && h("[data-m=select]").click(), add || (Be = new Set()));
    (Ce.forEach((l, i) => hit(Gn(l)) && Be.add("t" + i)), Rt.forEach((o, i) => hit(o.r) && Be.add("i" + i)), qe());
    q(Be.size ? Be.size + " selected. Drag one to move them all, or use the buttons below." : "Nothing there to select");
  },
  selectToggle(k) {
    (pe !== "select" && h("[data-m=select]").click(), Be.has(k) ? Be.delete(k) : Be.add(k), qe(), q(Be.size + " selected"));
  },
};
'''
    open(D+"app.js","w").write(a);print("app.js patched")
