# phase 2c: arrow nudge, copy/paste/duplicate, right-click menu
exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("async def main")[0])
F=O+"test-suite.pdf"
def find(L,s): return [l for l in L if l[0].startswith(s)]
def imgs(f):
    import subprocess
    js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');const o=[];d.loadPage(0).run(new m.Device({fillImage(i,c){o.push(c.map(v=>Math.round(v)))}}),m.Matrix.identity);console.log(JSON.stringify(o))"
    open(W2+"im.mjs","w").write(js);return json.loads(subprocess.run(["node",W2+"im.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def main():
    L0=lines_y(F);red=find(L0,"Red text line")[0];print("orig red:",red, "images:",imgs(F))
    async with async_playwright() as p:
        br,pg=await fresh(p,F);await mode(pg,"edit")
        # select the red line with shift+click, nudge right 5x shift + down 2
        X,Y=await at(pg,red[1]+20,red[2]-4);await pg.keyboard.down("Shift");await pg.mouse.click(X,Y);await pg.keyboard.up("Shift");await pg.wait_for_timeout(300)
        print("selected:",await pg.evaluate("__ed.sel()"))
        u0=await pg.evaluate("document.querySelector('#undo').disabled")
        for _ in range(5): await pg.keyboard.press("Shift+ArrowRight")
        for _ in range(2): await pg.keyboard.press("ArrowDown")
        await pg.wait_for_timeout(1500);s1=await pg.evaluate("__ed.sel()");print("after nudge sel:",s1,"| status:",await st(pg))
        # copy, paste, duplicate
        await pg.keyboard.press("Control+c");await pg.wait_for_timeout(300);print("copy:",await st(pg))
        await pg.keyboard.press("Control+v");await pg.wait_for_timeout(1500);print("paste sel:",await pg.evaluate("__ed.sel()"),await st(pg))
        await pg.keyboard.press("Control+d");await pg.wait_for_timeout(1500);print("dup sel:",await pg.evaluate("__ed.sel()"))
        await pg.keyboard.press("Escape");await pg.wait_for_timeout(300);print("mode after Esc:",await pg.evaluate("__ed.mode()"))
        f1=await save(pg,"p2c_1");L1=lines_y(f1);R=find(L1,"Red text line")
        print("red lines:",R);mv=[l for l in R if abs(l[2]-red[2]-2)<0.6]
        print("1 nudged by (50,2):",OK(len(mv)==1 and abs(mv[0][1]-red[1]-50)<0.6))
        print("2 paste +12 and dup +24:",OK(len(R)==3 and any(abs(l[1]-red[1]-62)<0.6 and abs(l[2]-red[2]-14)<0.6 for l in R) and any(abs(l[1]-red[1]-74)<0.6 and abs(l[2]-red[2]-26)<0.6 for l in R)))
        print("   colour kept:",[x for x in runs(f1).splitlines() if x.startswith("Red text")][:3])
        # image duplicate via right-click menu
        await mode(pg,"select");ib=pg.locator(".ib");n=await ib.count();print("image boxes:",n)
        b=await ib.first.bounding_box();await mode(pg,"edit");await pg.wait_for_timeout(200)
        await pg.mouse.click(b["x"]+b["width"]/2,b["y"]+b["height"]/2,button="right");await pg.wait_for_timeout(200)
        menu=await pg.evaluate("[...document.querySelectorAll('#cm button span')].map(s=>s.textContent)");print("image menu:",menu)
        await pg.locator("#cm button",has_text="Duplicate").click();await pg.wait_for_timeout(1500)
        # right-click the Courier line -> Delete
        cl=find(L0,"Courier 10pt")[0];await mode(pg,"edit");X,Y=await at(pg,cl[1]+20,cl[2]-3)
        await pg.mouse.click(X,Y,button="right");await pg.wait_for_timeout(200)
        menu=await pg.evaluate("[...document.querySelectorAll('#cm button span')].map(s=>s.textContent)");print("text menu:",menu)
        await pg.locator("#cm button",has_text="Delete").click();await pg.wait_for_timeout(1500)
        # right-click Times line -> Edit text opens the editor
        tl=find(L0,"Times Roman")[0];X,Y=await at(pg,tl[1]+20,tl[2]-3);await mode(pg,"edit")
        await pg.mouse.click(X,Y,button="right");await pg.wait_for_timeout(200);await pg.locator("#cm button",has_text="Edit text").click();await pg.wait_for_timeout(600)
        print("5 Edit text opens editor:",OK(await pg.evaluate("!document.querySelector('#inl').hidden && window.__inlText().startsWith('Times Roman')")))
        await pg.keyboard.press("Escape");await pg.wait_for_timeout(300)
        # empty space menu
        X,Y=await at(pg,450,740);await pg.mouse.click(X,Y,button="right");await pg.wait_for_timeout(200)
        menu=await pg.evaluate("[...document.querySelectorAll('#cm button span')].map(s=>s.textContent)");print("empty menu:",menu)
        await pg.locator("#cm button",has_text="Paste here").click();await pg.wait_for_timeout(1500)
        f2=await save(pg,"p2c_2");L2=lines_y(f2);I2=imgs(f2)
        print("3 image duplicated:",OK(len(I2)==2),I2)
        print("4 Courier line deleted:",OK(not find(L2,"Courier 10pt")))
        ph=[l for l in find(L2,"Red text line") if l[2]>700];print("6 paste-here near click, kept on page:",OK(len(ph)==1 and ph[0][3]<=612 and ph[0][0].endswith("kept).")),ph)
        # undo goes back one step at a time (nudge was one step)
        await br.close()
asyncio.run(main())
