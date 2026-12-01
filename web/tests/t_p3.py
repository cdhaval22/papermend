# phase 3: whiteout, links, movable markups, notes, comments list, typed/uploaded signature, radio buttons
exec(open('/mnt/user-data/outputs/source/tests/t_p2.py').read().split("\nasync def main():")[0])
import subprocess
F=O+"test-suite.pdf"
def insp(f): return json.loads(subprocess.run(["node",W2+"p3i.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def drag(pg,a,b,steps=8):
    X0,Y0=await at(pg,*a);X1,Y1=await at(pg,*b);await pg.mouse.move(X0,Y0);await pg.mouse.down();await pg.mouse.move(X1,Y1,steps=steps);await pg.mouse.up();await pg.wait_for_timeout(900)
async def tool(pg,t):
    await pg.evaluate("t=>{document.querySelector('[data-m=draw]').click();document.querySelector('#dp [data-t='+t+']').click()}",t);await pg.wait_for_timeout(250)
async def main():
    L0=lines_y(F);foot=[l for l in L0 if l[0].startswith("Footer")][0];inv=[l for l in L0 if l[0].startswith("Invoice number")][0];print("footer",foot,"invoice",inv)
    async with async_playwright() as p:
        br,pg=await fresh(p,F,h=1500)
        # 1 whiteout
        await tool(pg,"wo");print("   whiteout colour menu visible:",await pg.evaluate("!document.querySelector('#wocol').hidden"))
        await drag(pg,(foot[1]-3,foot[2]-12),(foot[3]+3,foot[2]+4));print("1 whiteout:",await st(pg))
        # 2 links
        await tool(pg,"link");await drag(pg,(inv[1],inv[2]-11),(inv[1]+150,inv[2]+3))
        await pg.fill(".pop3 input","example.com/pay");await pg.keyboard.press("Enter");await pg.wait_for_timeout(800)
        await drag(pg,(inv[1],inv[2]+10),(inv[1]+150,inv[2]+24));await pg.fill(".pop3 input","2");await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(800)
        n=await pg.locator("#lklayer .lk").count();print("2 link boxes shown:",n,OK(n>=2))
        # edit second link -> page 3
        await pg.locator("#lklayer .lk").nth(n-1).click();await pg.wait_for_timeout(300);v=await pg.input_value(".pop3 input");await pg.fill(".pop3 input","3");await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(800)
        print("   edit popover showed page:",v)
        # 3 rectangle then move + resize
        await tool(pg,"rect");await drag(pg,(400,600),(480,650))
        await tool(pg,"sel");b=await pg.locator(".an").first.bounding_box();await pg.mouse.click(b["x"]+b["width"]/2,b["y"]+4);await pg.wait_for_timeout(300)
        b=await pg.locator(".an.sel").bounding_box();m0=await pg.evaluate("__ed.marks()");print("   marks before:",[(x['t'],[round(v) for v in x['r']]) for x in m0])
        cx,cy=b["x"]+b["width"]/2,b["y"]+b["height"]/2;await pg.mouse.move(cx,cy);await pg.mouse.down();await pg.mouse.move(cx-60,cy+40,steps=8);await pg.mouse.up();await pg.wait_for_timeout(900)
        b=await pg.locator(".an.sel").bounding_box();cx,cy=b["x"]+b["width"]-3,b["y"]+b["height"]-3;await pg.mouse.move(cx,cy);await pg.mouse.down();await pg.mouse.move(cx+40,cy+20,steps=6);await pg.mouse.up();await pg.wait_for_timeout(900)
        m1=await pg.evaluate("__ed.marks()");print("3 moved+resized:",[(x['t'],[round(v) for v in x['r']]) for x in m1])
        # 4 note via popover, then edit by double-click
        await tool(pg,"note");X,Y=await at(pg,520,300);await pg.mouse.click(X,Y);await pg.wait_for_timeout(300)
        await pg.fill(".pop3 textarea","Check this total");await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(900)
        await tool(pg,"sel");nb=pg.locator(".an").last;await nb.dblclick();await pg.wait_for_timeout(300);await pg.fill(".pop3 textarea","Check this total again");await pg.click(".pop3 [data-ok]");await pg.wait_for_timeout(900)
        # 5 comments panel
        await pg.click("#cmtb");await pg.wait_for_timeout(500);items=await pg.evaluate("[...document.querySelectorAll('#cmts .ci')].map(c=>c.innerText.replace(/\\n/g,' / '))");print("5 comments list:",items)
        await pg.locator("#cmts .ci").first.locator("[data-d]").click();await pg.wait_for_timeout(1200);items2=await pg.evaluate("document.querySelectorAll('#cmts .ci').length");print("   after delete:",items2,OK(items2==len(items)-1))
        await pg.click("#cmx")
        # 6 typed signature
        await tool(pg,"sign");await pg.click("#sg .sgtabs [data-s=type]");await pg.fill("#sgname","Jane Doe");await pg.wait_for_timeout(500);await pg.click("#sgfonts button:nth-child(2)");await pg.wait_for_timeout(300)
        await pg.click("#sgok");await pg.wait_for_timeout(1500);print("6 typed signature:",await st(pg))
        await pg.evaluate("document.querySelector('#iok') && document.querySelector('#iok').click()");await pg.wait_for_timeout(800)
        await tool(pg,"sign");await pg.click("#sg .sgtabs [data-s=up]");await pg.set_input_files("#sgfile",W2+"sig.png");await pg.wait_for_timeout(600);await pg.click("#sgok");await pg.wait_for_timeout(1500);print("   uploaded signature:",await st(pg))
        await pg.evaluate("document.querySelector('#iok') && document.querySelector('#iok').click()");await pg.wait_for_timeout(800)
        f1=await save(pg,"p3_1");I=insp(f1)["pages"][0];print("   links:",I["links"]);print("   annots:",I["annots"]);print("   images:",I["imgs"])
        print("2 links saved (web + page 3):",OK(any(u.startswith("https://example.com") for r,u in I["links"]) and any(u=="#page=3" for r,u in I["links"])))
        print("4 note text edited:",OK(any(a[0]=="Text" and a[2]=="Check this total again" for a in I["annots"])) if any(a[0]=="Text" for a in I["annots"]) else "note deleted in step 5")
        print("6 signatures placed (images 1 -> 3):",OK(I["imgs"]==3))
        # whiteout pixels
        await br.close()
        import subprocess as sp
        js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');const pm=d.loadPage(0).toPixmap(m.Matrix.identity,m.ColorSpace.DeviceGray,false,true);const w=pm.getWidth(),px=pm.getPixels();const [x0,y0,x1,y1]=JSON.parse(process.argv[3]);let dark=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)px[y*w+x]<200&&dark++;console.log(dark)"
        open(W2+"dk.mjs","w").write(js)
        dk=lambda f:int(sp.run(["node",W2+"dk.mjs",f,json.dumps([int(foot[1]),int(foot[2]-9),int(foot[3]),int(foot[2]+2)])],capture_output=True,text=True,cwd=W2).stdout)
        print("1 footer covered (dark px before/after):",dk(F),dk(f1),OK(dk(F)>20 and dk(f1)==0))
        # 7 radio buttons
        br,pg=await fresh(p,O+"form-test.pdf");await mode(pg,"forms");await pg.click("#fp [data-f=addradio]")
        for i in range(3): await drag(pg,(400,600+i*24),(414,614+i*24),4);await pg.wait_for_timeout(600)
        print("7 status:",await st(pg));await pg.click("#fp [data-f=fill]");await pg.wait_for_timeout(300)
        await click_pdf(pg,407,631);await pg.wait_for_timeout(900);f2=await save(pg,"p3_r1");W1=[w for w in insp(f2)["pages"][0]["widgets"] if w[0]=="radiobutton"]
        print("   radios after picking #2:",W1)
        await click_pdf(pg,407,655);await pg.wait_for_timeout(900);f3=await save(pg,"p3_r2");W3=[w for w in insp(f3)["pages"][0]["widgets"] if w[0]=="radiobutton"]
        print("   radios after picking #3:",W3)
        print("7 radio group works:",OK([w[3] for w in W1 if w[1]=="choice1"]==["Off","Choice2","Off"] and [w[3] for w in W3 if w[1]=="choice1"]==["Off","Off","Choice3"]))
        await br.close()
asyncio.run(main())
