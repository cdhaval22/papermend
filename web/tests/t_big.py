# large file: 320 pages, 30 MB
exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
import time
BIG="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/big.pdf"
async def mem(pg):
    try: return round((await pg.evaluate("performance.memory.usedJSHeapSize"))/1e6)
    except: return -1
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=["--enable-precise-memory-info"]);pg=await br.new_page(viewport={"width":1200,"height":900})
        pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]))
        await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
        t=time.time();await pg.set_input_files("#file",BIG);await pg.wait_for_selector("#viewer:not([hidden])",timeout=120000);t1=time.time()-t
        await pg.wait_for_timeout(500);print("open:",round(t1,1),"s | pages:",await pg.evaluate("__ed.count()"),"| slots:",await pg.locator(".ps").count(),"| thumbs:",await pg.locator("#side .th2").count(),"| heap MB",await mem(pg))
        # scroll through quickly
        t=time.time()
        for i in range(0,320,20):
            await pg.evaluate("i=>window.__goPage(i)",i);await pg.wait_for_timeout(120)
        print("jump through 16 spots:",round(time.time()-t,1),"s | heap MB",await mem(pg))
        t=time.time();await pg.evaluate("window.__goPage(250)");await pg.wait_for_function("__ed.page()===250",timeout=20000);await pg.wait_for_timeout(600);print("go to p251:",round(time.time()-t,2),"s")
        lat=await pg.evaluate("""async()=>{const s=document.querySelector('#scr'),t0=performance.now();let f=0;await new Promise(r=>{const step=()=>{s.scrollTop+=400;f++;if(f<60)requestAnimationFrame(step);else r()};requestAnimationFrame(step)});return Math.round((performance.now()-t0)/60)}""")
        print("scroll frame avg ms:",lat,"| heap MB",await mem(pg))
        # edit on current page
        await mode(pg,"edit");pgn=await pg.evaluate("__ed.page()");b=await pg.locator("#pg").bounding_box()
        t=time.time();await pg.mouse.click(b["x"]+b["width"]*0.3,b["y"]+b["height"]*0.3);await pg.wait_for_timeout(300);print("editor opened:",await pg.evaluate("!document.querySelector('#inl').hidden"),"page",pgn)
        await pg.keyboard.press("Escape")
        t=time.time();await pg.evaluate("document.querySelector('#save').click()");await pg.fill("#sfn","bigout");await pg.evaluate("document.querySelector('#svg').click()")
        await pg.wait_for_function("window.__saved",timeout=180000);print("save:",round(time.time()-t,1),"s size MB",round(len((await pg.evaluate("window.__saved.data.length")) and [0])) or "")
        n=await pg.evaluate("window.__saved.data.length");print("   saved bytes:",n)
        t=time.time();await pg.click("#find") if await pg.locator("#find").count() else None
        await br.close()
import sys
if "edits" not in sys.argv: asyncio.run(main())
async def edits():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=["--enable-precise-memory-info"]);pg=await br.new_page(viewport={"width":1200,"height":900})
        await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
        await pg.set_input_files("#file",BIG);await pg.wait_for_selector("#viewer:not([hidden])",timeout=120000);await pg.wait_for_timeout(800)
        print("snapshot ms:",await pg.evaluate("(()=>{const t=performance.now();__ed.snap();return Math.round(performance.now()-t)})()"))
        await mode(pg,"edit")
        for k in range(14):
            t=time.time();await pg.evaluate("__ed.setSel(['t3'])");await pg.evaluate("__ed.nudge(0,2)");await pg.wait_for_timeout(50)
            print("edit",k,round(time.time()-t,2),"s heap",await mem(pg))
        await br.close()
if "edits" in sys.argv: asyncio.run(edits())
