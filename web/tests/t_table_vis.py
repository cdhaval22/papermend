exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf",h=1100);await js(pg,"#next");await pg.wait_for_timeout(1500);await mode(pg,"rows")
        X,Y=await at(pg,380,140);await pg.mouse.click(X,Y);await pg.wait_for_timeout(500)
        await pg.screenshot(path=SP+"tv.png",clip={"x":0,"y":230,"width":1000,"height":620});print(await pg.inner_text("#rt"),"|",await pg.inner_text("#rcol"));await br.close()
asyncio.run(main())
