// End-to-end test of the PaperMend Android app on an emulator, driven with Playwright's Android support.
// Writes test-out/results.json, test-out/summary.md and screenshots. Each step is independent.
import { _android as android } from "playwright";
import fs from "fs";

const out = process.argv[2] || "test-out";
const results = [];
const URI = (f) => `content://com.papermend.app.fileprovider/my_cache_images/testfiles/${f}`;
const [device] = await android.devices();
if (!device) { fs.writeFileSync(`${out}/summary.md`, "No Android device found\n"); process.exit(1); }
device.setDefaultTimeout(60000);
const sh = async (c) => (await device.shell(c)).toString();
let n = 0, page = null;
const shot = async (name) => { try { await device.screenshot({ path: `${out}/shots/${String(++n).padStart(2, "0")}-${name.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 40)}.png` }); } catch {} };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function step(name, fn) {
  const t = Date.now();
  try { const note = await fn(); results.push({ name, ok: true, ms: Date.now() - t, note }); }
  catch (e) { results.push({ name, ok: false, ms: Date.now() - t, err: String((e && e.stack) || e).slice(0, 1200) }); }
  await shot(name);
}
async function attach() {
  const wv = await device.webView({ pkg: "com.papermend.app" }, { timeout: 90000 });
  page = await wv.page();
  page.on("console", (m) => m.type() === "error" && results.push({ name: "console error", ok: null, note: m.text().slice(0, 300) }));
  page.on("pageerror", (e) => results.push({ name: "page error", ok: false, err: String(e).slice(0, 500) }));
  return page;
}
const st = () => page.evaluate(() => (document.querySelector("#st") || {}).textContent || "");
async function tapPdf(x, y) {
  // tap a point given in PDF points on a 612 x 792 page, scrolling it into view first (never onto the bars)
  for (let i = 0; i < 4; i++) {
    const b = await page.locator("#pg").boundingBox(), vp = await page.evaluate(() => [innerWidth, innerHeight]);
    const px = b.x + (x / 612) * b.width, py = b.y + (y / 792) * b.height;
    const navTop = await page.evaluate(() => { const n = document.querySelector("#mnav"); return n && n.getClientRects().length ? n.getBoundingClientRect().top : innerHeight; });
    if (px > 4 && px < vp[0] - 4 && py > 140 && py < navTop - 30) return page.mouse.click(px, py);
    await page.evaluate(([dx, dy]) => { scrollBy(0, dy); const s = document.querySelector("#scr"); s && (s.scrollLeft += dx); }, [px - vp[0] / 2, py - vp[1] / 2]);
    await sleep(500);
  }
  throw new Error(`couldn't bring (${x}, ${y}) into view`);
}

async function uiTap(selectors, what) {
  for (const s of selectors) { try { await device.tap(s, { timeout: 8000 }); return JSON.stringify(s); } catch {} }
  throw new Error("couldn't find " + what + " on screen");
}

await step("app info", async () => ({
  android: (await sh("getprop ro.build.version.release")).trim(),
  model: device.model(),
}));

await step("home screen on first start", async () => {
  await sh("am start -W -n com.papermend.app/.MainActivity");
  await attach();
  await page.waitForFunction(() => document.querySelector("#mhome") && document.querySelector("#mhome").getClientRects().length > 0, null, { timeout: 90000 });
  return { phoneLayout: await page.evaluate(() => document.documentElement.classList.contains("m")) };
});

await step("first-start tour shows and can be skipped", async () => {
  await page.waitForSelector("#tour", { timeout: 10000 });
  await shot("tour");
  const title = await page.evaluate(() => document.querySelector("#tour h2").textContent);
  await page.click("#tour [data-a=skip]"); await sleep(500);
  if (await page.evaluate(() => !!document.querySelector("#tour"))) throw new Error("tour still open");
  return { title };
});

await step("open a PDF with 'Open with'", async () => {
  const t = Date.now();
  await sh(`am start -a android.intent.action.VIEW -d ${URI("test-suite.pdf")} -t application/pdf -n com.papermend.app/.MainActivity`);
  await page.waitForFunction(() => window.__ed && window.__ed.count && window.__ed.count() > 0, null, { timeout: 120000 });
  return { pages: await page.evaluate(() => __ed.count()), seconds: (Date.now() - t) / 1000, status: await st() };
});

await step("bottom bar and More sheet", async () => {
  await page.click("#mnav [data-n=markup]"); await sleep(600); await shot("mark up tools");
  await page.click("#mnav [data-n=more]"); await sleep(600); await shot("more sheet");
  await page.click(".mscrim", { position: { x: 20, y: 20 } }); await page.click("#mnav [data-n=edit]");
  return { mode: await page.evaluate(() => document.querySelector("#pg").className.split(" ")[0]) };
});

await step("built-in fonts loaded", async () => {
  await page.waitForFunction(() => window.__fontsReady === true, null, { timeout: 30000 });
  const k = await page.evaluate(() => __fonts.list().length);
  if (k < 28) throw new Error("only " + k + " fonts");
  return { fonts: k };
});

await step("edit a line of text", async () => {
  await page.evaluate(() => document.querySelector("[data-m=edit]").click());
  await tapPdf(70, 190);
  await page.waitForFunction(() => !document.querySelector("#inl").hidden, null, { timeout: 10000 });
  await page.keyboard.press("End");
  await page.keyboard.type(" edited on Android");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => /Edited|updated|Save when done/.test(document.querySelector("#st").textContent), null, { timeout: 15000 });
  return { status: await st() };
});

await step("type other alphabets (Greek, Cyrillic, Chinese)", async () => {
  await page.evaluate(() => document.querySelector("[data-m=edit]").click());
  await tapPdf(120, 690);
  await page.waitForFunction(() => !document.querySelector("#inl").hidden, null, { timeout: 10000 });
  await page.keyboard.insertText("Γειά Привет 你好");
  await page.keyboard.press("Control+Enter");
  await sleep(2000);
  return { status: await st() };
});

await step("save with Android's 'Save as' screen", async () => {
  await sh("rm -f /sdcard/Download/android-test.pdf");
  await page.evaluate(() => document.querySelector("#save").click());
  await page.fill("#sfn", "android-test.pdf");
  await page.evaluate(() => document.querySelector("#svg").click());
  await sleep(4000);
  await shot("save-as screen");
  const how = await uiTap([{ text: /^save$/i, clickable: true }, { text: /^save$/i }, { res: /.*:id\/(button1|action_menu_save|container_save)/ }], "the Save button");
  await page.waitForFunction(() => /Saved|cancelled|failed/i.test(document.querySelector("#st").textContent), null, { timeout: 30000 });
  const status = await st();
  const ls = await sh("ls -l /sdcard/Download/ 2>&1");
  if (!/Saved/.test(status)) throw new Error("status: " + status);
  return { tapped: how, status, downloads: ls.split("\n").filter((l) => /android-test/.test(l)).join(" ") };
});

await step("share from the save panel", async () => {
  await page.evaluate(() => document.querySelector("#save").click());
  await page.evaluate(() => document.querySelector("#svshare").click());
  await sleep(5000);
  const focus = await sh("dumpsys window | grep -E 'mCurrentFocus|mFocusedApp' | head -2");
  await shot("share sheet");
  await device.input.press("Back");
  await sleep(1500);
  if (!/chooser|ResolverActivity|intentresolver|Chooser/i.test(focus)) throw new Error("share sheet not seen: " + focus);
  return { focus: focus.trim() };
});

await step("back button closes the help screen", async () => {
  await page.evaluate(() => document.querySelector("#help").click());
  await sleep(500);
  const before = await page.evaluate(() => !document.querySelector("#hp").hidden);
  await device.input.press("Back");
  await sleep(800);
  const after = await page.evaluate(() => !document.querySelector("#hp").hidden);
  if (!before || after) throw new Error(`help open before: ${before}, after back: ${after}`);
  return "closed";
});

await step("open-source licences in Help; back closes them", async () => {
  await page.evaluate(() => document.querySelector("#help").click()); await sleep(400);
  await page.evaluate(() => document.querySelector("#liclink").click()); await sleep(500); await shot("licences");
  const t = await page.evaluate(() => (document.querySelector("#licp pre") || {}).textContent || "");
  if (!/GNU AFFERO/.test(t) || !/Apache License/.test(t)) throw new Error("licences text missing");
  await device.input.press("Back"); await sleep(700);
  const lic = await page.evaluate(() => !!document.querySelector("#licp")), help = await page.evaluate(() => !document.querySelector("#hp").hidden);
  if (lic || !help) throw new Error(`after back: licences open ${lic}, help open ${help}`);
  await device.input.press("Back"); await sleep(600);
  return { chars: t.length, whatsNewOnFirstStart: await page.evaluate(() => !!document.querySelector("#wnew")) };
});

await step("add a comment from the More sheet", async () => {
  await page.click("#mnav [data-n=more]"); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll("#mmore button")].find((b) => /Add a comment/.test(b.textContent)).click()); await sleep(600);
  const n = await page.evaluate(() => __ed.marks().length);
  await tapPdf(300, 400); await sleep(700);
  await page.fill(".pop3 textarea", "Comment from the device test"); await page.click(".pop3 [data-ok]"); await sleep(800); await shot("comment");
  const n2 = await page.evaluate(() => __ed.marks().length);
  if (n2 !== n + 1) throw new Error(`marks ${n} -> ${n2}`);
  await page.click("#mnav [data-n=edit]");
  return { status: await st() };
});

await step("open a second PDF with 'Share'", async () => {
  await sh(`am start -a android.intent.action.SEND -t application/pdf --eu android.intent.extra.STREAM ${URI("form-test.pdf")} -n com.papermend.app/.MainActivity`);
  await page.waitForFunction(() => /form-test/.test(window.__ed.fileName()), null, { timeout: 60000 });
  return { file: await page.evaluate(() => __ed.fileName()), pages: await page.evaluate(() => __ed.count()) };
});

await step("fill a form field", async () => {
  await page.evaluate(() => document.querySelector("[data-m=forms]").click());
  await sleep(500);
  const n = await page.locator(".fb").count();
  if (!n) throw new Error("no form fields shown");
  return { fields: n };
});

await step("OCR a scanned page in German", async () => {
  await sh(`am start -a android.intent.action.VIEW -d ${URI("scan-multilang.pdf")} -t application/pdf -n com.papermend.app/.MainActivity`);
  await page.waitForFunction(() => /scan-multilang/.test(window.__ed.fileName()), null, { timeout: 60000 });
  await page.evaluate(() => document.querySelector("#pg-ocr").click());
  await page.selectOption("#oclang", "deu");
  await page.evaluate(() => document.querySelector("#oco").click());
  await page.waitForFunction(() => /Read \d+ words|No text was found|failed|isn't available/i.test(document.querySelector("#st").textContent + document.querySelector("#ocs").textContent), null, { timeout: 300000 });
  const s = (await st()) + " | " + (await page.evaluate(() => document.querySelector("#ocs").textContent));
  if (!/Read \d+ words/.test(s)) throw new Error(s);
  await page.evaluate(() => document.querySelector("#occ").click());
  await page.evaluate(() => document.querySelector("[data-m=find]").click());
  await page.fill("#fq", "Größe");
  await page.evaluate(() => document.querySelector("#ffind").click());
  await sleep(800);
  return { status: s, find: await page.textContent("#fc") };
});

await step("share a photo into the app: it becomes a PDF", async () => {
  await page.evaluate(() => window.__mBack && window.__mBack());
  await sh(`am start -a android.intent.action.SEND -t image/jpeg --eu android.intent.extra.STREAM ${URI("photo.jpg")} -n com.papermend.app/.MainActivity`);
  await page.waitForSelector("#imgopt [data-ok]", { timeout: 60000 }); await shot("picture options");
  await page.click("#imgopt [data-ok]");
  await page.waitForFunction(() => /^photo/.test(window.__ed.fileName()) && window.__ed.count() === 1, null, { timeout: 60000 });
  const b = await page.evaluate(() => __ed.bounds(0));
  return { file: await page.evaluate(() => __ed.fileName()), page: b.map(Math.round) };
});

await step("camera scanner", async () => {
  await page.evaluate(() => __scan.open());
  await page.waitForFunction(() => { const v = document.querySelector("#scan video"), f = document.querySelector("#scan .fail"); return (v && v.videoWidth > 0) || (f && !f.hidden); }, null, { timeout: 30000 });
  await sleep(2500); await shot("scanner camera");
  const cam = await page.evaluate(() => { const v = document.querySelector("#scan video"); return v.videoWidth ? v.videoWidth + "x" + v.videoHeight : "no camera: " + document.querySelector("#scan .why").textContent; });
  if (!/^\d/.test(cam)) { await page.evaluate(() => __scan.close()); return { camera: cam, note: "this emulator has no camera; the fallback screen showed" }; }
  await page.click("#scan [data-a=shoot]");
  await page.waitForFunction(() => __scan.stage() === "crop", null, { timeout: 30000 }); await shot("scanner corners");
  await page.click("#scan [data-a=cropOk]");
  await page.waitForFunction(() => __scan.stage() === "fx" && document.querySelector("#scan .busy").hidden, null, { timeout: 60000 }); await shot("scanner look");
  await page.click("#scan [data-a=keep]"); await sleep(500);
  await page.click("#scan [data-a=save]");
  await page.waitForFunction(() => /^Scan /.test(window.__ed.fileName()), null, { timeout: 60000 });
  return { camera: cam, file: await page.evaluate(() => __ed.fileName()), pages: await page.evaluate(() => __ed.count()) };
});

await step("save a page as a picture in the gallery", async () => {
  await page.evaluate(() => __exportImages());
  await page.waitForSelector("#expimg [data-ok]"); await shot("pictures dialog");
  await page.click("#expimg [data-ok]");
  await page.waitForFunction(() => /^Saved \d+ picture|Saved .*\.(jpg|zip)|failed|Couldn't/.test(document.querySelector("#st").textContent), null, { timeout: 60000 });
  const s = await st();
  const q = await sh("content query --uri content://media/external/images/media --projection _display_name:relative_path");
  if (!/^Saved \d+ picture/.test(s) || !/page1\.jpg/.test(q)) throw new Error(s + " | " + q.slice(-300));
  return { status: s, gallery: (q.match(/_display_name=[^,]*page1\.jpg, relative_path=[^\n]*/) || [""])[0] };
});

await step("night mode from the menu", async () => {
  await page.click("#mmenub"); await sleep(400);
  await page.click("#mmenu button:has-text('Night mode')"); await sleep(800); await shot("night mode");
  const on = await page.evaluate(() => document.documentElement.classList.contains("night"));
  await page.evaluate(() => __night(false));
  if (!on) throw new Error("night mode didn't turn on");
  return { on };
});

await step("print opens Android's print screen", async () => {
  await page.evaluate(() => document.querySelector("#pg-print").click());
  await sleep(6000);
  const focus = await sh("dumpsys window | grep -E 'mCurrentFocus' | head -1");
  await shot("print screen");
  await device.input.press("Back");
  await sleep(1500);
  if (!/print/i.test(focus)) throw new Error("print screen not seen: " + focus);
  return { focus: focus.trim() };
});

await step("feedback: app version and phone are known", async () => {
  const info = await page.evaluate(async () => window.__native.PM.info());
  if (!/^1\.3\./.test(info.version)) throw new Error("unexpected version " + JSON.stringify(info));
  const mail = await page.evaluate(async () => { try { await window.__native.PM.email({ to: "padmaforge@gmail.com", subject: "test", body: "test" }); return "email app opened"; } catch (e) { return String(e.message || e); } });
  await sleep(1500); await shot("feedback email");
  if (mail === "email app opened") { await device.input.press("Back"); await sleep(1000); }
  return { info, mail };
});

await step("back to home: tool sheet closes, file is in Recent", async () => {
  await page.evaluate(() => __ed.setTool("rect")); await sleep(500);
  await page.click("#mback"); await sleep(1500);
  const r = await page.evaluate(() => ({
    sheet: !!document.querySelector("#dp") && getComputedStyle(document.querySelector("#dp")).display !== "none" && !document.querySelector("#dp").hidden,
    recent: document.querySelectorAll("#mhome .ri").length,
    cont: !!document.querySelector("#mcont #mcx"),
    logo: !!document.querySelector("#mbar .logo img"),
  }));
  if (r.sheet) throw new Error("tool sheet still shown on home");
  if (!r.recent) throw new Error("Recent is empty");
  r.links = await page.evaluate(() => { document.querySelector("#help").click(); const h = document.querySelector("#hp"); const out = [...h.querySelectorAll(".hpx2 button")].map((b) => b.textContent); document.querySelector("#hpx").click(); return out; });
  if (!r.links.includes("Rate PaperMend")) throw new Error("no Rate button in Help: " + r.links);
  return r;
});

await step("back button on the main screen: press again to exit", async () => {
  await device.input.press("Back");
  await sleep(700);
  const warn = await page.evaluate(() => (document.querySelector("#msnack") || {}).textContent || "");
  if (!/again to exit/i.test(warn)) throw new Error("no 'press again' message: " + warn);
  await device.input.press("Back");
  await sleep(2000);
  const focus = await sh("dumpsys window | grep -E 'mCurrentFocus' | head -1");
  if (/papermend/i.test(focus)) throw new Error("still in the app: " + focus);
  return { focus: focus.trim() };
});

const crashes = (await sh("logcat -d -b crash")).trim();
results.push({ name: "no app crashes in the phone's crash log", ok: !/com\.papermend\.app/.test(crashes), note: crashes.slice(0, 800) });

fs.writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 2));
const passed = results.filter((r) => r.ok === true).length, failed = results.filter((r) => r.ok === false).length;
fs.writeFileSync(`${out}/summary.md`, `# PaperMend device test\n\n${passed} passed, ${failed} failed\n\n` + results.map((r) => `- ${r.ok === true ? "PASS" : r.ok === false ? "FAIL" : "NOTE"} ${r.name}${r.ms ? ` (${(r.ms / 1000).toFixed(1)} s)` : ""}${r.note ? ": " + (typeof r.note === "string" ? r.note : JSON.stringify(r.note)) : ""}${r.err ? "\n  " + r.err.split("\n")[0] : ""}`).join("\n") + "\n");
await device.close();
console.log(fs.readFileSync(`${out}/summary.md`, "utf8"));
