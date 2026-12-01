exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf",w=1300,h=900)
        for z in ("#zi","#zi","#zi"): await pg.click(z);await pg.wait_for_timeout(400)
        await pg.evaluate("document.querySelector('#scr').scrollLeft=0");await pg.wait_for_timeout(300)
        l=await pg.evaluate("Math.round(document.querySelector('.ps.act').getBoundingClientRect().left - document.querySelector('#scr').getBoundingClientRect().left)")
        print("zoomed",await pg.inner_text("#zl"),"| left edge reachable (>=0 at scrollLeft 0):",l,OK(l>=0));await br.close()
asyncio.run(main())
