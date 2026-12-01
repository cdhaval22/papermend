exec(open('/mnt/user-data/outputs/source/tests/t_p3.py').read().split("\nasync def main():")[0])
def imgs(f):
    js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');const o=[];d.loadPage(0).run(new m.Device({fillImage(i,c,a){o.push({m:c.map(v=>Math.round(v)),w:i.getWidth(),h:i.getHeight(),a:+a.toFixed(2)})}}),m.Matrix.identity);console.log(JSON.stringify(o))"
    open(W2+"im2.mjs","w").write(js);return json.loads(subprocess.run(["node",W2+"im2.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def pick(pg):
    await mode(pg,"img");await pg.locator(".ib").first.click();await pg.wait_for_timeout(300)
async def main():
    print("orig:",imgs(F))
    async with async_playwright() as p:
        br,pg=await fresh(p,F,h=1500)
        await pick(pg);await pg.click("#ip1 [data-r='90']");await pg.wait_for_timeout(1200);print("1 rotate:",await st(pg),"| still selected:",await pg.locator(".im").count())
        await pg.click("#ip1 [data-f='h']");await pg.wait_for_timeout(1200)
        await pg.evaluate("(()=>{const r=document.querySelector('#iopa');r.value=50;r.dispatchEvent(new Event('change'))})()");await pg.wait_for_timeout(1200);print("3 fade:",await st(pg))
        f=await save(pg,"img2");print("   after rotate+flip+fade:",imgs(f))
        # crop: left half of the selected picture
        b=await pg.locator(".im").bounding_box();await pg.click("#icrop");await pg.wait_for_timeout(200)
        await pg.mouse.move(b["x"]+2,b["y"]+2);await pg.mouse.down();await pg.mouse.move(b["x"]+b["width"]/2,b["y"]+b["height"]-2,steps=6);await pg.mouse.up();await pg.wait_for_timeout(200)
        await pg.click("#ip1 .cropbar [data-ok]");await pg.wait_for_timeout(1800);print("4 crop:",await st(pg))
        f=await save(pg,"img3");print("   after crop:",imgs(f))
        await pg.screenshot(path=W2+"../img2.png",clip={"x":0,"y":700,"width":1000,"height":500});await br.close()
asyncio.run(main())
