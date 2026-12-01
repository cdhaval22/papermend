exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
W2="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/w/"
def runs(f):
    import subprocess;return subprocess.run(["node",W2+"runs.mjs",f],capture_output=True,text=True,cwd=W2).stdout
def lines_y(f):
    import subprocess
    js="import * as m from 'mupdf';import fs from 'fs';const d=m.Document.openDocument(fs.readFileSync(process.argv[2]),'application/pdf');const out=[];let c;d.loadPage(0).toStructuredText().walk({beginLine(b){c={t:'',b}},onChar(ch,o){if(!c.t){c.x=o[0];c.y=o[1]}c.t+=ch},endLine(){if(c.t.trim())out.push([c.t.trim(),Math.round(c.x*10)/10,Math.round(c.y*10)/10,Math.round(c.b[2]*10)/10])}});console.log(JSON.stringify(out))"
    open(W2+"ly.mjs","w").write(js);return json.loads(subprocess.run(["node",W2+"ly.mjs",f],capture_output=True,text=True,cwd=W2).stdout)
async def edit_at(pg,x,y):
    await click_pdf(pg,x,y);await pg.wait_for_timeout(450)
async def sel_word(pg,word):
    t=await pg.evaluate("window.__inlText()");a=t.index(word);await pg.evaluate("([a,b])=>window.__inlSel(a,b)",[a,a+len(word)]);await pg.wait_for_timeout(150)
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"resume-test.pdf");await mode(pg,"edit")
        # 1 bold one word inside a plain paragraph line... use the summary paragraph
        await edit_at(pg,300,188);await sel_word(pg,"Docker");await pg.click("#itb .tg[title^=Bold]")
        on=await pg.evaluate("document.querySelector('#itb .tg[title^=Bold]').classList.contains('on')")
        await sel_word(pg,"Linux");await pg.keyboard.press("Control+i");await sel_word(pg,"Ubuntu-based")
        await pg.evaluate("(()=>{const c=document.querySelector('#cl');c.value='#d0103a';c.dispatchEvent(new Event('input',{bubbles:true}))})()")
        await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(2000);print("1 paragraph with styled words:",await st(pg),"| B button lit for selection:",OK(on))
        # 2 right-align an edited mixed line (Networking line), right edge should stay
        f0=await save(pg,"p2_0");L0={l[0][:12]:l for l in lines_y(f0)}
        await edit_at(pg,100,112);await pg.keyboard.press("End");await pg.keyboard.type(" X");await pg.click("#itb .al");await pg.click("#itb .al");await pg.keyboard.press("Enter");await pg.wait_for_timeout(1800)
        # 3 add two-line text, centred, bold word, spacing 2.0
        await edit_at(pg,300,420);await pg.keyboard.type("First centred line");await pg.keyboard.press("Enter");await pg.keyboard.type("second");await sel_word(pg,"centred");await pg.keyboard.press("Control+b")
        await pg.click("#itb .al");await pg.select_option("#isp","2");await pg.click("#itb #apply");await pg.wait_for_timeout(1800)
        # 4 narrow the paragraph with the width handle -> more lines
        await edit_at(pg,300,188);n0=await pg.evaluate("document.querySelector('#inl').offsetHeight");h=await pg.locator("#inlh").bounding_box()
        await pg.mouse.move(h["x"]+5,h["y"]+h["height"]/2);await pg.mouse.down();await pg.mouse.move(h["x"]-150,h["y"]+h["height"]/2,steps=8);await pg.mouse.up();await pg.wait_for_timeout(200)
        n1=await pg.evaluate("document.querySelector('#inl').offsetHeight");print("4 width handle narrows box (taller):",n0,"->",n1,OK(n1>n0))
        await pg.screenshot(path=SP+"p2v.png",clip={"x":0,"y":240,"width":1000,"height":520})
        await pg.keyboard.press("Control+Enter");await pg.wait_for_timeout(2000)
        f=await save(pg,"p2");await br.close()
        r=runs(f);print("--- runs in saved file:");print("\n".join(l for l in r.splitlines() if any(k in l for k in ["Docker","Linux","Ubuntu","Networking","centred","second","CompTIA"]))[:2400])
        L={l[0][:12]:l for l in lines_y(f)}
        a,b=L0.get("Networking ("),L.get("Networking (");print("2 right-aligned edit keeps right edge:",a and a[3],"->",b and b[3],OK(a and b and abs(a[3]-b[3])<1.5 and b[1]<a[1]))
        fl=[l for l in lines_y(f) if l[0].startswith("First") or l[0]=="second"];print("3 centred two lines with spacing 2.0:",fl)
        if len(fl)==2:
            c1=(fl[0][1]+fl[0][3])/2;c2=(fl[1][1]+fl[1][3])/2;print("   centres match:",OK(abs(c1-c2)<1.5),"| line gap = 2 x 12pt:",round(fl[1][2]-fl[0][2],1),OK(abs((fl[1][2]-fl[0][2])-24)<0.6))
        pl=[l for l in lines_y(f) if l[2]>170 and l[2]<400 and not l[0].startswith(("First","second"))];print("4 paragraph now",len(pl),"lines (was 4)",OK(len(pl)>5))
asyncio.run(main())
