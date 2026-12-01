exec(open('/mnt/user-data/outputs/source/tests/t_merge.py').read().split("\nasync def main")[0])
SP="/tmp/claude-0/-home-claude/96ddca0a-33c1-5488-89c0-e470791e6f8c/scratchpad/"
async def open_row(pg,x,y):
    await mode(pg,"rows");X,Y=await at(pg,x,y);await pg.mouse.click(X,Y);await pg.wait_for_timeout(400)
async def main():
    async with async_playwright() as p:
        br,pg=await fresh(p,O+"test-suite.pdf",h=1100);await js(pg,"#next");await pg.wait_for_timeout(1500)
        await pg.screenshot(path=SP+"tc0.png",clip={"x":0,"y":230,"width":1000,"height":420})
        await open_row(pg,330,120);print("menu:",await pg.inner_text("#rt"),"|",await pg.inner_text("#rcn"),"| merge shown:",await vis(pg,"#rmg"))
        await pg.click("#rcr");await pg.wait_for_timeout(2000);print("1 add column right:",await st(pg))
        await pg.screenshot(path=SP+"tc1.png",clip={"x":0,"y":230,"width":1000,"height":420})
        await open_row(pg,150,135);print("   menu:",await pg.inner_text("#rcn"));await pg.click("#rmg");await pg.wait_for_timeout(2000);print("2 merge:",await st(pg))
        await pg.screenshot(path=SP+"tc2.png",clip={"x":0,"y":230,"width":1000,"height":420})
        await open_row(pg,60,120);await pg.click("#rcl");await pg.wait_for_timeout(2000);print("3 add column left of first:",await st(pg))
        await pg.screenshot(path=SP+"tc3.png",clip={"x":0,"y":230,"width":1000,"height":420})
        await br.close()
asyncio.run(main())
