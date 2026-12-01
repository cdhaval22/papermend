exec(open('/mnt/user-data/outputs/source/tests/t_p3.py').read().split("\nasync def main():")[0])
def meta(f):
    js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');const p=d.loadPage(0);const fl=(a,l)=>(a||[]).flatMap(o=>[[l,o.title,o.page],...fl(o.down,l+1)]);console.log(JSON.stringify({mb:p.getObject().get('MediaBox').toString(),sub:d.getMetaData('info:Subject'),kw:d.getMetaData('info:Keywords'),ol:fl(d.loadOutline(),0),pages:d.countPages()}))"
    open(W2+"meta.mjs","w").write(js);return json.loads(subprocess.run(["node",W2+"meta.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,F,h=1500)
        # stamps
        await tool(pg,"stamp");print("stamp bar shown:",await pg.evaluate("!document.querySelector('#stbar').hidden"))
        await click_pdf(pg,450,620);await pg.wait_for_timeout(800)
        await pg.select_option("#stn","__custom");await pg.fill("#stc","CHECKED BY JD");await pg.select_option("#stcol","blue");await click_pdf(pg,450,680);await pg.wait_for_timeout(800)
        print("1 stamps:",[m['t'] for m in await pg.evaluate("__ed.marks()")])
        # bookmarks
        await pg.evaluate("document.querySelector('#pg-bm').click()");await pg.wait_for_timeout(300)
        for i,(t) in enumerate(["Text page","Tables","Layout"]):
            await pg.evaluate("i=>window.__goPage(i)",i);await pg.wait_for_timeout(500);await pg.click("#bms .addb");await pg.wait_for_timeout(200);await pg.fill(".pop3 textarea",t);await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(500)
        await pg.locator("#bms .bmi").nth(1).locator("[data-a=in]").click();await pg.wait_for_timeout(400)
        await pg.locator("#bms .bmi").nth(2).locator("[data-a=up]").click();await pg.wait_for_timeout(400)
        print("2 bookmarks:",await pg.evaluate("__ed.outline()"))
        await pg.evaluate("window.__goPage(0)");await pg.wait_for_timeout(500)
        # page size: page 1 Letter -> A4 fit
        await pg.evaluate("document.querySelector('#pg-size').click()");await pg.wait_for_timeout(200);await pg.click(".modal3 [data-ok]");await pg.wait_for_timeout(1500);print("3 page size:",await st(pg))
        # metadata + save
        await pg.evaluate("document.querySelector('#save').click()");await pg.fill("#sfn","v23b");await pg.fill("#ssub","Test subject");await pg.fill("#skw","alpha, beta");await pg.evaluate("document.querySelector('#svg').click()");await pg.wait_for_timeout(2200)
        s=await pg.evaluate("window.__saved");f=W2+"../v23b.pdf";open(f,"wb").write(bytes(s["data"]));M=meta(f);print("   saved:",M)
        I=insp(f)["pages"][0];print("   stamps saved:",[a for a in I["annots"] if a[0]=="Stamp"])
        print("4 A4 + metadata:",OK("595" in M["mb"] and "841" in M["mb"] and M["sub"]=="Test subject" and M["kw"]=="alpha, beta"))
        # print area
        await pg.evaluate("window.print=()=>{window.__printed=document.querySelectorAll('#printarea img').length}");await pg.evaluate("document.querySelector('#pg-print').click()");await pg.wait_for_timeout(2000)
        print("5 print pages prepared:",await pg.evaluate("window.__printed"))
        await br.close()
        # forms: detect, options, list
        br,pg=await fresh(p,O+"blank-form.pdf",h=1500);await mode(pg,"forms")
        await pg.click("#fdet");await pg.wait_for_timeout(1500);print("6 detect:",await st(pg))
        fl=await pg.evaluate("__ed.fields()");print("   fields:",[(x['t'],x['name'],[round(v) for v in x['r']]) for x in fl])
        await pg.click("#fp [data-f=props]");await pg.locator(".fb").nth(2).click();await pg.wait_for_timeout(300)
        await pg.fill(".pop3 [data-k=name]","full_name");await pg.check(".pop3 [data-k=req]");await pg.fill(".pop3 [data-k=fs]","11");await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(1200)
        print("7 field options:",[(x["name"],x["req"],x["fs"]) for x in await pg.evaluate("__ed.fields()")][2])
        pg.on("dialog",lambda d: asyncio.ensure_future(d.accept("Red,Green,Blue")))
        await pg.click("#fp [data-f=addlist]");await drag(pg,(420,560),(520,620));await pg.wait_for_timeout(800)
        print("8 list box:",[x['t'] for x in await pg.evaluate("__ed.fields()")][-1])
        await br.close()
asyncio.run(main())
