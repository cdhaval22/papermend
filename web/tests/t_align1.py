exec(open('/mnt/user-data/outputs/source/tests/t_p2c.py').read().split("\nasync def main():")[0])
async def main():
    L0=lines_y(F);red=find(L0,"Red text line")[0]
    async with async_playwright() as p:
        br,pg=await fresh(p,F);await mode(pg,"edit")
        X,Y=await at(pg,red[1]+20,red[2]-4);await pg.keyboard.down("Shift");await pg.mouse.click(X,Y);await pg.keyboard.up("Shift");await pg.wait_for_timeout(300)
        await pg.click("#sp [data-a=c]");await pg.wait_for_timeout(1500);print("status:",await st(pg),"| still selected:",await pg.evaluate("__ed.sel()"))
        await pg.click("#sp [data-a=r]");await pg.wait_for_timeout(1500)
        f=await save(pg,"al1");L=find(lines_y(f),"Red text line");print(L)
        print("centred then right-aligned to the text margin:",OK(len(L)==1 and L[0][3]>500))
        await br.close()
    # centre check separately
    async with async_playwright() as p:
        br,pg=await fresh(p,F);await mode(pg,"edit")
        X,Y=await at(pg,red[1]+20,red[2]-4);await pg.keyboard.down("Shift");await pg.mouse.click(X,Y);await pg.keyboard.up("Shift");await pg.wait_for_timeout(300)
        await pg.click("#sp [data-a=c]");await pg.wait_for_timeout(1500)
        f=await save(pg,"al2");L=find(lines_y(f),"Red text line")[0];mid=(L[1]+L[3])/2
        print("centred on page:",OK(abs(mid-306)<2),mid);await br.close()
asyncio.run(main())
