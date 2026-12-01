exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
import zipfile,io,json,subprocess
W2="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/w/";O="/mnt/user-data/outputs/";U="/mnt/user-data/uploads/"
def npages(b):
    open(W2+"_t.pdf","wb").write(b);return int(subprocess.run(["node","-e","import('mupdf').then(m=>{const fs=require('fs');console.log(m.Document.openDocument(fs.readFileSync(process.argv[1]),'application/pdf').countPages())})",W2+"_t.pdf"],capture_output=True,text=True,cwd=W2).stdout or -1)
async def main():
    async with async_playwright() as p:
        # 1 open three PDFs at once -> combined
        br,pg=await fresh(p,[O+"test-suite.pdf",O+"form-test.pdf",U+"OCAI_Result.pdf"])
        n=await pg.evaluate("__ed.count()");print("1 open 3 PDFs at once:",await pg.inner_text("#st"),"| pages",n)
        # 2 split every 2 pages
        await pg.click("#pages") if await pg.locator("#pages").count() else await pg.evaluate("document.querySelector('[id=pages],#pgb,#pgsb')&&0")
        await pg.evaluate("document.querySelector('#pg-split').click()");await pg.wait_for_timeout(300)
        print("   dialog:",await pg.inner_text("#spinfo"))
        await pg.click("#spl [data-ok]");await pg.wait_for_function("window.__saved",timeout=60000)
        s=await pg.evaluate("window.__saved");z=zipfile.ZipFile(io.BytesIO(bytes(s["data"])));names=z.namelist();print("2 zip:",s["filename"],names)
        print("   pages per part:",[npages(z.read(x)) for x in names],"PASS" if sum(npages(z.read(x)) for x in names)==n else "FAIL")
        # 3 ranges
        await pg.evaluate("window.__saved=null;document.querySelector('#pg-split').click()");await pg.wait_for_timeout(200)
        await pg.fill("#spr","1-3, 5, 6-");await pg.wait_for_timeout(100);print("3 ranges:",await pg.inner_text("#spinfo"))
        await pg.fill("#spr","1-99");await pg.wait_for_timeout(100);print("   bad range:",await pg.inner_text("#spinfo"),await pg.evaluate("document.querySelector('#spl [data-ok]').disabled"))
        await pg.fill("#spr","2-3,1");await pg.click("#spl [data-ok]");await pg.wait_for_function("window.__saved",timeout=60000)
        z=zipfile.ZipFile(io.BytesIO(bytes((await pg.evaluate("window.__saved"))["data"])));print("   files:",[(x,npages(z.read(x))) for x in z.namelist()])
        # 4 insert two PDFs at once
        await pg.set_input_files("#pgf",[O+"redact-test.pdf",O+"font-test.pdf"]);await pg.wait_for_timeout(1500);print("4 insert two:",await pg.inner_text("#st"),await pg.evaluate("__ed.count()"),"(was",n,")")
        await br.close()
asyncio.run(main())
