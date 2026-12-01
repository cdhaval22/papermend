exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf");await js(pg,"#next");await pg.wait_for_timeout(1500);await mode(pg,"rows")
        X,Y=await at(pg,380,300);await pg.mouse.click(X,Y);await pg.wait_for_timeout(400)
        print("rowX:",await pg.evaluate("window.__rowX"),"| rowCol:",await pg.evaluate("JSON.stringify(window.__rowCol&&window.__rowCol.j)"))
        await br.close()
asyncio.run(main())
