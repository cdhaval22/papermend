exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();ctx=await br.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True,is_mobile=True)
        pg=await ctx.new_page();pg.on("pageerror",lambda e:print("PAGEERR",str(e)[:200]));await pg.add_init_script(STUB);await pg.goto("file://"+SRC);await pg.wait_for_timeout(4500)
        await pg.set_input_files("#file",U+"Flexible_Operations.pdf");await pg.wait_for_selector("#viewer:not([hidden])");await pg.wait_for_timeout(2000)
        print("phone: sidebar hidden:",OK(not await pg.evaluate("document.querySelector('#side').offsetWidth")),"| pages stacked:",await pg.evaluate("document.querySelectorAll('.ps').length"))
        await pg.screenshot(path=SP+"ph19.png");await pg.evaluate("scrollTo(0,1400)");await pg.wait_for_timeout(1200);print("   after scroll live page:",await pg.inner_text("#pn"));await pg.screenshot(path=SP+"ph19b.png");await br.close()
asyncio.run(main())
