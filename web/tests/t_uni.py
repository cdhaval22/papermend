exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("\nasync def main():")[0])
import subprocess,os
F=O+"unicode-test.pdf"
def txt(f): return subprocess.run(["node","-e","import('mupdf').then(m=>{const fs=require('fs');const d=m.Document.openDocument(fs.readFileSync(process.argv[1]),'application/pdf');console.log(d.loadPage(0).toStructuredText().asText())})",f],capture_output=True,text=True,cwd=W2).stdout
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,F);await mode(pg,"edit")
        # 1 extend the Russian line (original Times subset lacks new letters -> fallback chain)
        await click_pdf(pg,60,88);await pg.wait_for_timeout(500);await pg.keyboard.press("End");await pg.keyboard.type(" и ещё ЖЩЮ");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1200)
        # 2 English line: add Greek, Polish, symbols, Chinese, Korean
        await click_pdf(pg,60,128);await pg.wait_for_timeout(500);await pg.keyboard.press("End");await pg.keyboard.type(" — Γειά σου, Łódź ≥ 5 €, 你好世界, 안녕");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1500)
        # 3 new text, Japanese only
        await click_pdf(pg,60,300);await pg.wait_for_timeout(400);await pg.keyboard.type("こんにちは、テスト");await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(1500)
        print("status:",await st(pg))
        f=await save(pg,"uni");t=txt(f);print(t);print(runs(f))
        ok=all(w in t for w in ["и ещё ЖЩЮ","Γειά σου","Łódź ≥ 5 €","你好世界","안녕","こんにちは、テスト"])
        print("1-3 all scripts saved as real text:",OK(ok),"| file size KB:",os.path.getsize(f)//1024)
        await pg.screenshot(path=W2+"../uni_shot.png",clip={"x":0,"y":180,"width":1000,"height":450})
        await br.close()
asyncio.run(main())
