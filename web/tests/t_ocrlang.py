exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("\nasync def main():")[0])
import subprocess
URL="http://127.0.0.1:8765/cur.html"
def txt(f): return subprocess.run(["node","-e","import('mupdf').then(m=>{const fs=require('fs');const d=m.Document.openDocument(fs.readFileSync(process.argv[1]),'application/pdf');console.log(d.loadPage(0).toStructuredText().asText())})",f],capture_output=True,text=True,cwd=W2).stdout
async def run(p,langs):
    br=await p.chromium.launch();pg=await br.new_page(viewport={"width":1000,"height":1000});pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]))
    await pg.add_init_script(STUB);await pg.goto(URL);await pg.wait_for_timeout(4500);await pg.set_input_files("#file",O+"scan-multilang.pdf");await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(1000)
    await pg.evaluate("document.querySelector('#pg-ocr').click()");await pg.select_option("#oclang",langs);await pg.click("#oco")
    await pg.wait_for_function("/Read \\d|No text|failed/i.test(document.querySelector('#st').textContent)",timeout=240000);print('  ',langs,await pg.inner_text('#st'))
    await pg.evaluate("document.querySelector('#occ').click()");f=await save(pg,"ocr_"+langs);t=txt(f);await br.close();return t
async def main():
    async with async_playwright() as p:
        t=await run(p,"deu");print(t);print("1 German umlauts:",OK("Größe" in t and "Übersicht" in t))
        t=await run(p,"rus");print(t);print("2 Russian:",OK("Привет" in t))
        t=await run(p,"chi_sim");print(t);print("3 Chinese:",OK("中文" in t))
asyncio.run(main())
