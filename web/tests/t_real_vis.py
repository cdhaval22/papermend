exec(open('/mnt/user-data/outputs/source/tests/helper.py').read())
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,"/mnt/user-data/uploads/Flexible_Operations.pdf")
        for _ in range(3):
            await pg.evaluate("document.querySelector('#next').click()");await pg.wait_for_timeout(900)
        await mode(pg,"edit");b=await pg.locator("#pg").bounding_box();await pg.mouse.click(b["x"]+b["width"]*0.45,b["y"]+b["height"]*0.345);await pg.wait_for_timeout(600)
        print("editing:",repr((await pg.evaluate("window.__inlText()") or "")[:60]),"| box bg:",await pg.evaluate("getComputedStyle(document.querySelector('#inl')).backgroundColor"))
        await pg.screenshot(path=SP+"real1.png",clip={"x":b["x"],"y":b["y"],"width":b["width"],"height":b["height"]*0.6});await br.close()
asyncio.run(main())
