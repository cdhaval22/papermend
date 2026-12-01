exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/outputs/resume-test.pdf");await mode(pg,"edit")
        await click_pdf(pg,250,91);await pg.wait_for_timeout(500);await pg.screenshot(path=SP+"v1.png",clip={"x":0,"y":200,"width":1000,"height":200})
        await pg.click("#itb .tg[title^=Bold]");await pg.wait_for_timeout(300);await pg.screenshot(path=SP+"v1b.png",clip={"x":0,"y":200,"width":1000,"height":200});await br.close()
        # phone, dark mode, real PDF with tiny text
        br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":390,"height":844},device_scale_factor=2,color_scheme="dark",has_touch=True,is_mobile=True)
        pg=await ctx.new_page();pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]));await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
        await pg.set_input_files("#file","/mnt/user-data/outputs/resume-test.pdf");await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(1500)
        X,Y=await at(pg,200,111);await pg.touchscreen.tap(X,Y);await pg.wait_for_timeout(1300)
        z=await pg.inner_text("#zl");print("phone: auto-zoom to",z,"| editor font px",await pg.evaluate("parseFloat(getComputedStyle(document.querySelector('#inl')).fontSize).toFixed(1)"))
        await pg.screenshot(path=SP+"v2.png");await br.close()
asyncio.run(main())
