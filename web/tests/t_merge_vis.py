exec(open('/mnt/user-data/outputs/source/tests/t_regress.py').read().split("async def part_a")[0])
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"resume-test.pdf");await mode(pg,"edit");await click_pdf(pg,120,111);await pg.wait_for_timeout(500)
        await pg.screenshot(path=SP+"mv1.png",clip={"x":0,"y":150,"width":1000,"height":260});await pg.keyboard.press("Escape")
        X,Y=await at(pg,65,90);await pg.mouse.move(X,Y);await pg.mouse.down();await pg.mouse.move(X+70,Y+30,steps=6);await pg.wait_for_timeout(300)
        await pg.screenshot(path=SP+"mv2.png",clip={"x":0,"y":150,"width":1000,"height":260});await pg.mouse.up();await br.close()
asyncio.run(main())
