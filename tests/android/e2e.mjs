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
  // tap a point given in PDF points on a 612 x 792 page, scrolling it into view first
  for (let i = 0; i < 3; i++) {
    const b = await page.locator("#pg").boundingBox(), vp = await page.evaluate(() => [innerWidth, innerHeight]);
    const px = b.x + (x / 612) * b.width, py = b.y + (y / 792) * b.height;
    const navTop = await page.evaluate(() => { const n = document.querySelector("#mnav"); const r = n && n.getClientRects().length ? n.getBoundingClientRect().top : innerHeight; return Math.min(r, innerHeight); });
    if (px > 4 && px < vp[0] - 4 && py > 140 && py < navTop - 30) return page.mouse.click(px, py);
    await page.evaluate(([dx, dy]) => { const s = document.querySelector("#scr") || document.scrollingElement; s.scrollBy(dx, dy); }, [px - vp[0] / 2, py - vp[1] / 2]);
    await sleep(400);
  }
  const b = await page.locator("#pg").boundingBox();
  await page.mouse.click(b.x + (x / 612) * b.width, b.y + (y / 792) * b.height);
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

await step("open a PDF with 'Open with'", async () => {
  const t = Date.now();
  await sh(`am start -a android.intent.action.VIEW -d ${URI("test-suite.pdf")} -t application/pdf -n com.papermend.app/.MainActivity`);
  await page.waitForFunction(() => window.__ed && window.__ed.count && window.__ed.count() > 0, null, { timeout: 120000 });
  return { pages: await page.evaluate(() => __ed.count()), seconds: (Date.now() - t) / 1000, status: await st() };
});

await step("bottom bar and More sheet", async () => {
  await page.click("#mnav [data-n=markup]"); await sleep(600); await shot("mark up tools");
  await page.click("#mnav [data-n=more]"); await sleep(600); await shot("more sheet");
  await page.click(".mscrim"); await page.click("#mnav [data-n=edit]");
  return { mode: await page.evaluate(() => document.querySelector("#pg").className.split(" ")[0]) };
});

await step("built-in fonts loaded", async () => {
  await page.waitForFunction(() => window.__fontsReady === true, null, { timeout: 30000 });
  const k = await page.evaluate(() => __fonts.list().length);
  if (k < 40) throw new Error("only " + k + " fonts");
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
  await page.waitForFunction(() => /Read \d+ words|No text|failed|isn't available/i.test(document.querySelector("#st").textContent + document.querySelector("#ocs").textContent), null, { timeout: 300000 });
  const s = (await st()) + " | " + (await page.evaluate(() => document.querySelector("#ocs").textContent));
  if (!/Read \d+ words/.test(s)) throw new Error(s);
  await page.evaluate(() => document.querySelector("#occ").click());
  await page.evaluate(() => document.querySelector("[data-m=find]").click());
  await page.fill("#fq", "Größe");
  await page.evaluate(() => document.querySelector("#ffind").click());
  await sleep(800);
  return { status: s, find: await page.textContent("#fc") };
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

await step("back button on the main screen leaves the app", async () => {
  await device.input.press("Back");
  await sleep(1500);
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
