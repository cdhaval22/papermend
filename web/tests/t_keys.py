exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf");await mode(pg,"edit")
        await click_pdf(pg,300,111);await pg.wait_for_timeout(400);await pg.keyboard.press("End");await pg.keyboard.type(" (what?)")
        help_open=await pg.evaluate("!document.querySelector('#hp').hidden");await pg.keyboard.press("Control+z");await pg.wait_for_timeout(300)
        t=await pg.evaluate("window.__inlText()");print("typing ? in editor does not open Help:",OK(not help_open),"| Ctrl+Z stays inside the editor:",OK(t is not None),repr((t or '')[-12:]))
        await pg.keyboard.press("Escape");await br.close()
        br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True,is_mobile=True)
        pg=await ctx.new_page();await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
        await pg.set_input_files("#file","/mnt/user-data/outputs/resume-test.pdf");await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(1500)
        X,Y=await at(pg,200,111);await pg.touchscreen.tap(X,Y);await pg.wait_for_timeout(1300)
        r=await pg.evaluate("(()=>{const b=document.querySelector('#inl').getBoundingClientRect();return [Math.round(b.left),Math.round(b.right),innerWidth]})()");print("phone: editor box left edge on screen:",OK(r[0]>=0 and r[0]<40),r)
        await pg.screenshot(path=SP+"v3.png");await br.close()
asyncio.run(main())
